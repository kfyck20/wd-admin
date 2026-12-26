/* 고객 자료를 읽고, 저장을 켠 판(write:1)에서만 저장하는 연결. 이 파일이 가장 먼저 돌고, 바깥으로 나가는 길은 여기 하나뿐이다.
   로그인: 본진(admin.wdwave.kr)에 로그인되어 있으면 그 로그인으로 보험 자료 서버의 대표님 세션을 받는다(설계사허브 테스트와 같은 길).
   Google: 허브와 같은 앱 번호로, 읽기 권한 세 가지만 받는다. 쓰기 권한이 섞여 오면 버린다.
   읽는 자리와 저장하는 자리는 설계사허브 TEST와 같다(대표님 2026-12-26). 고객, 계약, 상담, 설계의뢰는 원본과 TEST를 합친 보기(_read)로 읽고, 저장은 wd_test_ 표에만 한다.
   원본(wd_partners_)에는 쓰는 길이 없다. TEST 표가 없는 청구와 상담 진행, 이음온에만 있는 기록은 이음온 표(wd_ieumon_records) 하나에 담는다.
   막는 것: Google에는 GET만 나간다. 고객 자료 서버에는 정해 둔 표와 모양만 나가고 지우기는 없다. write:0이면 저장도 나가지 않는다. 열쇠는 이 함수 안에만 있고 저장하지 않는다. */
