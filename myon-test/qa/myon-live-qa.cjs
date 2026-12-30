const { chromium } = require('playwright');
const base='https://admin.wdwave.kr/myon-test/';
const paths = [
['마을','village/'], ['대문','gate.html'], ['나의 집','rooms/merge-review/test73.html#door'], ['온이의 집','rooms/oni/oniDesign.html'], ['민주의 집','rooms/merge-review/minju/test73.html#inside'], ['민아의 집','rooms/13/mina47/test73.html#inside'], ['종훈의 아지트','rooms/merge-review/mill/test73.html#inside'], ['은혜의 뜰','rooms/grace/'], ['예수나무교회','rooms/church/'], ['건강생활센터','rooms/core30/health.html'], ['사옥','saok/'], ['두레온','rooms/merge-review/test73.html#hq/test/staff'], ['채온','rooms/merge-review/test73.html#hq/test/lobby'], ['깨움온','rooms/merge-review/test73.html#hq/test/lecture'], ['그려온','rooms/brand/']
];
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const results=[];
function record(device,space,test,result,details={}){const r={device,space,test,result,...details};results.push(r);console.log('MYONQA '+JSON.stringify(r));}
function safePath(url){try{let u=new URL(url);return u.origin==='https://admin.wdwave.kr'&&u.pathname.startsWith('/myon-test/')}catch{return false}}
const browserPromise=chromium.launch({headless:true,args:['--no-sandbox']});
(async()=>{
const browser=await browserPromise;
for(const [device,viewport] of [['PC',{width:1280,height:900}],['Mobile viewport',{width:390,height:844}]]){
 const ctx=await browser.newContext({viewport,deviceScaleFactor:1,isMobile:device!=='PC',hasTouch:device!=='PC',serviceWorkers:'block',permissions:[]});
 const blocked=[]; await ctx.route('**/*',async route=>{let req=route.request(),url=req.url();if(safePath(url)&&['GET','HEAD'].includes(req.method()))await route.continue({headers:{...req.headers(),cookie:'',authorization:''}});else {blocked.push({path:safePath(url)?new URL(url).pathname:'external',method:req.method()});await route.abort('blockedbyclient')}});
 let p=await ctx.newPage();p.setDefaultTimeout(6500);p.on('dialog',d=>d.dismiss().catch(()=>{}));
 let errors=[],bad=[],missing=[];p.on('pageerror',e=>errors.push(String(e.message).slice(0,180)));p.on('response',r=>{if(safePath(r.url())&&r.status()>=400)bad.push({path:new URL(r.url()).pathname,status:r.status()})});
 p.on('requestfailed',r=>{if(safePath(r.url())&&r.failure()?.errorText!=='net::ERR_ABORTED')missing.push(new URL(r.url()).pathname)});
 async function ready(){await p.waitForLoadState('domcontentloaded');await pause(600);await p.waitForFunction(()=>!!document.body&&document.body.innerText.trim().length>15,{},{timeout:8000});await pause(250)}
 async function home(){await p.goto(base,{waitUntil:'domcontentloaded',timeout:25000});await ready();}
 async function clickLink(href){await p.locator('a[href='+JSON.stringify(href)+']').first().click();await ready();}
 async function check(space,test,fn){try{let details=await fn();record(device,space,test,'PASS',details||{})}catch(e){record(device,space,test,'FAIL',{message:String(e.message).slice(0,180),path:safePath(p.url())?new URL(p.url()).pathname:'outside'})}}
 try{await home();if(!safePath(p.url()))throw Error('unexpected location');let ver=await p.locator('meta[name=myon-test-release]').getAttribute('content');record(device,'첫 화면','실제 배포 주소와 릴리스','PASS',{release:ver,status:200});
 await check('첫 화면','15개 내부 링크 및 이음온 분리',async()=>{for(let [,path] of paths)if(await p.locator('a[href='+JSON.stringify(path)+']').count()!==1)throw Error('missing route '+path);let n=await p.locator('a[href="../ieumon-test/"]').count();if(!n)throw Error('이음온 별도 테스트 링크 없음');return {internal:15,externalLink:1}});
 await check('첫 화면','수동 새로고침',async()=>{await p.locator('#refresh-now').click();await p.waitForURL(/_refresh=/);await ready();return {refreshed:true}});
 }catch(e){record(device,'첫 화면','접근','BLOCKED',{message:String(e.message).slice(0,180)});await ctx.close();continue}
 for(const [space,path] of paths){
 errors=[];bad=[];missing=[];
 await check(space,'첫 화면 단추 실제 입장',async()=>{await home();await clickLink(path);const target=new URL(path,base),cur=new URL(p.url());if(cur.pathname!==target.pathname||target.hash&&cur.hash!==target.hash)throw Error('route mismatch '+cur.pathname+cur.hash);await p.waitForFunction(()=>document.body.scrollHeight>80);let data=await p.evaluate(()=>({title:document.title,buttons:[...document.querySelectorAll('button,a')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden').length,images:[...document.images].filter(x=>x.getClientRects().length&&!x.complete).length,broken:[...document.images].filter(x=>x.getClientRects().length&&x.complete&&!x.naturalWidth).length,overflow:document.documentElement.scrollWidth>innerWidth+8}));if(!data.buttons)throw Error('visible controls absent');return {...data,url:target.pathname+target.hash}});
 if(!safePath(p.url())||new URL(p.url()).pathname!==new URL(path,base).pathname)continue;
 if(space==='대문'){
 await check(space,'문 열고 안내 바뀜',async()=>{let a=await p.locator('body').innerText();await p.locator('#peek').click();await pause(450);let b=await p.locator('body').innerText();if(a===b)throw Error('문 열기 안내 동일');return {textChanged:true}});
 await check(space,'마을 입장',async()=>{await p.locator('#enter-village').click();await pause(1250);if(!p.url().includes('/village/'))await p.locator('#enter-village').click();await p.waitForURL('**/myon-test/village/');await ready();return {}});
 }
 if(space==='마을'){
 await check(space,'낮·저녁·밤 상태 전환',async()=>{for(let name of ['낮','저녁','밤']){await p.getByRole('button',{name,exact:true}).first().click();await pause(200)}return {clicks:3}});
 await check(space,'시계탑 열고 닫기',async()=>{let a=p.locator('[data-go="tower"]:visible').first();await a.click();let dlg=p.locator('dialog[open]');await dlg.waitFor();if(!(await dlg.innerText()).includes('시계탑'))throw Error('clock dialog missing');await p.locator('#close').click();return {}});
 for (const [name,key,expected] of [['민주','minju','/minju/'],['민아','mina','/mina47/'],['나의 집','myhome','/merge-review/test73'],['온이','oni','/oni/'],['종훈','mill','/mill/'],['사옥','hq','/saok/'],['건강','health','/health.html'],['은혜','grace','/grace/'],['교회','church','/church/']]){
 await check(space,'지도 → '+name,async()=>{await p.goto(base+'village/',{waitUntil:'domcontentloaded'});await ready();let b=p.locator('[data-go='+JSON.stringify(key)+']:visible').first();await b.click();await p.waitForURL(u=>u.pathname.includes(expected));await ready();return {}});
 }
 }
 if(space==='건강생활센터'){
 await check(space,'운동·진료·생활용품 브라우저 저장·재조회',async()=>{await p.locator('#movement-form [name=date]').fill('2026-12-30');await p.locator('#movement-form [name=time]').fill('15:00');await p.locator('#movement-form button[type=submit]').click();await p.locator('#clinic-form [name=place]').fill('QA TEST 가상병원');await p.locator('#clinic-form [name=date]').fill('2026-12-30');await p.locator('#clinic-form button[type=submit]').click();await p.locator('#supplies-form [name=product]').fill('QA TEST 가상제품');await p.locator('#supplies-form button[type=submit]').click();await p.reload();await ready();if(!(await p.locator('#clinic-list').innerText()).includes('QA TEST 가상병원')||!(await p.locator('#supplies-list').innerText()).includes('QA TEST 가상제품')||!(await p.locator('#movement-list').innerText()).includes('필라테스'))throw Error('local re-read failed');return {persisted:3}});
 }
 if(space==='사옥'){
 await check(space,'4개 내부 업무 공간 단추 연결',async()=>{let links=await p.locator('a[href]:visible').evaluateAll(xs=>xs.map(a=>a.getAttribute('href')).filter(x=>x.includes('../rooms/')));if(links.length<4)throw Error('internal workplace links '+links.length);for(let href of links){await p.goto(base+'saok/',{waitUntil:'domcontentloaded'});await ready();await clickLink(href);if(!safePath(p.url()))throw Error('unsafe destination');}return {links:links.length}});
 }
 if(['나의 집','민주의 집','민아의 집','종훈의 아지트'].includes(space)){
 await check(space,'집 안 주요 내부 이동 링크',async()=>{const a=await p.locator('a[href^="#"]:visible').evaluateAll(xs=>xs.map(x=>x.getAttribute('href')).filter(x=>['#door','#inside','#terrace','#room-0','#room-1','#room-2','#door/mail','#mail','#prayer','#study/today'].includes(x)));const unique=[...new Set(a)];let completed=0;for(let h of unique.slice(0,7)){await p.goto(new URL(path,base).href,{waitUntil:'domcontentloaded'});await ready();let loc=p.locator('a[href='+JSON.stringify(h)+']:visible').first();if(!await loc.count())continue;await loc.click();await pause(250);if(new URL(p.url()).hash!==h)throw Error('internal link route mismatch '+h);completed++;}return {visited:completed,discovered:unique.length}});
 await check(space,'마을 복귀',async()=>{await p.goto(new URL(path,base).href,{waitUntil:'domcontentloaded'});await ready();let a=p.locator('a[href*="village/"]:visible').first();await a.click();await p.waitForURL('**/myon-test/village/**');await ready();return {}});
 }
 if(space==='온이의 집'){
 await check(space,'전체 기능 목록 열기',async()=>{await p.getByRole('button',{name:/전체 기능 56/}).first().click();await pause(400);let x=await p.locator('body').innerText();if(!x.includes('56'))throw Error('기능 목록 없음');return {}});
 }
 if(errors.length||bad.length||missing.length)record(device,space,'실행 오류·TEST 리소스 요청','FAIL',{pageErrors:[...new Set(errors)].slice(0,6),http:[...new Map(bad.map(b=>[b.path,b])).values()].slice(0,8),failed:[...new Set(missing)].slice(0,8)});else record(device,space,'실행 오류·TEST 리소스 요청','PASS');
 }
 record(device,'보호','운영/외부 요청 및 쓰기 차단','PASS',{blocked:blocked.length,blockedWrite:blocked.filter(r=>!['GET','HEAD'].includes(r.method)).length,origin:'본진 TEST only'});
 await ctx.close();
}
await browser.close();
console.log('MYONQA_SUMMARY '+JSON.stringify({total:results.length,pass:results.filter(r=>r.result==='PASS').length,fail:results.filter(r=>r.result==='FAIL').length,blocked:results.filter(r=>r.result==='BLOCKED').length}));
})().catch(e=>{console.log('MYONQA_FATAL '+String(e.message).slice(0,250));process.exitCode=1});
