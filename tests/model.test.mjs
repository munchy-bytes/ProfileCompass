import test from 'node:test';
import assert from 'node:assert/strict';
import {metrics,ranked,normalize} from '../assets/model.js';
import {modules,stages,fields,stagePriority,fieldPriority} from '../assets/data.js';
const all=modules.flatMap(m=>m.tasks), ids=all.map(t=>t.id);
test('unique identifiers and expected coverage',()=>{assert.equal(modules.length,12);assert.equal(new Set(ids).size,ids.length);assert.equal(all.filter(t=>t.core).length,24)});
test('score and exclusions',()=>{const t=[{id:'a'},{id:'b'},{id:'c'},{id:'d'}];assert.equal(metrics(t,{a:2,b:1,c:3}).percent,50);assert.equal(metrics(t,{}).percent,0);assert.equal(metrics([{id:'a'}],{a:3}).percent,null);assert.equal(metrics(t,{a:0}).answered,1)});
test('ranking excludes completed and not applicable',()=>{const r=ranked(modules,{[ids[0]]:2,[ids[1]]:3},'early','data',stagePriority,fieldPriority);assert.equal(r.length,all.length-2);assert.ok(!r.some(t=>[ids[0],ids[1]].includes(t.id)));assert.ok(r[0].rank>=r.at(-1).rank)});
test('import normalizes unknown or invalid values',()=>{const s=normalize({stage:'bad',field:'data',answers:{[ids[0]]:1,[ids[1]]:99,unknown:2}},ids,stages,fields);assert.equal(s.stage,'early');assert.equal(s.field,'data');assert.deepEqual(s.answers,{[ids[0]]:1})});
