// 민아의 집: 방 그림과 물건. 저장은 모두 민아 집의 원래 기록과 같은 곳에 한다.
(()=>{'use strict';const F=window.MyonFamilyStage,H=window.MinaHouse;if(!F||!H)return;
const act=a=>()=>H.act(a),leaf=k=>()=>window.openFamilyLeaf(k),get=id=>document.getElementById(id),base=document.currentScript.src,SEOUL='Asia/Seoul',calm=matchMedia('(prefers-reduced-motion: reduce)');
// 처음 열 때: 원래 주소(?room=...)로 와도 살아 있는 방에서 시작한다
const LIVE={welcome:'my-door',gate:'my-door',porch:'my-door',inside:'my-inside',door:'my-inside',live:'my-live',bed:'my-bed',closet:'my-closet',cook:'my-cook',family:'my-cook',study:'my-study',dream:'my-study',garden:'my-garden',pets:'my-garden',view:'my-terrace',terrace:'my-terrace',money:'my-study',studio54:'my-study'};
const first=new URLSearchParams(location.search).get('room')||location.hash.slice(1)||'welcome';if(!/^#my-/.test(location.hash)&&LIVE[first])history.replaceState(history.state,'','#'+LIVE[first]);
const say9=(id,values,status)=>{const f=get(id);for(const [k,v] of Object.entries(values))f.elements[k].value=v;const s=get(status);s.textContent='';f.requestSubmit();if(!s.textContent||/못|없|차단/.test(s.textContent))throw Error('저장')};
const save=(section,data)=>window.familyPages.save([{id:crypto.randomUUID(),time:Date.now(),section,author:'mina',files:[],...data}]);
let S,pups=[],layer,busyDogs=0,dogT=[];
/* 모찌와 랑떼 */
const wide=()=>innerWidth>720;
const home=j=>innerHeight<=480?[Math.round(innerHeight*.36*.642)+22+j*66,4]:wide()?[Math.round(Math.min(innerHeight*.27,235)*.642+44+j*122),12]:[122+j*92,10];
const napping=()=>S.night()&&(S.hour()>=22||S.hour()<7);
function pose(p,k){p.dataset.pose=k}
function place(p,x,b,t=0){p.style.setProperty('--t',t+'ms');p.style.setProperty('--x',x+'px');p.style.setProperty('--b',b+'px')}
function rest9(){pups.forEach((p,j)=>{place(p,...home(j));p.style.scale='';p.classList.remove('flip');pose(p,napping()?'nap':'sit')})}
function love(p){if(calm.matches)return;const h=S.el('i','love9','♥');h.style.cssText=`left:${p.offsetLeft+p.offsetWidth*.42}px;top:${p.offsetTop}px`;layer.append(h);setTimeout(()=>h.remove(),1250)}
function pat(p,j){if(busyDogs)return;if(p.dataset.pose==='nap')pose(p,'sit');p.classList.remove('joy');void p.offsetWidth;p.classList.add('joy');setTimeout(()=>p.classList.remove('joy'),750);love(p);S.yap(j?1.12:.94);S.say(j?S.pick(['랑떼가 손에 코를 콕!','랑떼가 배를 보여 줘.','랑떼 꼬리가 헬리콥터야.']):S.pick(['모찌가 볼을 비벼.','모찌가 빙그르 돌았어!','모찌가 웃고 있어.']))}
function toss(b){if(busyDogs)return;const e=+b.dataset.x||0;delete b.dataset.x;busyDogs=1;const w=innerWidth,h=innerHeight,floor=h*(innerHeight>innerWidth?.30:.16),x=e?Math.max(w*.25,Math.min(w*.8,e)):w*(.42+Math.random()*.3),c=S.el('i','ball9');layer.append(c);S.chime(660,880);S.say('공 간다!');
 const sx=w*.5,sy=h-30,ty=h-floor-20;if(!calm.matches)c.animate([{left:sx+'px',top:sy+'px'},{left:(sx+x)/2+'px',top:h*.36+'px',offset:.45,easing:'ease-in'},{left:x+'px',top:ty+'px',offset:.8},{left:x+14+'px',top:ty-26+'px',offset:.9},{left:x+24+'px',top:ty+'px'}],{duration:950,easing:'ease-out',fill:'forwards'});else{c.style.left=x+'px';c.style.top=ty+'px'}
 pups.forEach((p,j)=>dogT.push(setTimeout(()=>{pose(p,'run');p.classList.toggle('flip',x<p.offsetLeft);place(p,x+(j?26:-86),floor-(j?10:0),1100);p.style.scale='.82';S.yap(j?1.12:.94)},250+j*160)));
 dogT.push(setTimeout(()=>{c.remove();pups.forEach((p,j)=>{pose(p,'run');p.classList.add('flip');place(p,...home(j),1200);p.style.scale=''});S.say(S.pick(['모찌가 먼저 물었다!','랑떼가 물어 왔어!','둘이 같이 물고 온다!']))},1750),setTimeout(()=>{busyDogs=0;rest9();pups.forEach(love);S.yap()},3000))}
// 이름표가 화면 밖이거나 온이, 말풍선, 단추에 가리면 물건 안의 빈자리로 옮긴다
function tidy(){const w=S.world();if(!w)return;const q=e=>{const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom}},st=get('stage'),wall=['.st-oni img','.st-say','.st-back','.st-more'].map(s=>q(st.querySelector(s)));if(!layer.hidden)pups.forEach((p,j)=>{const [x,b]=home(j),z=p.offsetWidth;wall.push({l:x,r:x+z,t:innerHeight-b-z,b:innerHeight-b})});
 for(const b of w.querySelectorAll('.st-hit.main')){const g=b.querySelector('.st-tag'),a=q(g),h=q(b),tw=(a.r-a.l)/2+4,th=(a.b-a.t)/2+4,hw=h.r-h.l,hh=h.b-h.t,cx=(a.l+a.r)/2,cy=(a.t+a.b)/2,ok=(x,y)=>x-tw>=0&&x+tw<=innerWidth&&y-th>=0&&y+th<=innerHeight&&!wall.some(c=>x-tw<c.r&&x+tw>c.l&&y-th<c.b&&y+th>c.t);let best=null;
  if(!ok(cx,cy))for(let i=0;i<=10;i++)for(let k=0;k<=10;k++){const x=h.l+hw*i/10,y=h.t+hh*k/10,d=Math.hypot(x-cx,y-cy);if(ok(x,y)&&(!best||d<best.d))best={x,y,d}}
  if(best){g.style.translate=(best.x-cx)+'px '+(best.y-cy)+'px'}const c=best||{x:cx,y:cy};wall.push({l:c.x-tw,r:c.x+tw,t:c.y-th,b:c.y+th})}}
let tidyT;function each(s){S=s;clearTimeout(tidyT);tidyT=setTimeout(tidy,innerHeight>innerWidth?1700:450);dogT.forEach(clearTimeout);dogT=[];busyDogs=0;if(!layer)return;layer.querySelectorAll('.ball9,.love9').forEach(x=>x.remove());const r=S.room();layer.hidden=!r||r==='my-bed';if(!r)return;rest9();if(!calm.matches&&!napping()&&!layer.hidden){pups.forEach((p,j)=>{place(p,innerWidth*.62+j*70,home(j)[1]);pose(p,'run');p.classList.add('flip');dogT.push(setTimeout(()=>place(p,...home(j),1050+j*120),60),setTimeout(()=>{p.classList.remove('flip');pose(p,'sit')},1200+j*120))})}}
// 마이온 온이(초록 모자): 눈을 깜빡이고, 인사할 때 두 팔을 벌리고, 불을 끄면 눈을 감는다. 토끼 온이 그림은 live/oni.webp 에 남아 있다
function faces(){const o=get('stage').querySelector('.st-oni'),i=o.querySelector('img'),st=get('stage'),A=k=>S.A('oni-'+k+'.webp');for(const k of ['blink','welcome'])new Image().src=A(k);let shut=0;const draw=()=>{const u=A(st.dataset.sleep||shut?'blink':o.classList.contains('hello')?'welcome':'smile');if(i.src!==u)i.src=u};
 new MutationObserver(draw).observe(o,{attributes:true,attributeFilter:['class']});new MutationObserver(draw).observe(st,{attributes:true,attributeFilter:['data-sleep']});
 if(!calm.matches)(function blink(){setTimeout(()=>{if(!st.hidden&&!document.hidden){shut=1;draw();setTimeout(()=>{shut=0;draw()},150)}blink()},3200+Math.random()*2600)})()}
function setup(s){S=s;faces();layer=S.el('div','pups');for(const [j,n] of ['mochi','rang'].entries()){const p=S.el('button','pup9');p.type='button';p.setAttribute('aria-label',j?'랑떼 쓰다듬기':'모찌 쓰다듬기');for(const k of ['sit','nap','run']){const i=S.el('img',k);i.alt='';i.src=S.art(n+'-'+k+'.webp');p.append(i)}p.onclick=()=>pat(p,j);pups.push(p);layer.append(p)}get('stage').append(layer);let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(!S.room())return;if(!busyDogs)rest9();S.world().querySelectorAll('.st-tag').forEach(g=>g.style.translate='');tidy()},350)});
 window.minaLive=k=>{if(!S.room())return;const to=LIVE[k];if(to===S.room())return;to?S.go(to):S.plain()};
 for(const e of ['play','pause'])H.song.addEventListener(e,music)}
