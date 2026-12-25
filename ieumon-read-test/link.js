/* 읽기만 하는 연결. 이 파일이 가장 먼저 돌고, 바깥으로 나가는 길은 여기 하나뿐이다.
   로그인: 본진(admin.wdwave.kr)에 로그인되어 있으면 그 로그인으로 보험 자료 서버의 대표님 세션을 받는다(설계사허브 테스트와 같은 길).
   Google: 허브와 같은 앱 번호로, 읽기 권한 세 가지만 받는다. 쓰기 권한이 섞여 오면 버린다.
   막는 것: 고객 자료 서버와 Google에는 GET만 나간다. 정해 둔 주소와 표만 읽는다. 열쇠는 이 함수 안에만 있고 저장하지 않는다. */
(function(){
'use strict';
const W=window,C=Object.freeze({
 hub:'https://tiwgzmmizmkbvbyfgmyw.supabase.co',key:'sb_publishable_e0XUtaP9NJH1prrqKvf24Q_a_7bA5qR',uid:'WD23000',
 owner:'b82d2726645221cc086337cc8a02350c72d87fc1fade412e5b7aad0a75848749',mail:'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268',gmail:'a37ec1583d4030b725fefd2fe3a99d8f49886dacde14206475afbae120cd5b22',
 app:'1057195216975-0b3v2qbpafhmeubicepmeaf9o2ieaq9v.apps.googleusercontent.com',
 /* 보험 원본 폴더(대표님 2026-12-25 확정). 공개 저장소라 폴더 번호 대신 지문만 적는다. 폴더를 바꿀 때는 이 한 줄만 바꾼다 */
 root:'5cb550f2d5b98071facde16d1b551915066363953acf03d7fb702850a9af69cf'});
const NEED=['wd_partners_customers','wd_partners_contracts','wd_partners_communications','wd_partners_claim_records'],MORE=['wd_partners_design_requests','wd_partners_todos','wd_partners_quickmemo','wd_partners_managers'],TBL=new Set([...NEED,...MORE]);
const RO=['https://www.googleapis.com/auth/drive.readonly','https://www.googleapis.com/auth/calendar.readonly','https://www.googleapis.com/auth/tasks.readonly'],ID=['openid','email','https://www.googleapis.com/auth/userinfo.email'];
const F=W.fetch.bind(W),LS=W.localStorage,TO=ms=>AbortSignal.timeout(ms);
const sha=async v=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(v||'').trim().toLowerCase())))].map(b=>b.toString(16).padStart(2,'0')).join('');
const no=(m,c)=>Object.assign(Error(m),{code:c||''});
let hub=null,goo=null,busy=0;
/* 나가는 요청의 문지기. 여기를 지나지 않는 요청은 없다 */
const OUT={count:{},log:[]};
async function out(url,o={}){const u=new URL(url),m=o.method||'GET',p=u.pathname;
 const ok=u.origin===C.hub?(m==='GET'&&(p==='/auth/v1/user'||p.startsWith('/rest/v1/')&&TBL.has(p.slice(9))&&u.searchParams.getAll('uid').join()==='eq.'+C.uid)||m==='POST'&&(p==='/functions/v1/wd09-hq-owner-test'||p==='/auth/v1/logout'&&u.search==='?scope=local'))
  :m==='GET'&&(u.origin==='https://www.googleapis.com'&&(/^\/calendar\/v3\/(users\/me\/calendarList|calendars\/[^/]+\/events)$/.test(p)||/^\/drive\/v3\/files(\/[-\w]+)?$/.test(p))||u.origin==='https://tasks.googleapis.com'&&/^\/tasks\/v1\/(users\/@me\/lists|lists\/[^/]+\/tasks)$/.test(p)||url==='https://openidconnect.googleapis.com/v1/userinfo');
 if(!ok)throw no('읽기만 하는 연결이라 보내지 않았습니다.','BLOCKED');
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
async function read(t){const a=[],seen=new Set;let all=null;for(let i=0;i<400;i++){if(!same())throw no('본진 로그인이 바뀌어 읽기를 멈췄습니다.','HQ');
  const r=await out(`${C.hub}/rest/v1/${t}?select=*&uid=eq.${C.uid}&order=${t==='wd_partners_quickmemo'?'uid':NEED.indexOf(t)>0?'customer_id,id':'id'}&offset=${a.length}&limit=500`,{headers:{apikey:C.key,Authorization:'Bearer '+hub.t,Prefer:'count=exact'}});
  if(!r.ok)throw no(r.status===401?'로그인 시간이 지났습니다. 다시 읽기를 눌러 주세요.':'자료를 읽지 못했습니다. ('+r.status+')','READ');
  const b=await r.json(),n=+(/\/(\d+)$/.exec(r.headers.get('content-range')||'')?.[1]??NaN);if(!Array.isArray(b))throw no('자료의 모양이 다릅니다.','READ');
  if(isNaN(n))throw no('전체 몇 건인지 확인하지 못했습니다.','READ');all=n;
  for(const x of b){if(x.uid!==C.uid)throw no('다른 분의 자료가 섞여 와서 멈췄습니다.','OWNER');a.push(x)}
  if(a.length>=n||!b.length)break}
 for(const x of a)seen.add(t==='wd_partners_quickmemo'?x.uid:x.id+'|'+(x.customer_id??''));
 if(a.length!==all||seen.size!==a.length)throw no('읽는 사이 자료가 바뀌었습니다. 다시 읽기를 눌러 주세요.','READ');return a}
/* 전체 번호는 화면으로 넘기지 않는다 */
const strip=v=>{if(Array.isArray(v))return v.map(strip);if(v&&typeof v==='object'){const o={};for(const k in v)if(!/^(rrnFull|accountNumber|cardNumber|password|pw|passwd|secret|token)$/i.test(k))o[k]=strip(v[k]);return o}return v};
async function load(say=()=>{}){const o={rows:{},miss:[]};for(const t of NEED){say(t);o.rows[t]=(await read(t)).map(strip)}
 for(const t of MORE){say(t);try{o.rows[t]=(await read(t)).map(strip)}catch(e){if(e.code!=='READ')throw e;o.rows[t]=[];o.miss.push(t)}}return o}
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
function leave(){const t=hub?.t;hub=goo=top=null;inn.clear();if(t)out(C.hub+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:C.key,Authorization:'Bearer '+t}}).catch(()=>{})}
W.addEventListener('pagehide',()=>{hub=goo=null});
W.addEventListener('storage',e=>{if((e.key==='wd-admin-auth-v1'||e.key===null)&&hub&&!same())W.dispatchEvent(new Event('ielink-out'))});
Object.defineProperty(W,'IELINK',{value:Object.freeze({login,load,google,tasks,events,folder,leave,has:()=>!!hub,ready:()=>!!hq()&&!!W.google?.accounts?.oauth2,goo:()=>!!goo&&goo.x>Date.now()+10000,same,sent:()=>OUT.log.slice()}),writable:false,configurable:false});
})();
