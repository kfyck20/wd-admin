/* 살아 있는 사무실. 기록(S)이 바뀔 때만 그 일에 맞는 움직임이 한 번 일어난다.
   출근하면 걸어 들어와 앉고, 방에서 나오면 자리로 돌아가고, 요청과 회신은 온이가 서류로 나른다. */
const LIVE=(()=>{
const W=2364,H=778,D=62,TH=35*Math.PI/180,SN=Math.sin(TH),CS=Math.cos(TH),K=W*D/21,fx=p=>10+(p/118-10)*.91;
const R={"ta":[1003,190,180,217],"tb":[1003,190,180,217],"boss":[1003,190,180,217],"bcust":[89,345,248,271],"brest":[1936,360,204,264]},PAP=[[1746,383],[1768,567],[298,520]];
const BX=fx(1080),CX=fx(200),G1=fx(393),G2=fx(1634),G3=fx(1977),IX=fx(1804),MX=fx(1566),RX=17.615,AI=-2.72;
/* 길: 문, 책상, 가구를 피해 다니는 자리들 [가로, 앞뒤] */
const DOOR=[fx(443),-.32],DESK=[[BX-1.42,AI],[BX-1.42,-1.12],[BX-.12,-1.12]],DESKR=[[BX-.12,-1.12],[BX+1.42,-1.12],[BX+1.42,AI]];
const TO={enter:[DOOR,[DOOR[0],AI],...DESK],cust:[[CX-.32,-4.5],[G1-.3,-4.3],[G1+.45,-3.6],[G1+1.3,AI],...DESK],ins:[[IX-1.05,-3.35],[G2+.2,-3.4],[G2-.7,-3.1],[BX+1.42,AI],[BX+1.42,-1.12],[BX+.12,-1.12]],
 mega:[[MX,-.4],[MX,AI],[BX+1.42,AI],[BX+1.42,-1.12],[BX+.12,-1.12]],lib:[[fx(898),-.62],[BX-1.42,-.95],[BX-.12,-1.12]],
 rest:[[RX-.4,-4.12],[G3+.4,-4.15],[G3-.3,-3.6],[G2+.3,-3.45],[G2-.7,-3.1],[BX+1.42,AI],[BX+1.42,-1.12],[BX+.12,-1.12]]};
const OI=[fx(472),-4.6],PICK=[BX-.75,-2.72],insP=()=>S().mgr==='생명보험'?[IX-1.0,-2.72]:[IX-1.02,-5.25],viaIn=[[G2-.6,-3.1],[G2+.25,-3.4]],TBL=[CX+.12,-4.72],viaC=[[G1+.5,-3.7],[G1-.25,-4.35]],MGD=[MX,-.75];
/* 온이가 서 있는 자리. 온이는 로그인한 사람의 비서라서 그 사람 옆에 선다. 기본은 지점장 옆 */
let ON=[BX+1.25,-1.5];
let S,Rm,calm,time,X0=()=>'',ready=0,dep=null,raf=0,last=0,seen=null,touched=0;
const B={m:'desk',t0:0},O={m:'idle',t0:0},q=[],paper={ins:0,cust:0};
/* 분위기에 따라 그림이 다른 것: 앉아 있는 모습(의자와 책상 끝이 함께 그려져 있다) */
const LK=['of_ta','of_tb','of_boss','of_bcust','of_brest'];
const now=()=>performance.now()/1000,IM={},src=n=>typeof IMG!=='undefined'?IMG[n]:'img/'+n+'.webp';
function load(){if(ready)return;ready=1;for(const n of['of_bsit','of_ta','of_tb','of_boss','of_bcust','of_brest','of_walk','of_onis','of_paper']){IM[n]=new Image;IM[n].src=src(n+(LK.includes(n)?X0():''));IM[n].onload=()=>calm()&&draw()}
 const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=1182;c.height=389;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,1182,389).data;dep=new Float32Array(1182*389);for(let k=0;k<dep.length;k++)dep[k]=d[k*4]>253?999:56+d[k*4]/25.5};i.src=DEP}