function music(){const b=S.world()?.querySelector('.radio');if(b){S.name(b,H.song.paused?b.dataset.n:'음악 멈추기')}}
/* 카드 뽑기 */
function deck(S,b,list,{line,btns}){S.hop(b);S.chime(523,659,784);S.say(line);let i=Math.floor(Math.random()*list.length);const card=S.open('','<div class="st-pick"></div>',btns(()=>list[i],()=>{i=(i+1+Math.floor(Math.random()*(list.length-1)))%list.length;S.chime(659,880);show(1)})),show=t=>{const p=card.querySelector('.st-pick'),[a,q,r]=list[i];p.innerHTML='<small>'+S.esc(a)+'</small><b>'+S.esc(q)+'</b><span>'+S.esc(r)+'</span>';if(t){p.classList.remove('turn');void p.offsetWidth;p.classList.add('turn')}};show()}
const LOOKS=[['친구 만나는 날','크림 니트에 분홍 치마','흰 운동화로 가볍게 마무리!'],['출근하는 날','하늘색 셔츠에 베이지 슬랙스','귀걸이 하나만 반짝.'],['비 오는 날','짧은 바지에 분홍 장화','우산도 같은 색이면 완벽해.'],['사진 찍는 날','흰 원피스에 진주 머리핀','바다 앞에서 한 장!'],['집에서 쉬는 날','보들보들 잠옷 한 벌','오늘의 코디는 이불이야.'],['추운 날','떡볶이 코트에 포근한 목도리','모찌 색 목도리 어때?'],['기분 내고 싶은 날','청바지에 반짝이 구두','거울 앞에서 한 바퀴 돌아 봐.']];
const look=(b,S)=>deck(S,b,LOOKS,{line:'오늘은 이거 어때?',btns:(n,next)=>[['다시 뽑기',next],['내 옷장 열기',()=>{S.close();H.act('!clothes')},1]]});
const MENU=[['15분','달걀 볶음밥','김 가루 솔솔, 참기름 한 방울.'],['20분','로제 떡볶이','우유를 조금 넣으면 부드러워져.'],['10분','참치 마요 덮밥','양파는 아주 잘게.'],['10분','딸기 토스트','크림치즈를 먼저 발라 봐.'],['25분','김치찌개','비법은 엄마한테 물어보기!'],['5분','요거트와 과일','예쁜 그릇에 담으면 카페야.'],['15분','토마토 파스타','면 삶은 물을 꼭 남겨 둬.']];
const menu=(b,S)=>deck(S,b,MENU,{line:'냉장고에서 뭐가 나올까?',btns:(n,next)=>[['다시 뽑기',next],['엄마의 레시피 펼치기',()=>{S.close();leaf('recipe')()},1]]});
/* 이럴 땐 뭐라고 할까: 원래 꿈 정원의 대화 연습을 고르기 놀이로 */
let turn=0;function talk(b,S){S.hop(b);S.chime(494,659);const [t,q,A]=H.stories[turn++%H.stories.length],key=['경청','내 시간','친구'][(turn-1)%3];S.say('민아라면 뭐라고 할래?');const c=S.open(S.esc(t),'<p class="big">'+S.esc(q)+'</p><div class="st-pair" style="grid-template-columns:1fr">'+A.map(([a],i)=>'<button type="button" data-a="'+i+'">'+S.esc(a)+'</button>').join('')+'</div>');
 c.onclick=e=>{const k=e.target.closest('[data-a]');if(!k)return;S.chime(659,784,988);S.wave();S.say('좋아, 그렇게 말할 수도 있지!');S.open(S.esc(A[k.dataset.a][0]),'<p class="big">'+S.esc(A[k.dataset.a][1])+'</p>',[['다른 장면 해 보기',()=>talk(b,S)],['꿈 정원에 꽃으로 심기',()=>{if(H.grow(key)){S.close();S.sparkle(b,12);S.say('꿈 정원에 꽃을 심었어!')}},1]])}}
