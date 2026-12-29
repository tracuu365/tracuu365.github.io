const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base='http://127.0.0.1:8765/';
(async()=>{
 fs.mkdirSync('portal-screenshots',{recursive:true});
 const browser=await chromium.launch();
 try{
 for(const width of [360,1280]){
 const context=await browser.newContext({viewport:{width,height:width===360?800:900},reducedMotion:'reduce'});
 const page=await context.newPage();const errors=[],failed=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)failed.push(r.url()+' '+r.status())});
 for(const path of ['','tin-hoc.html','ai-hoc.html','van-hoa.html','word-course.html','word-bai-01.html','word-bai-02.html','word-bai-03.html','word-bai-04.html','word-bai-05.html']){
 const response=await page.goto(base+path);assert(response.ok(),path);
 await page.locator('h1').waitFor();
 if(/^word-bai-0[2-5]\.html$/.test(path)){
  const figures=page.locator('figure.wl-screenshot');
  const assetDir='assets/word/bai-'+path.slice(9,11)+'/';
  assert(await figures.count(),'Lesson has screenshot figures: '+path);
  for(const figure of await figures.all()){
   const image=figure.locator('img');
   const source=await image.getAttribute('src');
   assert(source.startsWith(assetDir)&&source.endsWith('.webp'),'Local WebP: '+source);
   assert((await image.getAttribute('alt')).trim(),'Image description: '+source);
   assert.equal(await image.getAttribute('loading'),'lazy');
   assert.equal(await figure.locator('.wl-image-link').getAttribute('href'),source);
   assert.equal(await figure.locator('figcaption .wl-image-enlarge').getAttribute('href'),source);
   const credit=figure.locator('.wl-image-credit');
   const creditText=credit.locator('.wl-image-extra');
   assert(!(await creditText.isVisible()),'Credits start collapsed: '+source);
   await credit.locator('summary').click();
   assert(await creditText.getByRole('link').first().isVisible(),'Credits open: '+source);
   const microsoftTerms=creditText.locator('a[href="https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions"]');
   if(await microsoftTerms.count()){
    assert((await creditText.innerText()).includes('Used with permission from Microsoft.'),'Microsoft permission notice: '+source);
   }
   await credit.locator('summary').click();
   assert(!(await creditText.isVisible()),'Credits close: '+source);
   await image.scrollIntoViewIfNeeded();
   await image.evaluate(element=>element.decode());
   assert(await image.evaluate(element=>element.naturalWidth===+element.getAttribute('width')&&element.naturalHeight===+element.getAttribute('height')),'Intrinsic dimensions: '+source);
  }
  await page.locator('.wl-solution summary').click();assert(await page.locator('.wl-solution ol').isVisible());await page.locator('.wl-solution summary').click();
  await page.evaluate(()=>scrollTo(0,0));
 }
 if(path==='word-bai-01.html'){
  const images=page.locator('.wl-screenshot img');assert.equal(await images.count(),6,'Six annotated images');
  for(const img of await images.all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());assert(await img.evaluate(e=>e.naturalWidth>0&&e.naturalHeight>0),'Image did not load');}
  await page.evaluate(()=>scrollTo(0,0));
  assert(await page.locator('.wl-interface-list > li').count()===10,'Interface numbering');
 }
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow '+path+' '+width);
 assert(await page.locator('header a[href="./"]').count(),'Home link '+path);
 const hrefs=await page.locator('a[href],link[href],script[src],img[src]').evaluateAll(es=>[...new Set(es.map(e=>e.getAttribute('href')||e.getAttribute('src')).filter(Boolean))]);
 for(const href of hrefs){if(/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(href))continue;const u=new URL(href,base+path);if(u.origin!==new URL(base).origin)continue;const local=decodeURIComponent(u.pathname.slice(1));assert(fs.existsSync(local.endsWith('/')||!local?local+'index.html':local),'Missing '+href+' in '+path)}
 if(!path){
 assert.equal(await page.locator('.portal-grid .portal-card').count(),4);
 assert(await page.evaluate(()=>document.querySelector('.portal-primary .portal-card').getBoundingClientRect().top<innerHeight),'First category not visible');
 assert(await page.evaluate(()=>document.querySelector('#search-panel').getBoundingClientRect().bottom<=document.querySelector('.portal-grid').getBoundingClientRect().top),'Search must precede categories');
 assert(await page.evaluate(()=>document.querySelector('main').firstElementChild.matches('.portal-search')&&document.querySelector('#search-panel').getBoundingClientRect().bottom<=document.querySelector('.hero').getBoundingClientRect().top),'Search must precede introduction');
 assert(await page.evaluate(()=>document.querySelector('#query').getBoundingClientRect().top<160),'Search input too far down the page');
 assert(await page.evaluate(()=>document.querySelector('#search-panel').getBoundingClientRect().height<=95),'Idle search is too tall');
 assert(!(await page.locator('#portalSearchTools').isVisible()));assert(!(await page.locator('#status').isVisible()));assert(!(await page.locator('#clear').isVisible()));
 assert.equal(await page.locator('#search').innerText(),'Hỏi đáp nhanh');
 assert(await page.locator('#search').evaluate(e=>{const r=document.createRange();r.selectNodeContents(e);const text=r.getBoundingClientRect(),box=e.getBoundingClientRect();return text.left>=box.left&&text.right<=box.right&&text.top>=box.top&&text.bottom<=box.bottom&&getComputedStyle(e).whiteSpace==='nowrap'}),'Search label clipped or wrapped');
 await page.evaluate(()=>scrollTo(0,0));
 if(width===1280){const positions=await page.locator('.portal-grid .portal-card .feature-heading h3').evaluateAll(es=>es.map(e=>({text:e.textContent,bottom:e.getBoundingClientRect().bottom})));assert(positions.every(e=>e.bottom<=900),'Desktop main category headings below fold: '+JSON.stringify(positions));}
 await page.locator('#home-lunar-today').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.getElementById('home-lunar-today').textContent.includes('Hôm nay'));await page.evaluate(()=>scrollTo(0,0));
 }
 await page.screenshot({path:'portal-screenshots/'+(path.replace('.html','')||'home')+'-'+width+'.png',animations:'disabled'});
 }
 await page.goto(base);await page.locator('header a[href="#search-panel"]').click();await page.locator('#query').fill('vlokup');await page.locator('#hits a[href="excel-tra-cuu-du-lieu-bang-vlookup.html"]').first().waitFor();assert(!(await page.locator('#browseHome').isVisible()));assert(await page.locator('#portalSearchTools').isVisible());await page.locator('.portal-options summary').click();assert(await page.locator('#domain').isVisible());assert(await page.locator('#quickSearch button').first().isVisible());await page.locator('#clear').click();assert(await page.locator('#browseHome').isVisible());assert(!(await page.locator('#portalSearchTools').isVisible()));assert(!(await page.locator('#status').isVisible()));
 await page.goto(base+'excel-tra-cuu-du-lieu-bang-vlookup.html');
 assert(await page.locator('#liveValue').textContent().then(t=>t.replace(/[^0-9]/g,'').includes('195000')));
 await page.locator('[data-preset="space"]').click();assert((await page.locator('#liveValue').textContent()).includes('#N/A'));
 await page.locator('[data-preset="ref"]').click();assert((await page.locator('#liveValue').textContent()).includes('#REF!'));
 await page.locator('#resetBtn').click();assert(await page.locator('#liveValue').textContent().then(t=>t.replace(/[^0-9]/g,'').includes('195000')));
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'VLOOKUP overflow');
 assert.equal(errors.length,0,errors.join('; '));assert.equal(failed.length,0,failed.join('; '));
 console.log('Portal: '+width+'px, 6 pages, internal resources, search and clear passed');await context.close();
 }

 // Analytics consent regression: intercepted production hostname, no real Google requests.
 const analytics=await browser.newContext();
 try{
  const requests=[];
  await analytics.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.hostname==='tracuu365.github.io'){
    if(u.pathname==='/theme.js')return route.fulfill({contentType:'application/javascript',body:fs.readFileSync('theme.js','utf8')});
    return route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Consent test</title><script defer src="/theme.js"></script></head><body><main>Test</main><footer></footer></body></html>'});
   }
   if(u.hostname==='www.googletagmanager.com')requests.push(u.href);
   return route.fulfill({status:200,body:''});
  });
  const page=await analytics.newPage(), url='https://tracuu365.github.io/test.html?q=private-example#private-fragment';
  const options=page.getByRole('button',{name:'Tùy chọn thống kê truy cập'});
  const consent=page.getByRole('region',{name:'Tùy chọn thống kê'});
  await page.goto(url);await options.waitFor();
  assert(await consent.isVisible(),'Consent prompt missing');
  assert.equal(requests.length,0,'Analytics loaded before consent');
  await page.getByRole('button',{name:'Từ chối',exact:true}).click();
  await page.reload();await options.waitFor();
  assert(!(await consent.isVisible()),'Refusal not remembered');
  assert.equal(requests.length,0,'Analytics loaded after refusal');
  await options.click();
  const loaded=page.waitForRequest(r=>r.url().startsWith('https://www.googletagmanager.com/gtag/js?'));
  await page.getByRole('button',{name:'Đồng ý',exact:true}).click();await loaded;
  const calls=await page.evaluate(()=>window.dataLayer.map(a=>Array.from(a)));
  const config=calls.find(a=>a[0]==='config'), views=calls.filter(a=>a[0]==='event'&&a[1]==='page_view');
  assert.equal(config[1],'G-XY26ETXM55');
  assert.equal(config[2].send_page_view,false);
  assert.equal(config[2].allow_google_signals,false);
  assert.equal(config[2].allow_ad_personalization_signals,false);
  assert.equal(views.length,1);
  assert.equal(views[0][2].page_location,'https://tracuu365.github.io/test.html');
  assert.equal(views[0][2].page_referrer,'');
  assert(!JSON.stringify(calls).includes('private-example'));
  assert(!JSON.stringify(calls).includes('private-fragment'));
  await options.click();
  const reload=page.waitForEvent('load');
  await page.getByRole('button',{name:'Từ chối',exact:true}).click();await reload;await options.waitFor();
  assert.equal(requests.length,1,'Analytics reloaded after withdrawal');
  assert.equal(await page.evaluate(()=>localStorage.getItem('tc-analytics-consent-v1')),'no');
  console.log('Analytics consent: default off, refusal, opt-in, sanitized page_view and withdrawal passed (mocked network)');
 }finally{await analytics.close()}
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
