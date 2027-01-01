// 온이들의 일터. 자리에서 일하고, 자료를 들고 오가고, 셋이 살펴보는 움직임은 모두 꾸밈이다.
// 실제 업무 상태는 window.ONI_WORK_SOURCE(읽기 함수)가 있을 때만 이름표의 점과 작은 창에 따로 보인다. 저장하거나 보내지 않는다.
(()=>{'use strict';/* 온이들의 일터 2차 */const $=s=>document.querySelector(s),W=$('#w'),fl=$('.floor'),card=$('.card'),veil=$('.veil'),calm=matchMedia('(prefers-reduced-motion: reduce)');
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;if(t==='button')n.type='button';return n},img=(f,c)=>{const n=el('img',c);n.alt='';n.draggable=false;n.src='work/'+f+'.webp';return n},pick=a=>a[Math.floor(Math.random()*a.length)];
// 이름, 맡은 곳, 가는 길, 원장 분야(본부의 가방과 같은 나눔)
const P=[['maion','마이온','나의 집과 마을','../../village/',['생활·가족·관계','건강','신앙']],['ieumon','이음온','보험 업무','../../../ieumon-test/',['보험 전문']],['chaeon','채온','본진','../chaeon/',[]],['dureon','두레온','업무센터','../merge-review/test73.html#hq/test/staff',['업무 수행','경영·사업']],['kkaeumon','깨움온','AI 교육센터','../learn/',['교육']],['geuryeoon','그려온','브랜딩센터','../brand/',['창의·브랜딩']],['lydia','루디아','은혜의 뜰','../grace/',[]],['esther','에스더','민주의 집','../merge-review/minju/test73.html#door',[]],['ruth','룻','민아의 집','../13/mina47/test73.html#my-door',[]],['joy','조이','종훈의 아지트','../merge-review/mill/test73.html#my-door',[]]].map(([id,name,place,url,dom])=>({id,name,place,url,dom}));
const M=[['noah','노아','기획과 디자인을 맡아요.'],['hara','하라','조사하고 검수해요.'],['naon','나온','만들고 이어 줘요.']];
/* 자리: 가로, 세로(책상 바닥), 너비. 화면 전체를 100으로 */
const WIDE={s:[[9.2,71,12],[25,71,12],[75,71,12],[90.8,71,12],[7.6,86,13.4],[25.6,86,13.4],[74.4,86,13.4],[92.4,86,13.4],[16.5,102,15.6],[83.5,102,15.6]],h:.245,m:[[41.5,75.5],[50,74.5],[58.5,75.5]],mh:22.5,a:[34.8,65.2],wh:.9},TALL={s:[[17.5,54.5,33],[82.5,54.5,33],[17.5,64,33.5],[82.5,64,33.5],[17.5,73.5,34],[82.5,73.5,34],[18,83,34.5],[82,83,34.5],[18,92.3,35],[82,92.3,35]],h:.18,m:[[38,44.6],[50,43.9],[62,44.6]],mh:10.6,a:[43,57],wh:.72};
const ORDER=[7,2,3,6,5,0,4,8,1,9];// 자리 번호마다 앉는 식구
let G,vw,vh,F;const at=(k,x,y)=>({left:x/100*vw+'px',top:y/100*vh+'px',zIndex:Math.round(y*10)}),put=(n,o)=>Object.assign(n.style,o);
P.forEach((p,i)=>{const b=p.el=el('button','st'),me=el('span','me'),gl=el('i','gl');p.seat=ORDER.indexOf(i);b.dataset.id=p.id;p.act=el('span','act');p.act.style.backgroundImage=`url(work/${p.id}-act.webp)`;me.append(p.act,p.bl=img(p.id+'-blink','bl'),p.gl=gl);p.me=me;p.bk=el('span','bk');p.bk.append(el('i'),el('i'),el('i','pg'));b.append(img('home-'+p.id,'win'),img('wall','wall'),me,p.lf=img(p.id+'-left','lf'),p.desk=img('desk','desk'),p.bk,p.tag=el('span','tag',p.name));b.setAttribute('aria-label',p.name+', '+p.place);b.onclick=()=>who(p);fl.append(b)});
M.forEach((m,i)=>{const b=m.el=el('button','mk'+(i===2?' flip':'')+(i!==1?' point':''));b.append(img(m[0]+'-sit','s'),img(m[0]+'-point','p'),el('span','n',m[1]));b.setAttribute('aria-label',m[1]+', '+m[2]);b.onclick=()=>makers(m);fl.append(b)});
/* 배움판: 원장 사본의 숫자만 */
const L=window.ONI_LEDGER,by=n=>L.domains.find(d=>d.name===n),[,mm,dd]=L.asOf.split('-'),asOf=(+mm)+'월 '+(+dd)+'일 원장 사본',tv=$('.tv');
const rows=[['모으기',L.summary.confirmed,L.summary.total],['검수',L.summary.reviewKnown,L.summary.total],['시험',L.test.pass,L.test.target]];
let page=0,mark=-1;const gaps=L.domains.filter(d=>d.gap),PAGES=3+gaps.length;
function board(tall){tv.replaceChildren();const bar=(n,d)=>{const i=el('i'),u=el('u');u.style.width=n/d*100+'%';i.append(u);return i};
 if(tall){const [t,n,d]=rows[page%3];return tv.append(el('b','','배움판'),el('strong','',t+' '+n+'/'+d),bar(n,d))}
 const g=page>=3?gaps[page-3]:0,h=el('b','',g?'더 배울 것 ':page===2?'분야별 배움 ':'배움판 ');h.append(el('small','',asOf));tv.append(h);
 if(g){tv.append(el('strong','gp',g.name),el('span','gt',g.gap));return}
 if(page===2){const c=el('span','cols');for(const d of L.domains){const k=el('i'),u=el('u');u.style.height=(d.total?d.confirmed/d.total*100:0)+'%';k.append(u);c.append(k)}tv.append(c,el('span','gt','열두 분야, 확인한 자료의 몫'));return}
 rows.forEach(([t,n,d],i)=>{const r=el('span','r'+(i===mark?' on':''));r.append(el('span','',t),bar(n,d),el('span','',n+'/'+d));tv.append(r)})}
const turnPage=()=>{const tall=vh>vw;if(tall)page=(page+1)%3;else if(page<2&&mark<2){page=0;mark++}else{mark=-1;page=page===0?2:page===2?3+Math.floor(Math.random()*gaps.length):0}board(tall)};
/* 그림 속 화면과 문에 맞춘다(그림은 화면을 가득 채우고 넘치는 쪽이 잘린다) */
function fit(){vw=innerWidth;vh=innerHeight;const tall=vh>vw;G=tall?TALL:WIDE;const [iw,ih,s,d]=tall?[1200,2600,[32.4,24.9,34.4,8.9],[84.5,23,15,14]]:[2400,1350,[34.3,22.2,31.5,28],[82.8,17,14.5,40]],k=Math.max(vw/iw,vh/ih),ox=(vw-iw*k)/2,oy=(vh-ih*k)/2,box=(n,[x,y,w,h])=>put(n,{left:ox+x/100*iw*k+'px',top:oy+y/100*ih*k+'px',width:w/100*iw*k+'px',height:h/100*ih*k+'px'});box(tv,s);box($('.door'),d);{const l=$('.lb'),r=$('.door').getBoundingClientRect(),c=r.left+r.width/2,o=l.offsetWidth/2+8;l.style.marginLeft=Math.min(0,vw-o-c)+'px'}tv.style.fontSize=(s[2]/100*iw*k)/(tall?8.6:25)+'px';board(tall);
 F=Math.max(12,Math.min(19,vw*.0112));W.style.setProperty('--f',F+'px');
 for(const p of P){const [x,y,w]=G.s[p.seat],q=Math.min(w/100*vw,vh*G.h);p.x=x;p.y=y;p.w=q;p.el.classList.toggle('r',x>50);put(p.el,{...at(0,x,y),width:q+'px',height:q*.94+'px'})}
 M.forEach((m,i)=>{const [x,y]=G.m[i];m.x=x;m.y=y;const mh=m.h=Math.min(G.mh/100*vh,vw*.26);put(m.el,{...at(0,x,y),height:mh+'px',width:mh*.62+'px'})});for(const p of P)if(p.act)p.fr=-1;rest()}
/* 작은 창 */
let back;const shut=()=>{card.hidden=veil.hidden=true;card.replaceChildren();back?.focus({preventScroll:true})};veil.onclick=shut;addEventListener('keydown',e=>{if(card.hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){const b=[...card.querySelectorAll('button,a')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
function open(t,...b){if(card.hidden)back=document.activeElement;const x=el('button','x','×');x.setAttribute('aria-label','닫기');x.onclick=shut;card.replaceChildren(x,el('h2','',t),...b);card.hidden=veil.hidden=false;card.scrollTop=0;x.focus({preventScroll:true})}
const acts=(L,c='')=>{const d=el('div','acts '+c);L.forEach(([t,to],i)=>{const n=el(typeof to==='string'?'a':'button',i||c?'':'main',t);if(typeof to==='string')n.href=to;else n.onclick=to;d.append(n)});return d},defs=o=>{const d=el('dl');for(const [k,v] of o)d.append(el('dt','',k),el('dd','',v));return d};
const STATE={working:'일하는 중',learning:'학습 중',research:'조사 중',review:'검수 중',handoff:'자료 전달',approval:'승인 대기',waiting:'기다리는 중',blocked:'막힘',done:'완료'};let jobs=null,seen='';
function who(p){const D=p.dom.map(by),sum=k=>D.reduce((a,d)=>a+d[k],0),j=jobs?.find(x=>x.who===p.name),low=D.length?D.reduce((a,d)=>d.confirmed/d.total<a.confirmed/a.total?d:a):0;
 open(p.name,el('p','',p.place+(/[가-힣]$/.test(p.place)&&(p.place.charCodeAt(p.place.length-1)-44032)%28?'을':'를')+' 맡고 있어요.'),defs([['배운 자료',D.length?sum('total')+'묶음 중 '+sum('confirmed')+'묶음 확인':'원장에 따로 적힌 기록 없음'],...(D.length?[['더 배울 것',low.gap]]:[]),['실제 업무',j?STATE[j.state]+' · '+j.title+' ('+j.at+')':jobs?'적힌 업무 없음':'아직 이어지지 않아 알 수 없음']]),acts([[p.place+' 가기',p.url],...(D.length?[['파견 문에서 보내기','learn.html#send']]:[])]))}
const makers=m=>open(m?m[1]:'노아, 하라, 나온',el('p','',m?m[2]:''),el('p','','셋이 서로 채워 주며 온이들을 만들고 가르쳐요.'),defs([['살펴본 곳','적힌 기록 없음']]),el('p','note','셋이 의논하는 모습은 꾸밈이에요. 실제로 나눈 이야기가 적히면 여기에 보여요.'),acts([['의견 나누기 보기','learn.html#share']]));
tv.onclick=()=>open('배움판',defs(rows.map(([t,n,d],i)=>[t,d+['묶음 중 원본 확인 ','묶음 중 검수 기록 ','문항 중 통과 '][i]+n])),el('p','note',asOf+'이에요. 자동으로 바뀌는 숫자가 아니에요.'),acts([['자세히 보기','learn.html#learn']]));
$('.door').onclick=()=>{location.href='learn.html#send'};
$('.deco').onclick=()=>open('움직임은 꾸밈이에요',el('p','','타자를 치고 자료를 나르는 모습은 보기 좋으라고 넣은 움직임이에요.'),el('p','',jobs?'실제 업무는 이름 앞의 점과 글로 따로 보이고, 그 온이의 몸짓도 실제 상태를 따라요. '+seen+'에 읽었어요.':'실제 업무와는 아직 이어지지 않았어요. 이어지면 이름 앞에 점과 글로 따로 보여요.'),acts([[still?'다시 움직이기':'움직임 멈추기',()=>{still=!still;shut();if(still)rest();else kick()}]]));
$('.more').onclick=()=>open('더 보기',acts([['배우기','learn.html#learn'],['파송','learn.html#send'],['의견 나누기','learn.html#share'],['파견 버전과 기능 56개','learning-n2.html'],['성장의 나무','oniDesign.html#my-tree'],['기억 도서관','oniDesign.html#my-library'],['예전 화면 · 거실','oniDesign.html#my-living'],['집 앞','oniDesign.html#my-door'],['마을로','../../village/']],'two'));
/* 꾸밈 움직임. 자리마다 손, 고개, 눈의 빠르기가 다르고, 자료는 직접 들고 가서 손에서 손으로 건넨다 */
// 그림 16칸: 0~7 일하기, 8~11 고개 들기, 12~15 내려다보기. HEAD는 칸마다 눈이 옮겨 간 만큼(눈 깜빡임을 얹는 자리)
const HEAD=[[0,0,0],[.49,.5,1.1],[.69,.81,1.6],[.49,.5,1.1],[0,0,0],[-.49,-.12,-1.1],[-.7,-.07,-1.6],[-.49,-.12,-1.1],[-.59,-.84,-1.6],[-1.19,-1.66,-3.2],[-1.81,-2.47,-4.9],[-2.43,-3.26,-6.5],[.66,.82,1.6],[1.32,1.65,3.2],[1.96,2.5,4.9],[2.58,3.36,6.5]];
const FPS={maion:11,ieumon:3.2,chaeon:9,dureon:7,kkaeumon:5.6,geuryeoon:7.6,lydia:7.5,esther:4.8,ruth:10,joy:2.8},TYPE=['maion','chaeon','lydia','ruth','ieumon'],SAY={give:['이것 좀 봐요!','같이 볼까요?','여기 가져왔어요!','이 자료 도움 될 거예요!'],take:['고마워요!','오, 좋은데요!','바로 볼게요!'],ask:['이건 어떻게 해요?','한번 봐 주세요!'],teach:['화면의 이 부분을 봐요.','여기부터 채워 봐요.','이 자료로 배워 봐요.']};
let still=calm.matches,trips=[],last=0,raf=0,time=0,next=.8,turn=0,flip=5,look=6,lastA=null;const rnd=(a,b)=>a+Math.random()*(b-a),slow=matchMedia('(pointer:coarse)').matches?31:15;
calm.onchange=()=>{still=calm.matches;if(still)rest();else kick()};
P.forEach((p,i)=>Object.assign(p,{mode:'work',t:rnd(1,6),lv:0,dir:1,fr:-1,ph:i*1.7,eye:rnd(1,4),book:0,rate:.9+(i*7%10)*.024}));M.forEach((m,i)=>m.t=2+i*2.3);
/* 길: 의자에서 일어나 책상 옆으로 나오고, 통로를 따라 걸어 상대 책상 옆에 선다. 발은 늘 바닥 높이에 둔다 */
const tall=()=>vh>vw,side=p=>p.x<50?1:-1,PX=()=>vw/100,PY=()=>vh/100,chair=p=>p.y-p.w*.36/PY(),wAt=y=>{const S=G.s,a=S[0],b=S.at(-1),k=Math.max(-.25,Math.min(1,(y-a[1])/(b[1]-a[1])));return Math.min((a[2]+(b[2]-a[2])*k)*PX(),vh*G.h)},hAt=y=>wAt(y)*.72;
// 바깥쪽 자리는 안쪽 책상에 막혀 옆에 설 틈이 좁다(PC). 이 자리는 가운데에서 만나 건네고, 오갈 때는 안쪽 자리 칸막이 뒤로 돌아간다
const inner=p=>tall()||p.y>90||Math.abs(p.x-50)<30,door=p=>[p.x+side(p)*(p.w*.5+hAt(chair(p))*(inner(p)?.3:.24))/PX(),chair(p)];
const out=p=>{const d=door(p),s=[[p.x,chair(p)],d];if(!inner(p))s.push([d[0],chair(p)-3]);s.push([G.a[p.x<50?0:1],s.at(-1)[1]]);return s},row=()=>tall()?54.5:81.5;
function link(A,B){const a=A.at(-1),b=B.at(-1),y=Math.max(a[1],b[1],row());let R=[...A];if(Math.abs(a[0]-b[0])>1)R.push([a[0],y],[b[0],y]);R=[...R,...[...B].reverse()];return R.filter((p,i)=>!i||Math.hypot(p[0]-R[i-1][0],p[1]-R[i-1][1])>.3)}
const measure=R=>{let s=0;return R.map((p,i)=>{if(i)s+=Math.hypot((p[0]-R[i-1][0])*PX(),(p[1]-R[i-1][1])*PY()*1.5);return [p[0],p[1],s]})},path=(a,B)=>measure(link(out(a),B));
const reach=y=>hAt(y)*.7/PX(),toP=(a,b)=>path(a,[[b.x+side(b)*(b.w*.24/PX()+reach(chair(b))),chair(b)],[G.a[b.x<50?0:1],chair(b)]]);
function toM(a,m){const s=a.x<50?-1:1;return path(a,tall()?[[50+s*7,53]]:[[m.x+s*(m===M[1]?5.5:7.6),m.y+(m===M[1]?6:2.6)],[G.a[a.x<50?0:1],m.y+6]])}
const along=(R,s)=>{for(let i=1;i<R.length;i++)if(s<=R[i][2]){const a=R[i-1],b=R[i],k=(s-a[2])/(b[2]-a[2]||1);return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,b[0]-a[0]]}const z=R.at(-1);return [z[0],z[1],0]};
/* 걷는 이: 노아의 자세 9칸(0 앉음, 1 일어남, 2 섬, 3~5 걸음, 6 준비, 7 팔 내밂, 8 건넴) */
const HAND=[[.6,.66],[.62,.67],[.6,.63],[.59,.63],[.59,.63],[.59,.63],[.6,.63],[.74,.555],[.84,.5]],CELL=249/301,AX=.42;
function walker(p){const n=el('div','wk'),f=el('span','wf');f.style.backgroundImage=`url(work/${p.id}-go.webp)`;n.append(el('i','sh'),f);const w={p,n,f,s:0,ph:0,pose:0,dir:side(p),dd:side(p),go:0,on:false,R:[[p.x,chair(p),0]],k:p.rate};p.out=w;inside(w,true);return w}
function inside(w,v){if(w.inn===v)return;w.inn=v;if(v)w.p.el.insertBefore(w.n,w.p.desk);else fl.append(w.n);w.z=null}
function place(w,dt=0){const [x,y,dx]=along(w.R,w.s),p=w.p,h=hAt(y);if(w.go&&Math.abs(dx)>.3)w.dir=dx*w.go>0?1:-1;w.dd+=Math.sign(w.dir-w.dd)*Math.min(Math.abs(w.dir-w.dd),dt*11);
 const pose=w.go?[3,4,5,4][Math.floor(w.ph)%4]:w.pose;w.x=x;w.y=y;w.h=h;inside(w,y<=chair(p)+.05&&Math.abs(x-p.x)*PX()<p.w*.5+h*.2);
 if(w.hh!==h){w.hh=h;w.n.style.height=h+'px';w.n.style.width=h*CELL+'px'}if(!w.inn){const z=Math.round(y*10);if(w.z!==z)w.n.style.zIndex=w.z=z}
 let X=x*PX(),Y=y*PY();if(w.inn){X-=p.x*PX()-p.w/2;Y-=p.y*PY()-p.w*.94}
 w.n.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) translate(-${AX*100}%,-100%)`;const d=Math.abs(w.dd)<.3?(w.dir*.3):w.dd;w.f.style.transform=`scaleX(${d.toFixed(2)})`;
 if(w.fp!==pose){w.fp=pose;w.f.style.backgroundPosition=pose/8*100+'% 0'}}
const grip=w=>{const [a,b]=HAND[w.fp??2];return [w.x*PX()+w.dd*(a-AX)*w.h*CELL,w.y*PY()-(1-b)*w.h]},onDesk=p=>[p.x*PX()+side(p)*p.w*.1,p.y*PY()-p.w*.37],handM=(m,s)=>[m.x*PX()+s*m.h*.16,m.y*PY()-m.h*.5];
/* 서류철은 이야기마다 하나뿐이다. 든 손을 따라가고, 건널 때만 두 손 사이를 짧게 옮겨 간다 */
function folder(){const n=img('folder','fd');n.style.opacity=0;fl.append(n);return {n,at:null,from:null,k:1}}
const hold=(d,to,ms=.4)=>{d.from=d.now||null;d.at=to;d.k=d.from?0:1;d.ms=ms;d.n.style.opacity=to?1:0;if(!to)d.now=null};
function carry(d,dt){if(!d.at)return;const w=d.at.f?d.at:null,q=w?grip(w):d.at.pt();d.k=Math.min(1,d.k+dt/d.ms);const e=d.k*d.k*(3-2*d.k),p=d.from&&d.k<1?[d.from[0]+(q[0]-d.from[0])*e,d.from[1]+(q[1]-d.from[1])*e]:q;d.now=p;const h=w?w.h:d.at.h,z=d.at.z||(w?(w.inn?Math.round(w.p.y*10)+1:Math.round(w.y*10)+1):0);if(d.hh!==h){d.hh=h;d.n.style.width=h*.25+'px'}d.n.style.zIndex=Math.max(z,d.k<1?(d.zz||0):0);if(d.k>=1)d.zz=z;d.n.style.transform=`translate3d(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px,0) translate(-50%,-50%)`}
const seat=(w,v)=>{w.p.el.classList.toggle('out',v);w.n.classList.toggle('in',v);w.on=v};
function gone(w){const n=w.n;w.on=false;w.p.out=null;setTimeout(()=>n.remove(),240)}
// 일어나기, 앉기
const rise=(w,d)=>[()=>{w.pose=0;place(w);seat(w,true)},.22,()=>{w.pose=1;if(d)hold(d,w)},.26,()=>{w.pose=2},.32],down=(w,then)=>[()=>{w.go=0;w.dir=side(w.p);w.pose=2},.3,()=>{w.pose=1},.24,()=>{w.pose=0},.2,()=>{seat(w,false);gone(w);then?.()}];
function bubble(n,t){const b=el('div','bb',t),r=n.getBoundingClientRect();W.append(b);const w=b.offsetWidth/2+6;b.style.left=Math.max(w,Math.min(vw-w,r.left+r.width/2))+'px';b.style.top=Math.max(120,r.top-6)+'px';setTimeout(()=>b.remove(),1700)}
const read=(p,s)=>{p.book=s;p.el.classList.add('has');pose(p,'read',s)},pose=(p,m,s)=>{p.mode=m;p.t=s},face=(w,x)=>{w.go=0;w.dir=x>w.x?1:-1};
/* 이야기 한 편 = 차례. 걷기는 모두 닿으면 다음으로, 숫자는 그만큼(초) 머문다 */
function play(q,w,who,d){const t={q,w,who,d,i:-1,left:0};trips.push(t);step(t);return t}
function step(t){while(true){const s=t.q[++t.i];if(s===undefined){t.d?.n.remove();trips.splice(trips.indexOf(t),1);return}if(typeof s==='number'){t.left=s;return}if(typeof s==='function')s();else{for(const [w,R,g] of s){if(R)w.R=R;w.go=g;w.s=g>0?0:w.R.at(-1)[2]}t.walk=s.map(x=>x[0]);return}}}
const part=(t,v,p,...q)=>()=>{const o=trips.find(x=>x.w.includes(v)),d=o.d;o.w=o.w.filter(x=>x!==v);o.d=null;const n=play([[[v,null,-1]],...q],[v],[p],d);n.sub=o};
const load=(...n)=>Promise.all(n.map(f=>{const i=new Image;i.src='work/'+f+'.webp';return i.decode().catch(()=>{})}));
// 받는 이가 자리에서 일어나 한 걸음 나와 두 손으로 받는다
function toDesk(a,b,say){const w=walker(a),v=walker(b),d=folder(),bk=chair(b),st=measure([[b.x,bk],[b.x+side(b)*b.w*.24/PX(),bk]]);b.out=null;
 return play([...rise(w,d),()=>{w.pose=6},.25,[[w,toP(a,b),1]],()=>{face(w,b.x);w.pose=6;b.out=v;bubble(w.n,say||pick(SAY.give))},...rise(v),[[v,st,1]],()=>{face(v,w.x);v.pose=7;w.pose=7},.28,()=>{w.pose=8;v.pose=8},.3,()=>hold(d,v,.32),.42,()=>{w.pose=7;v.pose=6;bubble(v.n,pick(SAY.take))},.3,()=>{w.pose=2},.75,part(0,v,b,...down(v,()=>{hold(d,null);read(b,9)})),[[w,null,-1]],...down(w)],[w,v],[a,b],d)}
function meet(a,b){const w=walker(a),v=walker(b),d=folder(),y=tall()?Math.max(58,Math.min(72,Math.max(chair(a),chair(b)))):89,mx=tall()?50:pick([39.5,60.5]),s=side(a),g=reach(y)/2;
 play([...rise(w,d),...rise(v),()=>{w.pose=6},[[w,path(a,[[mx-s*g,y],[G.a[s>0?0:1],y]]),1],[v,path(b,[[mx+s*g,y],[G.a[s>0?1:0],y]]),1]],()=>{face(w,v.x);face(v,w.x);w.pose=6;v.pose=2;bubble(w.n,pick(SAY.give))},.8,()=>{w.pose=7;v.pose=7},.28,()=>{w.pose=8;v.pose=8},.3,()=>hold(d,v,.32),.42,()=>{w.pose=7;v.pose=6;bubble(v.n,pick(SAY.take))},.3,()=>{w.pose=2},.7,part(0,v,b,...down(v,()=>{hold(d,null);read(b,9)})),[[w,null,-1]],...down(w)],[w,v],[a,b],d)}
function teach(a,m){const w=walker(a),d=folder(),s=a.x<50?-1:1;m.busy=true;
 play([...rise(w),[[w,toM(a,m),1]],()=>{face(w,m.x);w.pose=2;bubble(w.n,pick(SAY.ask))},1.2,()=>{show(m,1);turnPage();flip=6;bubble(m.el,pick(SAY.teach))},2.6,()=>{show(m,0)},.5,()=>{w.pose=7;hold(d,{pt:()=>handM(m,s),h:w.h,z:Math.round(w.y*10)+1})},.35,()=>{w.pose=8;hold(d,w,.4)},.5,()=>{w.pose=6;bubble(w.n,pick(SAY.take))},1,()=>{m.busy=false;m.t=2},[[w,null,-1]],...down(w,()=>{hold(d,null);read(a,9)})],[w],[a,m],d)}
const show=(m,k)=>{m.k=k;m.el.classList.toggle('point',!!k)};
const live=()=>trips.filter(t=>!t.sub||!trips.includes(t.sub)).length;
const KIND=['meet','desk','teach','desk','desk'];let busy=false;
async function start(){const kind=KIND[turn%KIND.length],free=P.filter(p=>!p.out&&!p.real&&!p.book&&!trips.some(t=>t.who.includes(p))),half=p=>p.x<50?1:2,used=trips.reduce((a,t)=>a|t.who.reduce((x,p)=>x|(M.includes(p)?3:half(p)),0)|(t.wide?3:0),0);if(used===3||used&&kind!=='desk')return;
 const ok=free.filter(p=>!(half(p)&used)),a=pick(ok.filter(p=>p!==lastA));if(!a)return;let b;if(kind==='desk'){b=pick(ok.filter(p=>p!==a&&inner(p)&&half(p)===half(a)));if(!b)return}if(kind==='meet'){b=pick(free.filter(p=>half(p)!==half(a)&&Math.abs(p.y-a.y)<20));if(!b)return}
 busy=true;turn++;lastA=a;await load(a.id+'-go','folder',a.id+'-left',...(b?[b.id+'-go',b.id+'-left']:[]));busy=false;if(still||document.hidden||!card.hidden||a.real||b?.real)return;if(kind==='meet')meet(a,b);else if(kind==='desk')toDesk(a,b);else teach(a,Math.random()<.34?M[1]:a.x<50?M[0]:M[2])}
/* 실제 상태가 이어지면 그 온이는 꾸밈을 멈추고 상태에 맞는 몸짓만 한다 */
const REAL={working:['work'],learning:['read','read','work'],research:['look','work'],review:['read','look'],handoff:['work'],done:['calm'],approval:['wait'],waiting:['wait'],blocked:['wait']},sent=new Set;
function real(){for(const p of P){p.el.classList.toggle('has',!!p.book||['learning','review'].includes(p.real?.state));if(p.real&&p.st!==p.real.state)p.t=0;p.st=p.real?.state}
 for(const j of jobs||[])if(j.state==='handoff'&&j.to){const k=[j.who,j.to,j.title,j.at].join('|'),a=P.find(p=>p.name===j.who),b=P.find(p=>p.name===j.to);if(sent.has(k)||a===b||trips.length||still||!raf)continue;sent.add(k);load(a.id+'-go',b.id+'-go','folder').then(()=>{if(!trips.length&&!still)toDesk(a,b,'자료 전달이에요.').wide=1});break}}
function choose(p){if(p.real){const r=REAL[p.real.state];p.n=(p.n||0)+1;p.mode=r[p.n%r.length];p.t=p.mode==='wait'||p.mode==='calm'?4:rnd(3,6);return}
 const r=Math.random();if(p.mode!=='work'){p.mode='work';p.t=rnd(3,8)}else if(r<.3){p.mode='read';p.t=rnd(1.4,3)}else if(r<.52){p.mode='look';p.t=rnd(1.1,2)}else if(r<.72){p.mode='calm';p.t=rnd(.5,1.3)}else p.t=rnd(2,6)}
function act(p,dt){p.t-=dt;if(p.book&&(p.book-=dt)<=0){p.book=0;if(!p.real)p.el.classList.remove('has')}if(p.t<=0)choose(p);
 // 고개는 한 칸씩 천천히, 들었다가 숙일 때는 가운데를 지난다
 const want=p.mode==='look'||p.mode==='wait'?-4:p.mode==='read'?(Math.sin(time*2.1+p.ph)>.55?2:4):0;p.lv+=Math.sign(want-p.lv)*Math.min(Math.abs(want-p.lv),dt*13);const l=Math.round(p.lv);
 p.ph+=dt*FPS[p.id]*(p.mode==='work'?(Math.sin(time*.9+p.eye*3)>-.75?1:.15):0);const f=l<0?7-l:l>0?11+l:Math.floor(p.ph)%8;
 if(f!==p.fr){p.fr=f;p.act.style.backgroundPosition=f%8/7*100+'% '+(f>7?100:0)+'%';const [x,y,g]=HEAD[f];p.bl.style.transform=`translate(${x/.268}%,${y/.134}%) rotate(${g}deg)`}
 p.eye-=dt;const e=p.eye<.13?1:0;if(e!==p.e){p.e=e;p.bl.style.opacity=e}if(p.eye<=0)p.eye=Math.random()<.2?.32:rnd(2.2,5.4);
 if(TYPE.includes(p.id)){p.gt=(p.gt||0)-dt;if(p.gt<=0){p.gt=rnd(.5,2.4);p.gl.style.opacity=rnd(.12,.62);p.gl.style.setProperty('--c',pick(['#9fd8ff','#c9f2ff','#ffeec2','#c6f5d8']))}}}
function rest(){cancelAnimationFrame(raf);raf=0;trips.flatMap(t=>t.w).forEach(w=>{w.n.remove();w.p.out=null;w.p.el.classList.remove('out')});trips.forEach(t=>t.d?.n.remove());trips=[];M.forEach(m=>{m.busy=false});document.querySelectorAll('.bb').forEach(n=>n.remove());P.forEach(p=>{p.lv=0;p.mode='work';p.fr=-1;p.act.style.backgroundPosition='0 0';p.bl.style.opacity=0;p.e=0;p.book=0;p.el.classList.remove('has')});kick()}
function tick(ms){raf=requestAnimationFrame(tick);if(ms-last<slow)return;const dt=Math.min(.06,(ms-last)/1000||0);last=ms;time+=dt;
 for(const p of P)if(!p.out)act(p,dt);
 M.forEach((m,i)=>{m.t-=dt;if(m.t<=0&&!m.busy){show(m,m.k?0:1);m.t=m.k?rnd(3,5):rnd(3.5,7)}m.el.style.rotate=(Math.sin(time*(1.3+i*.25)+i*2)*.9).toFixed(2)+'deg'});
 if((flip-=dt)<0){flip=tall()?5:4.2;turnPage()}
 // 옆자리끼리 마주 보고 고개를 끄덕인다
 if((look-=dt)<0){look=rnd(5,9);const a=pick(P.filter(p=>!p.out&&!p.real&&!p.book)),b=a&&P.find(p=>p!==a&&p.y===a.y&&p.x<50===a.x<50&&!p.out&&!p.real&&!p.book)||a&&P.find(p=>p.y===a.y&&p!==a&&!p.out&&!p.real&&!p.book);if(b){pose(a,'look',1.6);setTimeout(()=>{if(!b.out&&!b.book)pose(b,'look',1.5)},450)}}
 if(time>next&&live()<2&&!busy&&card.hidden){start();next=time+2.4}
 for(const t of [...trips]){if(t.walk){let live=false;for(const w of t.walk){if(!w.go)continue;const v=Math.max(56,wAt(w.y||80)*.5)*w.k*dt;w.s+=v*w.go;w.ph+=v/((w.h||100)*.2);const end=w.R.at(-1)[2];if(w.go>0&&w.s>=end||w.go<0&&w.s<=0){w.s=w.go>0?end:0;w.go=0;w.pose=t.d?.at===w?6:2}else live=true}if(!live){t.walk=null;step(t)}}else if((t.left-=dt)<=0)step(t);for(const w of t.w)if(w.on)place(w,dt);if(t.d)carry(t.d,dt)}}
function kick(){if(raf||still||document.hidden)return;last=performance.now();raf=requestAnimationFrame(tick)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else kick()});
/* 실제 업무 상태: {schema:1,jobs:[{who,state,title,at,to?}]} 를 돌려주는 읽기 함수가 있을 때만. 실패하면 점을 모두 지운다. */
function dots(){for(const p of P){const j=jobs?.find(x=>x.who===p.name);p.real=j||null;p.tag.replaceChildren(...(j?[el('i','dot '+j.state)]:[]),p.name,...(j?[el('small','',STATE[j.state])]:[]));p.el.setAttribute('aria-label',p.name+', '+p.place+(j?', '+STATE[j.state]:''))}}
async function poll(){if(document.hidden)return;try{const r=await Promise.race([window.ONI_WORK_SOURCE(),new Promise((a,b)=>setTimeout(()=>b(Error('늦음')),9000))]);if(r?.schema!==1||!Array.isArray(r.jobs)||r.jobs.some(j=>!STATE[j.state]||!P.some(p=>p.name===j.who)||typeof j.title!=='string'||typeof j.at!=='string'||j.to!=null&&!P.some(p=>p.name===j.to)))throw Error('모양이 달라요');jobs=r.jobs;seen=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'}).format(new Date())}catch{jobs=null}dots();real()}
if(typeof window.ONI_WORK_SOURCE==='function'){poll();setInterval(poll,10000)}
const hr=+new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',hour:'numeric',hourCycle:'h23'}).format(new Date());W.classList.toggle('night',hr>=18||hr<7);
addEventListener('resize',fit);fit();kick();window.ONI_WORK={still:()=>still,card:(t,d,l)=>open(t,defs(d),acts(l)),trips:()=>live(),papers:()=>document.querySelectorAll(".fd").length-trips.filter(t=>t.d).length,walkers:()=>trips.flatMap(t=>t.w).filter(w=>w.on).map(w=>({x:w.x,y:w.y,h:w.h,id:w.p.id,inn:!!w.inn,pose:w.fp,load:trips.some(t=>t.d?.at===w)})),pairs:()=>P.flatMap(a=>[...P.filter(b=>b!==a&&inner(b)&&b.x<50===a.x<50).map(b=>({a:a.id,b:b.id,R:toP(a,b)})),...M.map(m=>({a:a.id,R:toM(a,m)}))]),seats:()=>P.map(p=>[p.x,p.y,p.w/vw*100,p.id,chair(p)]),makers:()=>M.map(m=>[m.x,m.y])};
})();
