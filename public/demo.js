const escapeXml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const palettes = [
  ['#172833','#3e6770','#e1b789'],['#211d2c','#604b65','#e8b68c'],
  ['#132e38','#3d7272','#d7c29f'],['#30222a','#8b5651','#e7bc92'],
  ['#1c2834','#556478','#c8a18c'],['#263333','#658179','#e1c29b']
];
export function makeDemoPlan(project) {
  const count = Math.min(18, Math.max(3, Number(project.sceneCount) || 6));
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
export function makeBookstoreDaughterDemo() {
  const project={title:'엄마의 서점을 팔겠다는 딸',topic:'서점을 팔려는 딸과 지키려는 엄마가 돌아가신 아버지의 편지를 통해 서로의 진심을 알게 된다.',genre:'드라마',tone:'현실적인 가족 갈등과 따뜻한 화해',style:'한국 가족 드라마 실사 영화 스틸, 자연광',sceneCount:18,durationSeconds:180};
  const characters=[
    {id:'book-mother',name:'김서연',role:'54세 엄마 · 서점 주인',appearance:'어깨까지 오는 검은 머리에 약간의 새치, 베이지색 카디건과 크림색 블라우스'},
    {id:'book-daughter',name:'김지윤',role:'30세 딸 · 현실적인 직장인',appearance:'단정한 검은 단발, 남색 재킷, 단호하지만 흔들리는 눈빛'},
    {id:'book-father',name:'김도현',role:'세상을 떠난 아버지 · 회상 속 인물',appearance:'50대 한국 남성, 짧은 검은 머리, 소박한 셔츠'}
  ];
  const beats=[
    ['매각 통보','저녁의 서점','딸이 엄마에게 서점을 이번 주까지 정리하자고 말하며 매각 서류를 내민다.','갈등',['book-mother','book-daughter'],'The daughter slowly slides the envelope across the counter; the mother freezes, then looks up in disbelief. Slow push-in, subtle breathing and blinking.'],
    ['서류 앞의 침묵','서점 카운터','엄마는 매각 서류를 바라보고 딸은 답을 기다린다.','긴장',['book-mother','book-daughter'],'The daughter taps the envelope once; the mother lowers her gaze to it. Locked camera, natural micro-expressions.'],
    ['홀로 남은 엄마','밤의 서점','딸이 떠난 뒤 엄마가 불 꺼진 서점에 홀로 남는다.','상실',['book-mother'],'The daughter exits out of frame; mother rests one hand on the wooden counter as the room grows quiet. Gentle pullback.'],
    ['함께였던 날','과거의 서점','엄마는 남편과 함께 처음 책장을 채우던 날을 떠올린다.','그리움',['book-mother','book-father'],'Warm memory: the couple place books on a shelf and exchange a small smile. Slow lateral camera move.'],
    ['밀린 청구서','서점 카운터','엄마가 밀린 청구서와 임대료 고지서를 펼친다.','현실적인 압박',['book-mother'],'Close-up of hands sorting unpaid bills, then stopping over the sale papers. No readable writing.'],
    ['먼지 속 책','오래된 책장','엄마가 책장을 정리하다 뒤쪽에 숨겨진 낡은 파란 책을 발견한다.','발견',['book-mother'],'Mother reaches behind dusty books and carefully pulls out a blue clothbound book; dust floats in daylight.'],
    ['책 속 봉투','서점 창가','엄마가 책을 펼치다 페이지 사이에 끼워진 오래된 봉투를 발견한다.','의문',['book-mother'],'The mother gently parts the pages of the open blue book, revealing an aged envelope tucked between them. She pauses and carefully lifts one corner. Slow close-up, natural hand movement.'],
    ['남편의 필체','서점 테이블','엄마가 봉투를 열고 남편이 남긴 편지를 발견한다.','충격',['book-mother'],'Mother unfolds an old handwritten letter; focus shifts from paper to her eyes. Writing remains unreadable.'],
    ['그의 약속','편지의 기억','남편이 딸에게 이 서점은 언제든 돌아올 수 있는 자리라고 남겼음을 엄마가 깨닫는다.','애틋함',['book-mother','book-father'],'Memory of the father leaving a letter inside the blue book, then gently closing it. Slow close-up.'],
    ['엄마의 눈물','서점 테이블','편지를 읽은 엄마가 오래 참았던 눈물을 흘린다.','그리움',['book-mother'],'One tear rolls down mother’s cheek as she holds the letter, small inhale, still camera.'],
    ['딸의 전화','회사 복도','딸은 서점 매각 전화를 받으려다 엄마의 부재중 전화를 본다.','망설임',['book-daughter'],'Daughter stops in a quiet office corridor, looks at her phone, hesitates before calling back. No legible screen.'],
    ['다시 마주하다','서점 입구','딸이 서점으로 돌아오고 엄마가 조용히 편지를 내민다.','긴장과 기대',['book-mother','book-daughter'],'Daughter enters bookstore; mother extends a folded letter without speaking. Gentle handheld camera.'],
    ['편지를 읽는 딸','서점 창가','딸이 아버지의 편지를 읽으며 표정이 무너진다.','깨달음',['book-daughter'],'Daughter reads the letter, eyes soften, hands tremble slightly. Slow push-in, no legible writing.'],
    ['어린 날의 기억','과거의 서점','딸은 어린 시절 아버지가 함께 책을 읽어 주던 시간을 떠올린다.','따뜻한 회상',['book-daughter','book-father'],'Soft nostalgic memory of father reading beside his young daughter in the bookstore. Subtle page turn and sunlight.'],
    ['숨겼던 진심','서점 중앙','딸은 가게가 아니라 엄마가 혼자 버티는 일이 걱정됐다고 털어놓는다.','진심',['book-mother','book-daughter'],'Daughter speaks softly with lowered guard; mother listens, then steps closer. Natural restrained gestures.'],
    ['함께할 방법','서점 카운터','모녀가 매각 서류를 덮고 서점 운영 계획을 함께 적는다.','전환',['book-mother','book-daughter'],'The two close the sale folder and begin sketching a simple plan together at the counter. Slow overhead move, no legible writing.'],
    ['다시 켠 불','서점 내부','모녀가 함께 책을 정리하고 서점의 불을 다시 켠다.','희망',['book-mother','book-daughter'],'Mother and daughter arrange books side by side; daughter switches on warm bookstore lights. Gentle wide shot.'],
    ['서점의 새 아침','서점 앞','다음 날 엄마와 딸이 나란히 문을 열고 손님을 맞는다.','화해와 새 시작',['book-mother','book-daughter'],'Morning sunlight; mother and daughter open the bookstore door together and exchange a hopeful smile. Slow pullback.']
  ];
  const lines=[
    '지윤: 엄마, 이번 주까지만 정리해요.',
    '서연: 네 아빠가 지킨 서점이야.',
    '내레이션: 딸이 떠난 뒤, 서점엔 침묵만 남았다.',
    '도현: 언젠가 이곳이 우리 아이의 집이 될 거야.',
    '내레이션: 하지만 현실은 기다려 주지 않았다.',
    '서연: 이 책이 아직 여기 있었네.',
    '내레이션: 책 속에서 오래된 봉투를 발견했다.',
    '서연: 당신 글씨잖아...',
    '도현: 지윤아, 힘들 때는 언제든 이곳으로 돌아오렴.',
    '내레이션: 서연은 그제야 남편의 마음을 알았다.',
    '지윤: 엄마는 왜 전화를...',
    '서연: 네 아빠가 남긴 거야. 읽어 봐.',
    '지윤: 아빠가... 나한테?',
    '도현: 책은 다시 펼치면 언제든 이어지는 거야.',
    '지윤: 전 가게보다 엄마가 걱정됐어요.',
    '서연: 그럼 우리, 함께 방법을 찾아볼까?',
    '내레이션: 두 사람은 서점의 불을 다시 켰다.',
    '지윤: 엄마, 오늘은 제가 문 열게요.'
  ];
  const scenes=beats.map(([title,location,description,mood,cast,videoPrompt],i)=>({id:`book-s${i+1}`,title,location,description,mood,characters:cast,prompt:`Photorealistic Korean family drama, ${location}, ${description}, cinematic 16:9, consistent characters, no text`,videoPrompt:`Image-to-video. Use the supplied storyboard image as the first frame. 10 seconds, 16:9. Preserve character faces, clothes, setting, and lighting. Restrained realistic motion; no morphing, new people, new objects, text, logos, or subtitles. ${videoPrompt}`,voiceover:lines[i],durationSeconds:10,image:i===6?'/photos/book-07-v2.png':`/photos/book-${String(i+1).padStart(2,'0')}.png`,status:'AI 실사풍'}));
  return {...project,synopsis:'서점을 팔아 엄마의 짐을 덜어 주려는 딸과 남편과의 추억이 담긴 서점을 지키려는 엄마. 오래된 책 속에서 발견한 아버지의 편지가 두 사람이 숨겨 온 진심을 드러낸다. 모녀는 매각 대신 함께 서점을 새롭게 열기로 한다.',characters,scenes};
}
export function makeDemoImage(project, scene, index=0) {
  const [dark,mid,light] = palettes[index%palettes.length];
  const seed = (index%4)*34;
  const title = escapeXml(scene.title || `장면 ${index+1}`);
  const location = escapeXml(scene.location || '장소 미정');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024" viewBox="0 0 1536 1024"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient><radialGradient id="glow"><stop stop-color="${light}" stop-opacity=".8"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><filter id="blur"><feGaussianBlur stdDeviation="18"/></filter></defs><rect width="1536" height="1024" fill="url(#sky)"/><ellipse cx="${1100-seed}" cy="295" rx="360" ry="260" fill="url(#glow)"/><path d="M0 650 190 520 350 590 510 455 710 615 880 495 1100 605 1320 470 1536 570V1024H0Z" fill="${dark}" opacity=".65"/><path d="M0 780Q350 650 770 760T1536 710V1024H0Z" fill="${mid}" opacity=".55"/><rect y="835" width="1536" height="189" fill="${dark}"/><g fill="#10171c" opacity=".86"><circle cx="${590+seed}" cy="584" r="61"/><path d="M${520+seed} 650Q${590+seed} 615 ${660+seed} 650L${715+seed} 915H${465+seed}Z"/><circle cx="${975-seed}" cy="620" r="54"/><path d="M${915-seed} 680Q${975-seed} 650 ${1035-seed} 680L${1080-seed} 915H${870-seed}Z"/></g><path d="M0 906H1536" stroke="${light}" stroke-opacity=".35" stroke-width="3"/><rect x="72" y="68" width="290" height="50" rx="25" fill="#10171c" fill-opacity=".55"/><text x="100" y="101" fill="#f2e5d2" font-family="sans-serif" font-size="23" letter-spacing="5">DEMO IMAGE</text><text x="76" y="882" fill="#f8efe3" font-family="sans-serif" font-size="62" font-weight="700">${title}</text><text x="79" y="940" fill="#e4c7a7" font-family="sans-serif" font-size="28">${location} · SCENE ${String(index+1).padStart(2,'0')}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
