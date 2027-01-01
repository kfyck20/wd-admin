const path=require('path'),fs=require('fs'),http=require('http');const {chromium}=require('playwright');
const root=path.resolve(process.argv[2]||process.env.QA_ROOT||path.join(__dirname,'../..')),out=process.env.RUNNER_TEMP||__dirname,port=Number(process.env.QA_PORT||8879);const base='http://127.0.0.1:'+port;const prefix='/myon-test/rooms/sales/';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png'};
const allowed=['/myon-test/rooms/sales/','/myon-test/font/','/myon-test/rooms/grace-member/font/pt/','/myon-test/rooms/grace-member/art/','/myon-test/thumbs/now/'];
const server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,base).pathname);if(!allowed.some(p=>pathname.startsWith(p))){res.writeHead(403).end();return}let f=path.resolve(root,'.'+pathname);if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return}if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404).end();return}const real=fs.realpathSync(f);if(!allowed.some(a=>real.startsWith(fs.realpathSync(root)+a))){res.writeHead(403).end();return}f=real;res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
const report={scope:'Copied TEST commit local Chromium browser only, NOT remote actual live domain, NOT physical phone',root,port,profiles:[],blockedExternal:[],missingLocal:[],errors:[]};
(async()=>{let browser;try{
 await new Promise((r,j)=>{server.once('error',j);server.listen(port,'127.0.0.1',r)});
 const browserPath=process.env.CHROMIUM_BIN||chromium.executablePath();report.chromiumPath=browserPath;if(!fs.existsSync(browserPath))throw Error('Chromium executable missing: '+browserPath+' (set CHROMIUM_BIN to an installed real binary; no automatic download)');
 browser=await chromium.launch({headless:true,executablePath:browserPath,args:['--no-sandbox','--disable-background-networking','--disable-sync','--disable-default-apps','--no-first-run','--disable-component-update','--disable-features=MediaRouter','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost, EXCLUDE 127.0.0.1']});
 for(const p of [{id:'desktop',width:1440,height:900},{id:'phone',width:390,height:844,mobile:true},{id:'small-phone',width:320,height:568,mobile:true},{id:'compact-phone',width:360,height:640,mobile:true}]){
 const row={id:p.id,viewport:[p.width,p.height],checks:[],measurements:[]};report.profiles.push(row);
 const ctx=await browser.newContext({viewport:{width:p.width,height:p.height},deviceScaleFactor:1,isMobile:!!p.mobile,hasTouch:!!p.mobile,reducedMotion:'reduce',serviceWorkers:'block'});await ctx.route('**/*',route=>{if(route.request().url().startsWith(base+'/'))return route.continue();report.blockedExternal.push(route.request().url());return route.abort()});
 const pg=await ctx.newPage();pg.setDefaultTimeout(6000);pg.on('pageerror',e=>report.errors.push({profile:p.id,error:String(e)}));pg.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)report.missingLocal.push({profile:p.id,url:r.url(),status:r.status()})});
 const test=async(name,fn)=>{try{let note=await fn();row.checks.push({name,status:'PASS',note})}catch(e){row.checks.push({name,status:'FAIL',note:String(e)})}};const ok=(cond,msg)=>{if(!cond)throw Error(msg)};
 const m=async(sel)=>pg.locator(sel).evaluate(el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el),v={x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight,overflowY:cs.overflowY,innerWidth,innerHeight};const x=Math.max(0,Math.min(innerWidth-1,r.x+r.width/2)),y=Math.max(0,Math.min(innerHeight-1,r.y+r.height/2));const at=document.elementFromPoint(x,y);v.hit=!!at&&(el===at||el.contains(at));return v});
 await pg.goto(base+prefix+'index.html',{waitUntil:'domcontentloaded'});
 await test('single host and two model buttons',async()=>{ok(await pg.locator('button.host').count()===1,'host count');ok(await pg.locator('button.model').count()===2,'model count');ok(await pg.locator('a.story-entry').count()===0,'duplicate guide link');return await m('.host')});
 await test('host visible and clickable',async()=>{await pg.locator('.host').click();ok(await pg.locator('dialog.guide').isVisible(),'dialog failed');return await m('dialog.guide')});
 if(await pg.locator('dialog.guide').isVisible()){
 const d=pg.locator('dialog.guide');
 await test('dialog accessibility name and keyboard focus',async()=>{ok((await d.getAttribute('aria-label')).includes('분양'),'missing aria label');ok(await d.locator('.next').evaluate(e=>e===document.activeElement),'focus not next');return await m('.guide .next')});
 for(const who of ['group','pastor','owner']){
 await test('target switch '+who,async()=>{await d.locator('[data-v="'+who+'"]').click();ok(await d.locator('[data-v="'+who+'"]').getAttribute('aria-pressed')==='true','selected not reflected');for(let k=0;k<7&&(await d.locator('.count').innerText()).replace(/\s/g,'')!=='1/8';k++)await d.locator('.prev').click();ok((await d.locator('.count').innerText()).replace(/\s/g,'')==='1/8','target reset')});
 for(let i=1;i<=8;i++){
 await test(who+' page '+i,async()=>{ok((await d.locator('.count').innerText()).replace(/\s/g,'')===i+'/8','count mismatch');ok(await d.locator('.say h2').innerText(),'no title');let footer=await m('.guide footer'),next=await m('.guide .next'),say=await m('.guide .say'),art=await m('.guide .art');row.measurements.push({who,i,footer,next,say,art});
 ok(next.w>=44&&next.h>=44,'next touch size');ok(next.x>=0&&next.right<=p.width+1&&next.y>=0&&next.bottom<=p.height+1&&next.hit,'next unreachable');
 if(i===5||i===6){const links=d.locator('.say .src a');ok(await links.count()===(i===5?1:3),'unexpected source link count');for(const a of await links.all()){await a.scrollIntoViewIfNeeded();const ar=await a.evaluate(el=>{const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const at=document.elementFromPoint(x,y);return {href:el.href,w:r.width,h:r.height,y:r.y,b:r.bottom,hit:!!at&&(at===el||el.contains(at))}});ok(ar.hit&&ar.y>=0&&ar.b<=p.height+1,'source link not visible/clickable after scroll '+JSON.stringify(ar));ok(ar.h>=44,'source target too small');ok(/^https:\/\/(supabase\.com|support\.google\.com)\//.test(ar.href),'unexpected outbound link');}
 }
 });
 if(i<8)await test(who+' advance '+i+'→'+(i+1),async()=>{await d.locator('.next').click();ok((await d.locator('.count').innerText()).replace(/\s/g,'')===(i+1)+'/8','next count mismatch')});
 }
 }
 await test('final button closes guide and returns focus',async()=>{await d.locator('.next').click();ok(await d.count()===0,'dialog did not close');ok(await pg.locator('.host').evaluate(e=>e===document.activeElement),'focus not restored')});
 await test('keyboard right/left/escape',async()=>{await pg.locator('.host').click();await pg.keyboard.press('ArrowRight');ok((await pg.locator('.guide .count').innerText()).replace(/\s/g,'')==='2/8','right');await pg.keyboard.press('ArrowLeft');ok((await pg.locator('.guide .count').innerText()).replace(/\s/g,'')==='1/8','left');await pg.keyboard.press('Escape');ok(await pg.locator('dialog.guide').count()===0,'escape')});
 }
 if(p.mobile)await test('real Chromium mobile touch input: horizontal/diagonal/cancel/tap/scroll',async()=>{
  let cdp;const d=pg.locator('dialog.guide'),count=()=>d.locator('.count').innerText().then(x=>x.replace(/\s/g,''));
  try{
   if(await d.isVisible())await pg.keyboard.press('Escape');
   await pg.locator('.host').tap();
   const art=await d.locator('.art').boundingBox();ok(art&&art.width>145&&art.height>65,'art area too small for gesture');
   const x=art.x+art.width*.75,y=art.y+Math.min(art.height*.35,70);
   cdp=await ctx.newCDPSession(pg);
   const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y])=>({x,y,id:1}))});
   const swipe=async(x0,y0,dx,dy)=>{await touch('touchStart',[[x0,y0]]);for(let n=1;n<=5;n++){await touch('touchMove',[[x0+dx*n/5,y0+dy*n/5]]);await pg.waitForTimeout(25)}await touch('touchEnd',[]);await pg.waitForTimeout(150)};
   ok(await count()==='1/8','start page');await swipe(x,y,-95,0);ok(await count()==='2/8','horizontal swipe next');
   await swipe(x,y,-70,75);ok(await count()==='2/8','diagonal should not change page');
   await touch('touchStart',[[x,y]]);await touch('touchMove',[[x-20,y+5]]);await touch('touchCancel',[]);ok(await count()==='2/8','cancel changed page');
   await d.locator('.next').tap();ok(await count()==='3/8','tap next must advance once');
   await d.locator('.prev').tap();ok(await count()==='2/8','tap previous must advance once');
   for(let n=0;n<3;n++)await d.locator('.next').tap();ok(await count()==='5/8','cost page');
   const say=d.locator('.say'),info=await say.evaluate(e=>({scrollHeight:e.scrollHeight,clientHeight:e.clientHeight,top:e.scrollTop}));
   if(info.scrollHeight>info.clientHeight+5&&info.clientHeight>45){
    const box=await say.boundingBox(),sx=box.x+box.width*.5,sy=box.y+box.height-10,dy=-Math.min(box.height-20,105);
    await swipe(sx,sy,-Math.min(box.width*.12,35),dy);
    ok(await count()==='5/8','native vertical scroll changed page');
    ok(await say.evaluate(e=>e.scrollTop)>info.top,'scrollable text did not scroll');
   }else row.checks.push({name:'native text scroll',status:'N/A',note:'No usable overflow at this viewport'});
  }finally{if(cdp)await cdp.detach();if(await d.isVisible())await pg.keyboard.press('Escape')}
 });
 if(await pg.locator('dialog.guide').isVisible())await pg.keyboard.press('Escape');
 for(const k of ['grace','church'])await test(k+' model card opens/closes',async()=>{await pg.locator('[data-k="'+k+'"]').click();ok(await pg.locator('#card').isVisible(),'card did not open');await pg.locator('#card .x').click();ok(!await pg.locator('#card').isVisible(),'card did not close')});
 await test('manager local synthetic rest memo',async()=>{await pg.goto(base+prefix+'manage.html');await pg.evaluate(()=>localStorage.setItem('MYON:SALES:BOOK:v1',JSON.stringify({grace:[{id:'first',name:'가상 공동체',on:'2026-12-30',ver:'2026-12-30',rest:true}]})));await pg.reload();await pg.locator('[data-k=grace]').click();ok((await pg.locator('#card').innerText()).includes('쉬는 중(메모)'),'legacy rest memo absent');await pg.locator('[data-d=use-note]').click();ok(await pg.evaluate(()=>JSON.parse(localStorage.getItem('MYON:SALES:BOOK:v1')).grace[0].rest)===false,'resume not saved');await pg.locator('#toast button').click();ok(await pg.evaluate(()=>JSON.parse(localStorage.getItem('MYON:SALES:BOOK:v1')).grace[0].rest)===true,'undo not saved');});
 await ctx.close();
 }
 }catch(e){report.fatal=String(e)}finally{if(browser)await browser.close();server.close();fs.writeFileSync(path.join(out,'review.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({fatal:report.fatal,profiles:report.profiles.map(x=>({id:x.id,viewport:x.viewport,checks:x.checks.map(y=>({name:y.name,status:y.status})),pass:x.checks.filter(y=>y.status==='PASS').length,fail:x.checks.filter(y=>y.status==='FAIL').map(y=>({name:y.name,note:y.note}))})),missingLocal:report.missingLocal,errors:report.errors,blockedExternal:report.blockedExternal.length},null,2));if(report.fatal||report.missingLocal.length||report.errors.length||report.profiles.some(x=>x.checks.some(y=>y.status==='FAIL'))||report.profiles.length!==4)process.exitCode=1}})();
