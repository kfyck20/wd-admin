/* 온이에게 말 걸기 옆의 "연결 확인". TEST 전용.
   서버 연결, 대표님 확인, AI 대답을 따로 보여 준다. AI 모델과 chat은 부르지 않는다.
   로그인 값은 이 함수 안의 변수에만 잠깐 있고 저장, 주소, 기록 어디에도 남기지 않는다. */
(()=>{'use strict';
if(location.origin!=='https://admin.wdwave.kr'||!window.ONI||document.getElementById('oni-ai-link'))return;
const API='https://mepzmhvwpkpfhjiwlyzc.supabase.co/functions/v1/myon-oni-ai-link-test-v1',VER='myon-oni-ai-link-test-v1';
const CLIENT='525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com',LIFE=285000; // nonce 5분보다 조금 짧게
const {open,el}=window.ONI,box=document.querySelector('.oni'),card=document.querySelector('.card');if(!box||!card)return;
document.head.append(el('style','',`
#oni-ai-link{min-height:44px;padding:0 16px;border:0;border-radius:99px;background:#fffdf4;color:#2c5a40;font:inherit;font-weight:700;font-size:16px;white-space:nowrap;cursor:pointer;box-shadow:0 4px 14px #3b260f40;position:absolute;left:calc(50% + 96px);bottom:10px}
.ai-rows{display:grid;gap:8px;margin:14px 0}.ai-rows div{display:grid;grid-template-columns:96px 1fr;gap:10px;padding:12px 14px;border-radius:14px;background:#f4eedb;font-size:17px;line-height:1.45}
.ai-rows b{font-weight:700}.ai-rows [data-s=ok] span{color:#1f6a41;font-weight:700}.ai-rows [data-s=bad] span{color:#9a3a22;font-weight:700}
.card .ai-again{display:block;width:100%;min-height:48px;margin:12px 0 0;border:0;border-radius:99px;background:#2c5a40;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}
.ai-g{min-height:44px;display:grid;justify-items:center}.ai-g:empty{display:none}
@media(max-width:720px){#oni-ai-link{left:auto;right:0;bottom:-8px}}`));
const b=el('button','','연결 확인');b.id='oni-ai-link';b.type='button';box.append(b);
let run=0,stop=null,lib=null;
const gis=()=>window.google?.accounts?.id?Promise.resolve():lib||=new Promise((y,n)=>{const s=el('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>window.google?.accounts?.id?y():n(Error('gis'));s.onerror=()=>{s.remove();n(Error('gis'))};document.head.append(s)}).catch(e=>{lib=null;throw e});
function end(){run++;stop?.abort();stop=null;try{window.google?.accounts?.id?.cancel()}catch(_){}}
async function call(body,signal){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.any?AbortSignal.any([signal,AbortSignal.timeout(12000)]):signal});
 const j=await r.json().catch(()=>null);if(j?.test_only!==true||j.version!==VER)throw Error('shape');return {...j,status:r.status}} // 실제 HTTP 상태가 먼저
const JWT=/^[\w-]+\.[\w-]+\.[\w-]+$/;
function start(){end();const my=run,ctl=stop=new AbortController(),live=()=>my===run&&root.isConnected;
 const root=el('div'),rows=el('div','ai-rows'),g=el('div','ai-g'),note=el('p','note'),again=el('button','ai-again','다시 확인');note.setAttribute('role','status');again.type='button';again.onclick=()=>{b.focus({preventScroll:true});start()};
 const row=n=>{const d=el('div'),t=el('span');d.append(el('b','',n),t);rows.append(d);return (x,s='')=>{t.textContent=x;d.dataset.s=s}};
 const server=row('서버'),owner=row('대표님'),ai=row('AI 대답');server('확인하고 있어요');owner('로그인 전이에요');ai('확인하고 있어요');
 const LOCK='비용을 확인하기 전이라 온이는 아직 AI로 대답하지 않아요.';
 const lock=j=>j.provider_enabled===false?ai('잠겨 있어요'):ai('잠금을 확인하지 못했어요','bad');
 root.append(rows,g,note,again);open('연결 확인',root);
 const seen=new MutationObserver(()=>{if(!root.isConnected){seen.disconnect();clearTimeout(old);if(my===run)end()}});seen.observe(card,{childList:true});let old=0,used=false;
 const fail=x=>{g.replaceChildren();note.textContent=x};
 const got=async res=>{if(!live()||used)return;let credential=res?.credential;if(typeof credential!=='string'||credential.length>6000||!JWT.test(credential)){note.textContent='로그인 값을 받지 못했어요. 다시 눌러 주세요.';return}used=true;clearTimeout(old);g.replaceChildren();owner('확인하고 있어요');note.textContent='';
  try{const p=await call({action:'probe',credential},ctl.signal);if(!live())return;
   if(p.status===401){owner('확인하지 못했어요','bad');return fail('대표님 계정인지 보시고 다시 확인을 눌러 주세요.')}
   if(p.status!==200||p.ok!==true||p.auth!=='owner'||p.transport!=='connected')throw Error('probe');
   owner('확인했어요','ok');if(p.provider_enabled===false&&p.code==='MODEL_COST_UNVERIFIED'){ai('잠겨 있어요');note.textContent=LOCK}else{ai('잠금을 확인하지 못했어요','bad');note.textContent='노아1에게 서버 잠금을 봐 달라고 해 주세요.'}
  }catch(_){if(live()){owner('확인하지 못했어요','bad');fail('서버 대답을 받지 못했어요. 잠시 뒤 다시 확인을 눌러 주세요.')}}
  finally{credential=null}};
 (async()=>{let c;try{c=await call({action:'challenge'},ctl.signal);if(c.status!==200||c.ok!==true||typeof c.nonce!=='string'||!c.nonce)throw Error('challenge')}
  catch(_){if(live()){server('연결하지 못했어요','bad');ai('확인하지 못했어요');fail('잠시 뒤 다시 확인을 눌러 주세요.')}return}
  if(!live())return;server('연결됐어요','ok');lock(c);note.textContent='대표님 Google 계정으로 한 번 로그인해 주세요.';
  old=setTimeout(()=>{if(live()){end();fail('로그인 시간이 지났어요. 다시 확인을 눌러 주세요.')}},LIFE);
  try{await gis();if(!live())return;const id=window.google.accounts.id;id.initialize({client_id:CLIENT,nonce:c.nonce,callback:got,auto_select:false});id.renderButton(g,{theme:'outline',size:'large',text:'signin_with',shape:'pill',locale:'ko',width:Math.min(280,Math.floor(g.clientWidth||rows.clientWidth||280))})}
  catch(_){if(live()){clearTimeout(old);fail('Google 로그인 단추를 불러오지 못했어요. 다시 확인을 눌러 주세요.')}}})()}
b.onclick=start;addEventListener('pagehide',()=>{if(stop){end();window.ONI.close()}});
})();
