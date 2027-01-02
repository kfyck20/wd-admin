(()=>{'use strict';
const P=new URLSearchParams(location.search),$=s=>document.querySelector(s);
const load=src=>new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=()=>n(Error(src));document.body.append(s)});
/* 역할마다 먼저 볼 일과 말. 메뉴 이름과 하는 일은 기존 역할별 온이 메뉴 그대로 가져온다 */
const HEAD={owner:d=>[d.replied?'지점장님, 회신이 '+d.replied+'건 왔어요':'지점장님, 새 회신은 없어요','부탁한 일을 보고, 회신을 확인하면 완료됩니다.'],
 hyungmin:d=>[d.replied?'팀장님, 회신이 '+d.replied+'건 왔어요':'팀장님, 새 회신은 없어요','팀장님이 부탁한 일만 보입니다.'],
 guest:d=>[d.pending?'총무님, 새 부탁이 '+d.pending+'건 기다려요':'총무님, 새 부탁은 없어요','접수하고, 처리한 뒤 회신해 주세요.'],
 rep:d=>['대표님, 지금 '+(d.pending+d.processing)+'건이 진행 중이에요','전체 업무를 보시는 화면입니다. 접수와 회신은 총무님이 합니다.']};
const COUNT={pending:'pending',processing:'processing',replied:'replied'},MARK={owner:'replied',hyungmin:'replied',guest:'pending',rep:'pending'},FIRST={owner:'all',hyungmin:'all',guest:'pending',rep:'all'};
let role='',real=null,book=null;/* 대문: ga(육근성 대표 전용), desk(고은희 총무 전용). 대문마다 들어올 수 있는 역할이 하나다. 대문이 없으면 이음온 안의 메가 방 */
const door=document.body.dataset.door||'',ONLY={ga:'rep',desk:'guest'}[door],site=!!door;document.body.classList.toggle('site',site);
/* 사람마다 다른 온이와 환영. 그림은 이미 있는 온이 자세만 쓴다 */
const ONI={rep:'img/oni-pose/report.webp',guest:'img/oni-motion/carry.webp',owner:'img/oni-motion/idle.webp',hyungmin:'img/oni-pose/work.webp'};
const HELLO={rep:d=>['육근성 대표님, 어서 오세요','진행 중인 업무가 '+(d.pending+d.processing)+'건, 끝난 업무가 '+d.done+'건입니다. 제가 옆에서 보고드릴게요.','보고 보기'],
 guest:d=>['고은희 총무님, 반가워요',d.pending?'새 부탁이 '+d.pending+'건 들어와 있어요. 서류 챙겨 왔으니 하나씩 같이 처리해요.':'새 부탁은 아직 없어요. 들어오면 바로 알려 드릴게요.','업무 시작하기']};
/* 설계사 대문으로 들어온 분에게는 다른 역할 단추를 보이지 않는다 */
if(P.get('as')==='fc'&&!site){$('#roles').hidden=true;HEAD.hyungmin=d=>[d.replied?'설계사님, 회신이 '+d.replied+'건 왔어요':'설계사님, 새 회신은 없어요','설계사님이 부탁한 일만 보입니다.']}
function hello(r){if(!site||!HELLO[r])return;const [t,p,b]=HELLO[r](db),h=$('#hello');h.innerHTML='<div role="dialog" aria-modal="true" aria-label="환영"><img alt="" src="'+ONI[r]+'"><div><h2></h2><p></p><button></button></div></div>';h.querySelector('h2').textContent=t;h.querySelector('p').textContent=p;const x=h.querySelector('button');x.textContent=b;h.hidden=false;x.onclick=()=>{h.hidden=true};x.focus()}
const db={};
const call=r=>{const f=real||MegaFake.for(r,['owner','guest']);return async(a,d)=>{const v=await f(a,d);if(v.requests){for(const k of ['pending','processing','replied','done'])db[k]=v.requests.filter(x=>x.state===k).length;db.by=[['최윤경 지점장','owner'],['형민 팀장','hyungmin']].map(([n,k])=>[n,v.requests.filter(x=>x.requester===k&&x.state!=='done').length]);queueMicrotask(head)}parent!==window&&['request','send','accept','reply','finish'].includes(a)&&parent.postMessage({type:'mega-design-done',action:a},location.origin);return v}};
function head(){if(!HEAD[role])return;sum();const [t,s]=HEAD[role](db);$('#mine b').textContent=t;$('#mine p').textContent=s;for(const b of document.querySelectorAll('#menu button')){const k=b.dataset.k,n=COUNT[k]===MARK[role]?db[k]:0;let i=b.querySelector('i');if(!n){i?.remove();continue}if(!i){i=document.createElement('i');b.append(i)}i.textContent=n}}
function sum(){if(role!=='rep'||!db.by)return;$('#sum').innerHTML=[['pending','새 요청'],['processing','처리 중'],['replied','회신'],['done','완료']].map(([k,n])=>`<button data-f="${k}"${k==='pending'&&db[k]?' class="new"':''}>${n}<b>${db[k]}</b></button>`).join('')+`<div class="who">부탁한 분, 남은 일${db.by.map(([n,c])=>`<p><span>${n}</span><strong>${c}건</strong></p>`).join('')}</div>`}
$('#sum').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;$('[data-act=day-all]')?.click();const f=$('[data-act=filter][data-key='+b.dataset.f+']');f?.click();f?.scrollIntoView({block:'center',behavior:'smooth'})};
function menu(){const own=[...document.querySelectorAll('[data-act="oni-seat"]')].find(b=>b.dataset.key===role);if(!own)return;own.click();const d=$('[data-oni-dialog]'),m=$('#menu');m.replaceChildren();
 for(const b of d.querySelectorAll('[data-act="oni-action"]')){const n=document.createElement('button');n.type='button';n.dataset.k=b.dataset.key;n.title=b.querySelector('small').textContent;n.append(b.querySelector('img').cloneNode(),b.querySelector('strong').cloneNode(true));
  n.onclick=()=>{[...document.querySelectorAll('[data-act="oni-seat"]')].find(x=>x.dataset.key===role)?.click();[...d.querySelectorAll('[data-act="oni-action"]')].find(x=>x.dataset.key===b.dataset.key&&x.textContent===b.textContent)?.click()};m.append(n)}
 d.querySelector('[data-act="oni-close"]').click()}
