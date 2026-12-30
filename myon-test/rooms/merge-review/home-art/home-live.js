// 나의 집: 화면이 바뀔 때마다 방에 맞는 잔잔한 움직임을 얹는다. 기록과 이동은 원래 코드가 맡는다.
(()=>{'use strict';
const base=new URL('.',document.currentScript.src),url=f=>new URL(f,base).href,$=s=>document.querySelector(s);
const visual=$('#house-visual'),view=$('#house-view'),copy=view.querySelector('.house-copy'),box=view.querySelector('.house-oni'),oni=box.querySelector('img'),art=$('#house-art');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
for(const f of ['oni-blink.webp','oni-welcome.webp'])new Image().src=url(f);
const live=document.createElement('div');live.className='hl-live';live.setAttribute('aria-hidden','true');art.after(live);
// [종류, 가로%, 세로%, 크기 배수, 시작 늦춤]
const petals=[['petal',22,-4,1,0],['petal',58,-4,.8,-5],['petal',86,-4,1.1,-8.5]],motes=[['mote',22,58,1,0],['mote',38,46,.8,-3],['mote',55,64,1,-5],['mote',70,40,.7,-7]];
const LIFE={
 door:[['glow',12.8,71,.8,0],['glow',86.4,71,.8,-1.7],['glow',50,56,1.1,-3],...petals],
 home:[['glow',21,58,.9,0],['glow',50,30,.8,-2],['glow',79,58,.9,-3.1],['petal',12,-4,.8,-2],['petal',92,-4,.8,-7]],
 foyer:[['sun',0,0,1,0],...motes],
 living:[['sun',0,0,1,0],['glow',50,12,1.2,0],['glow',72.5,46,.6,-2],['steam',50,64,.9,0],['steam',58,68,.6,-2.4],...motes],
 table:[['sun',0,0,1,0],['steam',69.5,42,.8,0],['steam',31,53,.7,-1.6],['steam',77,53,.7,-3.2],...motes],
 study:[['glow',88,49,.8,0],['glow',12,48,.7,-2],...motes],
 hobby:[['sun',0,0,1,0],...motes],
 bed:[['glow',8,47,1,0],['glow',56,46,.8,-2],...motes],
 terrace:[['glow',50,20,1,0],['sea',0,0,1,0],['fire',18,62,1,0],['fire',40,58,.8,-2.5],['fire',62,66,1,-4],['fire',86,55,.9,-5.5],['fire',30,78,.8,-1.2]]
};
let scene='',seenFront=false,timers=[];
const later=(f,t)=>timers.push(setTimeout(f,t)),face=f=>{oni.src=url('oni-'+f+'.webp')};
function draw(s){live.replaceChildren(...(LIFE[s]||[]).map(([k,x,y,z,d])=>{const i=document.createElement('i');i.className='hl-'+k;if(k==='sea')i.style.cssText='left:0;right:0;top:41%;height:11%';else if(k!=='sun')i.style.cssText=`left:${x}%;top:${y}%`;if(z!==1)i.style.zoom=z;if(d)i.style.animationDelay=d+'s';return i}))}
function greet(){timers.forEach(clearTimeout);timers=[];if(calm.matches)return;face('welcome');box.classList.remove('nod');void box.offsetWidth;box.classList.add('nod');later(()=>{face('smile');box.classList.remove('nod')},2000)}
function front(){if(seenFront||calm.matches||location.hash!=='#door')return;seenFront=true;const f=document.createElement('div');f.className='hl-front';f.innerHTML='<img alt=""><span>우리 집에 다 왔어요</span>';f.firstChild.src=url('home-front.webp');f.onclick=()=>f.remove();f.addEventListener('animationend',e=>{if(e.target===f)f.remove()});visual.append(f)}
function pulse(el){el.classList.remove('hl-in');void el.offsetWidth;el.classList.add('hl-in');setTimeout(()=>el.classList.remove('hl-in'),1100)}
function sync(){const s=visual.dataset.scene;visual.dataset.tone=typeof currentHouseLight==='function'?currentHouseLight():'';if(view.hidden)return;if(s===scene)return;scene=s;draw(s);greet();if(!calm.matches){pulse(visual);pulse(copy)}if(s==='door')front();else visual.querySelector('.hl-front')?.remove()}
new MutationObserver(sync).observe(visual,{attributes:true,attributeFilter:['data-scene']});
new MutationObserver(()=>{if(view.hidden){scene='';live.replaceChildren()}else sync()}).observe(view,{attributes:true,attributeFilter:['hidden']});
box.addEventListener('click',greet);
(function blink(){setTimeout(()=>{if(!view.hidden&&!document.hidden&&!calm.matches&&!box.classList.contains('nod')){face('blink');setTimeout(()=>{if(!box.classList.contains('nod'))face('smile')},180)}blink()},2600+Math.random()*2400)})();
// 기도실은 안쪽 화면이라 나의 집에서 열 때만 새 그림과 온이를 얹는다.
const room=document.querySelector('[data-prayer-room]');
function prayer(){const f=room.querySelector('iframe');if(!f||f.dataset.hl)return;f.dataset.hl=1;const put=()=>{const d=f.contentDocument;if(!d?.head||d.getElementById('hl-prayer'))return;const c=d.createElement('style');c.id='hl-prayer';
 c.textContent=`.art10prayer,.scene15.art10prayer,.still15 .art10prayer{background-image:url("${url('home-prayer.webp')}")!important;background-size:cover!important;background-position:45% 50%!important}
.scene15.art10prayer{isolation:isolate;overflow:hidden}.scene15.art10prayer::before{content:"";position:absolute;inset:-20% -10%;z-index:0;pointer-events:none;background:linear-gradient(112deg,#fff4cf00 30%,#fff2c85e 38%,#fff4cf08 45%,#fff2c842 54%,#fff4cf00 64%);mix-blend-mode:soft-light;animation:hlSun 12s ease-in-out infinite}
@keyframes hlSun{0%,100%{opacity:.4;transform:translateX(-3%)}50%{opacity:1;transform:translateX(3%)}}@media(prefers-reduced-motion:reduce){.scene15.art10prayer::before{animation:none}}`;d.head.append(c);
 const swap=()=>d.querySelectorAll('img.oni7[src*="oni-leaf"]').forEach(i=>{i.src=url('oni-smile.webp');i.style.objectFit='contain'});swap();new (d.defaultView.MutationObserver)(swap).observe(d.body,{childList:true,subtree:true})};
 f.addEventListener('load',put);put()}
if(room){new MutationObserver(prayer).observe(room,{childList:true,subtree:true});prayer()}
sync();
})();
