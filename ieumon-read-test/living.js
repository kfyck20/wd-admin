/* 살아 있는 온이 (N20·N35 시안). 온이의 모습은 화면에 이미 나온 실제 신호에서만 바뀐다.
   저장, 조회, 권한은 하지 않는다. 읽는 신호: 온이 업무 규칙(.ost), 화면의 알림(#toast), 업무 화면 열기(#engw),
   나만의 업무실 저장(N35 data-phase), 찾기 칸 입력, 마지막으로 만지신 시각.
   업무센터에서 가져온 방식: 상태 목록 하나, 상태가 바뀔 때만 이동, 화면이 가려지면 멈춤, 움직임 줄이기 존중. */
(()=>{'use strict';
const ST={ // 상태: [자세, 말, 지점장실 자리 %]
 idle:['idle','',57],hello:['hello','어서 오세요',57],find:['book','찾고 있어요',73],work:['work','일하고 있어요',61],
 save:['carry','저장하고 있어요',66],check:['tidy','다시 읽어 확인하고 있어요',70],ask:['wait','대표님 확인을 기다려요',49],
 done:['report','마쳤어요',49],fail:['confirm','저장하지 못했어요. 확인해 주세요',49],rest:['rest','쉬고 있어요',69]};
ST.call=['phone','전화를 연결하고 있어요',61];
const HOLD={call:5000,done:4200,fail:8000,hello:2600,find:1300},REST=180000;
const OST={SEARCHING:'find',AWAITING_APPROVAL:'ask',SAVING:'save',VERIFYING_READBACK:'check',COMPLETED:'done',FAILED:'fail'};
const $=s=>document.querySelector(s),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let st='idle',say='',timer=0,restT=0,count=null;const log=[];
/* 방마다 온이가 서는 자리(그림 폭 %). 온이 없는 배경은 노아 제작(12-29). 원래 그림은 그대로 두고 화면에서만 바꿔 보여 준다 */
const P=(idle,find,work,save,ask,rest)=>({idle,hello:idle,find,work,call:work,save,check:save,ask,done:ask,fail:ask,rest});
const ROOMS=[{art:'.ie8-boss-art',h:36,b:41},
 {art:'.ie6-cust-art',bg:'customer',h:40,at:P(20,12,17,78,75,24)},
 {art:'.ie9-ins-art',bg:'ins',h:36,at:P(46,85,47,84,46,85)},
 {art:'.ie11-lib-art',bg:'lib',h:40,at:P(59,34,56,48,59,62)}];
/* 그림 양옆이 잘리는 휴대폰에서는 보이는 폭에 맞춰 자리를 옮긴다 */
const fit=(h,v)=>{const w=h.clientWidth,t=h.clientHeight;if(!w||!t)return v;const k=t*1800/640/w;return Math.min(88,Math.max(12,k>1?50+(v-50)*k:v))};
/* 노아 동작 그림 6장(oni-motion)과 기존 나온 자세(oni-pose)를 함께 쓴다 */
const NEW=new Set(['idle','rest','book','phone','carry','confirm']);
const pose=n=>{const i=new Image;i.className='lv-pose'+(NEW.has(n)?' n':'');i.alt='';i.src=(NEW.has(n)?'img/oni-motion/':'img/oni-pose/')+n+'.webp';i.dataset.p=n;return i};
function dress(a){const [p]=ST[st],sp=a.querySelector('.n35-oni-sprite'),old=a.querySelector('.lv-pose');
 if(sp)sp.hidden=true;if(old&&old.dataset.p!==p)old.remove();if(!a.querySelector('.lv-pose'))a.append(pose(p));a.classList.toggle('rest',p==='rest')}
/* 거리만큼 걷는다. 걷는 동안에는 여덟 장 걷기 그림, 도착하면 지금 상태의 자세 */
function walk(a,to,from,set,unit=16){if(from===to||from==null||calm()||document.hidden){a.classList.remove('go');a.querySelector('.lv-walk')?.remove();set(to);dress(a);return}
 const t=Math.max(.5,Math.abs(to-from)/unit),me=a._w=(a._w||0)+1;a.style.setProperty('--lv-t',t+'s');a.classList.add('go');a.classList.toggle('left',to<from);
 const sp=a.querySelector('.n35-oni-sprite');if(sp)sp.hidden=true;a.querySelector('.lv-pose')?.remove();a.classList.remove('rest');if(!a.querySelector('.lv-walk')){const w=document.createElement('span');w.className='lv-walk';a.append(w)}
 requestAnimationFrame(()=>{set(to);setTimeout(()=>{if(me!==a._w||!a.isConnected)return;a.classList.remove('go');a.querySelector('.lv-walk')?.remove();dress(a)},t*1000)})}
const words=()=>say||(st==='idle'?(count==null?'':count?'오늘 할 일 '+count+'건 있어요':'오늘 할 일을 다 살폈어요'):ST[st][1]);
function bubble(host,l,b){let e=host.querySelector(':scope>.lv-say');if(!e){e=document.createElement('span');e.className='lv-say';e.setAttribute('role','status');host.append(e)}
 const t=words();if(e.textContent!==t)e.textContent=t;e.hidden=!t;if(e.dataset.st!==st)e.dataset.st=st;if(l!=null)e.style.left=l+'%';if(b!=null)e.style.bottom=b+'%'}
function paint(moved){
 for(const r of ROOMS){const h=$('#win '+r.art);if(!h)continue;let a=h.querySelector('.n35-boss-actor');
  if(r.bg&&!a){const g=h.querySelector('.lp>img,img');if(!g)continue;g.src='img/'+r.bg+'-live-bg.webp';a=document.createElement('span');a.className='n35-boss-actor lv-room';a.setAttribute('aria-hidden','true');h.append(a)}
  if(!a)continue;a.style.setProperty('--lv-h',r.h+'%');const n=h.querySelector('.n35-boss-message');if(n&&n.dataset.count!=null)count=+n.dataset.count;
  let to=r.at?fit(h,r.at[st]):ST[st][2];if(!r.at&&innerWidth<=820)to=Math.min(to-6,55);
  const set=v=>{r.x=v;h.style.setProperty('--n35-boss-x',v+'%');a.style.left=v+'%';bubble(h,Math.min(80,Math.max(20,v)),r.b||45)};
  if(!a.classList.contains('lvo')){a.classList.add('lvo');a.style.transition='none';a.style.left=(r.x??to)+'%';void a.offsetWidth;a.style.transition='';r.st=st;if(r.x==null||r.x===to){set(to);dress(a)}else walk(a,to,r.x,set)}
  else if(moved||r.to!==to)walk(a,to,r.x,set);else bubble(h);r.to=to}
 const hd=$('#eng header');if(hd&&innerWidth>820){let s=$('#lv-eng');if(!s){s=document.createElement('div');s.id='lv-eng';s.innerHTML='<span class="lvo" aria-hidden="true"><span class="n35-oni-sprite"></span></span>';$('#engt').after(s)}
  const a=s.firstElementChild,px={idle:22,rest:22,find:52,work:44,save:58,check:62,ask:36,done:40,fail:36,hello:22}[st];if(moved||!a.dataset.on){const f=a.dataset.on?+a.dataset.on:null;a.dataset.on=px;walk(a,px,f,v=>a.style.left=v+'px',30)}bubble(s)}}
function to(n,t='',hold=HOLD[n]){if(!ST[n])return;clearTimeout(timer);const mv=n!==st;if(mv||t!==say){st=n;say=t;if(mv){log.push([new Date().toTimeString().slice(0,8),n]);log.length>60&&log.shift()}paint(mv)}
 if(hold)timer=setTimeout(()=>to(base()),hold);wake()}
/* 할 일이 남은 상태가 있으면 그리로, 없으면 대기 */
function base(){if(ostOf()==='AWAITING_APPROVAL')return 'ask';if(opening())return 'work';return 'idle'}
const opening=()=>{const w=$('#engw');return document.body.classList.contains('engo')&&!!w&&!w.hidden&&!/문제|못/.test(w.textContent)};
function wake(){clearTimeout(restT);if(st==='idle')restT=setTimeout(()=>{if(st==='idle'&&!document.hidden)to('rest')},REST)}
/* ---- 신호 ---- */
const FAILT=/(못했|않았|문제가|실패|오류)/,DONET=/(저장했|남겼|마쳤|기록했|넣었|추가했|고쳤|받았습니다|복사했)/;
let lastToast='';
const toast=()=>{const t=$('#toast span')?.textContent?.trim()||'';if(t===lastToast)return;lastToast=t;if(!t)return;if(FAILT.test(t))to('fail',t.length>26?'확인해 주세요':t);else if(DONET.test(t))to('done',/복사/.test(t)?'복사해 두었어요':'저장하고 확인했어요')};
let lastO='',owed='';const ostOf=()=>$('#sheet:not([hidden]) .ost[data-st]')?.dataset.st||'';
/* 창이 그림을 가리는 동안 끝난 일은, 창이 닫힌 뒤에 온이가 걸어와 알린다 */
const ost=()=>{const v=ostOf();if(v===lastO)return;lastO=v;const n=OST[v];if(n==='done'||n==='fail'){owed=n;return}if(n){owed='';to(n)}else if(owed){const o=owed;owed='';to(o,o==='done'?'저장하고 다시 확인했어요':'')}else if(['ask','save','check'].includes(st))to('idle')};
let wasOpen=false;const eng=()=>{const o=opening(),on=document.body.classList.contains('engo');if(o&&!wasOpen)to('work','화면을 열고 있어요');else if(!o&&wasOpen){skin();to(/문제|못/.test($('#engw')?.hidden?'':$('#engw')?.textContent||'')?'fail':'idle')}wasOpen=o;if(on)skin()};
/* 나만의 업무실(N35)의 실제 저장 단계 */
let lastP='idle';const priv=()=>{const p=$('.n35-stage')?.dataset.phase||'idle';if(p===lastP)return;lastP=p;const m={load:'find',save:'save',verify:'check',done:'done',error:'fail'}[p];if(m)to(m)};
/* 업무 화면 안쪽 색 맞춤 */
function shadow(d){for(const e of d.querySelectorAll('#pg-sales *'))if(e.shadowRoot&&!e.shadowRoot.getElementById('uni-sh')){const s=d.createElement('style');s.id='uni-sh';s.textContent='button.solid{background:#1f3769!important;border-color:#1f3769!important;color:#fff!important}';e.shadowRoot.append(s)}}
function skin(){const d=$('#engf')?.contentDocument;if(!d?.head)return;if(d.getElementById('uni-eng')){shadow(d);return}const l=d.createElement('style');l.id='uni-eng';l.textContent=CSS_IN;d.head.append(l);shadow(d);const t=d.getElementById('wkd-toast');if(t)new MutationObserver(()=>{const s=t.textContent.trim();if(!s||!/show|on/.test(t.className)&&!t.offsetHeight)return;if(FAILT.test(s))to('fail');else if(DONET.test(s))to('done','저장했어요')}).observe(t,{childList:true,characterData:true,subtree:true,attributes:true})}
const CSS_IN=`html,body,#app{background:#f6f7fa!important}
:is(html body #app#app,html body dialog) :is(.itab.on,.btn-gold,button.primary,.wd-claim-primary,.blend-next,.wd09-home-primary,#wd-auto-quote-open){background:#1f3769!important;border-color:#1f3769!important;color:#fff!important}
:is(html body #app#app,html body dialog) :is(.btn-sm,.itab,.wd-claim-action,.wd09-home-button,.t6-chip){border-radius:10px!important;font-size:14px!important}
html body #app#app :is(.card,.wd09-home-card,.sec-hd,.wd-r2-claim-hero,.wd-r2-claim-flow){border-radius:13px!important;border-color:#dce1ec!important;box-shadow:none!important}
html body dialog{border-radius:16px!important}
html body dialog button.gold,html body #app#app #wd09-google-add{background:#1f3769!important;border-color:#1f3769!important;color:#fff!important}
@media(min-width:821px){html body #app#app .pg.on{max-width:none!important;margin:0!important;padding-right:86px!important;box-sizing:border-box}html body #app#app #content{padding-left:18px!important;padding-right:14px!important}html body #app#app #pg-claim.on{padding-left:18px!important;padding-right:100px!important}}
@media(max-width:820px){html body #app .pg{padding-bottom:150px!important}}`;
let due=0;const sched=()=>{if(due)return;due=1;queueMicrotask(()=>{due=0;toast();ost();eng();priv();paint(false)})};
const mo=new MutationObserver(m=>{if(m.every(r=>r.target.closest?.('.lv-say,.lvo,#lv-eng')))return;sched()});
function start(){for(const id of ['#win','#toast','#sheet']){const e=$(id);if(e)mo.observe(e,{childList:true,subtree:id!=='#win',attributes:id==='#sheet',attributeFilter:id==='#sheet'?['data-st','hidden']:undefined})}
 mo.observe(document.body,{childList:true,attributes:true,attributeFilter:['class']});
 new MutationObserver((m,o)=>{const w=$('#engw'),f=$('#engf');if(!w||!f)return;o.disconnect();new MutationObserver(sched).observe(w,{attributes:true,childList:true,characterData:true,subtree:true});f.addEventListener('load',()=>setTimeout(skin,0));sched()}).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('input',e=>{if(e.target.matches?.('#tq,#q,[type=search],.fnd input')&&e.target.value.trim())to('find')},true);
 document.addEventListener('click',e=>{if(e.target.closest?.('a[href^="tel:"]'))to('call')},true);
 for(const k of ['pointerdown','keydown'])document.addEventListener(k,()=>{if(st==='rest')to('idle');else wake()},{passive:true,capture:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(st==='rest')to('idle');sched()}});
 addEventListener('resize',()=>paint(false));sched();wake();
 /* 휴대폰: 오른쪽 막대는 원래 있던 접기 단추로 접어 둔 채 시작한다. 누르면 그대로 펴진다 */
 let n=0;const fold=setInterval(()=>{const b=document.querySelector('#side .sfo');if(b&&innerWidth<=820){if(document.querySelector('#side .b-memo'))b.click();clearInterval(fold)}else if(innerWidth>820||++n>600)clearInterval(fold)},400)}
window.IELiving=Object.freeze({get state(){return st},log:()=>log.slice()});
document.readyState==='loading'?addEventListener('DOMContentLoaded',start):start();
/* 고객이 많을 때 고르기 어려운 창(어느 고객님으로 열까요)에 찾기 칸을 얹는다. 단추와 하는 일은 그대로 */
const pick=()=>{const h=[...document.querySelectorAll('#sheet:not([hidden]) h2')].find(e=>/어느 고객님으로/.test(e.textContent)),box=h?.parentElement.querySelector('.ft');if(!box||h.parentElement.querySelector('.lv-pick'))return;
 const i=document.createElement('input');i.className='lv-pick';i.type='search';i.placeholder='고객 이름으로 찾기';i.setAttribute('aria-label','고객 이름으로 찾기');box.before(i);i.oninput=()=>{const q=i.value.trim();for(const b of box.children)b.hidden=!!q&&!b.textContent.includes(q)};if(innerWidth>820)i.focus()};
new MutationObserver(pick).observe($('#sheet'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
/* 메가종합금융: 협업실 안에서 실제로 처리된 뒤에만 알린다 */
addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.type==='mega-design-done')to('done','메가 업무를 저장했어요')});
addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.type==='room'&&e.data.done==='save')to('done',String(e.data.say||'저장했어요').slice(0,24))});
/* 고객수첩 전문실(F06-04 R2)의 담당자 접수함 입구. 대표님 계정으로만 열리는 별도 TEST라 설계사 화면에는 보이지 않는다 */
new MutationObserver(()=>{const g=$('#win .ie6-cust-tools .ie6-cust-grid');if(!g||g.parentElement.querySelector('.lv-f06')||document.body.classList.contains('role-fc'))return;g.insertAdjacentHTML('afterend','<a class="lv-f06" href="f06-r4-r2-test.html?staff=1" target="_blank" rel="noopener">고객수첩 접수함 열기 (가상 고객 TEST)</a><a class="lv-f06" href="f06-photo-test.html" target="_blank" rel="noopener">고객수첩 서류 사진 보내기 (가상 고객 연습)</a>')}).observe($('#win'),{childList:true,subtree:true});
/* 고객관리는 항상 맨 위(찾기 칸)부터 보여 준다 */
let lastList=null;new MutationObserver(()=>{const l=$('#win .two.ie6-cust-list')?1:0;if(l&&!lastList){const b=$('#win .w>.body');for(const t of [0,60,250])setTimeout(()=>{if(b?.isConnected)b.scrollTop=0},t)}lastList=l}).observe($('#win'),{childList:true,subtree:true});
})();
