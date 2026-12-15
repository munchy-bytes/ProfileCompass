import {education} from '../assets/education-data.js';
import {resources} from '../assets/data.js';
import {labData} from '../assets/lab-data.js';
const urls=[...new Set([...education.items.map(x=>x.url),...education.tutorials.map(x=>x.url),...resources.map(x=>x.url),...labData.benefits.map(x=>x[1]),...labData.tracks.map(x=>x.guide)])];
let broken=0,unknown=0;const results=[];
async function check(url){try{let r=await fetch(url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'user-agent':'ProfileCompass-LinkCheck/0.4'}});if(!r.ok){r=await fetch(url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'user-agent':'ProfileCompass-LinkCheck/0.4'}});await r.body?.cancel()}if(r.status===404||r.status===410){broken++;return {url,status:r.status,result:'broken'}}if(!r.ok){unknown++;return {url,status:r.status,result:'manual review'}}return {url,status:r.status,result:'reachable'}}catch(e){unknown++;return {url,result:'manual review',reason:e.message}}}
for(let i=0;i<urls.length;i+=5)results.push(...await Promise.all(urls.slice(i,i+5).map(check)));console.log(JSON.stringify({checked:urls.length,broken,manualReview:unknown,results},null,2));if(broken)process.exitCode=1;
