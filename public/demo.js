const escapeXml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const palettes = [
  ['#172833','#3e6770','#e1b789'],['#211d2c','#604b65','#e8b68c'],
  ['#132e38','#3d7272','#d7c29f'],['#30222a','#8b5651','#e7bc92'],
  ['#1c2834','#556478','#c8a18c'],['#263333','#658179','#e1c29b']
];
export function makeDemoPlan(project) {
  const count = Math.min(12, Math.max(3, Number(project.sceneCount) || 6));
  const names = ['도입','첫 만남','뜻밖의 단서','갈등의 시작','선택의 순간','새로운 전개','숨겨진 진실','흔들리는 관계','결정적인 만남','마지막 대화','전환점','다음 이야기'];
  const places = ['도시의 거리','오래된 역','작은 카페','골목길','실내 복도','옥상'];
  const lead = {id:'demo-c1',name:'주인공',role:'이야기의 중심',appearance:'검은 머리, 짙은 코트, 차분한 표정'};
  const partner = {id:'demo-c2',name:'상대 인물',role:'갈등과 변화의 계기',appearance:'갈색 머리, 밝은 재킷, 단호한 표정'};
  return {...project,synopsis:`데모 기획: ${project.topic} 이 이야기를 바탕으로 시각적 흐름을 살펴보는 가상 장면 구성입니다.`,characters:[lead,partner],scenes:Array.from({length:count},(_,i)=>({id:`demo-s${i+1}`,title:names[i],location:places[i%places.length],description:`${project.topic} — ${names[i]} 장면. 두 인물의 감정과 주변 공간을 보여준다.`,mood:i<count/2?'기대와 긴장':'갈등과 여운',characters:i===0?[lead.id]:[lead.id,partner.id],prompt:`Cinematic ${project.genre} scene, ${places[i%places.length]}, ${project.tone||'dramatic mood'}, ${project.style||'film still'}`,image:null,status:'데모 대기'}))};
}
export function makeFiftiesRestartDemo() {
  const project={title:'50대, 다시 시작',topic:'54세 서연이 오랜 직장 생활을 마친 뒤 동네의 빈 서점을 다시 열며 자신만의 삶을 찾아간다.',genre:'드라마',tone:'따뜻하고 현실적인 희망',style:'한국 드라마풍 영화 스틸, 자연광, 차분한 색감',sceneCount:6};
  const characters=[
    {id:'c-seoyeon',name:'김서연',age:54,role:'주인공 · 전직 회계 담당자',appearance:'54세 한국 여성, 어깨까지 오는 검은 머리에 약간의 새치, 베이지색 코트, 담담한 눈빛'},
    {id:'c-jaeho',name:'박재호',age:57,role:'동네 목수 · 서점 수리를 돕는 친구',appearance:'57세 한국 남성, 짧은 회색 머리, 남색 작업 재킷, 따뜻한 표정'},
    {id:'c-mina',name:'이민아',age:52,role:'서연의 오랜 친구 · 현실적인 조언자',appearance:'52세 한국 여성, 짧은 갈색 머리, 짙은 녹색 재킷, 활기찬 표정'}
  ];
  const beats=[
    ['퇴근길의 결심','비 내리는 버스 정류장','서연이 퇴사 서류가 든 봉투를 안고 텅 빈 거리의 작은 서점을 바라본다.','불안과 결심',['c-seoyeon']],
    ['먼지 쌓인 서점','오래된 동네 서점','서연이 낡은 서점의 문을 열고 먼지 사이로 들어오는 아침 햇살을 마주한다.','두려움 속 기대',['c-seoyeon']],
    ['함께 만드는 공간','서점 내부','재호가 책장을 고치고 서연이 책을 정리한다. 두 사람 사이에 오랜 우정의 온기가 흐른다.','협력과 온기',['c-seoyeon','c-jaeho']],
    ['현실의 벽','늦은 밤 서점','손님이 없는 서점에서 서연이 영수증을 펼쳐 놓고 고민한다. 민아가 조용히 옆자리에 앉는다.','좌절과 위로',['c-seoyeon','c-mina']],
    ['첫 낭독회','조명이 켜진 서점','동네 사람들이 작은 낭독회에 모인다. 서연이 떨리는 목소리로 첫 문장을 읽는다.','긴장과 희망',['c-seoyeon','c-jaeho','c-mina']],
    ['다시 열린 아침','서점 앞 거리','서연이 열린 서점 문 앞에서 새 아침을 맞는다. 창가에 손글씨로 쓴 오늘도 시작이라는 문구가 놓여 있다.','새 출발과 여운',['c-seoyeon']]
  ];
  const scenes=beats.map(([title,location,description,mood,cast],i)=>({id:`fifties-s${i+1}`,title,location,description,mood,characters:cast,prompt:`Korean slice-of-life drama still, ${location}, ${description}, warm natural light, cinematic 16:9, consistent middle-aged Korean characters`,image:`/photos/scene-${String(i+1).padStart(2,'0')}.png`,status:'AI 실사풍'}));
  return {...project,synopsis:'54세 서연은 익숙했던 직장을 떠나 오래 비어 있던 동네 서점을 다시 연다. 자금과 자신감이 부족해 흔들리지만, 오래된 친구들과 이웃의 도움으로 책과 사람이 모이는 공간을 만든다. 첫 낭독회가 열리는 밤, 서연은 새로운 삶이 늦지 않았음을 깨닫는다.',characters,scenes};
}
export function makeDemoImage(project, scene, index=0) {
  const [dark,mid,light] = palettes[index%palettes.length];
  const seed = (index%4)*34;
  const title = escapeXml(scene.title || `장면 ${index+1}`);
  const location = escapeXml(scene.location || '장소 미정');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024" viewBox="0 0 1536 1024"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient><radialGradient id="glow"><stop stop-color="${light}" stop-opacity=".8"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><filter id="blur"><feGaussianBlur stdDeviation="18"/></filter></defs><rect width="1536" height="1024" fill="url(#sky)"/><ellipse cx="${1100-seed}" cy="295" rx="360" ry="260" fill="url(#glow)"/><path d="M0 650 190 520 350 590 510 455 710 615 880 495 1100 605 1320 470 1536 570V1024H0Z" fill="${dark}" opacity=".65"/><path d="M0 780Q350 650 770 760T1536 710V1024H0Z" fill="${mid}" opacity=".55"/><rect y="835" width="1536" height="189" fill="${dark}"/><g fill="#10171c" opacity=".86"><circle cx="${590+seed}" cy="584" r="61"/><path d="M${520+seed} 650Q${590+seed} 615 ${660+seed} 650L${715+seed} 915H${465+seed}Z"/><circle cx="${975-seed}" cy="620" r="54"/><path d="M${915-seed} 680Q${975-seed} 650 ${1035-seed} 680L${1080-seed} 915H${870-seed}Z"/></g><path d="M0 906H1536" stroke="${light}" stroke-opacity=".35" stroke-width="3"/><rect x="72" y="68" width="290" height="50" rx="25" fill="#10171c" fill-opacity=".55"/><text x="100" y="101" fill="#f2e5d2" font-family="sans-serif" font-size="23" letter-spacing="5">DEMO IMAGE</text><text x="76" y="882" fill="#f8efe3" font-family="sans-serif" font-size="62" font-weight="700">${title}</text><text x="79" y="940" fill="#e4c7a7" font-family="sans-serif" font-size="28">${location} · SCENE ${String(index+1).padStart(2,'0')}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