const pr=(x,y,z=0)=>{const Y=y+1.22,d=D+Y*CS-z*SN;return {x:W/2+(x-10)*K/d,y:H/2-(Y*SN+z*CS)*K/d,d,s:D/d}};
const len=p=>p.slice(1).reduce((a,b,i)=>a+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]),0);
function at(p,n){for(let i=0;i<p.length-1;i++){const dx=p[i+1][0]-p[i][0],dy=p[i+1][1]-p[i][1],l=Math.hypot(dx,dy);if(n<=l||i===p.length-2){const f=l?Math.min(1,n/l):1;return {x:p[i][0]+dx*f,y:p[i][1]+dy*f,dx,dy}}n-=l}}
const off=document.createElement('canvas'),mk=document.createElement('canvas');off.width=128;off.height=200;mk.width=64;mk.height=100;
/* 그림 한 칸을 서 있는 깊이에 맞춰, 앞에 있는 가구에 가려지게 그린다 */
function stand(c,img,sx,sy,sw,sh,x,y,o={}){
 const p=pr(x,y),h=(o.h||200)*p.s,w=h*sw/sh,foot=(o.foot??22)/200*(o.h||200)*p.s,lift=o.lift||0,L=p.x-w/2,T=p.y-h+foot-lift;
 c.save();c.globalAlpha=(o.a??1)*.42;c.fillStyle='#0a0503';c.beginPath();c.ellipse(p.x,p.y+1,(o.sw||27)*p.s*(1-lift/60),7*p.s,0,0,7);if(!hid(p.x,p.y,p.d))c.fill();c.restore();
 const g=off.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,128,200);g.save();if(o.flip){g.translate(128,0);g.scale(-1,1)}g.drawImage(img,sx,sy,sw,sh,0,0,128,200);g.restore();
 if(dep){const m=mk.getContext('2d'),I=m.createImageData(64,100);let any=0;for(let r=0;r<100;r++){const Y=T+(r+.5)/100*h,z=Math.max(0,p.y-lift-Y)/(K/p.d*CS),e=p.d-z*SN-.24,ry=Y/2|0;if(ry<0||ry>388)continue;for(let k=0;k<64;k++){const rx=(L+(k+.5)/64*w)/2|0;if(rx>=0&&rx<1182&&dep[ry*1182+rx]<e){I.data[(r*64+k)*4+3]=255;any=1}}}
  if(any){m.putImageData(I,0,0);g.globalCompositeOperation='destination-out';g.drawImage(mk,0,0,128,200)}}
 c.globalAlpha=o.a??1;c.drawImage(off,L,T,w,h);c.globalAlpha=1;return p}
const hid=(x,y,d)=>dep&&dep[(y/2|0)*1182+(x/2|0)]<d-.3;
const ok=n=>IM[n]&&IM[n].complete&&IM[n].naturalWidth;
function patch(c,n,a=1,dy=0){if(!ok('of_'+n))return;const r=R[n];c.globalAlpha=a;c.drawImage(IM['of_'+n],r[0],r[1]+dy,r[2],r[3]);c.globalAlpha=1}
function glow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function put(c,p){if(ok('of_paper'))c.drawImage(IM.of_paper,p[0]-34,p[1]-26,72,49)}
/* 기록에서 달라진 것을 찾아 온이에게 맡긴다 */
function watch(){const s=S(),n={d:s.design,m:s.mega,x:s.extra.length,k:s.extra.filter(e=>e.ok).length};
 if(!seen){seen=n;paper.ins=n.d===1;paper.cust=n.d===2;return}
 if(n.d<seen.d){q.length=0;paper.ins=paper.cust=0;seen=n;return}
 if(n.d!==seen.d){if(n.d===1)q.push('ins');else if(n.d===2){if(q[q.length-1]==='ins')q.pop();q.push('cust')}else paper.cust=paper.ins=0}
 if(n.m===1&&seen.m!==1||n.x>seen.x)q.push('mega');if(n.m===2&&seen.m===1||n.k>seen.k)q.push('back');seen=n}
