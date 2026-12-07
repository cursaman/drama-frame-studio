import { makePrompt } from '../server.js';
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'POST만 지원합니다.'});
  try{
    const {project,sceneId,key}=req.body||{};
    if(!/^sk-[A-Za-z0-9_-]{10,}$/.test(String(key||'').trim()))throw new Error('유효한 OpenAI API 키를 입력하세요.');
    const scene=project?.scenes?.find(s=>s.id===sceneId);if(!scene)throw new Error('장면을 찾을 수 없습니다.');
    const response=await fetch('https://api.openai.com/v1/images/generations',{method:'POST',headers:{Authorization:`Bearer ${key.trim()}`,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-image-1',prompt:makePrompt(project,scene),size:'1536x1024',n:1}),signal:AbortSignal.timeout(180000)});
    const result=await response.json();if(!response.ok)throw new Error(response.status===401?'API 키 인증에 실패했습니다. 키를 확인하세요.':response.status===429?'API 사용 한도에 도달했습니다. 계정 한도를 확인하세요.':`이미지 API 요청에 실패했습니다 (${response.status}).`);
    const base64=result.data?.[0]?.b64_json;if(!base64)throw new Error('이미지 데이터가 반환되지 않았습니다.');
    res.status(200).json({image:`data:image/png;base64,${base64}`});
  }catch(e){res.status(400).json({error:e.message||'이미지 생성 실패'});}
}
