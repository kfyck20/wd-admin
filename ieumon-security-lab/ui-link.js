/* Isolated synthetic lab adapter, not a production authentication or data connector. */
(()=>{
'use strict';
const id='11111111-1111-4111-8111-111111111111';
let token='',factor='',until=0,epoch=0,timer=0,started=0;
const $=s=>document.querySelector(s);
const fail=()=>{throw Error('격리 TEST 인증 또는 권한 확인 실패')};
const rpc=async(p,b,t=token)=>{const r=await fetch('/api/'+p,{method:b===undefined?'GET':'POST',headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:b===undefined?undefined:JSON.stringify(b),cache:'no-store',redirect:'error'});if(!r.ok)fail();return r.json()};
const auth=(p,b,t)=>rpc('auth/v1/'+p,b,t);
const action=(op,label)=>rpc('rest/v1/rpc/lab_action',{p_id:id,p_op:op,p_label:label??null});
const history=()=>rpc('rest/v1/rpc/lab_history',{});
const aal=()=>{try{return JSON.parse(atob(token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).aal}catch{return ''}};
const ready=()=>!!token&&aal()==='aal2'&&Date.now()<until;
function leave(){const t=token;epoch++;token='';factor='';until=0;started=0;clearTimeout(timer);$('#lab-panel')?.remove();return t?fetch('/api/auth/v1/logout?scope=local',{method:'POST',headers:{Authorization:'Bearer '+t}}).then(r=>r.ok,()=>false):Promise.resolve(true);}
function lock(){const pending=leave();dispatchEvent(new Event('ielink-out'));void pending.then(ok=>{if(!ok){const m=$('#lab-msg');if(m)m.textContent='화면 잠금 완료. 서버 세션 종료 확인 실패; 다시 인증하지 마세요.'}});}
function checkExpiry(){if(until&&Date.now()>=until)lock();}
addEventListener('focus',checkExpiry);document.addEventListener('visibilitychange',checkExpiry);
function node(tag,id,text){const x=document.createElement(tag);if(id)x.id=id;if(text)x.textContent=text;return x}
function button(id,text,fn){const x=node('button',id,text);x.type='button';x.addEventListener('click',fn);return x}
function input(id,type,placeholder){const x=node('input',id);x.type=type;x.placeholder=placeholder;x.autocomplete='off';x.setAttribute('aria-label',placeholder);return x}
async function directButton(slot,go){
 document.querySelectorAll('#lab-form').forEach(x=>x.remove());slot.replaceChildren();const form=node('div','lab-form');
 const title=node('p',null,'격리 TEST · 가상 계정만 사용 · 운영 연결 없음'),email=input('lab-email','email','가상 이메일'),pw=input('lab-password','password','가상 비밀번호'),msg=node('p','lab-msg');msg.setAttribute('role','status');
 const login=button('lab-login','TEST 독립 로그인',async()=>{
  login.disabled=true;msg.textContent='확인 중';
  try{const password=pw.value;pw.value='';const r=await auth('token?grant_type=password',{email:email.value,password},'');token=r.access_token;started=Date.now();const u=await auth('user');let f=u.factors?.find(x=>x.factor_type==='totp'&&x.status==='verified');
   const box=node('div','lab-mfa');let seed;
   if(!f){f=await auth('factors',{factor_type:'totp',friendly_name:'isolated-ui'});seed=node('code','lab-seed',f.totp.secret);box.append(node('p',null,'가상 인증기 등록 키'),seed)}
   factor=f.id;const code=input('lab-code','text','6자리 인증번호');code.inputMode='numeric';code.maxLength=6;
   const verify=button('lab-verify','2단계 인증 확인',async()=>{verify.disabled=true;try{const c=await auth('factors/'+factor+'/challenge',{});const v=await auth('factors/'+factor+'/verify',{challenge_id:c.id,code:code.value});code.value='';token=v.access_token;if(aal()!=='aal2')fail();until=started+1800000;if(!ready())fail();clearTimeout(timer);timer=setTimeout(lock,Math.max(0,until-Date.now()));seed?.remove();msg.textContent='2단계 인증 통과';slot.replaceChildren();go()}catch{code.value='';msg.textContent='인증번호 불일치 또는 만료';}finally{verify.disabled=false}});
   box.append(code,verify);form.replaceChildren(title,box,msg);msg.textContent='2단계 인증 필요';
  }catch{leave();msg.textContent='가상 로그인 실패'}finally{login.disabled=false}
 });
 form.append(title,email,pw,login,msg);slot.append(form)
}
const names='wd_partners_customers wd_partners_contracts wd_partners_communications wd_partners_claim_records wd_partners_design_requests wd_partners_todos wd_partners_quickmemo wd_partners_preferences wd_partners_home_flow wd_partners_consultations wd_partners_hub_system_accounts wd_partners_coverage_history wd_partners_terms_links wd_test_sales_months wd_partners_terms_catalog wd_partners_managers wd_ieumon_records'.split(' ');
function panel(label){
 let p=$('#lab-panel');if(p)return;
 p=node('section','lab-panel');p.setAttribute('aria-label','격리 보안 검수');
 p.style.cssText='position:fixed;bottom:8px;left:8px;z-index:99999;background:white;color:#222;border:2px solid #6652b5;border-radius:10px;padding:12px;width:min(340px,calc(100vw - 16px));max-height:38vh;overflow:auto;font:14px sans-serif;';
 const field=input('lab-label','text','가상 기록 수정'),status=node('p','lab-status'),list=node('div','lab-events');field.value=label;
 const get=async()=>{if(!ready())fail();const m=epoch,e=await history();if(!e.ok||m!==epoch||!ready())fail();list.replaceChildren(...e.events.map(x=>node('p',null,x.operation+' '+x.outcome+' '+x.happened_at)));};
 const save=button('lab-save','가상 기록 저장',async()=>{const m=epoch;save.disabled=true;try{if(!ready())fail();const a=await action('update',field.value);if(!a.ok)fail();const b=await action('read');if(!b.ok||b.label!==field.value||m!==epoch||!ready())fail();status.textContent='서버 저장·재조회 완료';await get();$('[data-a="rda"]')?.click()}catch{status.textContent='저장 또는 재조회 실패'}finally{save.disabled=false}});
 p.append(node('strong',null,'격리 보안 TEST · 가상자료'),field,save,button('lab-history','접근기록 다시 읽기',()=>get().catch(()=>{status.textContent='접근기록 조회 실패'})),button('lab-lock','로그아웃',lock),status,list);document.body.append(p)
}
window.IELINK={sep:true,hqReady:()=>false,directButton,ready:()=>false,has:ready,same:ready,left:()=>Math.max(0,until-Date.now()),login:async()=>{if(!ready())fail()},leave,
 load:async()=>{if(!ready())fail();const m=epoch,r=await action('read');if(!r.ok||m!==epoch||!ready())fail();const rows=Object.fromEntries(names.map(n=>[n,[]]));rows.wd_partners_todos=[{id:1,uid:'LAB',txt:r.label,date:new Date(Date.now()+324e5).toISOString().slice(0,10),done:false}];panel(r.label);return {rows,vault:{},memo2:'',miss:[],odd:{}}},
 goo:()=>false,google:async()=>fail(),tasks:async()=>fail(),events:async()=>fail(),folder:async()=>fail(),dr:()=>false};
})();
