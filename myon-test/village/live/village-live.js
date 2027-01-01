/* 마을 첫 화면을 넓고 살아 있게. 새 저장소를 만들지 않고, 이미 있는 일정·우편함·앨범을 읽기만 한다. */
(()=>{'use strict';
const root=document.documentElement,$=s=>document.querySelector(s),map=$('#map'),area=$('.maparea'),main=$('body>main'),dock=$('#dock30'),hello=$('#hello30');
if(!root.classList.contains('myon30-map')||!map||!dock||!hello)return;
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const HOME='../rooms/merge-review/test73.html',calm=matchMedia('(prefers-reduced-motion: reduce)'),P='WD:MYON:TEST30:';
root.classList.add('live31');
/* 그림 */
for(const i of document.querySelectorAll('aside .oni img,#m06-sprite'))i.src='live/oni-smile.webp';
const px=(x,y)=>`left:${(x/9.2).toFixed(2)}%;top:${((y/993*1303+125)/14.28).toFixed(2)}%`; // 지도 그림을 920x993으로 본 자리
const ext=el('div','ext31'),tone=el('div','tone31'),fx=el('div','fx31');for(const n of [ext,tone,fx])n.setAttribute('aria-hidden','true');
map.prepend(ext);map.querySelector('.mapimg').after(el('div','sea31'),el('div','sea31 b'),tone,fx);
const add=(c,s,h='')=>{const n=el('div',c);n.style.cssText=s;n.innerHTML=h;fx.append(n);return n};
[[178,237,5],[238,237,5],[465,255,10],[535,250,11],[630,255,15],[540,187,9],[150,383,17],[225,380,9],[490,390,8],[590,378,19],[242,470,8],[343,462,9],[440,470,9],[242,527,9],[343,532,12],[440,527,10],[625,515,8],[725,492,9],[660,577,5],[695,578,9],[732,577,5],[790,558,7],[545,750,9],[620,760,14],[705,765,10],[749,745,6],[360,862,8],[300,322,5],[368,388,5],[517,660,5],[448,722,5],[482,722,5]].forEach(([x,y,s],i)=>add('lit31',px(x,y)+`;--s:${s}%;--d:-${i*1.3%5}s`,'<i></i>'));
[[770,150],[850,190],[740,205],[880,260],[790,235],[850,370],[890,420],[820,330],[870,500],[900,560],[880,680],[905,745],[860,640],[900,880],[560,140],[640,150],[300,110],[700,130]].forEach(([x,y],i)=>add('gl31',px(x,y)+`;--d:-${i*.77%4}s`));
for(let i=0;i<4;i++)add('puff31',`--d:-${i*2}s`);
add('win31','');add('cloud31',px(330,16)+';--d:-20s');add('cloud31',px(700,30)+';--d:-48s');
const gull='<svg viewBox="0 0 40 14"><path d="M1 9C8 1 15 2 20 9 25 2 32 1 39 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
add('gull31',px(890,215)+';--d:-3s',gull);add('gull31',px(900,330)+';--d:-13s;width:2.2%',gull);add('gull31',px(880,130)+';--d:-20s;width:1.7%',gull);
for(let i=0;i<6;i++)add('petal31',px(70+i*24,650+i%3*18)+`;--d:-${i*1.9}s`);
/* 시계탑: 서울의 진짜 시각 */
const clk=add('clock31','',`<svg viewBox="-50 -50 100 100"><circle r="48" fill="#fbf5e3" stroke="#3a3128" stroke-width="5"/>${[...Array(12)].map((_,i)=>`<line y1="-41" y2="${i%3?-36:-32}" stroke="#3a3128" stroke-width="${i%3?2.5:4}" transform="rotate(${i*30})"/>`).join('')}<line id="h31" y1="5" y2="-23" stroke="#2b241d" stroke-width="6" stroke-linecap="round"/><line id="m31" y1="7" y2="-35" stroke="#2b241d" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#2b241d"/></svg>`);
const hands=()=>{const t=new Date(Date.now()+324e5),m=t.getUTCMinutes()+t.getUTCSeconds()/60;clk.querySelector('#m31').setAttribute('transform',`rotate(${m*6})`);clk.querySelector('#h31').setAttribute('transform',`rotate(${(t.getUTCHours()%12+m/60)*30})`)};hands();setInterval(hands,5000);
const phase=()=>{root.dataset.p=map.dataset.phase};phase();new MutationObserver(phase).observe(map,{attributes:true,attributeFilter:['data-phase']});
/* 온이 */
const guide=el('section');guide.id='guide31';guide.setAttribute('aria-label','온이의 인사');
const say=el('div','say31'),strong=hello.querySelector('strong'),tip=el('p');say.append(strong,tip);
const oni=el('button','oni31');oni.type='button';oni.dataset.pose='smile';oni.setAttribute('aria-label','온이에게 요청');
for(const [c,f] of [['smile','smile'],['blink','blink'],['w1','wave-1'],['w2','wave-2'],['open','welcome']]){const i=el('img',c);i.src=`live/oni-${f}.webp`;i.alt='';oni.append(i)}
/* 온이를 부르면 살아 있는 온이(oni-live)가 온다. 아직 받는 중이면 받는 대로 열고, 끝내 못 받으면 앞의 목록을 연다 */
window.MyonOniOld=()=>open('all');window.MyonOniCall=()=>{if(window.MyonOni?.state.ready)return window.MyonOni.open();if(window.MyonOniWait)return;window.MyonOniWait=1;say.classList.add('on');talk('네, 지금 갈게요!');setTimeout(()=>{if(window.MyonOniWait){window.MyonOniWait=0;talk();window.MyonOniOld()}},9000)};
oni.onclick=()=>window.MyonOniCall();
guide.append(say,oni);area.after(guide);hello.remove();
let busy=false;const wait=t=>new Promise(r=>setTimeout(r,t)),pose=p=>oni.dataset.pose=p;
async function wave(){if(busy||calm.matches)return;busy=true;for(let i=0;i<3;i++){pose('w1');await wait(430);pose('w2');await wait(430)}pose('w1');await wait(260);pose('smile');busy=false}
setInterval(()=>{if(busy||calm.matches||document.hidden||oni.dataset.pose!=='smile')return;pose('blink');setTimeout(()=>{if(!busy&&oni.dataset.pose==='blink')pose('smile')},170)},4200);
setTimeout(wave,900);setInterval(()=>{if(!document.hidden)wave()},17000);
let base='가고 싶은 건물을 살짝 눌러 보세요.';const talk=t=>{tip.textContent=t||base};
let held='';window.myon31Base=t=>{held=base=t;talk()}; // 퇴근 장면에서 온이가 할 말
const near=e=>{const b=e.target.closest?.('.hit,.place');if(!b)return talk();const n=b.getAttribute('aria-label')||b.textContent.trim(),last=n.split(' · ')[0],c=last.charCodeAt(last.length-1)-44032,f=c>=0&&c<11172?c%28:0;talk(last+(f&&f!==8?'으로':'로')+' 갈까요?');if(!busy&&!calm.matches)pose('open')};
const far=()=>{talk();if(!busy)pose('smile')};
map.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')(e.target.closest('.hit,.place')?near:far)(e)});map.addEventListener('pointerleave',far);map.addEventListener('focusin',near);map.addEventListener('focusout',far);
/* 건물로 들어갈 때 천천히 다가간다. 온이 동행 모드에서는 원래대로 걷는다. */
let going=false;
window.addEventListener('click',e=>{const b=e.target.closest?.('#map .hit,#map .place');if(!b||going||calm.matches||$('#m06-walk')?.getAttribute('aria-pressed')==='true'||!testRoutes[b.dataset.go])return;
 e.preventDefault();e.stopPropagation();going=true;const r=b.getBoundingClientRect(),m=map.getBoundingClientRect();map.style.setProperty('--zx',(r.x+r.width/2-m.x)/m.width*100+'%');map.style.setProperty('--zy',(r.y+r.height/2-m.y)/m.height*100+'%');root.classList.add('go31');setTimeout(()=>{location.href=testRoutes[b.dataset.go]},850)},true);
window.addEventListener('pageshow',()=>{going=false;root.classList.remove('go31')});
/* 바로 가기 */
const I={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',book:'<path d="M12 6c-2-2-5-2-8-1.5v13C7 17 10 17 12 19c2-2 5-2 8-1.5v-13C17 4 14 4 12 6zM12 6v13"/>'};
const svg=k=>{const s=el('span');s.style.display='contents';s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;return s};
const link=(h,c,...k)=>{const a=el('a',c);a.href=HOME+h;a.append(...k);return a};
const quick=el('nav');quick.id='quick31';quick.setAttribute('aria-label','자주 가는 곳');
for(const [t,h,i] of [['나의 오늘','#study/today','sun'],['일정','#study/schedule','cal'],['우편함','#door/mail','mail'],['기도실','#prayer','book']])quick.append(link(h,'',svg(i),el('span','',t)));
const top=el('div');top.id='top31';top.append(dock);$('body>header.top').after(top);
/* 오늘, 가족, 이번 주 */
const news=el('div');news.id='news31';const card=(id,t,more)=>{const s=el('section','n31'),h=el('header');s.id=id;h.append(el('h2','',t));if(more)h.append(more);const b=el('div');s.append(h,b);news.append(s);return b};
const today=card('today31','오늘 일정',link('#study/schedule','','모두 보기')),family=card('family31','가족 소식'),word=card('word31','오늘의 말씀'),week=card('week31','이번 주 우리 마을',el('small'));main.append(news);
const narrow=matchMedia('(max-width:1099px),(max-aspect-ratio:1/1)'),place=()=>narrow.matches?$('#week31').before(quick):top.append(quick);place();narrow.addEventListener('change',place);
const iso=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(d);
const read=k=>{try{return localStorage.getItem(P+k)}catch{return null}};
function agenda(){try{const v=JSON.parse(read('myon-test31-study-v1'));return Array.isArray(v?.agenda)?v.agenda:[]}catch{return []}}
// 앨범 저장소가 이미 있을 때만 읽는다. 없으면 만들지 않는다.
function memories(){return new Promise(ok=>{try{const q=indexedDB.open(P+'myon-test28-memories-v1');q.onupgradeneeded=()=>q.transaction.abort();q.onerror=e=>{e.preventDefault();ok(0)};q.onsuccess=()=>{const db=q.result;try{const g=db.transaction('entries').objectStore('entries').index('owner').getAll('mom');g.onsuccess=()=>{ok(g.result.filter(x=>x.kind==='mail'&&x.state==='new').length);db.close()};g.onerror=()=>{ok(0);db.close()}}catch{ok(0);db.close()}}}catch{ok(0)}})}
async function paint(){
 const all=agenda(),d=iso(new Date()),list=all.filter(x=>x.date===d).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')),left=list.filter(x=>!x.done).length;
 today.replaceChildren(...list.slice(0,4).map(x=>{const r=link('#study/today','row31'+(x.done?' done':''));r.append(el('b','',x.time||(x.type==='task'?'할 일':'종일')),el('span','',x.title));return r}));
 if(!list.length)today.append(el('p','empty31','오늘 적어 둔 일정이 없어요.'));
 if(list.length>4)today.append(el('p','empty31',`그 밖에 ${list.length-4}건이 더 있어요.`));
 today.append(link('#study/schedule','btn31',list.length?'일정 더하기':'일정 적기'));
 const letter=read('myon-test27-home-mailbox-v1:welcome-read')!=='1',photos=await memories();
 const fam=(h,isNew,pic,t,s)=>{const a=link(h,'fam31'+(isNew?' new':'')),w=el('div');w.append(el('strong','',t),el('small','',s));a.append(pic,w);return a};
 const mail=el('span','pic31');mail.append(svg('mail'));const im=el('img'),cap=el('div'),album=link(photos?'#door/mail':'#terrace','album31',im,cap);im.src='live/album.webp';im.alt='';cap.append(el('strong','',photos?`새 추억 ${photos}개가 왔어요`:'추억의 액자와 앨범'),el('small','',photos?'우편함에서 앨범에 담아 보세요':'테라스에서 천천히 넘겨 보세요'));
 family.replaceChildren(fam('#door/mail',letter,mail,letter?'새 편지가 와 있어요':'우리 집 우편함',letter?'우편함에서 열어 보세요':'받은 편지를 다시 볼 수 있어요'),album);
 const [where,what]=[['시편 23편 1절','나를 돌보시는 목자'],['잠언 3장 5절','마음을 다한 신뢰'],['마태복음 5장 9절','평화를 이루는 사람']][Math.floor(Date.parse(d)/864e5)%3],w=link('#prayer/read','');w.append(el('b','',where),what);word.replaceChildren(w); // 나의 오늘과 같은 말씀
 const t0=new Date(d+'T12:00:00+09:00'),mon=new Date(t0-(t0.getUTCDay()+6)%7*864e5),ol=el('ol');let n=0;
 for(let i=0;i<7;i++){const day=new Date(+mon+i*864e5),k=iso(day),c=all.filter(x=>x.date===k).length;n+=c;const li=el('li',(c?'has ':'')+(k===d?'now':''),'월화수목금토일'[i]);li.append(el('b','',+k.slice(8)),el('i'));li.setAttribute('aria-label',`${+k.slice(5,7)}월 ${+k.slice(8)}일, 일정 ${c}건`);ol.append(li)}
 week.replaceChildren(ol);$('#week31 small').textContent=n?`일정 ${n}건`:'';
 base=held||(left?`오늘 일정이 ${left}건 있어요. 천천히 함께해요.`:letter||photos?'새 소식이 와 있어요. 우편함을 열어 볼까요?':'가고 싶은 건물을 살짝 눌러 보세요.');talk();
}
paint();window.addEventListener('pageshow',paint);window.addEventListener('storage',paint);document.addEventListener('visibilitychange',()=>{if(!document.hidden)paint()});
})();
