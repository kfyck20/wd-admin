// 예수나무교회 안쪽 방(로비, 주보, 말씀, 성경, 목양실, 예수나무소리, 찬양, 기도실, 교제실)과 예배 화면의 새 모습.
// 원래 기능과 기록은 index.html 그대로이고, 여기서는 겉모습과 이동만 맡는다. 이 파일과 rooms.css 를 빼면 원래 모습으로 돌아간다.
(()=>{'use strict';
const base=new URL('.',document.currentScript.src).href,q=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},btn=(c,h,l,f)=>{const b=el('button',c,h);b.type='button';if(l)b.setAttribute('aria-label',l);b.onclick=f;return b};
const calm=matchMedia('(prefers-reduced-motion: reduce)'),ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>',I={back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',up:'M6 15l6-6 6 6',x:'M6 6l12 12M18 6L6 18',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',list:'M5 7h14M5 12h14M5 17h9'};
const night=()=>{const s=q('#stage')?.dataset.sky;if(s)return s==='night';const h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',hour12:false}).format(new Date());return h>=19||h<6};
/* 방마다: 이름, 한마디, 그림, 그림에서 보여 줄 자리(가로 세로 %, 크기) */
const ROOM=[
 ['교회 로비','오늘 들을 말씀과 소식을 한자리에 모았습니다.','front',50,62,1.25],
 ['주보','이번 주 예배 순서와 소식입니다.','chapel',50,78,1.5],
 ['이번 주 말씀','주일에 함께 듣는 말씀의 요약입니다.','chapel',50,84,1.9],
 ['은혜의 다락방','성경을 펼쳐 천천히 읽는 자리입니다.','book',50,40,1],
 ['목양실','예배와 주보를 준비하는 자리입니다.','book',50,62,1.35],
 ['예수나무소리','매일 보내 드리는 짧은 묵상입니다.','chapel',20,72,2],
 ['찬양','예배 전, 주보의 찬송을 마음에 담아 보세요.','chapel',14,46,2.1],
 ['기도실','조용히 마음을 올려 드리는 곳입니다.','chapel',50,36,1.8],
 ['교제실','처음 오신 분도 편하게 쉬어 가실 수 있습니다.','front',84,96,1.7]],FLOW=[0,3,5,6,7,8,2];
const src=k=>base+(k==='book'?'v3/book':'v2/'+k)+(night()?'-eve':'')+'.webp';
document.body.classList.add('wr');
const pic=el('div','wr-pic'),head=el('div','wr-head'),dock=el('nav','wr-dock'),panel=el('div','wr-rooms');pic.setAttribute('aria-hidden','true');panel.hidden=true;dock.setAttribute('aria-label','교회 안 이동');
q('main').before(pic,head);document.body.append(dock,panel);
const home=btn('wr-home',ic(I.back),'돌아가기',()=>{const f=q('.fam-return');if(f&&!f.hidden)return f.click();const x=q('#mExit');x?x.click():location.href='../../village/'});
const size=btn('wr-size','<span>가</span>','글씨 크게',()=>{q('#mBig')?.click();mark()});const mark=()=>{const on=document.body.classList.contains('big');size.setAttribute('aria-pressed',on);size.setAttribute('aria-label',on?'글씨 작게':'글씨 크게')};document.body.append(home,size);
let now=0;
function frame(n){const [,,k,x,y,z]=ROOM[n],i=el('img');i.alt='';i.src=src(k);i.style.cssText=`object-position:${x}% ${y}%;transform-origin:${x}% ${y}%;--z:${z}`;const old=[...pic.children];pic.append(i);setTimeout(()=>old.forEach(o=>o.remove()),calm.matches?0:900)}
function draw(n){now=n;const R=ROOM[n],at=FLOW.indexOf(n),a=q('main .atm');document.body.dataset.room=n;
 head.innerHTML='<h1>'+R[0]+'</h1><p>'+R[1]+'</p>';if(a)a.hidden=true;frame(n);mark();
 const nx=FLOW[(Math.max(0,at)+1)%FLOW.length],to=at<0?0:nx;
 dock.replaceChildren(btn('wr-now','<i><img alt="" src="'+src(R[2])+'" style="object-position:'+R[3]+'% '+R[4]+'%;transform-origin:'+R[3]+'% '+R[4]+'%;transform:scale('+R[5]+')"></i><span>'+R[0]+'</span>'+ic(I.up),'방 고르기',()=>panel.hidden?rooms():shut()),btn('wr-next','<span>'+(at===FLOW.length-1?'처음으로':ROOM[to][0])+'</span>'+ic(I.next),(at===FLOW.length-1?'처음으로: ':'다음: ')+ROOM[to][0],()=>window.show(to)));
 dock.firstChild.setAttribute('aria-expanded','false');shut();if(n===3)bible()}
function rooms(){panel.replaceChildren(...ROOM.map((R,i)=>{const b=btn(i===now?'on':'','<i><img alt="" src="'+src(R[2])+'" style="object-position:'+R[3]+'% '+R[4]+'%;transform-origin:'+R[3]+'% '+R[4]+'%;transform:scale('+R[5]+')"></i><b>'+R[0]+'</b>','',()=>window.show(i));if(i===now)b.setAttribute('aria-current','page');return b}));
 panel.append(btn('go','<b>예배 화면 열기</b>','',()=>{shut();window.stage(0)}));panel.hidden=false;dock.firstChild?.setAttribute('aria-expanded','true');panel.firstChild.focus({preventScroll:true})}
function shut(){if(panel.hidden)return;const f=panel.contains(document.activeElement);panel.hidden=true;dock.firstChild?.setAttribute('aria-expanded','false');if(f)dock.firstChild?.focus({preventScroll:true})}
document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!dock.contains(e.target))shut()},true);
/* 성경 읽기는 안쪽 창이라 옷을 따로 입힌다. 기능과 기록은 그대로 */
function bible(){const f=q('main iframe');if(!f)return;const wear=()=>{const D=f.contentDocument;if(!D?.head||D.getElementById('wr'))return;const l=D.createElement('link');l.id='wr';l.rel='stylesheet';l.href=base+'bible.css?v=wr3';D.head.append(l);const p=D.createElement('link');p.rel='stylesheet';p.href=new URL('../../../font/pretendard.css',base).href;D.head.append(p);/* 이름만 바꾼다: 더보기 → 읽기 방식 */const m=D.getElementById('open-more');if(m)m.lastChild.nodeValue='읽기 방식';D.documentElement.classList.toggle('eve',night())};f.addEventListener('load',wear);f.addEventListener('load',()=>{const h=f.contentDocument?.getElementById('sheet-title');if(h)new MutationObserver(()=>{if(h.textContent==='더보기')h.textContent='읽기 방식'}).observe(h,{childList:true})});if(f.contentDocument?.readyState==='complete'&&f.contentDocument.getElementById('verses'))wear()}
const was=window.show;window.show=n=>{was(n);draw(n)};
/* 저녁으로 바꾸면 안쪽 방도 함께 저녁이 된다 */
const dusk=()=>{const e=night();if(document.body.classList.contains('eve')===e)return;document.body.classList.toggle('eve',e);frame(now)};
const S0=q('#stage');if(S0)new MutationObserver(dusk).observe(S0,{attributes:true,attributeFilter:['data-sky']});dusk();
/* 교회 온이: 글자 단추 대신 온이가 서 있다 */
const fab=q('#oniBtn');if(fab){fab.setAttribute('aria-label','교회 온이');fab.innerHTML='<img alt="" src="'+new URL('../../merge-review/home-art/oni-smile.webp',base).href+'">'}

