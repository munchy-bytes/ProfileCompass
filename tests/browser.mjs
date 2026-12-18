import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const base=process.env.PROFILE_URL||'http://127.0.0.1:8000/';
const browser=await chromium.launch({headless:true});
await mkdir('test-results',{recursive:true});
const issues=[],failures=[];
try{
for(const size of [{width:1440,height:900},{width:768,height:1024},{width:390,height:844},{width:320,height:740}]){
 const context=await browser.newContext({viewport:size,colorScheme:'light'});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'#classic');await page.locator('h1').waitFor();
 assert.equal(await page.locator('.top nav a').count(),3);assert.equal(await page.locator('.hero a.btn').count(),1);assert.equal(await page.locator('.memorial-card').count(),1);assert.match(await page.locator('.memorial-card').innerText(),/Ahmad Traboulsi/);
 const profiles=page.locator('.memorial-card .memorial-links a');
 assert.equal(await profiles.count(),6);
 for(const provider of ['LinkedIn','ResearchGate','Google Scholar','ORCID','GitHub','Stack Overflow']){
   assert.equal(await profiles.filter({hasText:provider}).count(),1);
 }
 assert.equal(await page.locator('.memorial-card .memorial-story-button').getAttribute('href'),'/memorial.html');
 assert.equal(await page.locator('#memorial-tribute').evaluate(x=>x.open),false);
 await page.evaluate(()=>localStorage.setItem('profile-compass-v1',JSON.stringify({version:1,stage:'final',field:'data',answers:{'footprint-1':2}})));await page.reload();
 for(const route of ['classic','start','journey?module=footprint','quick?module=footprint','learn','handbook','lab','resources','workspace','builder','evidence','roadmap','graduation','achievements','development-report','report','pathways','pathways?github','pathways?research','templates','benefits','classroom','recruiter','prompts','examples','quiz','challenges','tutorials','mistakes','disciplines','about']){
  await page.goto(base+'#'+route);await page.locator('h1').waitFor();await page.waitForTimeout(100);
  const returnNav=page.locator('#view .page-back-nav');assert.equal(await returnNav.count(),1,'return navigation '+route);assert.equal(await returnNav.isVisible(),true);assert.equal(await returnNav.locator('a[href="#home"]').count(),1);if(route==='builder')assert.equal(await returnNav.locator('.return-parent').getAttribute('href'),'#workspace');if(route==='resources')assert.equal(await returnNav.locator('.return-parent').getAttribute('href'),'#learn');if(route==='tutorials')assert.equal(await returnNav.locator('.return-parent').getAttribute('href'),'#handbook');if(route==='quiz')assert.equal(await returnNav.locator('.return-parent').getAttribute('href'),'#lab');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
  if(overflow)failures.push(size.width+' '+route+' horizontal overflow');
  if(route==='start'){const widths=await page.evaluate(()=>({panel:document.querySelector('.setup').getBoundingClientRect().width,view:document.querySelector('#view').getBoundingClientRect().width}));if(Math.abs(widths.panel-widths.view)>2)failures.push(size.width+' onboarding panel does not fill content width');}if(['classic','workspace','learn'].includes(route)&&size.width>=1000){const heights=await page.locator('.feature-grid>.feature-card').evaluateAll(ns=>ns.map(n=>n.getBoundingClientRect().height));if(Math.max(...heights)-Math.min(...heights)>2)failures.push(route+' inconsistent card heights');}
  if(['classic','start','learn','workspace','builder','evidence','roadmap','resources','graduation','development-report','report','lab','handbook'].includes(route)){
   await page.screenshot({path:'test-results/'+size.width+'-'+route.replace(/[^a-z0-9]/g,'-')+'.png',fullPage:true});
   const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();issues.push({width:size.width,route,violations:a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
  }
 }
 await page.goto(base+'#about');
 const cards=page.locator('.classroom-resource');
 assert.equal(await cards.count(),3);
 await cards.last().locator('a[href="#before-the-interview"]').click();
 const guide=page.locator('#before-the-interview');
 await guide.waitFor({state:'visible'});
 assert.equal(await guide.locator('.interview-item').count(),7);
 assert.equal(await guide.locator('a[download]').getAttribute('href'),'assets/lecture/before-the-interview.png');
 assert.equal(await guide.evaluate(el=>el.nextElementSibling.id),'try');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
 await guide.screenshot({path:'test-results/'+size.width+'-interview.png'});
 await page.goto(base+'#builder');await page.locator('.page-back-nav .return-parent').click();await page.waitForURL('**/#workspace');await page.locator('.page-back-nav a[href="#home"]').click();await page.waitForURL('**/#home');await page.locator('#home-view').waitFor({state:'visible'});
 await page.goto(base+'#handbook');assert.equal(await page.locator('#hand-items details').count(),12);assert.equal(await page.locator('#hand-items small').filter({hasText:'Source: classroom slides'}).count(),0);
 await page.goto(base+'#resources');const all=page.locator('[data-resource-category=""]'),professional=page.locator('[data-resource-category="Professional platforms"]'),learning=page.locator('[data-resource-category="Learning platforms"]'),search=page.locator('#resource-search'),clear=page.locator('[data-resource-clear]');const total=await page.locator('[data-resource]').count();assert.equal(await page.locator('.resource-category-card').count(),12);assert.equal(await page.locator('[data-resource-category="Lebanon communities"] [data-cedar-crown]').count(),1);const iconColors=await page.locator('.resource-category-card .category-card-icon svg').evaluateAll(icons=>icons.map(x=>getComputedStyle(x).stroke));assert.equal(new Set(iconColors).size,4,'category icons have four distinct colors');const linkedInLogo=page.locator('.provider-logo[data-provider="linkedin.com"] img').first();assert.match(await linkedInLogo.getAttribute('src'),/linkedin\.svg\?v=100-color$/);const brandSVG=await page.evaluate(async()=>await (await fetch('assets/provider-logos/linkedin.svg?v=100-color')).text());assert.ok(brandSVG.includes('fill="#0A66C2"'));assert.equal(await page.locator('#resource-category').count(),0);assert.equal(await all.getAttribute('aria-pressed'),'true');assert.equal(await page.locator('[data-resource]:visible').count(),total);await professional.click();assert.equal(await professional.getAttribute('aria-pressed'),'true');assert.equal(await page.locator('[data-resource]:visible').count(),3);await search.fill('GitHub');assert.equal(await page.locator('[data-resource]:visible').count(),1);assert.equal(await professional.locator('[data-category-count]').innerText(),'1');await learning.click();assert.equal(await page.locator('#resource-empty').isVisible(),true);assert.equal(await page.locator('[data-resource]:visible').count(),0);await clear.click();assert.equal(await search.inputValue(),'');assert.equal(await all.getAttribute('aria-pressed'),'true');assert.equal(await page.locator('[data-resource]:visible').count(),total);await professional.click();await professional.click();assert.equal(await all.getAttribute('aria-pressed'),'true');assert.equal(await clear.isDisabled(),true);
 await page.goto(base+'#pathways?github');await page.locator('input[data-advanced]').first().check();assert.equal(await page.locator('select[data-advanced]').count(),0);await page.goto(base+'#journey?module=footprint');assert.equal(await page.locator('input[data-task]').first().isChecked(),true);assert.equal(await page.locator('select[data-task]').count(),0);await page.goto(base+'#builder');await page.locator('#profile-headline').fill('Final-year data student');await page.locator('#profile-bio').fill('Learning SQL through course projects.');await page.reload();assert.equal(await page.locator('#profile-headline').inputValue(),'Final-year data student');
 await page.goto(base+'#evidence');await page.locator('#evidence-title').fill('Dashboard project');await page.locator('#evidence-task').selectOption({index:1});await page.locator('#evidence-note').fill('Documented cleaning decisions');await page.getByRole('button',{name:'Save evidence'}).click();await page.getByRole('heading',{name:'Dashboard project'}).waitFor();
 await page.goto(base+'#roadmap');await page.locator('#action-title').fill('Review CV');await page.locator('#action-due').fill('2026-12-31');await page.getByRole('button',{name:'Save action'}).click();await page.locator('[data-action-status]').selectOption('Completed');assert.match(await page.locator('#action-count').innerText(),/1 \/ 1 complete/);
 await page.goto(base+'#graduation');await page.locator('[data-graduation="goals"]').check();await page.reload();assert.equal(await page.locator('[data-graduation="goals"]').isChecked(),true);assert.equal(await page.locator('select[data-graduation]').count(),0);
 await page.goto(base+'#development-report');assert.match(await page.locator('#development-print').innerText(),/Dashboard project/);assert.match(await page.locator('#development-print').innerText(),/Review CV/);assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('profile-compass-v1')).answers['footprint-1']),2);
 await page.locator('#memorial-tribute-open').click();assert.equal(await page.locator('#memorial-tribute').evaluate(x=>x.open),true);await page.keyboard.press('Escape');assert.equal(await page.locator('#memorial-tribute').evaluate(x=>x.open),false);
 await page.locator('#theme-toggle').click();for(const route of ['classic','workspace','journey?module=footprint','resources']){await page.goto(base+'#'+route);await page.locator('h1').waitFor();await page.waitForTimeout(100);if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))failures.push(size.width+' dark '+route+' horizontal overflow');const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();issues.push({width:size.width,route:'dark '+route,violations:a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});}await page.screenshot({path:'test-results/'+size.width+'-dark-resources.png',fullPage:true});
 if(errors.length)failures.push(...errors.map(e=>size.width+' '+e));await context.close();
}
}finally{await browser.close();const {writeFile}=await import('node:fs/promises');await writeFile('test-results/accessibility.json',JSON.stringify({issues,failures},null,2));console.log(JSON.stringify({issues,failures},null,2))}
if(failures.length)process.exitCode=1;
if(issues.some(x=>x.violations.some(v=>v.impact==='critical'||v.impact==='serious')))process.exitCode=1;
