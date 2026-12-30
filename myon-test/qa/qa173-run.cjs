const {chromium}=require('playwright');
const all=require('./qa173-ledger.json'), part=process.argv[2]||'root', expected=all.filter(x=>x.part===part);
const base='https://admin.wdwave.kr/myon-test/', seen=new Map(), wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});
const c=await b.newContext({viewport:{width:1280,height:900},serviceWorkers:'allow',permissions:['clipboard-read','clipboard-write']});
await c.addInitScript(()=>{try{Object.defineProperty(navigator,'serviceWorker',{get:()=>undefined,configurable:true})}catch{}});
const blocked=[]; await c.route('**/*',r=>{const u=new URL(r.request().url()),m=r.request().method();if(u.origin==='https://admin.wdwave.kr'&&u.pathname.startsWith('/myon-test/')&&['GET','HEAD'].includes(m))return r.continue();blocked.push({origin:u.origin,method:m});return r.abort()});
const p=await c.newPage();p.setDefaultTimeout(6500);p.on('dialog',d=>d.type()==='confirm'?d.accept():d.dismiss());let errors=[],missing=[];
p.on('pageerror',e=>errors.push(String(e.message).slice(0,180)));p.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)missing.push(new URL(r.url()).pathname+':'+r.status())});
async function open(path=''){const r=await p.goto(base+path,{waitUntil:'domcontentloaded',timeout:25000});if(r&&r.status()>=400)throw Error('HTTP '+r.status());await wait(400)}
async function click(s){await p.locator(s).filter({visible:true}).first().click();await wait(150)}
function log(id,status,info={}){if(typeof info==='string')info={detail:info}; const r={id,device:'PC Chromium',...info,status};seen.set(id,r);console.log('MYON173 '+JSON.stringify(r))}
async function check(id,f){errors=[];missing=[];try{const a=await f()||{};await wait(120);log(id,errors.length||missing.length?'FAIL':a.status||'PASS',{...a, status:undefined, errors:[...errors], missing:[...missing]});}catch(e){log(id,'FAIL',{detail:String(e.message).slice(0,280),errors:[...errors],missing:[...missing]})}}
try{await require('./qa173-'+part+'.cjs')({page:p,base,open,check,click,log,blocked,expected})}catch(e){console.log('MODULE ERROR '+String(e.stack).slice(0,500))}
for(const {id} of expected)if(!seen.has(id))log(id,'UNTESTED',{detail:'테스트 중단 또는 해당 ID 실행 없음'});
console.log('MYON173_SUMMARY '+JSON.stringify({part,expected:expected.length,reported:seen.size,blockedRequests:blocked.length}));await b.close()
})().catch(e=>{console.error(e);process.exitCode=1});