(function(){
'use strict';
const W=window,C=Object.freeze({
 hub:'https://tiwgzmmizmkbvbyfgmyw.supabase.co',key:'sb_publishable_e0XUtaP9NJH1prrqKvf24Q_a_7bA5qR',uid:'WD23000',
 owner:'b82d2726645221cc086337cc8a02350c72d87fc1fade412e5b7aad0a75848749',mail:'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268',gmail:'a37ec1583d4030b725fefd2fe3a99d8f49886dacde14206475afbae120cd5b22',
 write:0,
 app:'1057195216975-0b3v2qbpafhmeubicepmeaf9o2ieaq9v.apps.googleusercontent.com',
 /* 보험 원본 폴더(대표님 2026-12-25 확정). 공개 저장소라 폴더 번호 대신 지문만 적는다. 폴더를 바꿀 때는 이 한 줄만 바꾼다 */
 root:'5cb550f2d5b98071facde16d1b551915066363953acf03d7fb702850a9af69cf'});
const DEF={
 wd_partners_customers:{'r':'wd_test_customers_read','w':'wd_test_customers','key':['id'],'cols':['created_at','ctype','data','id','name','phone','uid','updated_at'],'over':1},
 wd_partners_contracts:{'r':'wd_test_contracts_read','w':'wd_test_contracts','key':['id'],'cols':['created_at','customer_id','data','id','insurer','product','status','uid','updated_at'],'over':1},
 wd_partners_communications:{'r':'wd_test_communications_read','w':'wd_test_communications','key':['customer_id','id'],'cols':['contact_done','content','created_at','customer_id','data','date','file_name','id','next_content','next_date','no_next_contact','type','uid','updated_at'],'over':1},
 wd_partners_design_requests:{'r':'wd_test_design_requests_read','w':'wd_test_design_requests','key':['id'],'cols':['created_at','customer_id','customer_name','data','date','done','id','ins_type','uid','updated_at'],'over':1},
 wd_partners_todos:{'r':'wd_test_todos','w':'wd_test_todos','key':['id'],'cols':['created_at','date','done','id','txt','uid','updated_at']},
 wd_partners_quickmemo:{'r':'wd_test_quickmemo','w':'wd_test_quickmemo','key':[],'cols':['content','date','uid','updated_at']},
 wd_partners_preferences:{'r':'wd_test_preferences','w':'wd_test_preferences','key':['kind'],'cols':['data','kind','uid','updated_at']},
 wd_partners_home_flow:{'r':'wd_test_home_flow','w':'wd_test_home_flow','key':['work_date'],'cols':['created_at','state','status','uid','updated_at','work_date']},
 wd_partners_coverage_history:{'r':'wd_test_coverage_history','w':'wd_test_coverage_history','key':['customer_id','digest'],'cols':['created_at','customer_id','digest','issued','snapshot','uid']},
 wd_partners_terms_links:{'r':'wd_test_terms_links','w':'wd_test_terms_links','key':['customer_id','contract_id','digest'],'cols':['contract_id','customer_id','digest','linked','uid','updated_at']},
 wd_test_sales_months:{'r':'wd_test_sales_months','w':'wd_test_sales_months','key':['month'],'cols':['month','plan','revision','uid'],'ver':'revision'},
 wd_partners_claim_records:{'r':'wd_partners_claim_records','key':['customer_id','id'],'cols':['claim_type','content','created_at','customer_id','data','date','file_name','id','ins_category','ins_company','status','uid','updated_at'],'box':'claim'},
 wd_partners_consultations:{'r':'wd_partners_consultations','key':['id'],'cols':['communication_saved','communication_saved_at','consultation_completed_at','consultation_data','consultation_number','consultation_started_at','consultation_status','created_at','current_step','customer_id','customer_name','id','next_consultation_at','next_consultation_mode','report_generated_at','signature_bucket','signature_path','signature_signed_at','uid','updated_at'],'box':'consult'},
 wd_ieumon_records:{'r':'wd_ieumon_records','w':'wd_ieumon_records','key':['customer_id','kind'],'cols':['uid','customer_id','kind','data','created_at','updated_at']},
 wd_partners_managers:{'r':'wd_partners_managers','key':['id']},
 wd_partners_terms_catalog:{'r':'wd_test_terms_catalog','key':['digest']}};
const NEED=['wd_partners_customers','wd_partners_contracts','wd_partners_communications','wd_partners_claim_records'],OWN='wd_ieumon_records',MORE=Object.keys(DEF).filter(t=>!NEED.includes(t)),TBL=new Set(Object.values(DEF).flatMap(d=>[d.r,d.w].filter(Boolean))),PEN=new Set(Object.values(DEF).map(d=>d.w).filter(Boolean));
const RO=['https://www.googleapis.com/auth/drive.readonly','https://www.googleapis.com/auth/calendar.readonly','https://www.googleapis.com/auth/tasks.readonly'],ID=['openid','email','https://www.googleapis.com/auth/userinfo.email'];
const F=W.fetch.bind(W),LS=W.localStorage,TO=ms=>AbortSignal.timeout(ms);
const sha=async v=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(v||'').trim().toLowerCase())))].map(b=>b.toString(16).padStart(2,'0')).join('');
const no=(m,c)=>Object.assign(Error(m),{code:c||''});
let hub=null,goo=null,busy=0;
/* 나가는 요청의 문지기. 여기를 지나지 않는 요청은 없다 */
const OUT={count:{},log:[]};
/* 저장 요청의 모양. 표, 조건, 칸을 하나씩 맞춰 보고 하나라도 다르면 내보내지 않는다 */
const VAL={id:/^(\d{1,16}|[0-9a-f-]{36})$/,customer_id:/^\d{1,16}$/,contract_id:/^\d{1,16}$/,kind:/^[\w:.-]{1,120}$/,work_date:/^\d{4}-\d\d-\d\d$/,month:/^\d{4}-\d\d$/,digest:/^[0-9a-f]{16,128}$/},FULL=/^(rrnFull|accountNumber|cardNumber|password|pw|passwd|secret|token)$/i;
const deny=v=>v&&typeof v==='object'&&(Array.isArray(v)?v.some(deny):Object.keys(v).some(k=>FULL.test(k)||deny(v[k])));
const pen=(m,u,o)=>{if(C.write!==1)return false;const t=u.pathname.slice(9),d=Object.values(DEF).find(d=>d.w===t),q=u.searchParams,one=k=>q.getAll(k).length===1?q.get(k):'';let b;try{b=JSON.parse(o.body)}catch{return false}
 if(!PEN.has(t)||!b||typeof b!=='object'||Array.isArray(b)||Object.keys(b).some(k=>!d.cols.includes(k))||one('select')!=='*'||o.headers?.Prefer!=='return=representation')return false;
 if(m==='POST')return q.size===1&&b.uid===C.uid&&d.key.every(k=>VAL[k].test(String(b[k])));
 const v=d.ver||'updated_at',c=one(v);return m==='PATCH'&&q.size===d.key.length+3&&one('uid')==='eq.'+C.uid&&d.key.every(k=>one(k).startsWith('eq.')&&VAL[k].test(one(k).slice(3)))&&(c==='is.null'||/^eq\.[\d:.T+Z -]+$/.test(c))&&!['uid','created_at',...d.key].some(k=>k in b)};
async function out(url,o={}){const u=new URL(url),m=o.method||'GET',p=u.pathname;
 const ok=u.origin===C.hub?(m==='GET'&&(p==='/auth/v1/user'||p.startsWith('/rest/v1/')&&TBL.has(p.slice(9))&&u.searchParams.getAll('uid').join()==='eq.'+C.uid)||p.startsWith('/rest/v1/')&&pen(m,u,o)||m==='POST'&&(p==='/functions/v1/wd09-hq-owner-test'||p==='/auth/v1/logout'&&u.search==='?scope=local'))
  :m==='GET'&&(u.origin==='https://www.googleapis.com'&&(/^\/calendar\/v3\/(users\/me\/calendarList|calendars\/[^/]+\/events)$/.test(p)||/^\/drive\/v3\/files(\/[-\w]+)?$/.test(p))||u.origin==='https://tasks.googleapis.com'&&/^\/tasks\/v1\/(users\/@me\/lists|lists\/[^/]+\/tasks)$/.test(p)||url==='https://openidconnect.googleapis.com/v1/userinfo');
 if(!ok)throw no(C.write?'정해 둔 저장이 아니라서 보내지 않았습니다.':'읽기만 하는 연결이라 보내지 않았습니다.','BLOCKED');
 OUT.log.push(m+' '+u.origin+p);
 try{return await F(url,{method:m,headers:o.headers,body:o.body,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'strict-origin',signal:TO(o.ms||20000)})}catch(e){throw no(e?.name==='TimeoutError'?'서버의 답이 늦습니다. 잠시 뒤 다시 눌러 주세요.':'서버에 닿지 못했습니다. 인터넷 연결을 확인해 주세요.','NET')}}
