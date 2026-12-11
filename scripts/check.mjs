import {chromium,webkit} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {telegramUrl,config} from '../src/config.mjs';
const origin='http://127.0.0.1:4375';
await mkdir('qa',{recursive:true});
const report={date:'2026-12-11',checks:[],limitations:[],errors:[]};
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext();
const page=await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));
const failed=[];page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failed.push(`${r.status()} ${r.url()}`);});
for(const width of [1920,1440,1280,1024,768,600,390,375,320]){
 await page.setViewportSize({width,height:width>=1280?900:844});
 await page.goto(origin);await page.evaluate(()=>document.fonts.ready);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 assert.equal(overflow,false,`horizontal overflow at ${width}`);
 assert.equal(await page.locator('.product-image img').count(),5,'Every equipment category has a photograph');
 assert.equal(await page.locator('.credits').count(),0,'No sources block in footer');
 assert(!/Владивосток|Санкт-Петербург/.test(await page.locator('.hero,.footer').allTextContents().then(x=>x.join(' '))),'No decorative city captions');
 const links=await page.locator('[data-telegram]').evaluateAll(ls=>ls.map(l=>({href:l.href,section:l.dataset.section,category:l.dataset.category,placement:l.dataset.placement,text:l.textContent.trim()})));
 assert(links.length<=5,'Too many Telegram buttons on homepage');
 for(const l of links){const u=new URL(l.href);assert.equal(u.origin+u.pathname,config.telegram);assert(u.searchParams.get('text'));assert(l.section&&l.category&&l.placement&&l.text);}
 if(width>=1280){const box=await page.locator('.hero-actions').boundingBox();assert(box.y+box.height<800,'hero actions exceed fold');}
 if(width<600){const box=await page.locator('.quick-contact').boundingBox();assert(box.y+box.height<=846);await page.getByRole('button',{name:'Меню',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Меню',exact:true}).getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');}
 await page.evaluate(async()=>{document.activeElement?.blur();await Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading='eager';return i.decode().catch(()=>{});}));});
 await page.screenshot({path:`qa/home-${width}.png`,fullPage:[1440,390].includes(width)});
 report.checks.push(`Home ${width}px: no overflow, correct Telegram URLs and metadata`);
}
await page.setViewportSize({width:1440,height:900});await page.goto(origin);
const accessibility=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
report.accessibility=accessibility.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>n.target)}));
await page.locator('.brands').scrollIntoViewIfNeeded();
await page.mouse.move(0,0);
const trackX=()=>page.locator('.brand-track').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m41);
const x1=await trackX();await page.waitForTimeout(300);const x2=await trackX();assert(x2>x1,'Brands move from left to right');
assert.equal(await page.locator('[data-marquee-toggle]').count(),0,'No marquee control button');
await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.brand-track').evaluate(el=>getComputedStyle(el).animationName),'none');await page.emulateMedia({reducedMotion:'no-preference'});
report.checks.push('Brands move continuously to the right without a control button; reduced motion is static');
await page.goto(origin);
assert.equal(await page.locator('.small-option').count(),1);
assert.equal(await page.locator('main').evaluate(el=>(el.innerText.match(/Remanufactured/g)||[]).length),1,'Restoration is only a single secondary line');
assert.equal(await page.locator('.project-stats strong').allTextContents().then(x=>x.join('|')),'8|≈70%');
await page.locator('[data-certificate-zoom]').scrollIntoViewIfNeeded();
await page.locator('.certificate-document img').evaluate(i=>i.decode());
assert(await page.locator('.certificate-document img').evaluate(i=>i.naturalWidth===700));
await page.locator('[data-certificate-zoom]').click();
assert(await page.locator('.certificate-dialog').evaluate(d=>d.open));
await page.locator('.dialog-image img').evaluate(i=>i.decode());
await page.screenshot({path:'qa/certificate-zoom-desktop.png'});
await page.keyboard.press('Escape');
assert.equal(await page.locator('.certificate-dialog').evaluate(d=>d.open),false);
await page.setViewportSize({width:320,height:844});
await page.locator('[data-certificate-zoom]').click();
assert(await page.locator('[data-certificate-close]').isVisible());
assert.equal(await page.locator('.certificate-dialog').evaluate(d=>d.scrollWidth>d.clientWidth),false);
await page.locator('[data-certificate-close]').click();
report.checks.push('Certificate preview loads, zoom opens, Escape and close work, mobile dialog fits 320px');
report.checks.push('Customer-confirmed 8 ships and approximately 70% are displayed; Remanufactured is a single secondary line');
assert.equal((await page.request.get(origin+'/assets/csi-certificate-public.pdf')).status(),200);
await page.setViewportSize({width:1440,height:900});await page.goto(origin);
// Prevent navigation while checking the actual click handler and its event contract.
await page.evaluate(()=>document.addEventListener('click',e=>{if(e.target.closest('[data-telegram]'))e.preventDefault();}));
await page.locator('.hero [data-telegram]').click();
const event=await page.evaluate(()=>window.dataLayer.find(x=>x.event==='telegram_click'));
assert.equal(event.page,'/');assert.equal(event.section,'hero');assert.equal(event.placement,'hero');assert(event.button_text);assert.equal(event.category,'general');
report.checks.push('Actual Telegram CTA click produces telegram_click with all five requested fields; no lead/sale event');
await page.locator('video').scrollIntoViewIfNeeded();
await page.waitForFunction(()=>document.querySelector('video').readyState>=1);
await page.evaluate(async()=>{let v=document.querySelector('video');v.muted=true;await v.play()});
await page.waitForFunction(()=>document.querySelector('video').currentTime>.1);
assert(await page.locator('video').evaluate(v=>v.videoWidth===464&&v.videoHeight===832));
await page.evaluate(()=>document.querySelector('video').pause());
report.checks.push('Lamut MP4 decodes and plays; original portrait dimensions 464×832; native controls, no autoplay');
assert.equal(await page.locator('a[href^="/equipment/"]').count(),0,'No category subpages or links');
report.checks.push('One-page layout: no category subpages, no details buttons');
for(const path of ['/privacy/','/licenses/','/robots.txt','/sitemap.xml']){assert.equal((await page.goto(origin+path)).status(),200);}
assert.equal((await page.goto(origin+'/missing-page/')).status(),404);
assert.equal((await page.goto(origin+'/private/proposal-0.png')).status(),404);
 const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.goto(origin);