/* ───── 예배 화면: 예배당 그림 위에서 순서를 한 장씩 ───── */
const VIEW={wide:[50,45,1.02],cross:[50,34,1.5],desk:[50,70,1.55],left:[15,42,1.6],right:[84,42,1.6],flower:[26,62,1.7]};
const CREED=['전능하사 천지를 만드신\n하나님 아버지를 내가 믿사오며\n그 외아들 우리 주\n예수 그리스도를 믿사오니','이는 성령으로 잉태하사\n동정녀 마리아에게 나시고\n본디오 빌라도에게 고난을 받으사\n십자가에 못 박혀 죽으시고','장사한 지 사흘 만에\n죽은 자 가운데서 다시 살아나시며\n하늘에 오르사 전능하신\n하나님 우편에 앉아 계시다가\n저리로서 산 자와 죽은 자를\n심판하러 오시리라','성령을 믿사오며\n거룩한 공회와\n성도가 서로 교통하는 것과\n죄를 사하여 주시는 것과\n몸이 다시 사는 것과\n영원히 사는 것을 믿사옵나이다\n아멘'];
const HEB='믿음이 없이는 기쁘시게 못하나니\n하나님께 나아가는 자는 반드시 그가 계신 것과\n또한 그가 자기를 찾는 자들에게\n상 주시는 이심을 믿어야 할지니라';
function deck(){const O=order(),P=[{i:0,t:'주일예배',s:d.date?date():'함께 드리는 예배',v:'wide'}];
 O.forEach(([a,b],k)=>{const i=k+1,add=(t,o={})=>P.push({i,a,t,...o}),v={'찬양과 경배':k?'right':'left','통성기도':'cross','봉헌섬김':'flower','봉헌기도':'cross','성경봉독':'desk','말씀':'desk','축도':'cross','신앙고백':'cross','교회소식':'wide','성도의 교제':'wide'}[a]||'wide';
  if(a==='교회소식')b=d.news||b;
  if(a==='말씀'){const t=String(b).match(/^([^(]+)\((.+)\)$/);add(t?t[1]:b,{s:t?t[2]:d.ref,v,big:1});d.points.trim().split(/\n\s*\n/).filter(Boolean).forEach(p=>{const [x,...r]=p.split('\n');r.length?add(r.join('\n'),{h:x,v,read:1}):add(x,{v,read:1})});if(d.ask)add(d.ask,{h:'나에게 묻기',v:'cross',read:1});return}
  add(b||a,{v,solo:!b});
  if(a==='성경봉독'&&/^(히|히브리서)\s*11\s*(:|장)\s*6\s*절?$/.test(String(b).trim()))add(HEB,{s:'히브리서 11장 6절 · 개역한글',v,verse:1});
  if(a==='신앙고백')CREED.forEach(t=>add(t,{v,verse:1}))});return P}
let W,at=0,P=[],from,idle;
function open(i){P=deck();at=Math.max(0,P.findIndex(p=>p.i===i));if(!W){from=document.activeElement;W=el('div');W.id='worship';W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.setAttribute('aria-label','예배 화면');
  const o=order();W.innerHTML='<div class="ws-pic"><img alt="" src="'+base+'v2/chapel.webp"></div><div class="ws-text" aria-live="polite"></div>';
  const top=el('div','ws-top');top.append(btn('ws-list',ic(I.list)+'<span>순서</span>','예배 순서',()=>list()));if(document.fullscreenEnabled)top.append(btn('ws-full',ic(I.full),'화면 가득 보기',()=>document.fullscreenElement?document.exitFullscreen():W.requestFullscreen().catch(()=>{})));top.append(btn('ws-x',ic(I.x),'닫기',()=>closeStage()));
  const bar=el('div','ws-bar'),c=el('div','ws-light');['주일예배',...o.map(x=>x[0])].forEach((t,k)=>c.append(btn('','<i></i>',t,()=>go(P.findIndex(p=>p.i===k)))));bar.append(btn('ws-p',ic(I.back)+'<span>이전</span>','이전',()=>go(at-1)),c,btn('ws-n','<span>다음</span>'+ic(I.next),'다음',()=>at<P.length-1?go(at+1):closeStage()));
  W.append(top,bar);document.body.append(W);document.body.classList.add('ws-on');
  let x0=null;W.addEventListener('pointerdown',e=>{x0=e.target.closest('button,.ws-menu')?null:e.clientX});W.addEventListener('pointerup',e=>{if(x0===null)return;const m=e.clientX-x0;x0=null;if(q('.ws-menu'))return q('.ws-menu').remove();if(Math.abs(m)>44)go(at+(m<0?1:-1));else if(Math.abs(m)<8)go(at+(e.clientX<innerWidth*.3?-1:1))});
  W.addEventListener('pointermove',wake);addEventListener('keydown',keys,true);W.querySelector('.ws-n').focus({preventScroll:true})}
 paint();wake()}
function wake(){if(!W)return;W.classList.remove('still');clearTimeout(idle);if(matchMedia('(hover: hover)').matches)idle=setTimeout(()=>{if(W&&!q('.ws-menu')&&!W.querySelector(':focus-visible'))W.classList.add('still')},4200)}
function keys(e){const k=e.key,m=q('.ws-menu');if(!W)return;if(k==='Escape'){e.stopPropagation();if(m)return m.remove();if(!document.fullscreenElement)closeStage()}else if(['ArrowRight','PageDown'].includes(k)||k===' '&&!e.target.closest?.('button')){e.preventDefault();e.stopPropagation();go(at+1)}else if(['ArrowLeft','PageUp'].includes(k)){e.preventDefault();e.stopPropagation();go(at-1)}else if(k==='Tab'){const B=[...W.querySelectorAll('button:not([disabled])')],a=document.activeElement;if(e.shiftKey?a===B[0]:a===B.at(-1)){e.preventDefault();(e.shiftKey?B.at(-1):B[0]).focus()}e.stopPropagation()}}
function go(n){q('.ws-menu')?.remove();if(n<0||n>=P.length||n===at)return;at=n;paint()}
function paint(){const p=P[at],T=W.querySelector('.ws-text'),[x,y,z]=VIEW[p.v],g=W.querySelector('.ws-pic img'),E=esc,len=Math.max(...p.t.split('\n').map(l=>l.length));
 g.style.objectPosition=x+'% '+y+'%';g.style.transformOrigin=x+'% '+y+'%';g.style.transform='scale('+z+')';W.dataset.v=p.v;W.classList.toggle('reads',!!(p.read||p.verse));
 const kind=p.verse?'verse':p.read||p.t.length>60?'read':!p.i||p.big||p.solo?'big':len>14?'mid':'big';
 const n=el('div','ws-in '+kind);n.innerHTML=(p.a&&!p.solo?'<h2>'+E(p.a)+'</h2>':'')+(p.h?'<h3>'+E(p.h)+'</h3>':'')+'<p>'+E(p.t).replace(/ · /g,'\u00a0· ')+'</p>'+(p.s?'<small>'+E(p.s)+'</small>':'');T.replaceChildren(n);T.scrollTop=0;
 W.querySelectorAll('.ws-light button').forEach((b,k)=>{b.classList.toggle('lit',k<=p.i);b.classList.toggle('on',k===p.i);k===p.i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
 W.querySelector('.ws-p').disabled=!at;W.querySelector('.ws-n span').textContent=at===P.length-1?'마치기':'다음'}
function list(){const o=q('.ws-menu');if(o)return o.remove();const m=el('div','ws-menu','<h3>예배 순서</h3>');[['주일예배',''],...order()].forEach(([a,b],k)=>{const c=btn(k===P[at].i?'on':'','<b>'+esc(a)+'</b><span>'+esc(b||'')+'</span>','',()=>{const n=P.findIndex(p=>p.i===k);n===at?m.remove():go(n)});m.append(c)});W.append(m);(m.querySelector('.on')||m.children[1]).focus({preventScroll:true})}
window.stage=open;window.closeStage=()=>{if(!W)return;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});removeEventListener('keydown',keys,true);clearTimeout(idle);W.remove();W=null;document.body.classList.remove('ws-on');if(from?.isConnected)from.focus({preventScroll:true})};
draw(typeof page==='number'?page:0);
})();