function job(k){const a=O.m==='idle'?OI:O.p[O.p.length-1];
 if(k==='ins')return [[a,[OI[0]+.6,-3.4],PICK],[PICK,[BX+1.3,-2.95],...viaIn,insP()]];
 if(k==='cust')return [[a,[OI[0]+.6,-3.4],[BX,-3.0],...viaIn,insP()],[insP(),...[...viaIn].reverse(),[BX,-3.0],...viaC,TBL]];
 if(k==='mega')return [[a,[OI[0]+.6,-3.4],PICK],[PICK,[MX-.4,AI],MGD]];
 return [[a,[OI[0]+.6,-3.4],[MX-.4,AI],MGD],[MGD,[MX-.4,AI],PICK]]}
const home=()=>{const e=O.p[O.p.length-1];return e[0]<G1?[e,[G1-.25,-4.35],[G1+.4,-4.3],OI]:e[0]>G2?[e,...[...viaIn].reverse(),[OI[0]+.6,-3.4],OI]:[e,[e[0],AI],[OI[0]+.6,-3.4],OI]};
const SPB=2.5,SPO=3.3,ez=(t,T)=>{const f=Math.min(1,Math.max(0,t/T));return f<.12?f*f/.24/.88:f>.88?1-(1-f)*(1-f)/.24/.88:(f-.06)/.88};
function step(t){
 if(B.m==='sit'&&t-B.t0>B.w){B.m='walk';B.t0=t;B.p=TO.cust;B.end='desk'}
 if(B.m==='walk'){const T=len(B.p)/SPB;if(t-B.t0>=T){B.m=B.end;B.t0=t}}
 if(O.m==='idle'&&q.length&&t-(O.rest||0)>.5){O.k=q.shift();O.legs=job(O.k);O.m='go';O.p=O.legs[0];O.t0=t}
 else if(O.m!=='idle'&&t-O.t0>=len(O.p)/SPO+(O.m==='back'?0:.45)){
  if(O.m==='go'){O.m='carry';O.p=O.legs[1];O.t0=t;if(O.k==='cust')paper.ins=0}
  else if(O.m==='carry'){if(O.k==='ins'&&S().design===1)paper.ins=1;if(O.k==='cust'&&S().design===2)paper.cust=1;O.wave=t;if(q.length){O.k=q.shift();O.legs=job(O.k);O.m='go';O.p=O.legs[0];O.t0=t}else{O.m='back';O.p=home();O.t0=t}}
  else{O.m='idle';O.t0=t;O.rest=t;O.wave=t}}}
