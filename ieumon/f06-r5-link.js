/* F06-04 R3 고객수첩 사진 저장. f06-cloud-link.js의 대표님 로그인과 저장 규칙을 그대로 쓰고, 가상 고객 전용 새 칸(test-r5)에만 더한다. 기존 기록은 읽거나 고치지 않는다 */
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
const BASE="/storage/v1/object/",BUCKET="wd-partners-attachments",ROOT=C.uid+"/ieumon-f06/test-r5/",NAME=/^\d{13}-[0-9a-f]{64}\.json$/,SCOPES=["demo-a","demo-b"],KINDS=["sent","check"],LIMIT=3*1024*1024;
const prefix=(scope,kind)=>{if(!SCOPES.includes(scope)||!KINDS.includes(kind))throw no("가상 고객 A와 B만 쓸 수 있습니다.","BLOCKED");return ROOT+scope+"/"+kind};
const digest=async bytes=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",bytes))].map(b=>b.toString(16).padStart(2,"0")).join("");
const path=(scope,kind,name)=>{if(!NAME.test(name))throw no("저장 이름을 확인하지 못했습니다.","INPUT");return prefix(scope,kind)+"/"+name};
/* 읽기, 목록, 새 파일 추가만 한다. 고치기와 지우기는 없다(x-upsert:false) */
function validStorage(m,u,o){
 if(u.search)return false;const all=SCOPES.flatMap(s=>KINDS.map(k=>prefix(s,k)));
 for(const q of all){const g=BASE+"authenticated/"+BUCKET+"/"+q+"/",w=BASE+BUCKET+"/"+q+"/";
  if(m==="GET"&&u.pathname.startsWith(g)&&NAME.test(u.pathname.slice(g.length)))return true;
  if(m==="POST"&&u.pathname.startsWith(w)&&NAME.test(u.pathname.slice(w.length)))return o.body instanceof Blob&&o.body.type==="application/json"&&o.body.size>10&&o.body.size<=LIMIT&&o.headers?.["x-upsert"]==="false"}
 if(m!=="POST"||u.pathname!==BASE+"list/"+BUCKET)return false;
 try{const b=JSON.parse(o.body);return Object.keys(b).length===4&&all.includes(b.prefix)&&b.limit===100&&Number.isInteger(b.offset)&&b.offset>=0&&b.offset<=10000&&b.sortBy?.column==="name"&&b.sortBy?.order==="desc"}catch{return false}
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
async function list(scope,kind){
 const all=[];for(let offset=0;offset<=10000;offset+=100){
  const r=await ask(C.hub+BASE+"list/"+BUCKET,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prefix:prefix(scope,kind),limit:100,offset,sortBy:{column:"name",order:"desc"}})});
  if(!r.ok)throw no("보낸 자료를 불러오지 못했습니다 ("+r.status+")","READ");const a=await r.json();if(!Array.isArray(a))throw no("목록을 확인하지 못했습니다.","READ");all.push(...a.filter(v=>NAME.test(v.name)&&v.id).map(v=>v.name));if(a.length<100)return all.sort().reverse()
 }throw no("자료가 너무 많습니다.","READ")
}
async function get(scope,kind,name){
 const r=await ask(C.hub+BASE+"authenticated/"+BUCKET+"/"+path(scope,kind,name),{ms:60000});
 if(!r.ok)throw no("보낸 자료를 열지 못했습니다 ("+r.status+")","READ");
 const bytes=await r.arrayBuffer();if(bytes.byteLength>LIMIT||await digest(bytes)!==name.slice(14,-5))throw no("저장된 자료가 원래와 다릅니다.","READ");
 const v=JSON.parse(new TextDecoder().decode(bytes));if(v.schema!=="ieumon-f06-r5"||v.scope!==scope||v.kind!==kind)throw no("다른 고객의 자료라서 열지 않았습니다.","READ");return v
}
/* 저장한 뒤 서버에서 다시 읽어 똑같은지 확인한다. 응답이 끊기면 목록에서 찾아보고 있으면 저장된 것으로 본다 */
async function add(scope,kind,value){
 const text=JSON.stringify({schema:"ieumon-f06-r5",scope,kind,...value}),blob=new Blob([text],{type:"application/json"});if(blob.size>LIMIT)throw no("사진이 너무 큽니다. 장수를 줄여 주세요.","INPUT");
 const name=value.at+"-"+await digest(await blob.arrayBuffer())+".json";let lost=null;
 try{const r=await ask(C.hub+BASE+BUCKET+"/"+path(scope,kind,name),{method:"POST",headers:{"Content-Type":"application/json","x-upsert":"false","Cache-Control":"0"},body:blob,ms:60000});if(!r.ok&&r.status!==409&&r.status!==400)throw no("저장하지 못했습니다 ("+r.status+"). 다시 눌러 주세요.","WRITE");if(!r.ok)lost=no("저장하지 못했습니다 ("+r.status+"). 다시 눌러 주세요.","WRITE")}catch(e){if(e.code!=="NET")throw e;lost=e}
 if(lost&&!(await list(scope,kind)).includes(name))throw lost;
 const back=await get(scope,kind,name);return {name,value:back}
}
function leave(){const d=directHQ?.t;life++;directEpoch++;hub=directHQ=null;revokeDirect(d)}
W.addEventListener("pagehide",()=>{life++;directEpoch++;hub=directHQ=null});
W.addEventListener("storage",e=>{if((e.key==="wd-admin-auth-v1"||e.key===null)&&hub&&!directHQ&&!same())W.dispatchEvent(new Event("ielink-out"))});
Object.defineProperty(W,"IEF06R5",{value:Object.freeze({login,directButton,list,get,add,same,readyHQ,leave}),writable:false,configurable:false});
})();