/* 음악, TV */
const radio=(b,S)=>{S.hop(b);if(!H.song.paused){H.song.pause();return S.say('음악을 껐어.')}S.sound();H.song.play().then(()=>S.say('파도 옆에서 듣는 노래야.')).catch(()=>S.say('소리를 못 켰어. 한 번 더 눌러 봐.'))};
function tv(b,S){S.hop(b);S.chime(392,523);H.song.pause();S.say('다 같이 보자. 모찌도 앉았어!');const c=S.open('','<video class="tv9" src="'+H.tv.dataset.source4+'" playsinline loop controls></video>',[['내 영상 고르기',()=>{S.close();H.act('!tv')},1]],'',()=>c.querySelector('video')?.pause());c.querySelector('video').play().catch(()=>{})}
/* 편지 */
function mail(b,S){S.hop(b);S.chime(659,880);const i=b.querySelector('img');i.src=S.art('mail-open.webp');S.say('엄마 편지다! 봉투를 눌러 봐.');const c=S.open('','<button type="button" class="st-env" aria-label="편지 펼치기"><img alt="" src="'+S.A('v6/letter-closed.webp')+'"><span class="st-paper"></span></button>',[['우편함 모두 보기',()=>{S.close();H.act('!mail')},1]],'letter',()=>{i.src=S.art('mail-closed.webp')}),e=c.querySelector('.st-env');
 e.onclick=()=>{if(e.classList.contains('on'))return;e.classList.add('on');S.chime(523,659,784);e.setAttribute('aria-label','펼친 편지');e.querySelector('img').src=S.A('v6/letter-open.webp');e.querySelector('.st-paper').innerHTML='<b>엄마가 민아에게</b>네 걸음으로 천천히,<br>마음껏 피어나렴.<br><br>민아를 사랑하는 엄마가';S.wave();S.say('읽고 싶을 때 언제든 또 열어 봐.')}}
