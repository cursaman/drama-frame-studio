import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, 'data');
const projectFile = path.join(dataDir, 'project.json');
const assetsDir = path.join(dataDir, 'images');
const port = Number(process.env.PORT || 4317);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const json = (res, status, body) => { res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}); res.end(JSON.stringify(body)); };
const readBody = async req => { let body=''; for await (const chunk of req) { body += chunk; if (body.length > 1_000_000) throw new Error('입력 용량이 너무 큽니다.'); } return JSON.parse(body || '{}'); };
const load = async () => { try { return JSON.parse(await fs.readFile(projectFile,'utf8')); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
const save = async p => { await fs.mkdir(dataDir,{recursive:true}); await fs.writeFile(projectFile+'.tmp',JSON.stringify(p,null,2)); await fs.rename(projectFile+'.tmp',projectFile); };
const clean = v => String(v ?? '').trim();
export function makePrompt(project, scene) {
  const cast = (project.characters || []).filter(c => (scene.characters || []).includes(c.id)).map(c => `${c.name}: ${c.appearance}`).join('; ');
  return [`Cinematic drama storyboard still, ${project.style || 'realistic film'}, 16:9 composition.`, `Series: ${project.title}. Genre: ${project.genre}.`, `Scene: ${scene.description}. Location: ${scene.location}.`, cast && `Characters: ${cast}.`, `Mood: ${scene.mood || project.tone || 'dramatic'}.`, scene.prompt, 'No captions, no text, no watermark.'].filter(Boolean).join(' ');
}
function validateProject(p) { if (!clean(p?.title) || !clean(p?.topic)) throw new Error('작품 제목과 핵심 이야기를 입력하세요.'); if (!Array.isArray(p.scenes) || p.scenes.length > 30) throw new Error('장면은 최대 30개까지 저장할 수 있습니다.'); return p; }
function extractText(result) { return (result.output || []).flatMap(x => x.content || []).filter(x => x.type === 'output_text').map(x => x.text).join('\n'); }
async function openai(key, endpoint, payload) {
  const response = await fetch(`https://api.openai.com/v1/${endpoint}`, {method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(180000)});
  const result = await response.json();
  if (!response.ok) throw new Error(response.status===401?'API 키 인증에 실패했습니다. 키를 확인하세요.':response.status===429?'API 사용 한도에 도달했습니다. 계정 한도를 확인하세요.':`API 요청에 실패했습니다 (${response.status}).`);
  return result;
}
function checkKey(key) { if (!/^sk-[A-Za-z0-9_-]{10,}$/.test(clean(key))) throw new Error('유효한 OpenAI API 키를 입력하세요.'); return clean(key); }
async function route(req,res) {
  const url = new URL(req.url,`http://localhost:${port}`);
  try {
    if (req.method === 'GET' && url.pathname === '/api/project') return json(res,200,{project:await load()});
    if (req.method === 'PUT' && url.pathname === '/api/project') { const p=validateProject(await readBody(req)); await save(p); return json(res,200,{project:p}); }
    if (req.method === 'POST' && url.pathname === '/api/plan') {
      const {project,key}=await readBody(req); validateProject(project); checkKey(key);
      const prompt = `한국어 드라마 기획자입니다. 아래 설정으로 이미지 제작용 장면 기획을 생성하세요. JSON만 반환하세요. 형식: {"synopsis":"...","characters":[{"id":"c1","name":"...","role":"...","appearance":"외모와 의상에 대한 구체적 묘사"}],"scenes":[{"id":"s1","title":"...","location":"...","description":"시각적으로 보이는 행동과 배경","mood":"...","characters":["c1"],"prompt":"이미지 생성용 구체적 영어 프롬프트"}]}. 장면은 ${Math.min(12,Math.max(3,Number(project.sceneCount)||6))}개. 인물의 외모와 의상을 장면마다 일관되게 하세요. 제목: ${project.title}; 장르: ${project.genre}; 핵심 이야기: ${project.topic}; 분위기: ${project.tone}; 화풍: ${project.style}.`;
      const result=await openai(key,'responses',{model:'gpt-4.1-mini',input:prompt,text:{format:{type:'json_object'}}});
      const plan=JSON.parse(extractText(result));
      if (!Array.isArray(plan.scenes) || !Array.isArray(plan.characters)) throw new Error('기획 결과 형식이 올바르지 않습니다. 다시 시도하세요.');
      const merged={...project,synopsis:clean(plan.synopsis),characters:plan.characters.map(c=>({...c,id:clean(c.id)||randomUUID()})),scenes:plan.scenes.map(s=>({...s,id:clean(s.id)||randomUUID(),image:null,status:'대기'}))};
      validateProject(merged); await save(merged); return json(res,200,{project:merged});
    }
    if (req.method === 'POST' && url.pathname === '/api/image') {
      const {sceneId,key}=await readBody(req); checkKey(key);
      const p=await load(); if (!p) throw new Error('먼저 작품을 저장하세요.');
      const scene=p.scenes.find(s=>s.id===sceneId); if (!scene) throw new Error('장면을 찾을 수 없습니다.');
      const result=await openai(key,'images/generations',{model:'gpt-image-1',prompt:makePrompt(p,scene),size:'1536x1024',n:1});
      const base64=result.data?.[0]?.b64_json; if (!base64) throw new Error('이미지 데이터가 반환되지 않았습니다.');
      await fs.mkdir(assetsDir,{recursive:true}); const name=`${randomUUID()}.png`; await fs.writeFile(path.join(assetsDir,name),Buffer.from(base64,'base64'));
      scene.image=`/images/${name}`; scene.status='완료'; scene.generatedAt=new Date().toISOString(); await save(p);
      return json(res,200,{project:p,image:scene.image});
    }
    if (req.method === 'GET' && url.pathname.startsWith('/images/')) {
      const name=path.basename(url.pathname); if (!/^[a-f0-9-]+\.png$/i.test(name)) return json(res,404,{error:'파일 없음'});
      const b=await fs.readFile(path.join(assetsDir,name)); res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'no-store'}); return res.end(b);
    }
    if (req.method === 'GET' && /^\/photos\/(?:scene-0[1-6]|book-(?:0[1-9]|1[0-8])|book-07-v2)\.png$/.test(url.pathname)) {
      const b=await fs.readFile(path.join(root,'public',url.pathname.slice(1))); res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'public, max-age=3600'}); return res.end(b);
    }
    if (req.method === 'GET' && ['/', '/app.js','/style.css','/demo.js','/kling-prompts-3min.txt'].includes(url.pathname)) {
      const name=url.pathname==='/'?'index.html':url.pathname.slice(1); const b=await fs.readFile(path.join(root,'public',name)); res.writeHead(200,{'Content-Type':mime[path.extname(name)]}); return res.end(b);
    }
    return json(res,404,{error:'경로 없음'});
  } catch(e) { return json(res,e.message?.includes('API')?502:400,{error:e.message || '오류가 발생했습니다.'}); }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) http.createServer(route).listen(port,'127.0.0.1',()=>console.log(`AI Video Studio: http://127.0.0.1:${port}`));
