const clean = value => String(value ?? '').trim();
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'POST만 지원합니다.'});
  try {
    const {project,key}=req.body || {};
    if (!clean(project?.title) || !clean(project?.topic)) throw new Error('작품 제목과 핵심 이야기를 입력하세요.');
    if (!/^sk-[A-Za-z0-9_-]{10,}$/.test(clean(key))) throw new Error('유효한 OpenAI API 키를 입력하세요.');
    const prompt=`한국어 드라마 기획자입니다. 아래 설정으로 이미지 제작용 장면 기획을 생성하세요. JSON만 반환하세요. 형식: {"synopsis":"...","characters":[{"id":"c1","name":"...","role":"...","appearance":"외모와 의상에 대한 구체적 묘사"}],"scenes":[{"id":"s1","title":"...","location":"...","description":"시각적으로 보이는 행동과 배경","mood":"...","characters":["c1"],"prompt":"이미지 생성용 구체적 영어 프롬프트"}]}. 장면은 ${Math.min(12,Math.max(3,Number(project.sceneCount)||6))}개. 인물의 외모와 의상을 장면마다 일관되게 하세요. 제목: ${project.title}; 장르: ${project.genre}; 핵심 이야기: ${project.topic}; 분위기: ${project.tone}; 화풍: ${project.style}.`;
    const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${clean(key)}`,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-4.1-mini',input:prompt,text:{format:{type:'json_object'}}}),signal:AbortSignal.timeout(180000)});
    const result=await response.json();if(!response.ok)throw new Error(response.status===401?'API 키 인증에 실패했습니다. 키를 확인하세요.':response.status===429?'API 사용 한도에 도달했습니다. 계정 한도를 확인하세요.':`기획 API 요청에 실패했습니다 (${response.status}).`);
    const text=(result.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n');
    const plan=JSON.parse(text);if(!Array.isArray(plan.scenes)||!Array.isArray(plan.characters))throw new Error('기획 결과 형식이 올바르지 않습니다.');
    res.status(200).json({project:{...project,synopsis:clean(plan.synopsis),characters:plan.characters,scenes:plan.scenes.map(s=>({...s,image:null,status:'대기'}))}});
  } catch(e){res.status(400).json({error:e.message||'기획 생성 실패'});}
}