const enter=(b,S)=>{S.say('민아야, 어서 와!');S.wave();S.chime(523,659,784);pups.forEach((p,j)=>setTimeout(()=>{S.yap(j?1.12:.94);love(p)},j*220));setTimeout(()=>S.into('my-inside')(b),500)};
function todo(b,S){S.hop(b);S.chime(523,659);S.say('오늘은 하나만 정해도 충분해.');const f=get('mn-plan-form');f.elements.date.value=S.day();f.elements.date.dispatchEvent(new Event('change'));
 const items=()=>[...get('mn-plan-list').querySelectorAll('li')].filter(l=>l.querySelector('strong')),c=S.open('오늘의 책상','<ul class="st-todo"></ul><form class="st-row"><input maxlength="100" aria-label="오늘 할 일 한 줄" placeholder="예: 릴스 하나 올리기"><button class="st-btn">적기</button></form><p class="st-note" role="status" hidden></p>',[['책상 자세히 보기',()=>{S.close();H.act('!room-1')},1]]);
 const draw=()=>{c.querySelector('.st-todo').replaceChildren(...items().map(l=>{const x=l.querySelector('input'),li=S.el('li'),k=S.el('button');k.type='button';k.textContent=(x?x.checked?'✓ ':'○ ':'· ')+l.querySelector('strong').textContent;k.setAttribute('aria-pressed',!!x?.checked);k.onclick=()=>{if(!x)return;x.click();if(x.checked){S.chime(784,988,1175);S.wave();S.say('해냈다! 최고야.')}draw()};li.append(k);return li}))};draw();
 c.querySelector('form').onsubmit=e=>{e.preventDefault();const i=c.querySelector('.st-row input'),o=c.querySelector('.st-note'),v=i.value.trim();if(!v)return;try{say9('mn-plan-form',{title:v,kind:'task'},'mn-plan-status');i.value='';o.hidden=true;S.chime(659,784);draw()}catch{o.hidden=false;o.textContent='남기지 못했어. 다시 눌러 줘.'}}}
