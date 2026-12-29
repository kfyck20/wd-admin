/* F06-02 isolated owner-only auth adapter. Reuses exact existing link.js owner authentication, F24 version/hash storage pattern. No shared file changed. */
(function(){
"use strict";
const W=window,C=Object.freeze({
 hq:'https://mzftzadtoepcrwhnwdmn.supabase.co',hk:'sb_publishable_rp4QHXzXMgnxKmKL0QERAw_cKX0dSgh',gcid:'525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com',
 hub:'https://tiwgzmmizmkbvbyfgmyw.supabase.co',key:'sb_publishable_e0XUtaP9NJH1prrqKvf24Q_a_7bA5qR',uid:'WD23000',
 owner:'b82d2726645221cc086337cc8a02350c72d87fc1fade412e5b7aad0a75848749',mail:'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268',gmail:'a37ec1583d4030b725fefd2fe3a99d8f49886dacde14206475afbae120cd5b22',
 write:1,
 app:'1057195216975-0b3v2qbpafhmeubicepmeaf9o2ieaq9v.apps.googleusercontent.com',
 /* 보험 원본 폴더(대표님 2026-12-25 확정). 공개 저장소라 폴더 번호 대신 지문만 적는다. 폴더를 바꿀 때는 이 한 줄만 바꾼다 */
 root:'5cb550f2d5b98071facde16d1b551915066363953acf03d7fb702850a9af69cf'});

const F=W.fetch.bind(W),LS=W.localStorage,TO=ms=>AbortSignal.timeout(ms);
const sha=async v=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(v||"").trim().toLowerCase())))].map(b=>b.toString(16).padStart(2,"0")).join("");
const no=(m,c)=>Object.assign(Error(m),{code:c||""});
let hub=null,directHQ=null,directEpoch=0,directBusy=false,life=0;
const BASE="/storage/v1/object/",BUCKET="wd-partners-attachments",ROOT=C.uid+"/ieumon-f06/test-r2/",NAME=/^\d{13}-[0-9a-f]{64}\.json$/,SCOPE=/^demo-[ab]$/,LIMIT=96*1024;
const prefix=scope=>{if(!SCOPE.test(scope))throw no("가상 고객 A·B만 허용됩니다.","BLOCKED");return ROOT+scope};
const digest=async bytes=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",bytes))].map(b=>b.toString(16).padStart(2,"0")).join("");
const path=(scope,name)=>{if(!NAME.test(name))throw no("유효한 버전만 허용됩니다.","INPUT");return prefix(scope)+"/"+name};
function validStorage(m,u,o){
 if(u.search)return false;
 for(const scope of ["demo-a","demo-b"]){
  const p=prefix(scope)+"/";
  if(m==="GET"&&u.pathname.startsWith(BASE+"authenticated/"+BUCKET+"/"+p)&&NAME.test(u.pathname.slice((BASE+"authenticated/"+BUCKET+"/"+p).length)))return true;
  if(m==="POST"&&u.pathname.startsWith(BASE+BUCKET+"/"+p)&&NAME.test(u.pathname.slice((BASE+BUCKET+"/"+p).length)))return o.body instanceof Blob&&o.body.type==="application/json"&&o.body.size>10&&o.body.size<=LIMIT&&o.headers?.["x-upsert"]==="false";
 }
 if(m!=="POST"||u.pathname!==BASE+"list/"+BUCKET)return false;
 try{const b=JSON.parse(o.body);return Object.keys(b).length===4&&["demo-a","demo-b"].some(s=>b.prefix===prefix(s))&&b.limit===100&&Number.isInteger(b.offset)&&b.offset>=0&&b.offset<=10000&&b.sortBy?.column==="name"&&b.sortBy?.order==="desc"}catch{return false}
}
async function out(url,o={}){
 const u=new URL(url),m=o.method||"GET",p=u.pathname;
 const ok=u.origin===C.hq?m==="POST"&&((p==="/auth/v1/token"&&u.search==="?grant_type=id_token")||(p==="/rest/v1/rpc/wdhq_google_login_ready"&&!u.search)||(p==="/auth/v1/logout"&&u.search==="?scope=local")):u.origin===C.hub&&((m==="POST"&&p==="/functions/v1/wd09-hq-owner-test"&&!u.search)||(m==="GET"&&p==="/auth/v1/user"&&!u.search)||validStorage(m,u,o));
 if(!ok)throw no("F06 가상 검수 범위 밖 요청을 차단했습니다.","BLOCKED");
 try{return await F(url,{method:m,headers:o.headers,body:o.body,cache:"no-store",credentials:"omit",redirect:"error",referrerPolicy:"strict-origin",signal:TO(o.ms||20000)})}catch(e){throw no(e?.name==="TimeoutError"?"서버 응답 지연. 재조회 후 다시 시도하세요.":"서버 연결 실패. 재조회 후 다시 시도하세요.","NET")}
}
const claims=t=>{if(typeof t!=='string'||t.length>16384||t.split('.').length!==3)return null;try{const v=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(v),ch=>ch.charCodeAt(0))))}catch{return null}};
const session=(t,user)=>{const c=claims(t);return typeof c?.sub==='string'&&c.sub&&typeof c.session_id==='string'&&c.session_id&&Number.isFinite(c.exp)&&(!user?.id||user.id===c.sub)?{t,id:c.sub,s:c.session_id,x:c.exp*1000,oauth:Array.isArray(c.amr)&&c.amr.some(a=>a?.method==='oauth')}:null};
const hq=()=>{if(directHQ)return directHQ;try{const s=JSON.parse(LS.getItem('wd-admin-auth-v1'));return session(s?.access_token,s?.user)}catch{return null}};
const left=()=>{const n=hq();return hub&&n&&n.id===hub.hq&&n.s===hub.hs&&n.oauth?Math.max(0,Math.min(n.x,hub.until)-Date.now()):0};
const same=()=>left()>0;
const readyHQ=()=>{const h=hq();return !!h&&h.oauth&&h.x>=Date.now()+5000};
async function login(){const epoch=life,h=hq();if(!h)throw no('본진에 먼저 로그인해 주세요. 로그인한 뒤 이 화면으로 돌아와 다시 누르시면 됩니다.','HQ');if(h.x<Date.now()+5000)throw no('본진 로그인 시간이 지났습니다. 본진 화면을 한 번 새로 연 뒤 다시 눌러 주세요.','HQ');if(!h.oauth)throw no('현재 본진은 Google 인증 세션이 아닙니다. 본진에서 로그아웃한 뒤 대표님 Google 계정으로 다시 로그인하고 이음온으로 돌아와 주세요.','HQ');
 const r=await out(C.hub+'/functions/v1/wd09-hq-owner-test',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({hq_access_token:h.t})});
 if(!r.ok)throw no(r.status===401?'본진 로그인 시간이 지났습니다. 본진 화면을 한 번 새로 연 뒤 다시 눌러 주세요.':r.status===403?'현재 로그인 정보에 Google 인증 표시가 있지만 서버에서 대표 권한을 승인하지 않았습니다. 같은 로그인을 반복하지 말고 노아에게 오류 403을 알려 주세요.':'로그인 서버가 답하지 않습니다. 잠시 뒤 다시 눌러 주세요.',r.status===403?'OWNER':r.status===401?'HQ':'NET');
 const {access_token:t}=await r.json().catch(()=>({}));if(!t)throw no('로그인 결과를 확인하지 못했습니다. 다시 눌러 주세요.','NET');
 const v=await out(C.hub+'/auth/v1/user',{headers:{apikey:C.key,Authorization:'Bearer '+t}}),u=v.ok?await v.json():null;
 if(!u||u.is_anonymous||await sha(u.id)!==C.owner||await sha(u.email)!==C.mail)throw no('대표님 보험 자료의 계정이 아니라서 멈췄습니다.','OWNER');
 const n=hq();if(!n||n.id!==h.id||n.s!==h.s)throw no('로그인하는 사이 본진 계정이 바뀌어 멈췄습니다.','HQ');
 const exp=claims(t)?.exp;if(epoch!==life||!Number.isFinite(exp)||exp*1000<=Date.now())throw no('인증 시간이 지났습니다. 다시 로그인해 주세요.','HQ');
 hub={t,hq:h.id,hs:h.s,until:Math.min(exp*1000,Date.now()+30*60*1000)}}
