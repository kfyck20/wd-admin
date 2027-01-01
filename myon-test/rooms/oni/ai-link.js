/* 온이에게 말 걸기 옆의 "연결 확인". TEST 전용.
   서버 연결, 대표님 확인, AI 대답을 따로 보여 준다.
   서버 잠금이 풀리고 승인된 때에만 정해진 말 셋 가운데 하나를 눌러 한 번 묻는다. 저절로 묻거나 다시 묻지 않는다.
   로그인 값은 이 함수 안의 변수에만 잠깐 있고 저장, 주소, 기록 어디에도 남기지 않는다. */
(()=>{'use strict';
if(location.origin!=='https://admin.wdwave.kr'||!window.ONI||document.getElementById('oni-ai-link'))return;
const API='https://mepzmhvwpkpfhjiwlyzc.supabase.co/functions/v1/myon-oni-ai-link-test-v1',VER='myon-oni-ai-link-test-v1';
const CLIENT='525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com',LIFE=285000,MODEL='gemini-3.1-flash-lite',ASK=['온이 테스트: 인사 한 문장','온이 테스트: 물 마시기 알림 한 문장','온이 테스트: 공부 계획 한 문장']; // nonce 5분보다 조금 짧게
const {open,el}=window.ONI,box=document.querySelector('.oni'),card=document.querySelector('.card');if(!box||!card)return;
document.head.append(el('style','',`
#oni-ai-link{min-height:44px;padding:0 16px;border:0;border-radius:99px;background:#fffdf4;color:#2c5a40;font:inherit;font-weight:700;font-size:16px;white-space:nowrap;cursor:pointer;box-shadow:0 4px 14px #3b260f40;position:absolute;left:calc(50% + 96px);bottom:10px}
.ai-rows{display:grid;gap:8px;margin:14px 0}.ai-rows div{display:grid;grid-template-columns:96px 1fr;gap:10px;padding:12px 14px;border-radius:14px;background:#f4eedb;font-size:17px;line-height:1.45}
.ai-rows b{font-weight:700}.ai-rows [data-s=ok] span{color:#1f6a41;font-weight:700}.ai-rows [data-s=bad] span{color:#9a3a22;font-weight:700}
.card .ai-again{display:block;width:100%;min-height:48px;margin:12px 0 0;border:0;border-radius:99px;background:#2c5a40;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}

.ai-ask{display:grid;gap:8px;margin:12px 0}.ai-ask:empty{display:none}.ai-ask button{min-height:48px;padding:0 16px;border:2px solid #2c5a40;border-radius:14px;background:#fffdf4;color:#2c5a40;font:inherit;font-size:17px;font-weight:700;cursor:pointer}
.ai-ask button:disabled{border-color:#cfc7ae;background:#f4eedb;color:#5f5a48;cursor:default}
.ai-say{margin:12px 0;padding:14px 16px;border-radius:14px;background:#e6f0df;color:#1f3d2b;font-size:18px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}.ai-say:empty{display:none}
.ai-g{min-height:44px;display:grid;justify-items:center}.ai-g:empty{display:none}
@media(max-width:720px){#oni-ai-link{left:auto;right:0;bottom:-8px}}`));
const b=el('button','','연결 확인');b.id='oni-ai-link';b.type='button';box.append(b);
let run=0,stop=null,lib=null,slot=null; // slot: 로그인 값. 쓰거나 닫거나 시간이 지나면 바로 비운다
const gis=()=>window.google?.accounts?.id?Promise.resolve():lib||=new Promise((y,n)=>{const s=el('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>window.google?.accounts?.id?y():n(Error('gis'));s.onerror=()=>{s.remove();n(Error('gis'))};document.head.append(s)}).catch(e=>{lib=null;throw e});
function end(){run++;slot=null;stop?.abort();stop=null;try{window.google?.accounts?.id?.cancel()}catch(_){}}
async function call(body,signal,ms=12000){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.any?AbortSignal.any([signal,AbortSignal.timeout(ms)]):signal});
 const j=await r.json().catch(()=>null);if(j?.test_only!==true||j.version!==VER)throw Error('shape');return {...j,status:r.status}} // 실제 HTTP 상태가 먼저
const JWT=/^[\w-]+\.[\w-]+\.[\w-]+$/;
function start(){end();const my=run,born=Date.now(),late=()=>Date.now()-born>=LIFE,ctl=stop=new AbortController(),live=()=>my===run&&root.isConnected;
 const root=el('div'),rows=el('div','ai-rows'),g=el('div','ai-g'),ask=el('div','ai-ask'),say=el('p','ai-say'),note=el('p','note'),again=el('button','ai-again','다시 확인');note.setAttribute('role','status');again.type='button';again.onclick=()=>{b.focus({preventScroll:true});start()};
 const row=n=>{const d=el('div'),t=el('span');d.append(el('b','',n),t);rows.append(d);return (x,s='')=>{t.textContent=x;d.dataset.s=s}};
 const server=row('서버'),owner=row('대표님'),ai=row('AI 대답');server('확인하고 있어요');owner('로그인 전이에요');ai('확인하고 있어요');
 const LOCK='비용을 확인하기 전이라 온이는 아직 AI로 대답하지 않아요.';
 const lock=j=>j.provider_enabled===false?ai('잠겨 있어요'):ai('잠금을 확인하지 못했어요','bad');
 root.append(rows,g,ask,say,note,again);open('연결 확인',root);
 const seen=new MutationObserver(()=>{if(!root.isConnected){seen.disconnect();clearTimeout(old);if(my===run)end()}});seen.observe(card,{childList:true});let old=0,used=false;
 const fail=x=>{g.replaceChildren();ask.replaceChildren();say.textContent='';note.textContent=x};
 const gone=()=>{if(live()){end();fail('로그인 시간이 지났어요. 다시 확인을 눌러 주세요.')}};
 const v2=p=>p.revision===2&&p.model===MODEL&&p.synthetic_only===true&&p.storage===false&&p.day_limit===3&&p.max_output_tokens===256&&p.max_answer_chars===500&&JSON.stringify(p.message_choices)===JSON.stringify(ASK);
 const choices=send=>ask.replaceChildren(...ASK.map(m=>{const x=el('button','',m.replace('온이 테스트: ',''));x.type='button';x.disabled=!send;if(send)x.onclick=()=>send(m);return x}));
 const WHY={TEST_QUOTA_OR_APPROVAL_EXHAUSTED:'지금은 더 물을 수 없어요. 승인이나 오늘 횟수를 다 썼어요.',PROVIDER_QUOTA_EXHAUSTED:'제미나이 무료 한도를 다 썼어요. 내일 다시 물어 주세요.',PROVIDER_ACCESS_OR_BILLING_BLOCK:'제미나이가 연결을 막았어요. 노아1에게 알려 주세요.',PROVIDER_RESPONSE_REJECTED:'쓸 수 없는 대답이 와서 지웠어요.'};
 // 한 번 로그인에 한 번만 묻는다. 누르는 순간 로그인 값은 이 화면에서 버린다.
 const once=async message=>{if(!live()||!slot)return;if(late())return gone();const body={action:'chat',credential:slot,message};slot=null;clearTimeout(old);choices(null);ai('온이가 생각하고 있어요');note.textContent='';
  try{const r=await call(body,ctl.signal,20000);if(!live())return;
   if(r.status===200&&r.ok===true&&r.provider_enabled===true&&r.provider_calls===1&&v2(r)&&typeof r.answer==='string'&&r.answer.trim()&&[...r.answer].length<=500){ai('대답했어요','ok');ask.replaceChildren();say.textContent=r.answer;note.textContent='제미나이가 쓴 대답이에요. 온이의 집에는 저장하지 않았어요.';return}
   if(r.status===401){ai('대답하지 못했어요','bad');owner('확인하지 못했어요','bad');return fail('로그인을 다시 확인해 주세요.')}
   if(r.status===503&&r.code==='MODEL_COST_UNVERIFIED'){ai('잠겨 있어요');return fail(LOCK)}
   ai('대답하지 못했어요','bad');fail((r.status!==200&&Object.hasOwn(WHY,r.code)&&WHY[r.code])||'온이의 대답을 받지 못했어요. 이번에 물은 것도 횟수에 들어갈 수 있어요.')
  }catch(_){if(live()){ai('대답하지 못했어요','bad');fail('온이의 대답을 받지 못했어요. 이번에 물은 것도 횟수에 들어갈 수 있어요.')}}
  finally{body.credential=null}};
 const got=async res=>{if(!live()||used)return;if(late())return gone();let credential=res?.credential;if(typeof credential!=='string'||credential.length>6000||!JWT.test(credential)){note.textContent='로그인 값을 받지 못했어요. 다시 눌러 주세요.';return}used=true;clearTimeout(old);g.replaceChildren();owner('확인하고 있어요');note.textContent='';
  try{const p=await call({action:'probe',credential},ctl.signal);if(!live())return;
   if(p.status===401){owner('확인하지 못했어요','bad');return fail('대표님 계정인지 보시고 다시 확인을 눌러 주세요.')}
   if(p.status!==200||p.ok!==true||p.auth!=='owner'||p.transport!=='connected')throw Error('probe');
   owner('확인했어요','ok');if(p.provider_enabled===false&&p.code==='MODEL_COST_UNVERIFIED'){ai('잠겨 있어요');note.textContent=LOCK;if(v2(p))choices(null)}
   else if(p.provider_enabled===true&&p.code==='TEST_APPROVAL_REQUIRED'&&p.provider_calls===0&&v2(p)){if(late())return gone();ai('서버가 준비됐어요','ok');note.textContent='하나를 누르면 승인을 확인한 뒤 한 번만 물어요.';old=setTimeout(gone,Math.max(0,LIFE-(Date.now()-born)));slot=credential;choices(once)}
   else{ai('잠금을 확인하지 못했어요','bad');note.textContent='노아1에게 서버 잠금을 봐 달라고 해 주세요.'}
  }catch(_){if(live()){owner('확인하지 못했어요','bad');fail('서버 대답을 받지 못했어요. 잠시 뒤 다시 확인을 눌러 주세요.')}}
  finally{credential=null}};
 (async()=>{let c;try{c=await call({action:'challenge'},ctl.signal);if(c.status!==200||c.ok!==true||typeof c.nonce!=='string'||!c.nonce)throw Error('challenge')}
  catch(_){if(live()){server('연결하지 못했어요','bad');ai('확인하지 못했어요');fail('잠시 뒤 다시 확인을 눌러 주세요.')}return}
  if(!live())return;server('연결됐어요','ok');lock(c);note.textContent='대표님 Google 계정으로 한 번 로그인해 주세요.';
  old=setTimeout(gone,Math.max(0,LIFE-(Date.now()-born)));
  try{await gis();if(!live())return;if(late())return gone();const id=window.google.accounts.id;id.initialize({client_id:CLIENT,nonce:c.nonce,callback:got,auto_select:false});id.renderButton(g,{theme:'outline',size:'large',text:'signin_with',shape:'pill',locale:'ko',width:Math.min(280,Math.floor(g.clientWidth||rows.clientWidth||280))})}
  catch(_){if(live()){clearTimeout(old);fail('Google 로그인 단추를 불러오지 못했어요. 다시 확인을 눌러 주세요.')}}})()}
b.onclick=start;addEventListener('pagehide',()=>{if(stop){end();window.ONI.close()}});
})();
