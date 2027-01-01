// 온이의 안내: 집과 금고 그림을 한 장씩 넘긴다. 글과 모형은 talk.js 에서만 바꾼다.
(()=>{'use strict';const T=window.SALES_TALK,$=s=>document.querySelector(s);const V=window.SALES_VAULT;let box,p=0,v=T.order[0],revision=0;
// 대표님 글 네 장 뒤에 금고 비용과 넓이 두 장을 끼운다.
const KIND=['1','2','3','4','cost','space','5','6'];for(const k of T.order)T[k].pages.splice(4,0,V.cost.page(T[k].who),V.space.page());
const SAFE='<svg class="safe" viewBox="0 0 200 210" aria-hidden="true"><defs><linearGradient id="sb" x2="1" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset=".6" stop-color="#f0e4d3"/><stop offset="1" stop-color="#d8c4a8"/></linearGradient><linearGradient id="sg" x2="1" y2="1"><stop offset="0" stop-color="#f7e5b9"/><stop offset=".5" stop-color="#c79d5c"/><stop offset="1" stop-color="#a8783a"/></linearGradient><linearGradient id="si" x2="0" y2="1"><stop offset="0" stop-color="#4a382c"/><stop offset="1" stop-color="#6d5441"/></linearGradient></defs><rect x="26" y="192" width="30" height="13" rx="5" fill="#a8783a"/><rect x="144" y="192" width="30" height="13" rx="5" fill="#a8783a"/><rect x="6" y="6" width="188" height="190" rx="22" fill="url(#sb)" stroke="url(#sg)" stroke-width="5"/><rect x="26" y="26" width="148" height="150" rx="12" fill="url(#si)"/><path d="M30 100h140" stroke="#c79d5c" stroke-width="5"/><g class="lid"><rect x="24" y="24" width="152" height="154" rx="13" fill="url(#sb)" stroke="url(#sg)" stroke-width="4"/><rect x="38" y="38" width="124" height="126" rx="8" fill="none" stroke="#d9c19a" stroke-width="2"/><circle cx="100" cy="101" r="33" fill="url(#sg)"/><circle cx="100" cy="101" r="24" fill="#fff8ea"/><g stroke="#a8783a" stroke-width="6" stroke-linecap="round"><path d="M100 84v34M83 101h34"/></g><circle cx="100" cy="101" r="7" fill="url(#sg)"/></g></svg>';
const KEY='<svg class="gkey" viewBox="0 0 40 74" aria-hidden="true"><g fill="none" stroke="url(#sg)" stroke-width="5"><circle cx="20" cy="14" r="10"/><path d="M20 24V70M20 56h10M20 66h12"/></g></svg>';
const I=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>',TODO=[I('<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13 20h7"/>'),I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),I('<path d="M4 7c0-4 16-4 16 0s-16 4-16 0v10c0 4 16 4 16 0V7"/><path d="M4 12c0 4 16 4 16 0"/>'),I('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>')];
const house=(o,c='')=>'<div class="gh '+o.house+' '+c+'"><img src="art/'+o.house+'.webp" alt=""><i>'+o.sign+'</i></div>';
const art=o=>[
 ()=>house(o)+SAFE+'<div class="put">'+o.put.map(t=>'<span>'+t+'</span>').join('')+'</div>',
 ()=>'<svg class="wire" viewBox="0 0 100 80" aria-hidden="true"><path d="M20 24L50 56M50 20v36M80 24L50 56"/></svg>'+house(o,'h1')+house(o,'h2')+house(o,'h3')+SAFE,
 ()=>house(o)+SAFE+KEY+'<b class="plate">'+o.name+'</b>',
 ()=>'<div class="ways"><figure><div class="one">'+house(o)+SAFE+KEY+'</div><figcaption>'+o.pages[3][1][0]+'</figcaption></figure><figure><img src="art/class.webp" alt=""><figcaption>'+o.pages[3][2][0]+'</figcaption></figure></div>',
 ()=>'<div class="plans">'+V.cost.plans.map(t=>'<section>'+SAFE+'<h3>'+t[0]+'</h3><strong>'+t[1]+'</strong><ul>'+t[2].map(x=>'<li>'+x+'</li>').join('')+'</ul></section>').join('')+'</div>',
 ()=>'<div class="wide">'+V.space.rows.map(r=>'<section><h3>'+r[0]+'<small>'+r[1]+'</small></h3>'+r[2].map(x=>'<p><span>'+x[0]+'</span><i><u style="width:'+x[2]+'%"></u></i><b>'+x[1]+'</b></p>').join('')+'</section>').join('')+'</div>',
 ()=>'<ul class="todo">'+o.todo.map((t,i)=>'<li>'+TODO[i]+'<b>'+t+'</b></li>').join('')+'</ul>',
 ()=>house(o)+SAFE+KEY][p]();
const draw=say=>{revision++;const o=T[v],g=o.pages[p],end=p===o.pages.length-1;const k=KIND[p],A=box.querySelector('.art');A.dataset.p=k;A.setAttribute('aria-hidden',!V[k]);box.querySelector('.art').innerHTML=art(o);
 box.querySelector('.say').innerHTML='<h2>'+g[0]+'</h2>'+g.slice(1).map(t=>Array.isArray(t)?'<p><b>'+t[0]+'</b>'+t[1]+'</p>':'<p>'+t+'</p>').join('')+(V[k]?'<p class="src">'+V[k].links.map(l=>'<a href="'+l[1]+'" target="_blank" rel="noopener noreferrer">'+l[0]+'</a>').join('')+'<span>'+V.checked+'</span></p>':'');
 box.querySelectorAll('.voice button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));box.querySelector('.prev').disabled=!p;box.querySelector('.next').textContent=end?'모형 둘러보기':'다음';box.querySelector('.dots').innerHTML=o.pages.map((_,i)=>'<i'+(i===p?' class="on"':'')+'></i>').join('');box.querySelector('.count').textContent=(p+1)+' / '+o.pages.length;box.querySelector('.say').scrollTop=0};
const shut=()=>{box.close();box.remove();box=null;$('.host').focus({preventScroll:true})},go=n=>{const q=p+n;if(q<0)return;if(q>=T[v].pages.length)return shut();p=q;draw()};
window.SalesGuide={open(){p=0;new Image().src='art/class.webp';for(const k of T.order)new Image().src='art/'+T[k].house+'.webp';box=document.createElement('dialog');box.className='guide';box.setAttribute('aria-label',T.title);box.innerHTML='<header><h1>'+T.title+'</h1><div class="voice" role="group" aria-label="누구에게 들려줄까요">'+T.order.map(k=>'<button type="button" data-v="'+k+'">'+T[k].tab+'</button>').join('')+'</div><button class="x" type="button" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><div class="art" aria-hidden="true"></div><div class="talk"><img class="oni" src="art/oni-smile.webp" alt=""><div class="say" aria-live="polite"></div></div><footer><button class="prev" type="button">이전</button><div class="dots" aria-hidden="true"></div><span class="count"></span><button class="next btn" type="button">다음</button></footer>';
 document.body.append(box);draw();box.showModal();box.querySelector('.x').onclick=shut;box.addEventListener('cancel',e=>{e.preventDefault();shut()});box.querySelector('.prev').onclick=()=>go(-1);box.querySelector('.next').onclick=()=>go(1);box.querySelectorAll('.voice button').forEach(b=>b.onclick=()=>{v=b.dataset.v;draw()});box.querySelector('.next').focus({preventScroll:true});
 box.onkeydown=e=>{if(e.key==='ArrowRight'&&p<T[v].pages.length-1)go(1);if(e.key==='ArrowLeft')go(-1)};
 // 세로 읽기와 단추 조작은 그대로 두고, 한 손가락의 명확한 가로 넘김만 받는다.
 let drag=null;
 const controls='a,button,input,select,textarea,label,[role="button"],[contenteditable]';
 box.ontouchstart=e=>{
  drag=null;
  if(e.touches.length!==1||e.target?.closest?.(controls))return;
  const say=e.target?.closest?.('.say');
  if(say&&say.scrollHeight>say.clientHeight+1)return;
  const t=e.touches[0];
  drag={id:t.identifier,x:t.clientX,y:t.clientY,page:p,voice:v,revision};
 };
 box.ontouchmove=e=>{
  if(!drag)return;
  const t=e.touches[0];
  if(e.touches.length!==1||!t||t.identifier!==drag.id){drag=null;return}
  const dx=Math.abs(t.clientX-drag.x),dy=Math.abs(t.clientY-drag.y);
  if(dy>45||(dy>12&&dy>=dx))drag=null;
 };
 box.ontouchcancel=()=>{drag=null};
 box.ontouchend=e=>{
  const start=drag;drag=null;
  if(!start||e.target?.closest?.(controls)||e.touches.length!==0||e.changedTouches.length!==1||start.page!==p||start.voice!==v||start.revision!==revision)return;
  const t=e.changedTouches[0];
  if(t.identifier!==start.id)return;
  const dx=t.clientX-start.x,dy=t.clientY-start.y;
  if(Math.abs(dx)<=60||Math.abs(dx)<Math.abs(dy)*1.5||Math.abs(dy)>45)return;
  if(dx>0)go(-1);else if(p<T[v].pages.length-1)go(1)
 }}};
$('.host').onclick=()=>window.SalesGuide.open()})();
