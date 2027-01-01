// 경아(부모님 집 생활비서)의 책상. work.html에서 이 파일을 부르는 한 줄을 빼면 앞 모습 그대로다. 그림은 만든도구 gy_desk.py가 노아의 책상과 경아 그림으로 만든다.
// 수첩을 보고, 고개를 들고, 손을 흔드는 움직임은 모두 꾸밈이다. 저장하거나 보내지 않는다.
(()=>{'use strict';const W=document.querySelector('#w'),fl=W?.querySelector('.floor'),O=window.ONI_WORK;if(!fl||!O?.card)return;const bar=W.querySelector('.bar'),[go,more]=bar.children,V='?v=gy1-270101';
const c=document.createElement('style');c.textContent=`.gy{position:absolute;transform:translate(-50%,-100%);aspect-ratio:1040/1287;pointer-events:auto}.gy>*{position:absolute}.gy img{left:0;top:0;width:100%;height:100%}.gy .gp{left:19.25%;top:4.6%;width:61.35%;height:74.36%;background:url(gyeonga/act.webp${V}) 0 0/700% 200%;opacity:0;transition:opacity .2s;transform-origin:50% 92%;animation:gyb 4.2s ease-in-out infinite}.gy .gp.on{opacity:1}.gy.calm .gp{animation:none}@keyframes gyb{50%{transform:scaleY(1.008)}}.gy .gb{left:12.5%;top:67.2%;width:19%;height:6.4%;opacity:0;transition:opacity .35s;perspective:200px}.gy.has .gb{opacity:1}.gb i{position:absolute;top:0;width:50%;height:100%;background:#fffdf6 repeating-linear-gradient(#0000 0 18%,#b9a688 18% 23%) 50% 60%/72% 70% no-repeat;border:1px solid #d98a63}.gb i:nth-child(1){left:0;transform:skewY(7deg);transform-origin:100% 50%}.gb i:nth-child(2),.gb .pg{left:50%;transform:skewY(-7deg);transform-origin:0 50%}.gy.has:not(.calm) .pg{animation:gyp 2.9s ease-in-out infinite}@keyframes gyp{0%,55%{transform:skewY(-7deg) scaleX(1)}85%,100%{transform:skewY(7deg) scaleX(-1)}}.gy .tag{left:0;top:25%;background:#fffdf6;border-radius:99px;padding:.12em .7em;font-weight:800;white-space:nowrap;font-size:var(--f);box-shadow:0 2px 6px #5a341038}`;document.head.append(c);
const el=(t,k,x)=>{const n=document.createElement(t);if(k)n.className=k;if(x)n.textContent=x;return n},b=el('button','gy'),im=el('img'),A=el('span','gp on'),B=el('span','gp'),bk=el('span','gb');b.type='button';b.setAttribute('aria-label','경아, 부모님 집');im.alt='';im.draggable=false;im.src='gyeonga/desk.webp'+V;bk.append(el('i'),el('i'),el('i','pg'));b.append(im,bk,A,B,el('span','tag','경아'));fl.append(b);
b.onclick=()=>{set('front',3);O.card('경아',[['맡은 곳','부모님 집의 생활비서'],['하는 일','병원 날과 약 시간, 가족 전화, 사진과 텔레비전 챙기기'],['실제 업무','아직 이어지지 않아 알 수 없음']],[['부모님 집 가기','../parents/']])};
/* 자리: 가운데 통로 끝. PC는 아래 단추 사이, 휴대폰은 단추 바로 위 */
function fit(){const w=innerWidth,h=innerHeight,up=h>w,q=up?Math.min(w*.3,h*.17):Math.min(w*.128,h*.205),base=up?bar.getBoundingClientRect().top-4:h*1.025;Object.assign(b.style,{left:'50%',top:base+'px',width:q+'px',zIndex:up?Math.round(base/h*1000)+5:1025});bar.style.gap=up?'':q+20+'px';bar.style.left=up?'':`calc(50% - ${(go.offsetWidth-more.offsetWidth)/2}px)`}
addEventListener('resize',fit);fit();document.fonts?.ready.then(fit);
/* 그림 14칸: 0~5 고개 듦에서 수첩 보기까지, 6~8 앞을 봄, 9~13 손 흔들기 */
let mode='',t=0,lv=5,k=0,cur=A,grp=-1,seen=0;const rnd=(a,z)=>a+Math.random()*(z-a),set=(m,s)=>{mode=m;t=s;k=0;b.classList.toggle('has',m==='read')};
function show(f){const g=f<6?0:f<9?1:2;if(g!==grp){if(grp>=0){cur.classList.remove('on');cur=cur===A?B:A;cur.classList.add('on')}grp=g}cur.style.backgroundPosition=f%7/6*100+'% '+(f>6?100:0)+'%'}
function step(){if(document.hidden)return;const calm=O.still();b.classList.toggle('calm',calm);if(calm){if(mode!=='calm'){set('calm',0);show(4)}return}if(mode==='calm')t=0;
 t-=.11;k++;if(t<=0)mode==='read'?set(Math.random()<.6?'look':'front',rnd(1.4,2.6)):set('read',rnd(5,9));
 // 가까이 지나가는 온이를 보면 손을 흔든다
 if((seen-=.11)<0&&mode!=='wave'&&O.walkers().some(w=>Math.abs(w.x-50)<13&&w.y>74)){seen=14;set('wave',2)}
 if(mode==='wave')return show(9+[2,3,4,3,2,1,0,1][k%8]);if(mode==='front')return show(6+[1,1,2,2,2,1,1,0,0,0][Math.floor(k/3)%10]);
 const to=mode==='look'?0:k%34<7?3:5;if(grp!==0)lv=to;lv+=Math.sign(to-lv);show(lv)}
b.onpointerenter=e=>{if(e.pointerType==='mouse'&&mode!=='wave'&&!O.still())set('wave',1.8)};
set('wave',2.4);show(11);step();setInterval(step,110)})();