/* 본진 로그인: 읽기만 한다. 고치거나 지우지 않는다 */
const hq=()=>{try{const s=JSON.parse(LS.getItem('wd-admin-auth-v1')),t=s?.access_token,c=JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));return c.sub&&c.session_id&&(!s.user?.id||s.user.id===c.sub)?{t,id:c.sub,s:c.session_id,x:c.exp*1000}:null}catch{return null}};
const same=()=>{const n=hq();return !!hub&&!!n&&n.id===hub.hq&&n.s===hub.hs};
async function login(){const h=hq();if(!h)throw no('본진에 먼저 로그인해 주세요. 로그인한 뒤 이 화면으로 돌아와 다시 누르시면 됩니다.','HQ');if(h.x&&h.x<Date.now()+5000)throw no('본진 로그인 시간이 지났습니다. 본진 화면을 한 번 새로 연 뒤 다시 눌러 주세요.','HQ');
 const r=await out(C.hub+'/functions/v1/wd09-hq-owner-test',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({hq_access_token:h.t})});
 if(!r.ok)throw no(r.status===401?'본진 로그인 시간이 지났습니다. 본진 화면을 한 번 새로 연 뒤 다시 눌러 주세요.':r.status===403?'대표님 Google 계정으로 본진에 로그인했는지 확인해 주세요.':'로그인 서버가 답하지 않습니다. 잠시 뒤 다시 눌러 주세요.',r.status===503?'NET':'HQ');
 const {access_token:t}=await r.json().catch(()=>({}));if(!t)throw no('로그인 결과를 확인하지 못했습니다. 다시 눌러 주세요.','NET');
 const v=await out(C.hub+'/auth/v1/user',{headers:{apikey:C.key,Authorization:'Bearer '+t}}),u=v.ok?await v.json():null;
 if(!u||u.is_anonymous||await sha(u.id)!==C.owner||await sha(u.email)!==C.mail)throw no('대표님 보험 자료의 계정이 아니라서 멈췄습니다.','OWNER');
 const n=hq();if(!n||n.id!==h.id||n.s!==h.s)throw no('로그인하는 사이 본진 계정이 바뀌어 멈췄습니다.','HQ');
 hub={t,hq:h.id,hs:h.s}}
/* 표 하나를 끝까지 읽는다. 서버가 알려 준 전체 줄 수와 읽은 줄 수가 같을 때만 다 읽은 것이다 */
async function read(t){const d=DEF[t],by=d.key.length?d.key.join(','):'uid',a=[],seen=new Set;let all=null;for(let i=0;i<400;i++){if(!same())throw no('본진 로그인이 바뀌어 읽기를 멈췄습니다.','HQ');
  const r=await out(`${C.hub}/rest/v1/${d.r}?select=*&uid=eq.${C.uid}&order=${by}&offset=${a.length}&limit=500`,{headers:{apikey:C.key,Authorization:'Bearer '+hub.t,Prefer:'count=exact'}});
  if(!r.ok)throw no(r.status===401?'로그인 시간이 지났습니다. 다시 읽기를 눌러 주세요.':'자료를 읽지 못했습니다. ('+r.status+')','READ');
  const b=await r.json(),n=+(/\/(\d+)$/.exec(r.headers.get('content-range')||'')?.[1]??NaN);if(!Array.isArray(b))throw no('자료의 모양이 다릅니다.','READ');
  if(isNaN(n))throw no('전체 몇 건인지 확인하지 못했습니다.','READ');all=n;
  for(const x of b){if(x.uid!==C.uid)throw no('다른 분의 자료가 섞여 와서 멈췄습니다.','OWNER');a.push(x)}
  if(a.length>=n||!b.length)break}
 for(const x of a)seen.add(kid(t,x));
 if(a.length!==all||seen.size!==a.length)throw no('읽는 사이 자료가 바뀌었습니다. 다시 읽기를 눌러 주세요.','READ');for(const x of a)SEEN.set(kid(t,x),mark(x));return a}