const drop=(b,S)=>{S.hop(b);S.chime(392,330);S.say('여기 두고 자자. 내일 봐도 돼.');S.line({title:'하루 내려놓기',ask:'오늘 내려놓고 싶은 마음 한 줄',hint:'예: 회의 때 떨렸던 거',label:'넣기',save:async v=>{const t=get('mn-rest-form').elements.thought.value.trim();say9('mn-rest-form',{thought:t?t+'\n'+v:v},'mn-rest-status')},done:()=>{S.chime(523,440,349);S.wave();S.say('잘 넣어 뒀어. 푹 쉬어, 민아야.')},more:[['오늘 마음 펼쳐 보기',()=>{S.close();H.act('!room-2')},1]]})};
const book=(b,S)=>{S.hop(b);S.chime(587,740);S.say('하고 싶은 일 하나, 등불로 띄우자.');S.line({title:'미래의 책',ask:'1년 뒤에 하고 싶은 일 하나',hint:'예: 언니랑 파리 가기',label:'띄우기',save:v=>save('dream1',{date:S.day(),body:v,prayer:'',step:''}),done:()=>{S.lantern();S.say('소원이 올라간다! 미래의 책에도 적어 뒀어.')},more:[['미래의 책 펼치기',()=>{S.close();leaf('dream1')()},1]]})};
const thanks=(b,S)=>{S.hop(b);S.chime(587,784);S.say('엄마랑 언니한테 어떤 말 하고 싶어?');S.open('가족 식탁','<p class="big">오늘은 누구에게 한 줄 쓸까?</p>',[['엄마에게',()=>{S.close();H.act('!엄마에게')}],['민주 언니에게',()=>{S.close();H.act('!민주 언니에게')}],['가족 앨범 펼치기',()=>{S.close();leaf('album')()},1]])};
const photo=(b,S)=>{S.hop(b);S.chime(1175,1568);const f=S.el('div','flash9');get('stage').append(f);setTimeout(()=>f.remove(),750);S.say(S.pick(['찰칵! 바다가 잘 나왔다.','찰칵! 랑떼가 눈 감았어.','찰칵! 이건 릴스 각이야.']))};
const cat=(b,S)=>{S.hop(b);S.chime(784,988);S.say(S.pick(['꼭 안아 달래.','인형들이 오늘도 네 편이래.','리본이 삐뚤어졌네. 됐다!']))};
const dogsBed=j=>(b,S)=>{S.hop(b);if(!S.night())S.yap(j?1.12:.94);S.sparkle(b,5);S.say(j?'랑떼는 벌써 졸려.':'모찌가 네 자리를 데워 놨어.')};
const touch=(t,...n)=>(b,S)=>{S.hop(b);S.chime(...n);S.say(typeof t==='string'?t:S.pick(t))},shine=(t,...n)=>(b,S)=>{S.sparkle(b);S.chime(...n);S.say(t)};
const sea=shine('바다가 반짝반짝해.',294,392,494),waves=(b,S)=>{const on=S.playing()!=='sea';S.hop(b);if(on)H.song.pause();S.sound(on?'sea':'');S.say(on?'창을 여니까 파도 소리가 들려.':'창을 닫았어.')},sky=(b,S)=>{if(S.night()){S.star();S.chime(1175,1568);S.say('별똥별이다! 소원 빌었어?')}else S.gust('구름이 천천히 지나간다.')};
const to=h=>(b,S)=>S.into(h)(b);
// 휴대폰: 보이는 자리에 맞춰 물건 이름표와 자리만 옮긴다
const phone=(R,o,ch={},add=[])=>{R.tall={...o,things:[...add,...R.things.filter(t=>ch[t[0]]!==0).map(t=>{const c=ch[t[0]];if(!c)return t;const [n,x,y,w,h,f,q]=t,b=c.at||[x,y,w,h],{at,...z}=c;return [n,...b,f,{...q,...z}]})]};return R};
const C={id:'mina',name:'민아의 집',art:new URL('live/',base).href,zone:SEOUL,key:'myon-test41-mina-play-v1',wind:'바닷바람이 불어온다.',setup,each,
 guide:{name:'온이',src:new URL('../../merge-review/home-art/oni-smile.webp',base).href,tap:()=>H.launch('!guide56')},
 rooms:{
 'my-door':{name:'민아의 집',back:['마을','../../../village/'],pic:'front',r:16/9,fy:58,fx:49,sky:[38,3,14,8],bw:2.6,flower:[[20,66],[24.5,71],[29,68],[34,72],[38,70]],say:S=>{const h=S.hour();return h<6?'이 시간까지 안 잤어?':h<11?'민아야, 좋은 아침!':h<18?'민아야, 왔어?':'오늘도 수고했어, 민아야.'},
  life:[['sea',76,40,23,22],['petal',30],['petal',62,'',1,-6],['glow',45.4,59.5,.5],['glow',58.9,59.5,.5]],
  things:[['하늘',75,2,24,30,sky],['바다',79,38,21,20,sea],['바다',0,46,14,14,sea],['장미',61,37,17,35,'gust'],['소나무',0,2,24,36,'gust'],['분홍 창문',30,29,14,16,touch('커튼이 살랑살랑 인사해.',659,784)],['다락 창문',51,24,17,18,(b,S)=>S.into('my-bed')(b)],['창문',27,55,15,16,(b,S)=>S.into('my-live')(b)],['꽃 돌보기',15.5,64,18,26,'water'],['문 열기',45.5,51,12.5,40,enter,{main:1,tag:'36%'}],['우체통',37.4,75,5,13.5,mail,{main:1,img:'mail-closed.webp',own:1,cls:'mailbox'}],['정원 가기',62,76,14,19,to('my-garden'),{main:1,tag:'30%',side:'26%'}]]},
 'my-inside':{name:'집 안',back:['집 앞','#my-door'],pic:'inside',r:1.5,fy:55,fx:40,peek:1,say:()=>['오늘은 어느 방이 좋아?','소파 자리, 랑떼가 맡아 놨어.','창밖에 파도가 예뻐.'][new Date().getDate()%3],life:[['petal',30],['petal',70,'',1.1,-6]],
  things:[['거실',34,62,29,32,to('my-live'),{main:1,tag:'66%',side:'42%'}],['침실',12.5,28,32,28,to('my-bed'),{main:1,tag:'76%',side:'62%'}],['서재',63,31,31,25,to('my-study'),{main:1,tag:'76%'}],['주방',66,60,30,34,to('my-cook'),{tag:'66%'}],['기도실',51,8,27,19,(b,S)=>{H.act('chapel')},{tag:'76%',side:'30%'}],['테라스',79,12,19,18,to('my-terrace'),{tag:'60%'}],['현관',12.5,60,19,34,to('my-door'),{tag:'50%'}]]},
 'my-live':{name:'거실',back:['집 안','#my-inside'],pic:'live',r:1,fy:57,fx:66,say:()=>'소파에서 뒹굴뒹굴, 어때?',life:[['sun'],['sea',22,45,54,9],['glow',82,51,.9],['glow',62,68.5,.6]],
  things:[['창 열기',18,24,58,28,waves,{main:1,tag:'46%',side:'46%'}],['TV 켜기',87,24,13,32,tv,{main:1,tag:'56%',side:'38%'}],['스탠드',77,47,10,15,'lamp'],['촛불',55,65,13,9,shine('작은 촛불이 따뜻하네.',494,587)],['소파에 눕기',16,54,38,20,touch(['폭신폭신! 랑떼가 쫓아와.','담요 덮고 십 분만.','여기가 제일 좋은 자리야.'],330,392),{main:1,tag:'62%',side:'76%'}],['담요',0,72,48,26,touch('보들보들해.',392,440)],['나무',0,33,16,22,'gust']]},
 'my-cook':{name:'주방',back:['집 안','#my-inside'],pic:'cook',r:1,fy:52,fx:52,say:()=>'배고프지? 뭐 만들어 먹을까?',life:[['sun'],['sea',62,41,38,9],['glow',28.5,26,.9],['glow',42.5,28.5,.7],['glow',90,60,.5]],
  things:[['창 열기',60,17,40,34,waves],['전등',22,15,26,17,'lamp'],['오늘 뭐 먹지',2,13,20,23,menu,{main:1,tag:'74%',side:'66%'}],['과일',34,48,10,7,touch(['아삭! 달다.','하나만 더 먹을까?'],587,698)],['수도',21,41,9,14,touch('졸졸졸, 물이 시원해.',784,880)],['요리 노트',8,57,34,28,act('!dining'),{main:1,tag:'14%',side:'62%'}],['의자',27,60,38,30,touch('빙그르르, 한 바퀴!',523,659,784)],['가족 식탁',68,54,32,32,thanks,{main:1,tag:'32%',side:'36%'}],['화분',0,37,9,16,touch('잎이 반짝반짝해.',587)]]},
 'my-closet':{name:'옷방',back:['침실','#my-bed'],pic:'closet',r:1,fy:46,fx:38,say:()=>'오늘은 어떤 기분으로 입을래?',life:[['sun'],['glow',51,7,1.1],['glow',86,46,.5]],
  things:[['샹들리에',41,0,20,15,(b,S)=>{S.sparkle(b,14);S.chime(1047,1319,1568);S.say('반짝반짝, 무대 조명 같아!')}],['창밖',34,17,28,44,waves],['오늘의 코디',0,18,30,44,look,{main:1,tag:'38%',side:'74%'}],['향수',66,20,13,26,touch('칙칙, 장미 향이야.',880,1047)],['거울 보기',84,6,16,50,shine('어머, 누구세요? 너무 예쁜데!',784,988,1175),{main:1,tag:'52%',side:'20%'}],['화장대',66,51,33,20,()=>H.act('!화장대'),{main:1,tag:'42%',side:'34%'}],['스툴',22,68,32,24,touch('여기 앉아서 신발 신자.',330,392)],['서랍',0,62,20,28,touch('양말 한 짝은 늘 어디 갔을까?',294,330)]]},
 'my-study':{name:'서재',back:['집 안','#my-inside'],pic:'study',r:1,fy:47,fx:60,bw:3.4,say:()=>'바다 보면서 하나만 해 볼까?',life:[['sun'],['sea',74,33,15,18],['sea',42,33,13,14],['glow',38.5,43,.9]],
  things:[['창 열기',46,2,43,34,waves],['오늘 할 일',53,38,21,20,todo,{main:1,tag:'58%'}],['찰칵',75.5,51,10,8,photo],['스탠드',32,39,13,16,'lamp'],['대화 연습',18,49,13,9,talk,{main:1,tag:'10%',side:'82%'}],['책장',12,4,18,42,leaf('read')],['덩굴',0,0,14,74,'gust'],['빙글 의자',30,56,31,34,touch(['빙그르르!','한 바퀴 더!'],523,659,784)],['저금통',88,56,12,30,act('!money')],['미래의 책',62,59,26,16,(b,S)=>{S.hop(b);leaf('dream1')()},{main:1,tag:'44%',side:'56%'}]]},
 'my-bed':{name:'침실',back:['집 안','#my-inside'],pic:'bed',r:1122/1402,fy:52,fx:44,say:S=>S.night()?'오늘도 수고했어. 푹 쉬어.':'모찌랑 랑떼가 기다렸어.',life:[['sun'],['sea',71,29,29,19],['glow',55,36,1]],
  things:[['인형들',13,3,28,24,cat],['창 열기',70,4,30,44,waves],['인형들',8,41,46,16,cat],['불 끄기',50,31,11,17,'sleep',{main:1,tag:'28%',side:'52%',cls:'sw'}],['음악 듣기',57,44,13,10,radio,{main:1,tag:'44%',side:'62%',cls:'radio'}],['모찌',27,53,13,16.5,dogsBed(0)],['랑떼',40.5,58,20,11,dogsBed(1)],['하루 내려놓기',10,69,50,20,drop,{main:1,tag:'14%',side:'52%'}],['옷방',86,56,14,24,to('my-closet')],['덩굴',0,0,14,30,'gust']],enter:music},
 'my-garden':{name:'장미 정원',back:['집 앞','#my-door'],pic:'garden',r:424/400,fy:66,fx:52,bw:5,sky:[36,3,28,22],flower:[[6,50],[14,56],[4,60],[20,64],[12,70],[26,76],[7,82]],say:()=>'잔디를 눌러 봐. 둘이 달려갈 거야!',life:[['sea',5,34.5,60,9],['petal',24],['petal',60,'',1,-6],['glow',92,85,.6]],
  things:[['하늘',30,0,36,32,sky],['바다',4,33,62,10,sea],['나무',0,0,30,28,'gust'],['장미 아치',66,8,34,50,'gust',{main:1,tag:'62%',side:'34%'}],['공 던지기',34,56,36,42,toss,{main:1,tag:'26%'}],['꽃 돌보기',0,42,33,56,'water',{main:1,tag:'22%',side:'66%'}],['정원 등',88,77,10,22,'lamp'],['울타리',20,42,46,13,touch('갈매기가 앉았다 갔어.',659,784)]]},
 'my-terrace':{name:'바다 테라스',back:['집 안','#my-inside'],pic:'terrace',r:16/9,fy:56,fx:50,sky:[34,21,34,6],bw:2.6,flower:[[7,49],[3.6,53],[10.6,52.6],[6.6,57]],say:S=>S.night()?'별이 떴어. 그네에 앉아 볼까?':'저기 엄마 집이랑 언니 집이 보여.',
  lights:[[52,24],[60,25.6],[45,25],[67,23.6],[48.6,27],[56,27.6],[63.6,28],[71.6,22.4],[42.4,27.6],[38,25]],life:[['sea',32,30,38,5],['petal',24],['petal',58,'',1,-6]],
  things:[['하늘',32,14,40,14,sky],['바다',30,29,40,6,sea],['언니 집',33,36,15,12,(b,S)=>{S.sparkle(b);S.chime(523,659);H.act('!sis')}],['엄마 집',50,38,18,11,(b,S)=>{S.sparkle(b);S.chime(440,554,659);S.say('엄마 집에 불이 켜져 있어.');S.open('엄마 집','<p class="big">바다 건너, 엄마가 늘 거기 있어.</p>',[['엄마의 편지 읽기',()=>{S.close();leaf('letter')()}],['엄마 집에 놀러 가기',()=>{S.close();H.act('!mom')},1]])},{main:1,tag:'58%'}],['시계탑',69,24,8,24,act('!clock')],['그네',20,46,23.5,32,'swing',{main:1,tag:'40%',side:'58%',cls:'swing'}],['미래의 책',53,66,22,19,book,{main:1,tag:'52%',side:'30%'}],['꽃 돌보기',3,46,11.5,28,'water'],['화분',74,48,9,25,shine('분홍 꽃이 활짝 피었어.',659,784)],['덩굴',0,0,100,13,'gust']]}
 },
 more:{
 'my-door':[['집 소개',act('!story')],['우편함',act('!mail')],['시계탑',act('!clock')],['모든 방 찾기',()=>H.launch('!rooms56')]],
 'my-inside':[['서재','#my-study'],['주방','#my-cook'],['바다 테라스','#my-terrace'],['장미 정원','#my-garden'],['옷방','#my-closet'],['취미방',act('studio')],['여행 준비',act('trip')],['작은 바',act('bar')],['욕실',act('bath')],['추억의 앨범',act('album')],['꿈 정원',act('!studio54')],['모든 방 찾기',()=>H.launch('!rooms56')],['우편함',act('!mail')]],
 'my-live':[['가족 앨범',leaf('album')],['거실 자세히 보기',act('!room-0')],['친구와 약속',act('!친구와 관계')],['내 영상 틀기',act('!tv')]],
 'my-cook':[['요리 노트',act('!dining')],['엄마의 레시피',leaf('recipe')],['맛집 지도',act('!맛집')],['가족에게 편지',act('!letter')]],
 'my-closet':[['내 옷장',act('!clothes')],['화장대 노트',act('!화장대')],['건강과 생활',act('!건강과 생활')]],
 'my-study':[['꿈 정원',act('!studio54')],['공부와 진로',act('!공부와 진로')],['독립비 계산',act('!money')],['용돈 가계부',act('!budget')],['여행 준비',act('!travel')],['배움과 실습',act('!growth')],['AI 대본 연습',()=>H.launch('!ad56')],['독서 노트',leaf('read')]],
 'my-bed':[['옷방','#my-closet'],['내 노래 틀기',act('!music')],['하루 마무리',act('!room-2')],['나의 기록',act('!room-3')],['감사와 기도',act('!감사와 기도')]],
 'my-garden':[['꼭 안아 주기',act('!hug')],['강아지 방',()=>S.plain()],['꿈 정원',act('!studio54')]],
 'my-terrace':[['추억 앨범',leaf('album')],['시계탑',act('!clock')],['엄마 집',act('!mom')],['언니 집',act('!sis')],['가족 테라스 자세히 보기',act('!terrace')],['우편함',act('!mail')]]}
};
{const R=C.rooms,m=(x,k={})=>({side:x+'%',...k});
phone(R['my-door'],{},{'정원 가기':m(12,{at:[56.5,76,20,19]})});
phone(R['my-inside'],{fx:47},{'침실':m(80),'서재':{main:0},'기도실':m(30,{main:1})});
phone(R['my-live'],{fx:72},{'창 열기':m(69),'TV 켜기':m(22),'소파에 눕기':m(100)});
phone(R['my-cook'],{},{'오늘 뭐 먹지':m(50,{at:[31,45,17,11],tag:'50%'}),'과일':0,'요리 노트':m(84),'가족 식탁':m(10)},[['그릇장',2,13,20,23,menu]]);
phone(R['my-closet'],{fx:71},{'오늘의 코디':m(92,{at:[22,68,33,24],tag:'30%'}),'스툴':0,'거울 보기':m(22),'화장대':m(34)},[['옷장',0,18,30,44,look]]);
phone(R['my-study'],{},{'대화 연습':m(42,{at:[30,56,31,34],tag:'34%'}),'빙글 의자':0});
phone(R['my-garden'],{},{'장미 아치':m(9),'꽃 돌보기':m(100)});
phone(R['my-terrace'],{},{'그네':m(86)})}
F(C);
// 정원에서는 잔디를 누른 곳으로 공이 간다
get('stage').addEventListener('click',e=>{const b=e.target.closest('.st-hit');if(b&&b.dataset.n==='공 던지기'&&e.clientX)b.dataset.x=e.clientX},true);
})();
