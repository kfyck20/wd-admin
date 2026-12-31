// 시계탑 약속 창의 새 모습. 약속 저장과 시각 계산은 원래 그대로이고, 이 파일을 빼면 원래 모습이 된다
(()=>{'use strict';const d=document.getElementById('world-clock'),P=window.MyonPage;if(!d||!P)return;const l=document.createElement('link');l.rel='stylesheet';l.href=P.base+'tower-room.css?v=page2-261231';document.head.append(l);
/* 그림 속 시계판에 서울 시각의 바늘을 얹는다 */
const pic=document.createElement('div');pic.className='tw-pic';pic.setAttribute('aria-hidden','true');pic.innerHTML='<div><i></i><svg viewBox="-50 -50 100 100"><path class="h" d="M-2.6 7L-1.7-23 0-27 1.7-23 2.6 7Z"/><path class="m" d="M-2 8L-1.2-36 0-40 1.2-36 2 8Z"/><circle r="3.4"/></svg></div>';d.prepend(pic);
const tick=()=>{const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':').map(Number);pic.querySelector('.h').style.transform='rotate('+(h%12*30+m/2)+'deg)';pic.querySelector('.m').style.transform='rotate('+m*6+'deg)'};tick();setInterval(()=>d.open&&tick(),10000);
const on=()=>{tick();d.classList.add('tw');d.classList.toggle('eve',P.night())};on();new MutationObserver(()=>{if(d.open){on();d.scrollTop=0;const h=d.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}}).observe(d,{attributes:true,attributeFilter:['open']});
/* 시계탑에서 들어왔으면 나갈 때도 시계탑으로 */
if(/[?&]tower=1/.test(location.search))d.addEventListener('close',()=>location.href=new URL('../../clock/',P.base).href)})();
