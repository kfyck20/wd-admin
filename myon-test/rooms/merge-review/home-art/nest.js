// 제자리: "더 보기" 단추와 흰 상자를 쓰지 않는다. 더 있던 기능은 그 방에 원래 있는 물건에서 나오고, 나머지는 안내하는 이가 말로 이어 준다.
// 기능은 하나도 지우지 않는다. 원래 "더 보기"의 단추를 그대로 눌러 쓰므로, 여기 적히지 않은 것은 저절로 안내의 말에 들어간다.
(()=>{'use strict';if(window.MyonNest)return;window.MyonNest=1;
const WAY=['거실','가족 식탁','우리 식탁','나의 서재','서재','부부 침실','침실','취미방','은혜의 기도실','옥상 정원','현관 안쪽','집 전체 보기','주방','바다 테라스','장미 정원','옷방','나만의 테라스'];
// 집 → 방 → 물건: 그 물건에서 나오는 것
const M={
home:{way:1,guide:'온이에게 부탁하기',
 door:{'우편함':['일정'],'문 열기':['현관 안쪽 · 외출 준비와 귀가','집 전체 보기'],'옥상 정원':['나의 오늘']},
 foyer:{'거울':['거울에 한마디'],'가방':['다녀왔어요 · 귀가 기록','지난 외출과 귀가'],},
 living:{'소파':['우리 이야기'],'차 한 잔':['우리 약속'],'앨범':['우리 앨범'],'TV':['영상과 음악'],'책장':['나의 사람들','만남과 기록']},
 table:{'오늘의 한 끼':['오늘의 한 끼 · 지난 쪽지'],'식탁 위 편지':['식탁 위 편지'],'그릇장':['음식 바구니','부부 살림장부'],'의자':['가족 챙김']},
 study:{'책장':['나의 자료실','마이온 도서관','말씀·기도'],'책상 메모':['나의 오늘','일정과 할 일','업무노트'],'편지':['개인 편지','나의 사람들','만남과 기록'],'안락의자':['개인 기록','가족 기록'],'스탠드':['문서 편집기'],'테라스 문':['옥상 정원']},
 bed:{'라디오':['함께 듣는 음악'],'말씀 듣기':['듣는 성경','다시 듣는 설교'],'긴 의자':['은혜의 기도실']},
 hobby:{'창작 노트':['=노랫말 한 줄','창작 노트'],'피아노':['나의 음악함'],'기타':['수노에서 노래 만들기','내 수노 작품']},
 prayer:{'성경책':['성경책','오늘의 묵상','말씀 책갈피'],'기도하기':['기도 수첩','조용히 기도하기','응답받은 기도'],'감사 나무':['감사 일기','지난 은혜'],'십자가':['예배 노트']},
 terrace:{'추억 앨범':['추억의 액자 모두 보기','2019년 호치민','민주의 앨범','민아의 앨범'],'소원 등':['미래의 책','앞으로 써 갈 이야기'],'우편함':['사진·영상·앨범 보내기'],'집 안으로':['나의 서재']}},
minju:{way:1,guide:'오늘 마음 나누기',
 inside:{'거실':['=거실','우편함','시계탑'],'서재':['=서재','나의 기록']},
 door:{'우편함':['우편함','엄마의 첫 편지'],'문 열기':['집 전체 보기','표지 다시 보기']},
 'room-0':{'가족 앨범':['가족 앨범','받은 앨범'],'두 도시 시계':['가족 통화 약속'],'에이든에게 한마디':['서울에 전할 안부','우편함'],'푹신한 의자':['같이 보고 싶은 것'],'식탁 쪽':['우리 식탁']},
 dining:{'엄마의 레시피':['엄마의 레시피'],'가스레인지':['코틀랜드 밥상'],'둘만의 시간':['함께 먹던 음식'],'감사 꽃병':['감사 기도'],'유리문':['우편함']},
 'room-1':{'책장':['=독서 노트','나의 공부'],'오늘 할 일':['나의 기록','AI 연습'],'긴 의자':['은혜의 기도실'],'테라스 문':['나만의 테라스']},
 'room-2':{'밤 기도':['은혜의 기도실','짧은 기도'],'머리맡 서랍':['나의 기록']},
 terrace:{'추억 액자':['엄마의 추억 앨범','내 앨범'],'미래의 책':['미래의 책'],'시계탑':['=시계탑'],'엄마 집':['=엄마의 편지','우편함','사진·영상·앨범 보내기']}},
mina:{way:1,guide:'온이와 둘러보기',
 'my-inside':{'거실':['=거실','추억의 앨범','취미방'],'주방':['=주방','작은 바'],'침실':['=침실','옷방','욕실'],'서재':['=서재','여행 준비','꿈 정원'],'현관':['=현관','우편함'],'테라스':['=테라스','장미 정원']},
 'my-door':{'우체통':['우편함'],'문 열기':['집 전체 보기','집 소개'],'바다':['시계탑']},
 'my-live':{'TV 켜기':['내 영상 틀기'],'소파에 눕기':['친구와 약속'],'스탠드':['거실 자세히 보기'],'담요':['가족 앨범'],'창 열기':['바다 테라스','장미 정원']},
 'my-cook':{'요리 노트':['요리 노트','엄마의 레시피'],'오늘 뭐 먹지':['맛집 지도'],'가족 식탁':['가족에게 편지'],'창 열기':['바다 테라스']},
 'my-closet':{'오늘의 코디':['내 옷장'],'화장대':['화장대 노트'],'향수':['건강과 생활']},
 'my-study':{'책장':['=독서 노트','공부와 진로','배움과 실습'],'저금통':['=저금통','용돈 가계부','독립비 계산'],'오늘 할 일':['꿈 정원'],'대화 연습':['AI 대본 연습'],'찰칵':['여행 준비']},
 'my-bed':{'음악 듣기':['내 노래 틀기'],'하루 내려놓기':['하루 마무리','나의 기록'],'불 끄기':['감사와 기도'],'옷방':['옷방']},
 'my-garden':{'장미 아치':['꿈 정원'],'정원 등':['강아지 방'],'나무':['꼭 안아 주기']},
 'my-terrace':{'엄마 집':['=엄마의 편지','엄마 집','우편함'],'언니 집':['=언니에게 안부','언니 집'],'시계탑':['=시계탑'],'그네':['추억 앨범'],'화분':['가족 테라스 자세히 보기']}},
mill:{guide:'조이에게 말 걸기',
 'my-door':{'차고 문 열기':['오늘의 단가판'],'벽등':['조이 소개'],'작업실 창':['배달 앱과 도구']},
 'my-garage':{'정비 수첩':['=정비 수첩'],'출발 전 확인':['=출발 전 확인','안전 점검'],'오늘 성적표':['오늘 배달 기록','주간 성적표','쿠팡이츠 등급'],'한 건 메모':['캡처로 정산','수입·지출 정산','목표 자세히'],'책상 스탠드':['단가 보기','오늘의 단가판'],'작업실로':['=작업실']},
 'my-room':{'오늘 할 일':['오늘 할 일','작업 기록'],'번뜩 상자':['복사한 글 붙이기'],'빙글 의자':['하루 마무리']},
 'my-home':{'우편함':['우편함','오늘의 일정'],'문 열기':['우리 거실','가족 식탁','부부 침실','기도실','집 안 모두 보기'],'꽃 돌보기':['주방·장보기','나의 살림','수면과 컨디션']}},
church:{guide:'온이에게 묻기',
 'my-front':{'장미창':['예배 순서','예배 화면','주보'],'창문':['성경책','설교 요약','예수나무소리'],'등불':['처음 오신 분','교회 로비'],'십자가':['기도실','기도 제목 적기']},
 'my-chapel':{'말씀':['설교 요약','성경책','예수나무소리'],'찬송가 책':['=이번 주 찬송','찬양'],'기도':['기도 제목 적기','기도실'],'꽃':['처음 오신 분','교회 로비'],'샹들리에':['예배 순서','예배 화면','주보']}},
grace:{guide:'루디아에게 묻기',
 'my-gate':{'벤치':['온이의 신앙 동행','8주 신앙 여정'],'장미 아치':['찬송가','예배 방송'],'함께하는 곳':['마을 공간 안내','임원실'],'기도하기':['중보기도','성경책'],'뜰로 들어가기':['은혜의 뜰 전체']},
 'my-garden':{'말씀책':['간직한 말씀'],'벤치에 앉기':['묵상실','저녁 돌아보기','함께 기도하기'],'감사 꽃 심기':['지난 감사','응답받은 기도'],'하얀 수국':['사랑 실천']}},
health:{guide:'온이에게 묻기',
 'my-front':{'들어가기':['건강 수첩','진료 일정'],'바닷길 산책':['운동 기록','몸 깨우기'],'꽃에 물 주기':['건강식품'],'창문':['나의 오늘']},
 'my-inside':{'건강 수첩':['진료 일정','나의 오늘'],'몸 깨우기':['운동 기록'],'과일':['건강식품'],'책장':['나의 자료실'],'편한 의자':['창가에서 쉬기']}},
clock:{guide:'온이에게 묻기','my-tower':{'바다':['항공권과 가는 길'],'돌길':['나의 집']}},
brand:{guide:'온이와 이야기하기',
 'my-front':{'들어가기':['업무 책상','이름 카드'],'작품 보기':['포트폴리오','가격과 상품'],'간판':['=물감 섞기','사옥으로']},'my-studio':{'책장':['포트폴리오'],'찻잔':['물감 섞기'],'이름 카드':['가격과 상품'],'업무 책상':['전체 현황']}},
learn:{guide:'온이와 이야기하기','my-class':{'칠판에 쓰기':['강의 일정'],'책꽂이':['여는 질문'],'강의 준비':['강의 업무 자세히']},'my-desk':{'책장':['강의 업무 자세히'],'강의 일정':['칠판으로']}},
chaeon:{guide:'온이와 이야기하기','my-house':{'대표 회의실':['사옥 업무 자세히'],'돌계단':['사옥으로'],'사옥 나무':['새 사업 기회'],'뜰의 등':['업무 가방']},'my-board':{'서류함':['사옥 업무 자세히','정산실'],'가죽 의자':['업무 가방'],'확인 도장':['오늘의 한 가지']}},
oni:{guide:'온이와 이야기하기',
 'my-door':{'들어가기':['=온이들의 일터','예전 화면 · 거실'],'성장의 나무로':['성장의 나무'],'불 켜진 창':['=온이 본부','기억 도서관','대화와 기억'],'새싹 종':['함께 출근하기'],'등불':['정보 보호','전체 기능 56']},
 'my-living':{'감사 수첩':['지난 감사','오늘 할 일'],'기억 도서관':['=기억 도서관'],'꽃병':['오늘의 말씀'],'꽃길':['=성장의 나무'],'커튼':['함께 출근하기']},
 'my-tree':{'나뭇잎':['봄 풍경','여름 풍경','가을 풍경','겨울 풍경'],'벤치에 앉기':['기억 도서관']},
 'my-library':{'창밖 바다':['성장의 나무']}}};
const LAMP=/스탠드|전등|등불|벽등|벽 등|황동 등|샹들리에|촛불|정원 등/,el=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!=null)n.textContent=h;return n};
function start(stage){const $=s=>stage.querySelector(s),cam=$('.st-cam'),more=$('.st-more'),guide=$('.st-oni'),card=$('.st-card'),house=stage.dataset.house||'home',C=M[house]||{};let pass,layer,from,sig;
stage.classList.add('nested');addEventListener('pointerdown',()=>document.documentElement.classList.remove('kbd'),true);const room=()=>(stage.dataset.room||'').replace(new RegExp('^'+house+'-'),''),map=()=>C[room()]||{};
// 물건 하나가 원래 하는 일(own)과 거기서 더 나오는 것(L)
function plan(b){const n=b.getAttribute('aria-label'),x=map()[n]||[],own=x[0]?.[0]==='='?x[0].slice(1):b.classList.contains('main')?n:'';return {own,L:x.filter(t=>t[0]!=='='&&!(own&&same(t,own)))}}
// 원래 "더 보기"를 보이지 않게 열어 단추를 얻는다
function source(){more.onclick();const L=[...card.querySelectorAll('.links button,.sec9 button')],one=k=>card.querySelector('[data-'+k+']');const r={list:L.map(b=>[b.textContent.trim(),b]),lights:[...card.querySelectorAll('[data-l]')],sound:one('s'),plain:one('p')};card.querySelector('.st-x').click();return r}
const run=t=>{shut();const b=source().list.find(x=>x[0]===t);b?.[1].click()},same=(a,b)=>a.replace(/\s/g,'')===b.replace(/\s/g,'');
function shut(focus){if(!layer)return;const l=layer,f=from;layer=null;from=null;stage.classList.remove('nest-on');f?.classList.remove('nest-from');l.remove();removeEventListener('pointerdown',away,true);if(focus)f?.focus({preventScroll:true})}
const away=e=>{if(layer&&!layer.contains(e.target)&&!(from&&from.contains(e.target)))shut()};
function show(node,b){shut();layer=node;from=b;stage.append(node);stage.classList.add('nest-on');b.classList.add('nest-from');setTimeout(()=>addEventListener('pointerdown',away,true));}
function pill(t,f,i){const b=el('button','nest-pill',t);b.type='button';b.style.setProperty('--i',i);b.onclick=e=>{e.stopPropagation();f()};return b}
// 물건 둘레에 이름표가 하나씩 떠오른다. 그림을 가리는 상자는 없다
function fan(b,L){const n=el('div','nest-fan');n.setAttribute('role','group');n.setAttribute('aria-label',b.getAttribute('aria-label'));L.forEach(([t,f],i)=>n.append(pill(t,()=>{shut();f()},i)));show(n,b);place(n,b);n.firstChild.focus({preventScroll:true})}
function place(n,b){const r=b.getBoundingClientRect(),W=innerWidth,H=innerHeight,cl=(v,a,z)=>Math.max(a,Math.min(z,v)),l=Math.max(r.left,0),q=Math.min(r.right,W),t=Math.max(r.top,60),u=Math.min(r.bottom,H),w=n.offsetWidth,h=n.offsetHeight;n.style.left=cl((l+q)/2-w/2,12,W-w-12)+'px';n.style.top=cl((t+u)/2-h/2,72,H-h-14)+'px'}
// 안내하는 이의 말: 물음 하나와 대답할 말들
function talk(q,L){const n=el('div','nest-talk');n.setAttribute('role','group');n.setAttribute('aria-label',q);n.append(el('p','',q));const d=el('div','nest-says');L.forEach(([t,f,stay],i)=>{const b=pill(t,()=>{if(stay)return f(b);shut();f()},i);d.append(b)});n.append(d);show(n,guide);const g=guide.querySelector('img').getBoundingClientRect(),W=innerWidth,H=innerHeight,w=n.offsetWidth,h=n.offsetHeight,right=g.left+g.width/2>W/2;n.classList.toggle('flip',right);const side=W>720;n.style.left=Math.max(12,Math.min(W-w-12,side?(right?g.left-w-10:g.right+10):(right?W-w-12:12)))+'px';n.style.top=Math.max(66,side?Math.min(H-h-18,g.top+g.height*.3-h*.35):g.top-h-10)+'px';if(!side&&g.top-h-10<66)n.style.top=Math.max(66,H-h-14)+'px';d.firstChild.focus({preventScroll:true})}
const LT=['지금 시간대로','낮으로','저녁으로'];
function ask(){const S=source(),used=[...cam.querySelectorAll('.st-hit')].flatMap(b=>{const p=plan(b);return p.own?[p.own,...p.L]:p.L}),rest=S.list.map(x=>x[0]).filter(t=>!used.some(u=>same(u,t))),ways=C.way?S.list.map(x=>x[0]).filter(t=>WAY.includes(t)):[],L=[];
 if(ways.length)L.push(['다른 방으로 갈래요',()=>talk('어디로 갈까요?',ways.map(t=>[t,()=>run(t)]))]);
 rest.filter(t=>!ways.includes(t)).forEach(t=>L.push([t,()=>run(t)]));
 L.push([C.guide||'이야기 나누기',()=>{pass=guide;guide.click();pass=null}]);
 if(S.lights.length){const now=S.lights.findIndex(b=>b.getAttribute('aria-pressed')==='true');L.push(['불빛: '+LT[Math.max(0,now)],b=>{const s=source().lights,k=(Math.max(0,s.findIndex(x=>x.getAttribute('aria-pressed')==='true'))+1)%3;s[k].click();b.textContent='불빛: '+LT[k]},1])}
 if(S.sound)L.push(['소리 '+(S.sound.getAttribute('aria-pressed')==='true'?'끄기':'켜기'),b=>{const s=source().sound,on=s.getAttribute('aria-pressed')==='true';s.click();b.textContent='소리 '+(on?'켜기':'끄기')},1]);
 if(S.plain)L.push(['예전 화면으로 보기',()=>source().plain.click()]);
 talk(house==='home'||house==='grace'||C.guide.includes('에게 묻')||house==='mill'?'무엇을 도와드릴까요?':C.way?'뭐 도와줄까?':'무엇을 도와드릴까요?',L)}
stage.addEventListener('click',e=>{const g=e.target.closest('.st-oni');if(g){if(pass===g||stage.dataset.swing||stage.dataset.sleep||stage.dataset.pray)return;e.stopImmediatePropagation();layer&&from===g?shut():ask();return}
 const b=e.target.closest('.st-hit');if(!b||pass===b||stage.dataset.swing||stage.dataset.sleep)return;const n=b.getAttribute('aria-label'),x=map()[n];if(!x)return;if(layer&&from===b){e.stopImmediatePropagation();return shut()}
 const {own,L:l}=plan(b),L=l.map(t=>[t,()=>run(t)]);if(!l.length)return;
 if(own){e.stopImmediatePropagation();L.unshift([own,()=>{pass=b;b.click();pass=null}])}
 // 원래 반응(흔들림, 소리)은 그대로 하고 이름표가 이어 뜬다
 setTimeout(()=>fan(b,L),own?0:180)},true);
addEventListener('keydown',e=>{if(e.key==='Tab')document.documentElement.classList.add('kbd');if(!layer)return;if(e.key==='Escape'){e.stopImmediatePropagation();shut(1)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){const l=[...layer.querySelectorAll('button')],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.key==='ArrowDown'?1:l.length-1))%l.length].focus()}},true);
addEventListener('resize',()=>shut());addEventListener('hashchange',()=>shut());cam.addEventListener('scroll',()=>{if(layer&&from!==guide)place(layer,from)});
// 더 나올 것이 있는 물건에는 작은 금빛 점 하나
function mark(){shut();const m=map();cam.querySelectorAll('.st-hit').forEach(b=>{if(m[b.getAttribute('aria-label')]&&!b.classList.contains('main')&&!b.querySelector('.nest-dot'))b.append(el('i','nest-dot'))})}
new MutationObserver(()=>{const k=cam.firstChild;if(k!==sig){sig=k;mark()}}).observe(cam,{childList:true,subtree:true});mark();window.MyonNest={shut,run,map,source,plan,raw:b=>{pass=b;b.click();pass=null}}}
const css=el('link');css.rel='stylesheet';css.href=new URL('nest.css?v=nest1-261231',document.currentScript.src).href;document.head.append(css);
{const t=el('script');t.src=new URL('tone.js?v=nest1-261231',document.currentScript.src).href;document.body.append(t)}
const s=document.querySelector('#stage');if(s)start(s)})();