/* 휴대폰에서는 그림이 넓어 옆으로 밀어 본다. 처음에는 본인 자리가 보이게 한다 */
const SEAT={rep:.14,guest:.62,owner:.45,hyungmin:.84};
function seat(){const p=$('.mgs-pan');if(p&&p.scrollWidth>p.clientWidth)p.scrollLeft=p.scrollWidth*SEAT[role]-p.clientWidth/2}
async function enter(r){WDMegaRoom.leave();$('#room').replaceChildren();role=r;document.body.dataset.role=r;for(const b of document.querySelectorAll('[data-r]'))b.setAttribute('aria-pressed',String(b.dataset.r===r));const g=r==='gate';document.body.classList.toggle('login',g);$('#who').textContent={guest:'고은희 총무',rep:'육근성 대표'}[r]||'';$('#gate').hidden=!g;$('#mine').hidden=g;if(!g)$('#mine>img').src=ONI[r];$('#room').hidden=g;if(!site&&!real)try{localStorage.setItem('ieumon:mega-design-role',r)}catch{}MegaDocs.mount(r,real,g?null:$('#mine'));if(g){MegaInfo.hide();return}
 await WDMegaRoom.mount($('#room'),call(r),{});if(role!==r)return;MegaInfo.mount(r,$('#room'));MegaInfo.connect(book);menu();setTimeout(seat,120);if(FIRST[r]!=='all'&&db[FIRST[r]])document.querySelector('[data-act=filter][data-key='+FIRST[r]+']')?.click();head();hello(r)}
$('#roles').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r)enter(b.dataset.r);else if(b.dataset.go)top.location.href=b.dataset.go+'.html';};
/* 대문 값(F38): 들어온 대문을 서버에 함께 보낸다. 서버가 계정의 역할과 맞지 않으면 문을 열지 않고, 화면은 다른 입구로 가는 길을 보여 준다.
   서버는 누구의 계정인지 알려 주지 않으므로 화면도 짐작하지 않고 나머지 입구를 모두 보여 준다 */
const DOOR=site?door:P.get('as')==='fc'?'fc':'room',WAY={room:['지점장님은 이음온으로','index.html'],fc:['팀장님·설계사님 입구','/ieumon-read-test/fc.html'],desk:['총무님 입구','desk.html'],ga:['GA 대표님 입구','ga.html']},
 HERE={ga:'여기는 GA 대표님 입구예요.',desk:'여기는 총무님 입구예요.',room:'여기는 지점장님과 팀장님 자리예요.',fc:'여기는 팀장님 자리예요.'};
function ways(on){let w=$('#ways');if(!on){w?.remove();return}if(!w){w=document.createElement('div');w.id='ways';w.setAttribute('role','group');w.setAttribute('aria-label','다른 입구');$('#notice').after(w)}w.replaceChildren(...Object.keys(WAY).filter(k=>k!==DOOR).map(k=>{const b=document.createElement('button');b.type='button';b.textContent=WAY[k][0]+' ›';b.onclick=()=>{top.location.href=WAY[k][1]};return b}))}
/* 로그인: 이미 있는 가상자료 전용 8시간 세션 서버(원장 N14)를 그대로 쓴다. 역할은 서버가 계정으로 정하고, 이 화면은 입구와 맞는지만 본다.
   대문이 없는 이음온 안의 메가 방은 처음에 연습 자료로 열리고, 지점장님과 팀장님이 ‘Google로 연결하기’를 누르면 같은 로그인으로 TEST 기록을 연다 */
