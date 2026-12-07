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
export function makeDemoImage(project, scene, index=0) {
  const [dark,mid,light] = palettes[index%palettes.length];
  const seed = (index%4)*34;
  const title = escapeXml(scene.title || `장면 ${index+1}`);
  const location = escapeXml(scene.location || '장소 미정');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024" viewBox="0 0 1536 1024"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient><radialGradient id="glow"><stop stop-color="${light}" stop-opacity=".8"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><filter id="blur"><feGaussianBlur stdDeviation="18"/></filter></defs><rect width="1536" height="1024" fill="url(#sky)"/><ellipse cx="${1100-seed}" cy="295" rx="360" ry="260" fill="url(#glow)"/><path d="M0 650 190 520 350 590 510 455 710 615 880 495 1100 605 1320 470 1536 570V1024H0Z" fill="${dark}" opacity=".65"/><path d="M0 780Q350 650 770 760T1536 710V1024H0Z" fill="${mid}" opacity=".55"/><rect y="835" width="1536" height="189" fill="${dark}"/><g fill="#10171c" opacity=".86"><circle cx="${590+seed}" cy="584" r="61"/><path d="M${520+seed} 650Q${590+seed} 615 ${660+seed} 650L${715+seed} 915H${465+seed}Z"/><circle cx="${975-seed}" cy="620" r="54"/><path d="M${915-seed} 680Q${975-seed} 650 ${1035-seed} 680L${1080-seed} 915H${870-seed}Z"/></g><path d="M0 906H1536" stroke="${light}" stroke-opacity=".35" stroke-width="3"/><rect x="72" y="68" width="290" height="50" rx="25" fill="#10171c" fill-opacity=".55"/><text x="100" y="101" fill="#f2e5d2" font-family="sans-serif" font-size="23" letter-spacing="5">DEMO IMAGE</text><text x="76" y="882" fill="#f8efe3" font-family="sans-serif" font-size="62" font-weight="700">${title}</text><text x="79" y="940" fill="#e4c7a7" font-family="sans-serif" font-size="28">${location} · SCENE ${String(index+1).padStart(2,'0')}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
