import test from 'node:test';
import assert from 'node:assert/strict';
import {metrics,ranked,normalize} from '../assets/model.js';
import {modules,stages,fields,stagePriority,fieldPriority} from '../assets/data.js';
const all=modules.flatMap(m=>m.tasks), ids=all.map(t=>t.id);
test('unique identifiers and expected coverage',()=>{assert.equal(modules.length,12);assert.equal(new Set(ids).size,ids.length);assert.equal(all.filter(t=>t.core).length,24)});
test('score and exclusions',()=>{const t=[{id:'a'},{id:'b'},{id:'c'},{id:'d'}];assert.equal(metrics(t,{a:2,b:1,c:3}).percent,50);assert.equal(metrics(t,{}).percent,0);assert.equal(metrics([{id:'a'}],{a:3}).percent,null);assert.equal(metrics(t,{a:0}).answered,1)});
test('ranking excludes completed and not applicable',()=>{const r=ranked(modules,{[ids[0]]:2,[ids[1]]:3},'early','data',stagePriority,fieldPriority);assert.equal(r.length,all.length-2);assert.ok(!r.some(t=>[ids[0],ids[1]].includes(t.id)));assert.ok(r[0].rank>=r.at(-1).rank)});
test('import normalizes unknown or invalid values',()=>{const s=normalize({stage:'bad',field:'data',answers:{[ids[0]]:1,[ids[1]]:99,unknown:2}},ids,stages,fields);assert.equal(s.stage,'early');assert.equal(s.field,'data');assert.deepEqual(s.answers,{[ids[0]]:1})});

import {labData} from '../assets/lab-data.js';
test('specialized task IDs are unique and preserve original backup IDs',()=>{const extra=labData.tracks.flatMap(t=>t.tasks.map(x=>x.id));assert.equal(extra.length,20);assert.equal(new Set([...ids,...extra]).size,ids.length+extra.length);const s=normalize({version:1,answers:{[ids[0]]:2,[extra[0]]:1}},[...ids,...extra],stages,fields);assert.equal(s.answers[ids[0]],2);assert.equal(s.answers[extra[0]],1);assert.equal(metrics(all,s.answers).done,1)});
test('learning activities have valid correct answers',()=>{for(const c of labData.cases)assert.ok(c.correct>=0&&c.correct<c.opts.length);for(const q of labData.quizzes)assert.ok(q[3]>=0&&q[3]<q[2].length)});

import {resumeIndex,moduleIndex} from '../assets/model.js';
test('resume uses unanswered tasks, then incomplete tasks, and handles finished profiles',()=>{assert.equal(resumeIndex(modules,{}),0);const a=Object.fromEntries(modules[0].tasks.map(t=>[t.id,0]));assert.equal(resumeIndex(modules,a),1);const b=Object.fromEntries(all.map(t=>[t.id,2]));b[modules[3].tasks[0].id]=1;assert.equal(resumeIndex(modules,b),3);b[modules[3].tasks[0].id]=3;assert.equal(resumeIndex(modules,b),11)});
test('deep links resolve valid module or safely resume',()=>{assert.equal(moduleIndex(modules,{},'module=portfolio'),modules.findIndex(m=>m.id==='portfolio'));assert.equal(moduleIndex(modules,{},'module=unknown'),0);const a=Object.fromEntries(modules[0].tasks.filter(t=>t.core).map(t=>[t.id,2]));assert.equal(resumeIndex(modules,a,true),1);assert.equal(resumeIndex(modules,a,false),0)});

import {education} from '../assets/education-data.js';
import {providerLogo} from '../assets/provider.js';
test('every resource has a provider logo key and an HTTPS source',()=>{for(const r of education.items){assert.ok(r.logo);assert.ok(r.url.startsWith('https://'));assert.ok(providerLogo(r.name,r.url,r.logo).includes('provider-logo'));assert.ok(r.reviewed===null||/^\d{4}-\d{2}-\d{2}$/.test(r.reviewed))}});
test('every general milestone has source guidance',()=>{for(const m of modules)assert.ok(education.tutorials.some(t=>t.module===m.id))});
