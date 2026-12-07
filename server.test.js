import test from 'node:test';
import assert from 'node:assert/strict';
import { makePrompt } from './server.js';
test('장면 프롬프트에 등장인물의 기준 외모를 포함한다',()=>{const p={title:'밤',genre:'드라마',style:'실사',characters:[{id:'c1',name:'민지',appearance:'짧은 검은 머리'}]};const s={description:'역에서 기다린다',location:'역',characters:['c1'],prompt:'rainy night'};const text=makePrompt(p,s);assert.match(text,/짧은 검은 머리/);assert.match(text,/rainy night/);});