/* TEST-only direct Google login. No shared HQ storage writes, no refresh token persistence, no enrollment. */
const hqPost=(path,body,t)=>out(C.hq+path,{method:'POST',headers:{apikey:C.hk,'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:body===undefined?undefined:JSON.stringify(body)});
const revokeDirect=t=>{if(t)void hqPost('/auth/v1/logout?scope=local',undefined,t).catch(()=>{})};
async function directExchange(credential,nonce,nonceHash,current){
 const q=claims(credential);if(!q||q.aud!==C.gcid||q.nonce!==nonceHash||q.email_verified!==true||!Number.isFinite(q.exp)||q.exp*1000<=Date.now()||await sha(q.email)!==C.gmail)throw no('등록된 대표님 Google 계정을 선택해 주세요.','OWNER');
 if(!current())throw no('로그인 화면이 바뀌었습니다. 다시 시도해 주세요.','HQ');
 const ready=await hqPost('/rest/v1/rpc/wdhq_google_login_ready',{p_login_id:'kfcyk50'});if(!ready.ok||await ready.json().catch(()=>false)!==true)throw no('기존 Google 연결을 확인하지 못했습니다. 계정 연결이나 권한은 변경하지 않았습니다.','HQ');
 if(!current())throw no('로그인 화면이 바뀌었습니다. 다시 시도해 주세요.','HQ');
 const r=await hqPost('/auth/v1/token?grant_type=id_token',{provider:'google',id_token:credential,nonce});if(!r.ok)throw no('Google 인증을 완료하지 못했습니다. 다시 시도해 주세요.','HQ');
 const z=await r.json().catch(()=>({})),h=session(z.access_token,z.user);if(!h||!h.oauth||h.x<Date.now()+5000||!current()){revokeDirect(z.access_token);throw no('Google 인증 세션을 확인하지 못했습니다. 다시 시도해 주세요.','HQ')}
 directHQ=h; // Only access token in closure; never write HQ localStorage or persist refresh token.
 setTimeout(()=>{if(directHQ===h&&h.x<=Date.now()+1000&&hub)W.dispatchEvent(new Event('ielink-out'))},Math.min(2147483647,Math.max(0,h.x-Date.now())));
}
async function directButton(slot,success,status){
 const epoch=++directEpoch,current=()=>epoch===directEpoch&&slot.isConnected;
 if(directBusy){status('로그인을 처리하고 있습니다.');return}
 try{
  status('Google 로그인 준비 중…');
  for(let i=0;i<50&&!W.google?.accounts?.id;i++){await new Promise(r=>setTimeout(r,200));if(!current())return}
  const g=W.google?.accounts?.id;if(!g)throw no('Google 로그인 버튼을 준비하지 못했습니다. 아래 다시 시도를 눌러 주세요.','NET');
  const nonce=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join(''),hash=await sha(nonce);if(!current())return;
  let used=false;g.initialize({client_id:C.gcid,nonce:hash,auto_select:false,button_auto_select:false,use_fedcm_for_button:true,callback:async response=>{
   if(!current()||used||directBusy)return;used=true;directBusy=true;status('대표님 Google 계정을 확인하고 있습니다.');
   try{await directExchange(response?.credential,nonce,hash,current);if(!current()){revokeDirect(directHQ?.t);directHQ=null;return}await success()}
   catch(e){revokeDirect(directHQ?.t);directHQ=null;if(slot.isConnected)status(e.message||'Google 로그인을 다시 시도해 주세요.')}
   finally{directBusy=false;if(slot.isConnected&&used&&!hub){slot.replaceChildren();const b=document.createElement('button');b.type='button';b.textContent='Google 로그인 다시 시도';b.onclick=()=>void directButton(slot,success,status);slot.append(b)}}
  }});
  slot.replaceChildren();g.renderButton(slot,{type:'standard',theme:'outline',size:'large',text:'signin_with',shape:'pill',width:Math.max(180,Math.min(320,slot.clientWidth||280))});status('');
 }catch(e){if(!current())return;status(e.message||'Google 로그인을 준비하지 못했습니다.');slot.replaceChildren();const b=document.createElement('button');b.type='button';b.textContent='Google 로그인 다시 시도';b.onclick=()=>void directButton(slot,success,status);slot.append(b)}
}

const ask=async(url,o={})=>{for(let i=0;;i++){if(!same())throw no('본진 로그인이 바뀌어 저장을 멈췄습니다.','HQ');const r=await out(url,{ms:12000,...o,headers:{apikey:C.key,Authorization:'Bearer '+hub.t,...o.headers}});if(r.status===401&&!i){await login();continue}return r}};
async function list(scope){
 const all=[];for(let offset=0;offset<=10000;offset+=100){
 const r=await ask(C.hub+BASE+"list/"+BUCKET,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prefix:prefix(scope),limit:100,offset,sortBy:{column:"name",order:"desc"}})});
 if(!r.ok)throw no("가상 수첩 서버 조회 실패 ("+r.status+")","READ");const a=await r.json();if(!Array.isArray(a))throw no("목록 응답 확인 필요","READ");all.push(...a.filter(v=>NAME.test(v.name)&&v.id).map(v=>v.name));if(a.length<100)return all.sort().reverse()
 }throw no("검수 기록량 초과","READ")
}
async function get(scope,name){
 if(!name)return {revision:null,record:null,versions:0};
 const p=path(scope,name),r=await ask(C.hub+BASE+"authenticated/"+BUCKET+"/"+p,{ms:60000});
 if(!r.ok)throw no("비공개 검수 버전 조회 실패 ("+r.status+")","READ");
 const bytes=await r.arrayBuffer();if(bytes.byteLength>LIMIT||await digest(bytes)!==name.slice(14,-5))throw no("검수 기록 해시 불일치","READ");
 const obj=JSON.parse(new TextDecoder().decode(bytes));
 if(obj.schema!=="ieumon-f06-synthetic-v2"||obj.scope!==scope||!(obj.previous===null||NAME.test(obj.previous)))throw no("고객별 검수 범위 불일치","READ");
 const record=await W.IEF06Model.validate(scope,obj.record);return {revision:name,record}
}
async function read(scope){
 if(!same())throw no("대표님 보험 계정 로그인 후 이용해 주세요.","OWNER");const names=await list(scope),result=await get(scope,names[0]||null);return {...result,versions:names.length}
}
async function save(scope,value){
 if(!same())throw no("대표님 보험 계정 로그인 후 이용해 주세요.","OWNER");
 if(!value||!Object.hasOwn(value,"expected"))throw no("저장 요청의 이전 버전을 확인하세요.","INPUT");
 const record=await W.IEF06Model.validate(scope,value.record),names=await list(scope),prev=names[0]||null;
 if(value.expected!==prev)throw no("다른 화면에서 변경했습니다. 서버 재조회 후 다시 시도하세요.","CONFLICT");
 const str=JSON.stringify({schema:"ieumon-f06-synthetic-v2",scope,previous:prev,record}),blob=new Blob([str],{type:"application/json"}),hash=await digest(await blob.arrayBuffer());
 if(blob.size>LIMIT)throw no("검수 자료 저장 한도 초과","INPUT");
 const name=Math.max(Date.now(),prev?Number(prev.slice(0,13))+1:0)+"-"+hash+".json";
 const r=await ask(C.hub+BASE+BUCKET+"/"+path(scope,name),{method:"POST",headers:{"Content-Type":"application/json","x-upsert":"false","Cache-Control":"0"},body:blob,ms:60000});
 if(!r.ok)throw no("가상 수첩 서버 저장 실패 ("+r.status+")","WRITE");
 const reread=await get(scope,name),latest=await list(scope);
 if(latest[0]!==name||JSON.stringify(reread.record)!==JSON.stringify(record))throw no("동시 수정 감지. 저장 기록을 보존했으며 서버 재조회가 필요합니다.","CONFLICT");
 return {...reread,versions:latest.length}
}
function leave(){const d=directHQ?.t;life++;directEpoch++;hub=directHQ=null;revokeDirect(d)}
W.addEventListener("pagehide",()=>{life++;directEpoch++;hub=directHQ=null});
W.addEventListener("storage",e=>{if((e.key==="wd-admin-auth-v1"||e.key===null)&&hub&&!directHQ&&!same())W.dispatchEvent(new Event("ielink-out"))});
Object.defineProperty(W,"IEF06Cloud",{value:Object.freeze({login,directButton,read,save,same,readyHQ,leave}),writable:false,configurable:false});
})();

