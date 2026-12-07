import test from 'node:test';
import assert from 'node:assert/strict';
import { makePrompt } from './server.js';
import imageHandler from './api/image.js';
import { makeDemoPlan, makeDemoImage } from './public/demo.js';
test('장면 프롬프트에 등장인물의 기준 외모를 포함한다',()=>{const p={title:'밤',genre:'드라마',style:'실사',characters:[{id:'c1',name:'민지',appearance:'짧은 검은 머리'}]};const s={description:'역에서 기다린다',location:'역',characters:['c1'],prompt:'rainy night'};const text=makePrompt(p,s);assert.match(text,/짧은 검은 머리/);assert.match(text,/rainy night/);});
test('API 인증 오류에 키 문자열을 노출하지 않는다',async()=>{const original=globalThis.fetch;globalThis.fetch=async()=>({ok:false,status:401,json:async()=>({error:{message:'Incorrect API key: sk-test-invalid-key-123456'}})});let status;let body;const res={status(code){status=code;return this},json(value){body=value;return this}};try{await imageHandler({method:'POST',body:{key:'sk-test-invalid-key-123456',sceneId:'s1',project:{title:'밤',genre:'드라마',scenes:[{id:'s1',description:'밤 거리',location:'서울',characters:[]}]}}},res);assert.equal(status,400);assert.match(body.error,/인증에 실패/);assert.doesNotMatch(body.error,/sk-test/)}finally{globalThis.fetch=original}});
test('데모 기획과 이미지는 API 없이 장면별로 생성된다',()=>{const plan=makeDemoPlan({title:'밤의 약속',topic:'친구의 재회',genre:'드라마',sceneCount:3});assert.equal(plan.scenes.length,3);const first=makeDemoImage(plan,plan.scenes[0],0);const second=makeDemoImage(plan,plan.scenes[1],1);assert.match(first,/^data:image\/svg\+xml/);assert.notEqual(first,second);assert.match(decodeURIComponent(first),/도입/)});