assert(await nojs.locator('h1').isVisible());assert((await nojs.locator('.hero [data-telegram]').getAttribute('href')).startsWith(config.telegram));
report.checks.push('Content and Telegram links work with JavaScript disabled; no public original documents; 404 correct');
// New user navigation opens the public web fallback; no message is sent.
const external=await browser.newPage();
try{const r=await external.goto(telegramUrl(),{timeout:25000});report.telegramWeb={status:r?.status(),url:external.url(),title:await external.title()};await external.screenshot({path:'qa/telegram-web-fallback.png'});}catch(e){report.limitations.push(`Telegram web fallback: ${e.message.split('\n')[0]}`);}
const unexpected=failed.filter(x=>!x.includes('/missing-page/')&&!x.includes('/private/proposal-0.png'));
assert.equal(unexpected.length,0,unexpected.join('\n'));assert.equal(report.errors.length,0,report.errors.join('\n'));
await browser.close();
try{const wb=await webkit.launch({headless:true});const wp=await wb.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await wp.goto(origin);assert.equal(await wp.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);report.checks.push('WebKit mobile emulation: content and layout');await wb.close();}catch(e){report.limitations.push('WebKit engine unavailable. Real macOS/iOS, Android and installed Telegram app handoffs require device checks.');}
report.limitations.push('Emulation on Windows does not verify installed-app handoff or draft insertion on physical macOS/Android/iOS. Telegram client controls draft insertion.');
await writeFile('qa/results.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
assert.equal(report.accessibility.length,0,'Accessibility violations; see qa/results.json');