/* 전체 번호는 화면으로 넘기지 않는다 */
const strip=v=>{if(Array.isArray(v))return v.map(strip);if(v&&typeof v==='object'){const o={};for(const k in v)if(!FULL.test(k))o[k]=strip(v[k]);return o}return v};
async function load(say=()=>{}){SEEN.clear();const o={rows:{},miss:[]};for(const t of NEED){say(t);o.rows[t]=await read(t)}
 for(const t of MORE){say(t);try{o.rows[t]=await read(t)}catch(e){if(e.code!=='READ')throw e;o.rows[t]=[];o.miss.push(t)}}
 /* 이음온 표에 담아 둔 청구와 상담 진행을 원본에서 읽은 것 위에 얹는다 */
 ownOK=!o.miss.includes(OWN);for(const r of o.rows[OWN]){const t=Object.keys(DEF).find(t=>DEF[t].box&&r.kind.startsWith(DEF[t].box+':')),x=r.data?.row;if(!t||!x||x.uid!==C.uid)continue;const k=kid(t,x);o.rows[t]=(o.rows[t]||[]).filter(y=>kid(t,y)!==k).concat([x]);SEEN.set(k,mark(x))}
 for(const t in o.rows)o.rows[t]=o.rows[t].map(strip);return o}
/* ---- 저장 ----
   화면은 가린 자료를 본다. 그래서 화면의 줄을 그대로 보내지 않고, 화면에서 바뀐 칸만 서버의 지금 줄에 옮겨 적어 보낸다. 가려 둔 번호와 화면에 없는 칸은 그대로 남는다.
   1. 저장 바로 전에 지금 줄을 읽어, 화면이 읽었을 때와 다르면 저장하지 않는다(STALE).
   2. 고칠 때는 그 줄의 시각이 그대로일 때만 고쳐진다. 그사이 바뀌면 0줄이라 다시 견준다.
   3. 답을 못 받으면 다시 읽어 저장됐는지 확인한다. 새 기록은 같은 번호로 다시 보내므로 두 줄이 되지 않는다.
   4. 저장한 뒤에는 서버에서 다시 읽은 줄을 돌려준다. 지우는 길은 없다. */