function boat(c,t){const x=560+((t*3.2+470)%720),y=228-.02*Math.abs(x-900)*.2+Math.sin(t*1.3)*.8;const vis=(X,Y)=>!dep||dep[(Y/2|0)*1182+(X/2|0)]>900;if(![[0,0],[-6,0],[6,0],[0,-16],[-5,-9],[5,-9]].every(([a,b])=>vis(x+a,y+b)))return;c.globalAlpha=time()==='night'?.5:.92;c.fillStyle='#fbfaf5';c.beginPath();c.moveTo(x-.5,y-17);c.lineTo(x-.5,y-3);c.lineTo(x-7,y-3);c.fill();c.beginPath();c.moveTo(x+1,y-14);c.lineTo(x+1,y-3);c.lineTo(x+6,y-3);c.fill();c.fillStyle='#23406f';c.fillRect(x-7,y-2,14,2.4);c.globalAlpha=1}
function draw(){const cv=document.getElementById('live');if(!cv)return;const c=cv.getContext('2d'),t=now(),s=S(),still=calm(),inn=s.at==='work',Q=cv.width/W;c.setTransform(Q,0,0,Q,0,0);c.clearRect(0,0,W,H);
 if(still){B.m=B.m==='rest'?'rest':'desk';O.m='idle';q.length=0;watch();paper.ins=s.design===1;paper.cust=s.design===2}else step(t);
 const NB=!!document.querySelector('.off img.base[src*="office"]');if(!NB)boat(c,still?0:t);const f=pr(CX,-.2,.25),fl=still?.5:.5+.22*Math.sin(t*9)+.16*Math.sin(t*14.3+1)+.1*Math.sin(t*23);if(!NB){glow(c,f.x,f.y,92,'#ff9438',.30+.22*fl);glow(c,f.x,f.y-4,34,'#ffd08a',.35+.4*fl)}
 if(!NB&&(s.mega===1||s.extra.some(e=>!e.ok))){const m=pr(MX,-.09,1.55);glow(c,m.x,m.y,64,'#ffd894',still?.6:.5+.25*Math.sin(t*2.4))}
 if(!NB&&paper.ins)put(c,PAP[s.mgr==='생명보험'?0:1]);if(!NB&&paper.cust)put(c,PAP[2]);
 if(inn&&s.appt&&!still){const u=pr(CX+.22,-3.85,.5);c.lineCap='round';for(let i=0;i<3;i++){const a=(t*.45+i/3)%1;c.globalAlpha=.42*Math.sin(Math.PI*a);c.strokeStyle='#fff';c.lineWidth=2.2;c.beginPath();const y=u.y-a*30,x=u.x+Math.sin(a*6+i)*3.4;c.moveTo(x,y);c.quadraticCurveTo(x+3,y-5,x,y-10);c.stroke()}c.globalAlpha=1}
 const L=[];
 if(inn||B.end==='out'){
  if(B.m==='desk'&&inn&&still&&ok('of_bsit')){NB?c.drawImage(IM.of_bsit,989,128,150,194):c.drawImage(IM.of_bsit,1013,166,160,206)}else if(B.m==='desk'&&inn){const a=still?1:Math.min(1,(t-B.t0)/.3),k=t%9;if(!still&&k>7.4)patch(c,'boss',a);else{patch(c,!still&&Math.floor(t*7.5)%2&&k%2.6<2?'tb':'ta',a);if(!still)glow(c,R.ta[0]+92,R.ta[1]+128,46,'#9db8ff',.10+.05*Math.sin(t*5))}}
  else if(B.m==='sit')patch(c,'bcust',Math.min(1,(t-B.t0)/.25),Math.sin(t*2)*.6);
  else if(B.m==='rest')patch(c,'brest',still?1:Math.min(1,(t-B.t0)/.3),Math.sin(t*1.6)*.6);
  if(B.m==='walk'&&ok('of_walk')){const T=len(B.p)/SPB,n=len(B.p)*ez(t-B.t0,T),p=at(B.p,n),side=Math.abs(p.dx)>Math.abs(p.dy)*.8,row=side?0:p.dy<0?1:2,k=Math.floor(n/1.5*8)%8,e=t-B.t0;L.push([p.y,()=>stand(c,IM.of_walk,k*128,row*200,128,200,p.x,p.y,{flip:side&&p.dx<0,a:Math.min(1,e/.25,Math.max(0,(T-e)/.2))})]);B.x=pr(p.x,p.y).x}}
 if(ok('of_onis')){let x=still?ON[0]:OI[0],y=still?ON[1]:OI[1],k=0,lift=still?0:3+2.4*Math.sin(t*2.1);if(O.m==='idle'){const w=t-(O.wave??-9);if(!still){if(w<2.4)k=6+Math.floor(w*7.5)%6;else{const b=t%4.6;k=b>4.42?4:b>4.34||b>4.5?3:[0,1,2,1,0,5][Math.floor(t*2.2)%6];if(t%17<2.4)k=6+Math.floor(t*7.5)%6}}}
  else{const T=len(O.p)/SPO,p=at(O.p,len(O.p)*ez(t-O.t0,T));x=p.x;y=p.y;k=O.m==='carry'?12+Math.floor(t*4)%2:t-(O.wave??-9)<1?6+Math.floor(t*7.5)%6:[0,1,2,1][Math.floor(t*5)%4];lift=7+4*Math.sin(t*8);O.x=pr(x,y).x}
  L.push([y,()=>stand(c,IM.of_onis,k*120,0,120,170,x,y,{h:170,foot:5,lift,sw:25})])}
 L.sort((a,b)=>b[0]-a[0]).forEach(e=>e[1]());
 const pn=document.querySelector('.pan2');if(pn&&still&&!pn.dataset.c&&pn.scrollWidth>pn.clientWidth+4){pn.dataset.c=1;const lay=pn.firstElementChild;pn.scrollLeft=Math.max(0,Math.min((1093-50)/2266*lay.offsetWidth-pn.clientWidth/2,lay.offsetWidth-pn.clientWidth))}if(pn&&!still&&performance.now()-touched>5000){const X=O.m!=='idle'?O.x:B.m==='walk'?B.x:B.m==='sit'?200:B.m==='rest'?2010:0;if(X){const lay=pn.firstElementChild,goal=(X-50)/2266*lay.offsetWidth-pn.clientWidth/2,d=Math.max(0,Math.min(goal,lay.offsetWidth-pn.clientWidth))-pn.scrollLeft;if(Math.abs(d)>1)pn.scrollLeft+=d*.09+Math.sign(d)*.5}}}