const MINE=r=>site?r===ONLY:P.get('as')==='fc'?r==='hyungmin':['owner','hyungmin'].includes(r);
if(!site)$('#roles').insertAdjacentHTML('afterend','<section id="tie"><span id="tiemsg">지금은 연습 자료예요. 연결하면 TEST 기록과 보험사 자료함이 열려요.</span><button id="tieon">Google로 연결하기</button><button id="out" hidden>연결 끊기</button><div id="google"></div><p id="notice" role="status"></p></section>');
{const HOST='https://mepzmhvwpkpfhjiwlyzc.supabase.co/functions/v1/',API=HOST+'ieumon-mega-session-test',INFO=HOST+'ieumon-mega-info-test',CLIENT='525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com';let auth=null,end=0;const DEMO=()=>site?'gate':P.get('as')==='fc'?'hyungmin':'owner';
 const note=(t,bad)=>{ways(false);$('#notice').textContent=t;$('#notice').classList.toggle('bad',!!bad)};
 const api=async(action,data={},cred=auth||{},url=API)=>{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data,...cred}),cache:'no-store',signal:AbortSignal.timeout(30000)}),j=await r.json().catch(()=>({}));if(!r.ok||j.error){if(r.status===401&&auth&&cred.sessionToken===auth.sessionToken)out('로그인 시간이 끝났어요. 다시 로그인해 주세요.',true);throw Object.assign(Error(typeof j.error==='string'?j.error:'서버 연결 실패'),{code:r.status})}return j};
 const tie=on=>{if(site)return;document.body.classList.toggle('tied',on);$('#tieon').hidden=on;$('#out').hidden=!on;$('#google').replaceChildren();$('#tiemsg').textContent=on?{owner:'최윤경 지점장님',hyungmin:'형민 팀장님'}[role]+' TEST 기록에 연결됐어요. 고객 정보는 넣지 마세요.':'지금은 연습 자료예요. 연결하면 TEST 기록과 보험사 자료함이 열려요.'};
 const out=(t='',bad)=>{const a=auth;auth=real=book=null;clearTimeout(end);$('#hello').hidden=true;if(a)api('signout',{},a).catch(()=>{});enter(DEMO());note(t,bad);tie(false);if(site)ready()};
 const ready=async()=>{try{if(!window.google?.accounts?.id)await new Promise((y,n)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=y;s.onerror=n;document.head.append(s)});const {nonce}=await api('challenge',{},{});google.accounts.id.initialize({client_id:CLIENT,nonce,callback:got,auto_select:false});$('#google').replaceChildren();google.accounts.id.renderButton($('#google'),{theme:'outline',size:'large',text:'signin_with',shape:'pill',locale:'ko',width:280})}catch{if(!$('#notice').textContent)note('Google 로그인을 준비하지 못했습니다. 새로고침해 주세요.',true)}};
 const wrong=()=>{out(HERE[DOOR]+' 고르신 계정으로는 열리지 않아요. 다른 계정으로 다시 로그인하시거나 본인 입구로 가 주세요.',true);ways(true)};
 const got=async r=>{note('온이가 문을 열고 있어요…');try{const s=await api('exchange',{credential:r.credential,door:DOOR},{}),c={sessionToken:s.sessionToken,expiresAt:s.expiresAt},me=await api('read',{},c);
   if(!MINE(me.role)){auth=c;wrong();return}
   auth=c;real=(a,d)=>api(a,d);book=(a,d)=>api(a,d,{sessionToken:c.sessionToken},INFO);const ms=Date.parse(c.expiresAt)-Date.now();end=setTimeout(()=>out('로그인 시간이 끝났어요. 다시 로그인해 주세요.',true),Math.min(ms,2147483647));note('');await enter(me.role);tie(true)}catch(e){if(e.code===403&&e.message==='DOOR')wrong();else out(e.message,true)}};
 $('#out').onclick=()=>out(site?'로그아웃했습니다.':'연결을 끊었어요.');if(site){$('#demo').onclick=()=>{real=book=null;enter(ONLY)};ready()}else $('#tieon').onclick=()=>{note('');$('#tieon').hidden=true;ready().then(()=>{if(!$('#google').childElementCount)$('#tieon').hidden=false})}}
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent)return;if(e.data?.type==='mega-qa4-host-oni'){if(role==='gate')return;[...document.querySelectorAll('[data-act="oni-seat"]')].find(b=>b.dataset.key===role)?.click()}else if(e.data?.type==='mega-design-role'&&e.data.role!==role&&!site&&!real)enter(e.data.role)});
/* 다른 창에서 처리하면 바로 다시 읽는다 */
addEventListener('storage',e=>{if(e.key==='ieumon:mega-design-1'&&!real&&role&&role!=='gate')document.querySelector('[data-act=refresh]')?.click()});
load('mega-office-professional-render-v3.js?v=20261230b').then(()=>load('mega-room-role-qa4.js?v=20261229-mega5')).then(()=>{if(site){enter('gate');return}
 let r=P.get('role');try{r||=localStorage.getItem('ieumon:mega-design-role')}catch{}enter(['owner','hyungmin'].includes(r)?r:'owner')}).catch(e=>{$('#room').textContent='화면을 열지 못했습니다. '+e.message});
})();
