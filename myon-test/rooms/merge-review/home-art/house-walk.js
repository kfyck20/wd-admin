// 네 집이 함께 쓰는 걸음: 문이 열리며 들어가고, 방에서는 바로 옆방 하나로만 이어진다.
window.MyonWalk=(()=>{'use strict';
const css=document.createElement('style');css.textContent=`
#stage .hw-next{position:absolute;z-index:9;right:max(16px,2vw);bottom:max(20px,env(safe-area-inset-bottom));min-height:50px;padding:8px 20px;border-radius:99px;background:#fffdf4ec;box-shadow:0 4px 14px #3b260f33;font-weight:750;font-size:17px;color:inherit}
#stage .hw-next small{font-weight:600;font-size:14px;opacity:.72;margin-right:8px}#stage .hw-next:hover{background:#fff}
#stage .hw-next:focus-visible{outline:3px solid #fff;box-shadow:0 0 0 6px #2c5a40}
#stage[data-swing=on] .hw-next,#stage[data-sleep=on] .hw-next,#stage[data-pray=on] .hw-next{opacity:.3}body.st-sub .hw-next,#stage:has(.st-card:not([hidden])) .hw-next{visibility:hidden}
.hw-door{position:absolute;z-index:3;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse at 50% 62%,#fff6d8 0 22%,#ffe2a0 52%,#d79a4c)}
.hw-door i{position:absolute;inset:0;transform-origin:0 50%;background-repeat:no-repeat;box-shadow:inset 0 0 0 1px #0003;transition:transform 1.05s cubic-bezier(.42,.02,.28,1)}
.hw-door.up{background:#2a1c12 center/100% 100%}.hw-door.up i{background-size:100% 100%;box-shadow:none;transition:transform 1.25s cubic-bezier(.5,0,.3,1)}.hw-door.up.on i{transform:translateY(-101%)}.hw-front{position:absolute;z-index:3;pointer-events:none}
.hw-door:not(.up).on i{transform:perspective(900px) rotateY(-80deg)}
@media(max-height:480px){#stage .hw-next{min-height:44px;font-size:15px;bottom:12px}#stage:is([data-room=minju-room-2],[data-room=mill-my-room]) .hw-next{bottom:auto;top:14px;right:50%;translate:50% 0}#stage[data-room=minju-door] .st-say{max-width:150px}}
@media(max-width:720px) and (max-height:700px){#stage[data-house=minju] .st-oni img{height:136px}}
@media(max-width:720px) and (orientation:portrait){#stage[data-house=mina] .hw-next{bottom:104px}}
@media(max-width:720px) and (max-height:700px) and (orientation:portrait){#stage[data-house=mina] .hw-next{bottom:92px;min-height:44px}#stage[data-house=mina] .st-say{max-width:44vw}}
@media(min-width:721px) and (orientation:portrait){#stage[data-room=minju-room-0] .st-say{margin-top:92px}}`;document.head.append(css);
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// 문 자리의 그림을 문짝으로 써서 연다. [x,y,w,h]는 그림에서 문의 자리(%)
function door(S,[x,y,w,h],o={}){const W=S.world(),p=W?.querySelector('.st-pic');if(!p||calm.matches)return;W.querySelector('.hw-door')?.remove();const d=document.createElement('div'),i=document.createElement('i');d.className='hw-door';d.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;i.style.backgroundImage='url("'+p.src+'")';i.style.backgroundSize=1e4/w+'% '+1e4/h+'%';i.style.backgroundPosition=x/(100-w)*100+'% '+y/(100-h)*100+'%';if(o.round)d.style.borderRadius=o.round;d.append(i);W.append(d);if(o.front){const [src,a,b,c,e]=o.front,f=document.createElement('img');f.alt='';f.className='hw-front';f.src=S.art(src+(S.night()?'-eve.webp':'.webp'));f.style.cssText=`left:${a}%;top:${b}%;width:${c}%;height:${e}%`;W.append(f)}void d.offsetWidth;d.classList.add('on')}
// 차고 문: 닫힌 문 그림이 위로 말려 올라가고 뒤에 있던 원래 그림이 보인다
function shutter(S,[x,y,w,h],behind,leaf){const W=S.world();if(!W||calm.matches)return;const n=S.night()?'-eve.webp':'.webp',d=document.createElement('div'),i=document.createElement('i');W.querySelector('.hw-door')?.remove();d.className='hw-door up';d.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;d.style.backgroundImage='url("'+S.art(behind+n)+'")';d.style.backgroundSize=1e4/w+'% '+1e4/h+'%';d.style.backgroundPosition=x/(100-w)*100+'% '+y/(100-h)*100+'%';i.style.backgroundImage='url("'+S.art(leaf+n)+'")';d.append(i);W.append(d);void d.offsetWidth;setTimeout(()=>d.classList.add('on'),60)}
// 두 짝 문: 가운데가 갈라져 안쪽으로 열리고 거실이 보인다
function gate(W,[x,y,w,h],inside){if(!W||calm.matches)return;W.querySelector('.st-gate')?.remove();const g=document.createElement('div'),pic=W.querySelector('.st-pic').src;g.className='st-gate';g.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;background-image:linear-gradient(#ffe9b455,#ffd98a22),url("${inside}")`;for(const k of [0,1]){const l=document.createElement('i');l.style.cssText=`left:${k*50}%;transform-origin:${k*100}% 50%;background-image:url("${pic}");background-size:${1e4/w*2}% ${1e4/h}%;background-position:${(x+k*w/2)/(100-w/2)*100}% ${y/(100-h)*100}%`;g.append(l)}W.append(g);void g.offsetWidth;g.classList.add('on')}
// map: {방:[옆방 이름, 옆방 주소]}
function next(map){const stage=document.getElementById('stage'),b=document.createElement('button');b.type='button';b.className='hw-next';stage.insertBefore(b,stage.querySelector('.st-oni'));const fade=stage.querySelector('.st-fade');let busy=false;
 const draw=()=>{const n=map[location.hash.slice(1)];b.hidden=!n;b.style.display=n?'':'none';if(n){b.innerHTML='<small>옆방</small>'+n[0]+' ›';b.setAttribute('aria-label','옆방 '+n[0]+'(으)로 가기')}};
 b.onclick=()=>{const n=map[location.hash.slice(1)];if(!n||busy)return;if(calm.matches)return void(location.hash=n[1]);busy=true;fade.classList.add('on');setTimeout(()=>{busy=false;location.hash=n[1];setTimeout(()=>fade.classList.remove('on'),180)},480)};
 addEventListener('hashchange',draw);draw()}
return {door,shutter,gate,next}})();