const SEEN=new Map,LOST=new Map;let ownOK=false,line=Promise.resolve();
const kid=(t,x)=>[t,...DEF[t].key.map(k=>String(x[k]))].join('|'),cp=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const canon=v=>Array.isArray(v)?v.map(canon):obj(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canon(v[k])])):v,js=v=>JSON.stringify(canon(v)),eq=(a,b)=>js(a)===js(b),nil=v=>v===undefined||v===null||v===''||v===false;
/* 줄의 지문. 허브가 저장할 때마다 새로 적는 시각은 빼고 내용만 본다 */
const mark=x=>{const {updated_at,created_at,...r}=x;if(obj(r.data)){r.data={...r.data};delete r.data.updated}const s=js(r);let a=0xdeadbeef,b=0x41c6ce57,c=0x9e3779b9;for(let i=0;i<s.length;i++){const n=s.charCodeAt(i);a=Math.imul(a^n,2654435761);b=Math.imul(b^n,1597334677);c=Math.imul(c^n,2246822519)}return [a>>>0,b>>>0,c>>>0,s.length].join('.')};
/* 보낸 줄이 그대로 들어갔는지. 서버가 채워 넣은 빈칸과 시각은 다른 것이 아니다 */
const like=(x,w)=>{const d=o=>obj(o?.data)?{...o.data,updated:0}:o?.data;return Object.keys(w).every(c=>/^(created_at|updated_at)$/.test(c)||eq(c==='data'?d(x):x[c],c==='data'?d(w):w[c])||nil(x[c])&&nil(w[c]))};
const MASK='가려져 보이는 번호가 들었거나 다른 화면에서도 고친 칸이라 저장하지 않았습니다. 덮으면 원래 내용이 사라집니다. 다시 읽기를 누르신 뒤 확인해 주세요.',STALE='그사이 다른 화면에서 먼저 바뀌어 저장하지 않았습니다. 사무실에서 ‘다시 읽기’를 누르신 뒤 다시 적어 주세요.';
const same2=(b,r)=>b.length===r.length&&r.replace(/</g,'‹').replace(/>/g,'›')===b;
const words=(b,m,r)=>{if(r===b)return m;if(typeof b!=='string'||typeof r!=='string'||typeof m!=='string'){if(b===undefined||b===null)return m;throw no(MASK,'MASKED')}
 if(/^\s*[{[]/.test(r))try{const R=JSON.parse(r),B=JSON.parse(b),M=JSON.parse(m);return JSON.stringify(merge(B,M,R,[]))}catch(e){if(e.code)throw e}
 let p=0;while(p<b.length&&p<m.length&&b[p]===m[p])p++;let q=0;while(q<b.length-p&&q<m.length-p&&b[b.length-1-q]===m[m.length-1-q])q++;
 const be=b.length-q,me=m.length-q;if(same2(b,r))return r.slice(0,p)+m.slice(p,me)+r.slice(be);
 if(r.startsWith(b.slice(0,be)))return m.slice(0,me)+r.slice(be);if(r.endsWith(b.slice(p)))return r.slice(0,r.length-(b.length-p))+m.slice(p);throw no(MASK,'MASKED')};
/* b: 화면이 보던 것, m: 저장하려는 것, r: 서버의 지금 것, old: 화면이 그 전에 보던 것들(되돌림을 막는다) */
const merge=(b,m,r,old)=>{if(eq(b,m)||nil(b)&&nil(m))return r;for(const o of old)if(!nil(o)&&eq(o,m)&&!eq(o,b))throw no(STALE,'STALE');
 if(obj(b)&&obj(m)&&obj(r)){const o={...r};for(const k of new Set([...Object.keys(b),...Object.keys(m)])){if(!(k in m)){delete o[k];continue}const v=merge(b[k],m[k],r[k],old.filter(obj).map(x=>x[k]));if(v!==undefined)o[k]=v}return o}
 if(Array.isArray(b)&&Array.isArray(m)&&Array.isArray(r)&&b.length===r.length){const ids=b.map(x=>obj(x)&&x.id!=null?String(x.id):null),by=ids.length&&ids.every(Boolean)&&new Set(ids).size===ids.length,used=new Set;
  const hit=(x,i)=>{const j=by&&obj(x)&&x.id!=null?ids.indexOf(String(x.id)):b.findIndex((y,j)=>!used.has(j)&&eq(x,y));return j>=0?j:!by&&m.length===b.length&&obj(x)&&!m.some(y=>eq(y,b[i]))?i:-1};
  const o=m.map((x,i)=>{const j=hit(x,i);if(j<0)return x;used.add(j);return merge(b[j],x,r[j],[])});return o}
 if(typeof m==='string'||typeof r==='string'||typeof r==='number')return words(b,m,r);if(!eq(b,r)&&!nil(b))throw no(MASK,'MASKED');return m};
const ask=async(url,o={})=>{for(let i=0;;i++){if(!same())throw no('본진 로그인이 바뀌어 저장을 멈췄습니다.','HQ');const r=await out(url,{...o,ms:12000,headers:{apikey:C.key,Authorization:'Bearer '+hub.t,...o.headers}});if(r.status===401&&!i){await login();continue}return r}};
const where=(d,k)=>d.key.map(c=>`&${c}=eq.${encodeURIComponent(k[c])}`).join('');
const get1=async(p,q)=>{const r=await ask(`${C.hub}/rest/v1/${p}?select=*&uid=eq.${C.uid}${q}`);if(!r.ok)throw no(r.status===404?'이음온 기록을 담을 자리가 아직 없습니다. 노아가 자리를 만든 뒤에 저장됩니다.':'지금 저장된 것을 읽지 못해 저장하지 않았습니다. ('+r.status+')',r.status===404?'NOROOM':'READ');const a=await r.json();if(!Array.isArray(a)||a.length>1||a.some(x=>x.uid!==C.uid))throw no('저장할 기록을 하나로 정하지 못해 멈췄습니다.','READ');return a[0]||null};
/* 지금 줄(cur)과, 저장하는 표에 이미 있는 줄(phys) */
const BOX=(t,k)=>({customer_id:+k.customer_id||0,kind:DEF[t].box+':'+k.id});
const now1=async(t,k)=>{const d=DEF[t];if(d.box){const b=BOX(t,k),[phys,o]=await Promise.all([get1(OWN,where(DEF[OWN],b)),get1(d.r,where(d,k))]);return {phys,cur:phys?.data?.row||o}}
 if(!d.over){const x=await get1(d.w,where(d,k));return {phys:x,cur:x}}const [phys,cur]=await Promise.all([get1(d.w,where(d,k)),get1(d.r,where(d,k))]);return {phys,cur:cur||phys}};
const REP={'Content-Type':'application/json',Prefer:'return=representation'};
/* 보내기: 1 저장됨, 0 그사이 바뀜 */
const send=async(t,k,phys,want)=>{const d=DEF[t],p=d.box?DEF[OWN]:d,at=new Date().toISOString();let b;
 if(d.box)b=phys?{data:{row:want}}:{uid:C.uid,...BOX(t,k),data:{row:want},created_at:at};
 else if(phys){b={};for(const c of d.cols)if(!['uid','created_at','updated_at',...d.key].includes(c)&&!eq(want[c],phys[c]))b[c]=want[c]===undefined?null:want[c]}
 else{b={uid:C.uid};for(const c of d.cols)if(c!=='uid'&&want[c]!==undefined&&(want[c]!==null||c!=='created_at'&&c!=='updated_at'))b[c]=want[c]}
 if(p.cols.includes('updated_at'))b.updated_at=at;const v=p.ver||'updated_at';
 const kk=d.box?BOX(t,k):k,r=phys?await ask(`${C.hub}/rest/v1/${p.w}?select=*&uid=eq.${C.uid}${where(p,kk)}&${v}=${phys[v]==null?'is.null':'eq.'+encodeURIComponent(phys[v])}`,{method:'PATCH',headers:REP,body:JSON.stringify(b)}):await ask(`${C.hub}/rest/v1/${p.w}?select=*`,{method:'POST',headers:REP,body:JSON.stringify(b)});
 if(r.ok){const a=await r.json().catch(()=>null);if(!Array.isArray(a))throw no('저장 답을 읽지 못했습니다.','NET');return a.length===1?1:0}
 const e=await r.json().catch(()=>({}));if(r.status===409&&e.code==='23505')return 0;if(r.status>=500)throw no('서버가 답하지 않습니다.','NET');
 throw no(r.status===404?'이음온 기록을 담을 자리가 아직 없습니다. 노아가 자리를 만든 뒤에 저장됩니다.':r.status===403||e.code==='42501'?'이 자료는 저장 권한이 없어 저장하지 않았습니다.':'서버가 받지 않아 저장하지 않았습니다. ('+(e.code||r.status)+')','REFUSED')};
const rrnOf=v=>String(v??'').replace(/\D/g,'');
const calm=(t,w,c)=>{if(t!=='wd_partners_customers'||!c)return;const f=rrnOf(w.data?.rrnFull);if(f.length===13&&w.data.rrn&&w.data.rrn!==c.data?.rrn&&!f.startsWith(rrnOf(w.data.rrn).slice(0,7)))throw no('저장된 전체 주민번호와 다른 번호라 저장하지 않았습니다. 주민번호를 바꾸는 일은 설계사허브 테스트에서 해 주세요.','RRN');
 for(const p of w.data?.paymentMethods||[]){const n=rrnOf(p?.accountNumber||p?.cardNumber);if(n&&p.last4&&!n.endsWith(p.last4))throw no('저장된 계좌나 카드 번호와 끝자리가 달라 저장하지 않았습니다. 새 계좌나 카드로 더해 주세요.','RRN')}};
/* 고객에게 딸린 새 기록은 고객이 있을 때만 */
const alive=async k=>{if(k.customer_id==null||+k.customer_id===0)return true;return !!await get1(DEF.wd_partners_customers.r,'&id=eq.'+encodeURIComponent(k.customer_id))};
const sig=(t,m)=>{const {id,created_at,updated_at,data,...r}=m,{id:i,created,updated,...d}=obj(data)?data:{};return t+js(r)+js(d)};
const keyOf=(t,m)=>Object.fromEntries(DEF[t].key.map(k=>[k,m[k]]));
async function done(t,k,want){const {cur}=await now1(t,k);if(!cur)throw no('저장한 뒤 다시 읽었더니 기록이 없습니다. 다시 읽기를 눌러 확인해 주세요.','GONE');SEEN.set(kid(t,cur),mark(cur));return {row:strip(cur),moved:!like(cur,want)}}
/* 저장됐는지 확인. 확인하지 못하면 UNKNOWN, 저장되지 않았으면 null */
async function sure(t,k,want){try{const {cur}=await now1(t,k);return cur&&like(cur,want)?await done(t,k,want):null}catch{throw no('저장됐는지 확인하지 못했습니다. 인터넷을 확인하신 뒤 다시 저장을 눌러 주세요. 두 번 저장되지 않습니다.','UNKNOWN')}}
/* q: {t, base: 화면이 보던 줄(새 기록이면 없음), mine: 저장하려는 줄, olds, skip} */
async function put1(q){const t=q.t,d=DEF[t];if(C.write!==1)throw no('저장이 잠겨 있습니다.','LOCK');if(!d||!d.w&&!d.box)throw no('이 자료는 이음온에서 저장하지 않습니다.','NOTYET');
 const mine=strip(cp(q.mine));mine.uid=C.uid;if(q.base&&d.key.some(k=>String(q.base[k])!==String(mine[k])))throw no('기록의 번호가 달라 저장하지 않았습니다.','KEY');
 if(!q.base){const s=sig(t,mine),l=LOST.get(s);if(l&&Date.now()-l.at<(l.ok?6e4:6e5)&&'id' in l.k&&String(l.k.id)!==String(mine.id)){mine.id=l.k.id;if(obj(mine.data)&&'id' in mine.data)mine.data.id=l.k.id}
  const k=keyOf(t,mine);if(d.key.some(c=>!VAL[c].test(String(k[c]))))throw no('기록의 번호가 맞지 않아 저장하지 않았습니다.','KEY');if(!await alive(k))throw no('이미 지워진 고객이라 저장하지 않았습니다.','GONE');
  const was=await now1(t,k);if(was.cur){if(q.skip||like(was.cur,mine))return {...await done(t,k,was.cur),again:1};throw no('같은 번호의 다른 기록이 이미 있어 저장하지 않았습니다. 저장을 다시 눌러 주세요.','DUP')}
  const want=Object.fromEntries(Object.entries(mine).filter(([c])=>d.cols.includes(c)));if(deny(want))throw no('전체 번호가 들어 있어 저장하지 않았습니다.','FULL');let r;const note=ok=>LOST.set(s,{k,at:Date.now(),ok});
  try{if(!await send(t,k,null,want)){r=await sure(t,k,want);if(!r)throw no('같은 번호의 다른 기록이 이미 있어 저장하지 않았습니다. 저장을 다시 눌러 주세요.','DUP')}}
  catch(e){if(e.code!=='NET')throw e;note(0);r=await sure(t,k,want);if(!r)throw no('저장하지 못했습니다. 적으신 글은 그대로 있습니다. 다시 저장을 눌러 주세요.','NET')}
  note(1);r??=await done(t,k,want);if(!await alive(k))throw no('저장하는 사이 고객이 지워졌습니다. 방금 기록은 지우지 않고 남겨 두었습니다. 노아에게 알려 주세요.','GONE');return r}
 const k=keyOf(t,mine);let want=null,sent=null;
 for(let i=0;i<4;i++){const {cur,phys}=await now1(t,k);if(!cur)throw no('다른 화면에서 이미 지운 기록이라 저장하지 않았습니다.','GONE');if(sent&&like(cur,sent))return done(t,k,sent);
  if(mark(cur)!==SEEN.get(kid(t,cur))){SEEN.set(kid(t,cur),mark(cur));throw Object.assign(no(STALE,'STALE'),{row:strip(cur)})}
  want=merge(q.base,mine,cur,q.olds||[]);calm(t,want,cur);if(mark(want)===mark(cur))return {row:strip(cur),none:1};
  try{if(await send(t,k,phys,want))return done(t,k,want)}catch(e){if(e.code!=='NET')throw e;const r=await sure(t,k,want);if(r)return r;throw no('저장하지 못했습니다. 적으신 글은 그대로 있습니다. 다시 저장을 눌러 주세요.','NET')}sent=want}
 throw no('다른 화면에서 계속 바뀌고 있어 저장하지 않았습니다. 잠시 뒤 다시 눌러 주세요.','STALE')}
/* 저장은 한 번에 하나씩 */
const put=q=>{const p=line.then(()=>put1(q));line=p.catch(()=>{});return p};
const look=async(t,k)=>{const {cur}=await now1(t,k);if(cur)SEEN.set(kid(t,cur),mark(cur));return cur?strip(cur):null};
/* ---- Google ---- */
const pop=()=>new Promise((ok,bad)=>{const g=W.google?.accounts?.oauth2;if(!g)return bad(no('Google 로그인을 준비하고 있습니다. 잠시 뒤 다시 눌러 주세요.','GOO'));
 g.initTokenClient({client_id:C.app,scope:['openid','email',...RO].join(' '),include_granted_scopes:false,callback:r=>r?.error||!r?.access_token?bad(no('Google 연결을 마치지 않았습니다.','GOO')):ok(r),error_callback:e=>bad(no(e?.type==='popup_failed_to_open'?'팝업을 허용한 뒤 다시 눌러 주세요.':'Google 계정 선택창이 닫혔습니다.','GOO'))}).requestAccessToken({prompt:'select_account'})});
async function google(){const r=await pop(),s=String(r.scope||'').split(/\s+/).filter(Boolean),odd=s.filter(x=>!RO.includes(x)&&!ID.includes(x));if(odd.length)throw no('읽기보다 넓은 권한이 함께 와서 쓰지 않고 버렸습니다.','WIDE');
 const p=await out('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+r.access_token}}),u=p.ok?await p.json():null;if(!u||u.email_verified!==true||await sha(u.email)!==C.gmail)throw no('대표님 Google 계정을 골라 주세요.','OWNER');
 goo={t:r.access_token,s:new Set(s),x:Date.now()+Math.min(+r.expires_in||3000,3500)*1000};return {drive:goo.s.has(RO[0]),cal:goo.s.has(RO[1]),task:goo.s.has(RO[2])}}
async function get(url,p,what){if(!goo||goo.x<Date.now()+10000){goo=null;throw no('Google 연결 시간이 지났습니다. 다시 이어 주세요.','GOO')}
 const r=await out(url+(p?'?'+new URLSearchParams(p):''),{headers:{Authorization:'Bearer '+goo.t,Accept:'application/json'}});if(r.ok)return r.json();
 const e=await r.json().catch(()=>null),w=JSON.stringify(e||'');if(r.status===401)goo=null;throw no(r.status===401?'Google 연결 시간이 지났습니다. 다시 이어 주세요.':/SERVICE_DISABLED|accessNotConfigured/.test(w)?what+' 읽기가 Google 설정에서 꺼져 있습니다.':/insufficient|SCOPE/i.test(w)?what+' 읽기 권한을 허용하지 않으셨습니다.':what+'을(를) 읽지 못했습니다. ('+r.status+')',r.status===401?'GOO':'READ')}
const pages=async(url,p,k,what)=>{const a=[];let t='';for(let i=0;i<100;i++){const d=await get(url,{...p,...(t?{pageToken:t}:{})},what);a.push(...(d[k]||[]));t=d.nextPageToken;if(!t)return a}throw no(what+'이(가) 너무 많아 다 읽지 못했습니다.','READ')};
const T='https://tasks.googleapis.com/tasks/v1',K='https://www.googleapis.com/calendar/v3',D='https://www.googleapis.com/drive/v3/files',E=encodeURIComponent;
async function tasks(){const l=await pages(T+'/users/@me/lists',{maxResults:'100',fields:'nextPageToken,items(id,title)'},'items','할 일'),r=await Promise.allSettled(l.map(async x=>(await pages(`${T}/lists/${E(x.id)}/tasks`,{maxResults:'100',showCompleted:'false',showHidden:'false',fields:'nextPageToken,items(id,title,notes,due,status,deleted)'},'items','할 일')).filter(y=>!y.deleted&&y.status!=='completed').map(y=>({id:y.id,t:y.title||'제목 없음',n:y.notes||'',d:(y.due||'').slice(0,10),l:x.title||''}))));
 if(r.length&&r.every(x=>x.status==='rejected'))throw r[0].reason;return {items:r.flatMap(x=>x.value||[]),part:r.some(x=>x.status==='rejected')}}
async function events(from,to){const l=(await pages(K+'/users/me/calendarList',{minAccessRole:'reader',maxResults:'250',fields:'nextPageToken,items(id,summary,selected,hidden,primary)'},'items','일정')).filter(x=>!x.hidden&&(x.primary||x.selected!==false)),m=new Map;
 const r=await Promise.allSettled((l.length?l:[{id:'primary'}]).map(x=>pages(`${K}/calendars/${E(x.id)}/events`,{singleEvents:'true',orderBy:'startTime',showDeleted:'false',timeMin:from+'T00:00:00+09:00',timeMax:to+'T00:00:00+09:00',fields:'nextPageToken,items(id,iCalUID,summary,start,end,status,location)'},'items','일정')));
 if(r.every(x=>x.status==='rejected'))throw r[0].reason;for(const e of r.flatMap(x=>x.value||[])){const s=e.start?.dateTime||e.start?.date;if(s&&e.status!=='cancelled')m.set((e.iCalUID||e.id)+'|'+s,{t:e.summary||'제목 없음',s,all:!e.start.dateTime,w:e.location||''})}
 return {items:[...m.values()].sort((a,b)=>a.s.localeCompare(b.s)),part:r.some(x=>x.status==='rejected')}}
/* 드라이브: 확정된 보험 원본 폴더와 그 아래만 연다. 이름이 같은 사본 폴더는 지문이 달라 열리지 않는다 */
const FO='application/vnd.google-apps.folder',FL='id,name,mimeType,modifiedTime,size,webViewLink,shortcutDetails',inn=new Set;let top=null;
async function root(){if(top)return top;const a=await pages(D,{q:`trashed = false and mimeType = '${FO}' and 'root' in parents and name contains 'WD'`,spaces:'drive',pageSize:'100',fields:'nextPageToken,files(id,name)'},'files','드라이브');for(const f of a)if(await sha(f.id)===C.root){inn.add(f.id);return top=f}throw no('보험 원본 폴더를 찾지 못했습니다. 이름이 같은 다른 폴더는 열지 않습니다.','READ')}
async function folder(id){const r=await root();id=id||r.id;if(!inn.has(id))throw no('보험 원본 폴더 밖은 열지 않습니다.','BLOCKED');
 const a=await pages(D,{q:`trashed = false and '${id}' in parents`,spaces:'drive',orderBy:'folder,name_natural',pageSize:'500',fields:`nextPageToken,files(${FL})`},'files','드라이브');
 return {id,top:id===r.id,items:a.map(f=>{const d=f.mimeType===FO;if(d)inn.add(f.id);return {id:f.id,n:f.name,d,k:f.mimeType,m:f.modifiedTime,z:+f.size||0,u:/^https:\/\/(drive|docs)\.google\.com\//.test(f.webViewLink||'')?f.webViewLink:''}})}}
function leave(){const t=hub?.t;hub=goo=top=null;SEEN.clear();LOST.clear();inn.clear();if(t)out(C.hub+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:C.key,Authorization:'Bearer '+t}}).catch(()=>{})}
W.addEventListener('pagehide',()=>{hub=goo=null});
W.addEventListener('storage',e=>{if((e.key==='wd-admin-auth-v1'||e.key===null)&&hub&&!same())W.dispatchEvent(new Event('ielink-out'))});
Object.defineProperty(W,'IELINK',{value:Object.freeze({login,load,google,tasks,events,folder,leave,save:C.write===1?Object.freeze({row:put,look,kid,has:t=>!!(DEF[t]?.w||DEF[t]?.box),own:()=>ownOK}):undefined,has:()=>!!hub,ready:()=>!!hq()&&!!W.google?.accounts?.oauth2,goo:()=>!!goo&&goo.x>Date.now()+10000,same,sent:()=>OUT.log.slice()}),writable:false,configurable:false});
})();