function loop(ms){raf=0;const cv=document.getElementById('live');if(!cv||Rm()||document.hidden||calm())return;if(ms-last>40){last=ms;draw()}raf=requestAnimationFrame(loop)}
let sx=null;
document.addEventListener('visibilitychange',()=>kick());
function kick(){if(!raf&&!Rm()&&!document.hidden){if(calm())draw();else raf=requestAnimationFrame(loop)}}
return {oniAt(px,py){/* 그림 위 발 자리(폭 2364, 높이 778 기준)를 바닥 좌표로 바꾼다 */let a=-9,b=1;for(let i=0;i<40;i++){const m=(a+b)/2;pr(0,m).y>py?a=m:b=m}const y=(a+b)/2;ON=[10+(px-W/2)*pr(0,y).d/K,y];if(ready)draw()},
 init(o){({S,Rm,calm,time}=o);if(o.look)X0=o.look},
 mount(){load();watch();const cv=document.getElementById('live');if(!cv)return;const w=cv.clientWidth*Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*Math.max(.5,Math.min(1,w/W)));cv.height=Math.round(H*cv.width/W);
  const pn=document.querySelector('.pan2');if(pn){pn.scrollLeft=sx??((HUB.wk?.on?.()?560:1093)-50)/2266*pn.firstElementChild.offsetWidth-pn.clientWidth/2;pn.onscroll=()=>{if(touched&&performance.now()-touched<3000)sx=pn.scrollLeft};pn.onpointerdown=pn.ontouchstart=pn.onwheel=()=>touched=performance.now()}
  draw();kick()},
 look(){if(ready)for(const n of LK){IM[n]=new Image;IM[n].onload=()=>calm()&&draw();IM[n].src=src(n+X0())}},
 enter(){if(calm())return;B.m='walk';B.p=TO.enter;B.end='desk';B.t0=now()+.35;O.wave=now()+.4;touched=0},
 from(k){if(calm()||B.m==='rest')return;if(k==='cust'&&S().appt){B.m='sit';B.w=2.2;B.t0=now()}else if(TO[k]){B.m='walk';B.p=TO[k];B.end='desk';B.t0=now()}touched=0},
 leave(){if(calm())return;B.m='walk';B.p=[...TO.enter].reverse();B.end='out';B.t0=now();touched=0},
 rest(on){if(calm()){B.m=on?'rest':'desk';return draw()}B.m='walk';B.p=on?[...TO.rest].reverse():TO.rest;B.end=on?'rest':'desk';B.t0=now();touched=0},
 resting:()=>B.m==='rest'||B.end==='rest'&&B.m==='walk',reset(){seen=null;q.length=0;paper.ins=paper.cust=0;O.m='idle';B.m='desk'},state:()=>({b:B.m,o:O.m,q:q.length,...paper})}})();
