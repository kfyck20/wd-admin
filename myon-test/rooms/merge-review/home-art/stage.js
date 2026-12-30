// 살아 있는 방. 주소(#door, #foyer, #home, #living)와 저장은 원래 코드 그대로 쓰고, 보이는 모습만 바꾼다.
(()=>{'use strict';
const base=new URL('.',document.currentScript.src),A=f=>new URL(f,base).href,calm=matchMedia('(prefers-reduced-motion: reduce)'),phone=matchMedia('(max-width:720px)');
const el=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n},esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const KEY='myon-test40-play-v1',day=()=>new Date(Date.now()+324e5).toISOString().slice(0,10),hour=()=>new Date(Date.now()+324e5).getUTCHours();
let play={flower:{door:0,living:0},watered:{},found:[],foundDay:'',sound:true};
const store=window.MYON30Storage;try{const p=JSON.parse(store.getItem(KEY)||'null');if(p&&p.flower&&Array.isArray(p.found))play={...play,...p}}catch{}
const keep=()=>{try{store.setItem(KEY,JSON.stringify(play))}catch{}};
const seed=[...day()].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),pick=(l,n=0)=>l[(seed+n)%l.length];
const FINDS=[['🦋','나비'],['🐞','무당벌레'],['🐚','조개껍데기'],['🍀','네 잎 클로버'],['⭐','별 조각'],['🪶','깃털'],['🌰','도토리'],['🐌','달팽이']];
const evening=()=>typeof currentHouseLight==='function'?currentHouseLight()==='evening':hour()>=17||hour()<7;
const hello=()=>{const h=hour();return h<6?'조용한 밤이에요. 불빛을 낮춰 둘게요.':h<11?'좋은 아침이에요. 창문을 열어 두었어요.':h<17?'햇살이 참 좋아요. 어서 들어오세요.':'오늘도 수고하셨어요. 불을 켜 두었어요.'};
// 소리: 물건을 만질 때만, 아주 작게
let ac;function chime(...notes){if(!play.sound)return;try{ac=ac||new AudioContext();notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.2)})}catch{}}
const go=h=>{location.hash=h},click=s=>document.querySelector(s)?.click();
const Q=['오늘 제일 크게 웃은 순간은 언제였어요?','지금 창밖을 본다면 무엇이 보이나요?','요즘 자꾸 흥얼거리는 노래가 있어요?','이번 주에 같이 먹고 싶은 음식은 뭐예요?','둘이 처음 갔던 바다, 기억나요?','오늘 고마웠던 사람은 누구예요?','어릴 때 좋아하던 간식은 뭐였어요?'];
// 방: 그림, 비율, 휴대폰에서 먼저 보일 자리, 물건
const ROOMS={
door:{name:'나의 집',back:['마을','../../village/'],pic:()=>evening()?'../house-assets/maple-evening.webp':'../house-assets/maple-day.webp',r:1.5,focus:50,flower:[[60.5,62.5],[66,60.5],[63,59],[58.8,65.5],[67.6,64.5],[62,66],[65,66.5]],
 say:()=>unread()?'우편함에 편지가 와 있어요!':hello(),
 life:[['glow',13.2,71,.7],['glow',86.2,71,.7],['glow',50,40,1]],finds:[[36.5,79],[70,80],[24,30],[90,52]],
 things:[['문 열기',43.1,32,14.3,42,enterHome,{main:1,tag:'44%'}],['우편함',32.6,58,10.2,13.5,mail,{main:1,img:'../house-assets/mailbox-home.webp'}],['꽃 돌보기',58.2,58,9.6,17.5,b=>water('door',b),{main:1,img:'pot.webp'}],['등불',11,65,5,13,lamp],['등불',84,65,5,13,lamp],['나뭇잎',0,0,34,13,gust],['처마',34,0,66,13,gust]]},
foyer:{name:'현관 안쪽',back:['집 앞','#door'],pic:()=>'../house-assets/maple-entry.webp',r:1.5,focus:84,say:()=>'나가기 전에 가방을 볼까요?',
 life:[['sun'],['glow',22,41,.9]],finds:[[9,71],[60,93],[23,19]],
 things:[['거울',.8,2.5,13,46,mirror,{main:1,tag:'80%'}],['가방',82,17,15,37.5,()=>go('foyer/bag'),{main:1,tag:'92%'}],['신발장',72.5,74,24,24,()=>go('foyer/shoes'),{main:1,tag:'40%'}],['바깥 문',36,6,29,78,()=>walk(50,45,'door')],['스탠드',16,32,14,34,lamp],['꽃병',3,45,19,28,b=>sparkle(b)]]},
home:{name:'집 안',back:['집 앞','#door'],pic:()=>'../house-assets/maple-plan.webp',r:1.5,focus:50,say:()=>pick(['거실에 차를 내려 두었어요.','오늘은 어느 방이 좋으세요?','식탁에 꽃을 꽂아 두었어요.'],3),
 life:[['petal',20],['petal',70,'',1.1,-6],['glow',14.5,54,.4],['glow',27,17,.3],['glow',88,18,.3],['glow',41,16,.3],['glow',50,50,.6]],finds:[[24,92],[62,84],[50,72],[4,20]],
 things:[['거실',9,36,27.5,27.5,()=>walk(77,50,'living'),{main:1,tag:'72%',tile:[9,37.5,27.6,24]}],['식탁',63,36,27.5,27.5,()=>walk(24,50,'table'),{main:1,tag:'72%',tile:[63,38,27.6,24]}],['서재',9.4,9.6,23.6,22,()=>walk(79,21,'study'),{main:1,tag:'60%',tile:[9.8,10,23,20]}],['기도실',34,10,10.7,22,()=>walk(61,21,'prayer')],['취미방',46,10,19,22,()=>walk(45,21,'hobby')],['침실',67,10,23.5,22,()=>walk(21,21,'bed')],['현관 안쪽',38.3,36,23.4,27.5,()=>walk(50,50,'foyer')]]},
living:{name:'우리 거실',back:['집 안','#home'],pic:()=>'living-wide.webp',r:16/9,focus:56,flower:[[53.2,57.5],[56.2,56.6],[51.4,60.5],[58,60],[54.8,60.6],[50.6,57.4],[59,57]],
 say:livingSay,life:[['sun'],['glow',50,12,1],['glow',71.6,46,.5],['steam',45.4,66.5,.9],['steam',57.4,69,.7,-2.4]],finds:[[93.5,69],[78,47],[41.2,43],[66,17],[30,60]],
 things:[['앨범',49.6,71.2,10,7,album,{main:1,book:1}],['차 한 잔',42.6,62.5,10,11,tea,{main:1,tag:'104%',side:'12%'}],['TV',47.2,27,21.2,23.5,tv,{main:1,tag:'8%'}],['꽃병',53.4,54.5,6.6,8,b=>water('living',b)],['전등',45.5,2,8.6,18,lamp],['쿠션',17,49,11,16,b=>{hop(b);say('폭신해요. 잠깐 기대셔도 돼요.');chime(330,392)}],['쿠션',29.5,51,9,11,b=>{hop(b);say('여기가 제 자리예요!');chime(392,494)}],['창문',2.5,9,15,60,gust],['창문',22,17,10,32,gust],['책장',75.5,22,23,29,()=>{say(pick(['책 사이에 옛날 사진이 끼워져 있었어요.','시집 한 권이 거꾸로 꽂혀 있네요.','읽다 만 책에 꽃잎을 꽂아 두었어요.'],5));chime(523)}]]}
};
{const R=ROOMS.home;R.flip=true;R.life=R.life.map(([k,x,...o])=>[k,100-x,...o]);R.finds=R.finds.map(([x,y])=>[100-x,y]);R.things=R.things.map(([n,x,y,w,h,...o])=>[n,100-x-w,y,w,h,...o])}
const stage=el('section');stage.id='stage';stage.hidden=true;stage.setAttribute('aria-label','나의 집');
stage.innerHTML='<div class="st-cam"></div><div class="st-floor"></div><div class="st-top"><button class="st-back" type="button"></button><button class="st-more" type="button">더 보기</button></div><button class="st-oni" type="button" aria-label="온이"><img alt="" src="'+A('oni-smile.webp')+'"><span class="st-say" role="status"></span></button><div class="st-card" role="dialog" aria-label="작은 창" hidden></div><div class="st-fade"></div>';
document.body.append(stage);
const $=s=>stage.querySelector(s),cam=$('.st-cam'),card=$('.st-card'),oni=$('.st-oni'),face=oni.querySelector('img'),bubble=$('.st-say'),fade=$('.st-fade'),view=document.querySelector('#house-view .house-copy');
const x2=el('button','','×');x2.id='st-x2';x2.type='button';x2.setAttribute('aria-label','닫기');x2.onclick=()=>go(room);view.prepend(x2);
for(const f of ['oni-blink.webp','oni-welcome.webp'])new Image().src=A(f);
let room='',world,timers=[],busy=false,tvOn=-1,lastFocus,plans=[];
const later=(f,t)=>timers.push(setTimeout(f,t)),unread=()=>{const n=document.getElementById('entry-mail-new');return n&&!n.hidden};
function say(t){bubble.textContent=t;bubble.style.animation='none';void bubble.offsetWidth;bubble.style.animation=''}
let faceT;function wave(){clearTimeout(faceT);if(calm.matches)return;face.src=A('oni-welcome.webp');oni.classList.remove('hello');void oni.offsetWidth;oni.classList.add('hello');faceT=setTimeout(()=>{face.src=A('oni-smile.webp');oni.classList.remove('hello')},1900)}
(function blink(){setTimeout(()=>{if(!stage.hidden&&!document.hidden&&!calm.matches&&!oni.classList.contains('hello')){face.src=A('oni-blink.webp');setTimeout(()=>{if(!oni.classList.contains('hello'))face.src=A('oni-smile.webp')},180)}blink()},2600+Math.random()*2600)})();
const chat=()=>pick(['오늘 집 안 어딘가에 작은 것이 숨어 있어요.','꽃은 하루에 한 송이씩 피어요. 쉬어도 시들지 않아요.','등불을 눌러 보셨어요?','창문을 누르면 바람이 불어요.'],n++);let n=0;
oni.onclick=()=>{wave();chime(659,784);say(chat())};
function hop(b){b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');setTimeout(()=>b.classList.remove('hop'),750)}
function sparkle(b,k=8){hop(b);if(calm.matches)return;const x=b.offsetLeft+b.offsetWidth/2,y=b.offsetTop+b.offsetHeight/2;for(let i=0;i<k;i++){const s=el('i','st-spark');s.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(i/k*6.28)*70}px;--dy:${Math.sin(i/k*6.28)*60-20}px;animation-delay:${i*25}ms`;world.append(s);setTimeout(()=>s.remove(),1300)}}
function lamp(b){const off=stage.dataset.lamp!=='off';stage.dataset.lamp=off?'off':'on';chime(off?330:523);hop(b);say(off?'불을 낮췄어요. 아늑하죠?':'다시 환하게 켰어요.')}
function gust(){chime(784,988,1175);say('바람이 불어와요.');if(calm.matches)return;const l=world.querySelector('.st-life');for(let i=0;i<16;i++){const p=el('i','st-petal gust');p.style.cssText=`left:${5+Math.random()*45}%;top:${5+Math.random()*30}%;animation-delay:${Math.random()*.9}s`;l.append(p);setTimeout(()=>p.remove(),3800)}}
function blooms(){world.querySelectorAll('.st-bloom').forEach(b=>b.remove());const f=ROOMS[room].flower;if(!f)return;f.slice(0,play.flower[room]||0).forEach(([x,y],i)=>addBloom(x,y,i))}
function addBloom(x,y,i){const b=el('img','st-bloom');b.src=A('bloom.webp');b.alt='';b.style.cssText=`left:${x}%;top:${y}%;--z:${[.62,.7,.56,.6,.52,.66,.58][i%7]};z-index:5;pointer-events:none`;if(room==='living')b.style.width='4cqw';world.append(b)}
function water(k,b){hop(b);chime(523,659,784);if(!calm.matches)for(let i=0;i<7;i++){const d=el('i','st-drop');d.style.cssText=`left:${b.offsetLeft+b.offsetWidth*(.2+i*.1)}px;top:${b.offsetTop+b.offsetHeight*.2}px;animation-delay:${i*70}ms`;world.append(d);setTimeout(()=>d.remove(),1500)}
 const f=ROOMS[k].flower,c=play.flower[k]||0;if(play.watered[k]===day())return say('오늘 꽃은 벌써 활짝 피었어요.');if(c>=f.length){sparkle(b);return say('꽃이 가득해요. 보기만 해도 좋네요.')}
 play.flower[k]=c+1;play.watered[k]=day();keep();later(()=>{addBloom(...f[c],c);sparkle(b);wave();say('새 꽃이 한 송이 피었어요!')},700)}
function walk(x,y,h){if(busy)return;chime(392,523);if(calm.matches)return go(h);busy=true;closeCard();world.style.setProperty('--ox',x+'%');world.style.setProperty('--oy',y+'%');world.style.transform='scale(2.5)';setTimeout(()=>fade.classList.add('on'),650);setTimeout(()=>{busy=false;go(h);setTimeout(()=>fade.classList.remove('on'),180)},1150)}
function enterHome(){if(busy)return;chime(523,659,784);world.classList.add('open');say('어서 오세요!');wave();if(calm.matches)return go('home');busy=true;setTimeout(()=>{busy=false;walk(50,52,'home')},1000)}
function mail(b){sparkle(b);chime(659,880);setTimeout(()=>go('door/mail'),calm.matches?0:450)}
function mirror(b){sparkle(b);chime(880,1047);wave();const t=(document.getElementById('house-greeting').textContent.match(/^“(.+)”$/)||[])[1];open('거울 속 나에게','<p class="big">'+esc(t||pick(['오늘도 참 곱네요.','천천히 가도 괜찮아요.','웃는 얼굴이 제일 잘 어울려요.'],1))+'</p>',[['내 한마디로 바꾸기',()=>go('foyer/mirror'),1]])}
// 작은 창
function open(title,html,btns=[]){lastFocus=document.activeElement;card.innerHTML='<button class="st-x" type="button" aria-label="닫기">×</button><h3>'+title+'</h3>'+html;card.querySelector('.st-x').onclick=closeCard;for(const [t,f,soft] of btns){const b=el('button','st-btn'+(soft?' soft':''));b.type='button';b.textContent=t;b.style.marginTop='8px';b.onclick=f;card.append(b)}card.hidden=true;setTimeout(()=>{card.hidden=false;card.querySelector('.st-x').focus({preventScroll:true})},calm.matches?0:420)}
function closeCard(){if(card.hidden)return;card.hidden=true;lastFocus?.isConnected&&lastFocus.focus({preventScroll:true})}
function tea(b){hop(b);chime(440,554,659);say('따뜻한 차를 따랐어요.');const l=world.querySelector('.st-life');if(!calm.matches)for(let i=0;i<4;i++){const s=el('i','st-steam');s.style.cssText=`left:${44+i*3}%;top:66%;animation-iteration-count:1;animation-delay:${i*.2}s`;l.append(s);setTimeout(()=>s.remove(),6500)}
 let q=n;const ask=()=>{open('오늘의 이야깃거리','<p class="big">'+pick(Q,q)+'</p><form class="st-row"><input maxlength="120" aria-label="한 줄 남기기" placeholder="한 줄만 남겨도 좋아요"><button class="st-btn">남기기</button></form><p class="st-note" role="status" hidden></p>',[['다른 이야깃거리',()=>{q++;card.querySelector('.big').textContent=pick(Q,q)},1],['지난 이야기 보기',()=>go('living/talk'),1]]);
 card.querySelector('form').onsubmit=async e=>{e.preventDefault();const i=card.querySelector('input'),o=card.querySelector('.st-note');o.hidden=false;if(!i.value.trim()){o.textContent='이야기만 나누셔도 충분해요.';return}try{await MyonLiving.quick('talk',i.value);i.value='';o.textContent='찻잔 옆에 적어 두었어요.';chime(784,988)}catch{o.textContent='저장하지 못했어요. 다시 눌러 주세요.'}}};ask()}
let photoURL;async function album(b){hop(b);chime(494,587,740);say('앨범을 펼쳐 볼까요?');let l=[];try{l=(await MyonLiving.list('album')).filter(x=>x.file)}catch{}
 let i=0;const show=()=>{if(photoURL)URL.revokeObjectURL(photoURL);const r=l[i%l.length];photoURL=r?URL.createObjectURL(r.file):'';card.querySelector('.st-photo').src=photoURL||A('home-front.webp');card.querySelector('.cap').textContent=r?r.title:'첫 장은 우리 집이에요. 사진을 넣으면 여기서 한 장씩 펼쳐져요.'};
 open('우리 앨범','<img class="st-photo" alt=""><p class="cap"></p><label class="st-pick"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden></label>',[...(l.length>1?[['다음 장',()=>{i++;chime(587);show()}]]:[]),['사진 한 장 넣기',()=>card.querySelector('input[type=file]').click(),l.length>1],['앨범 모두 보기',()=>go('living/album'),1]]);show();
 card.querySelector('input[type=file]').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await MyonLiving.quick('album','',f);l=(await MyonLiving.list('album')).filter(x=>x.file);i=0;show();chime(784,988)}catch(x){card.querySelector('.cap').textContent=x.message||'사진을 넣지 못했어요.'}}}
const CH=[['바다','home-front.webp'],['저녁 정원','home-terrace.webp'],['마을','../../../village/live/map-day.webp']];
function tv(b){tvOn=(tvOn+2)%(CH.length+1)-1;const s=world.querySelector('.st-tv');chime(587);if(tvOn<0){s.classList.remove('on');say('TV를 껐어요.');closeCard();return}s.classList.add('on');s.firstChild.src=A(CH[tvOn][1]);say(CH[tvOn][0]+' 채널이에요. 한 번 더 누르면 바뀌어요.');}
function livingSay(){const p=plans.filter(x=>!x.done&&x.date>=day()).sort((a,b)=>a.date.localeCompare(b.date))[0];return p?(p.date===day()?'오늘 ':+p.date.slice(5,7)+'월 '+ +p.date.slice(8)+'일에 ')+p.title+' 약속이 있어요.':pick(['차가 막 우러났어요. 앉으세요.','창밖 꽃이 어제보다 많아졌어요.','오늘은 소파에 햇살이 가득해요.'],2)}
// 숨은 발견: 하루에 하나, 자리와 모양이 날마다 다르다. 못 찾아도 아무 일도 없다.
const where=()=>{const k=['door',phone.matches?'living':'home','living'];return pick(k,1)};
function hide(){if(play.foundDay===day()||where()!==room)return;const f=pick(FINDS,4),[x,y]=pick(ROOMS[room].finds,2),b=el('button','st-find',f[0]);b.type='button';b.setAttribute('aria-label','숨어 있는 작은 것');b.style.cssText=`left:${x}%;top:${y}%`;b.onclick=()=>{b.classList.add('got');chime(659,784,988,1319);play.foundDay=day();if(!play.found.includes(f[0]))play.found.push(f[0]);keep();wave();say(f[1]+' 발견! 보물 상자에 넣어 둘게요.');setTimeout(()=>b.remove(),1100)};world.append(b)}
// 더 보기: 원래 있던 기능을 모두 모은다
const MORE={
door:[['현관 안쪽 · 외출 준비와 귀가','#foyer'],['지난 외출과 귀가 기록','#foyer/bag'],['나의 오늘','#study/today'],['일정','#study/schedule']],
foyer:[['다녀왔어요 · 귀가 기록','#foyer/return'],['거울에 한마디','#foyer/mirror'],['지난 외출과 귀가','#foyer/bag'],['집 안으로','#home']],
home:[['은혜의 기도실','#prayer'],['부부 침실','#bed'],['취미방','#hobby'],['현관 안쪽','#foyer'],['테라스','#terrace'],['나의 오늘','#study/today'],['일정','#study/schedule'],['나의 사람들','#study/people']],
living:[['우리 이야기','#living/talk'],['우리 약속','#living/plan'],['우리 앨범','#living/album'],['영상과 음악','#living/media'],['나의 사람들','#study/people'],['만남과 기록','#study/meetings']]};
$('.st-more').onclick=()=>{const L=document.querySelector('[data-house-light][aria-pressed=true]')?.dataset.houseLight;
 open('더 보기','<div class="st-pair links">'+MORE[room].map(([t,h])=>'<button type="button" data-h="'+h+'">'+t+'</button>').join('')+'</div><h4>집의 빛</h4><div class="st-pair light" style="grid-template-columns:repeat(3,1fr)">'+[['auto','지금'],['day','낮'],['evening','저녁']].map(([v,t])=>'<button type="button" data-l="'+v+'" aria-pressed="'+(v===L)+'">'+t+'</button>').join('')+'</div><h4>보물 상자</h4><div class="st-finds">'+FINDS.map(f=>play.found.includes(f[0])?'<span title="'+f[1]+'">'+f[0]+'</span>':'<span class="no">?</span>').join('')+'</div><h4>도움</h4><div class="st-pair"><button type="button" data-o>온이에게 부탁하기</button><button type="button" data-s aria-pressed="'+play.sound+'">소리 '+(play.sound?'켜짐':'꺼짐')+'</button><button type="button" data-v>마을로 나가기</button></div>');
 card.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.h){closeCard();go(d.h.slice(1))}else if(d.l){click('[data-house-light='+d.l+']');light();card.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('aria-pressed',x===b))}else if('o' in d){closeCard();click('#call-oni')}else if('s' in d){play.sound=!play.sound;keep();b.setAttribute('aria-pressed',play.sound);b.textContent='소리 '+(play.sound?'켜짐':'꺼짐')}else if('v' in d)location.href='../../village/'}};
function light(){const p=world.querySelector('.st-pic');if(p)p.src=A(ROOMS[room].pic());world.querySelectorAll('.st-leaf').forEach(l=>l.style.backgroundImage='url("'+A(ROOMS[room].pic())+'")');stage.dataset.lamp=evening()&&room!=='door'?'off':'on'}
// 화면 짓기
function size(){if(!world)return;const R=ROOMS[room],w=innerWidth,h=innerHeight,tall=phone.matches&&h>w;stage.classList.toggle('tall',tall);
 if(tall&&room==='home'){cam.style.overflowX='hidden';Object.assign(world.style,{left:0,top:0,width:w+'px',height:h*.88+'px'});return}
 const H=tall?h*.88:h,W=Math.max(w,H*R.r),hh=W/R.r;Object.assign(world.style,{width:W+'px',height:hh+'px',left:tall?0:(w-W)/2+'px',top:tall?0:(h-hh)*.55+'px'});cam.style.overflowX=tall?'auto':'hidden';if(tall)cam.scrollLeft=W*R.focus/100-w/2;else cam.scrollLeft=0}
function put(n,x,y,w,h){n.style.left=x+'%';n.style.top=y+'%';n.style.width=w+'%';n.style.height=h+'%'}
function build(){const R=ROOMS[room],tiles=phone.matches&&innerHeight>innerWidth&&room==='home';cam.replaceChildren();world=el('div','st-world st-enter');world.dataset.room=room;cam.append(world);tvOn=-1;timers.forEach(clearTimeout);timers=[];
 const life=el('div','st-life');
 if(!tiles){const p=el('img','st-pic');p.alt='';if(R.flip)p.style.transform='scaleX(-1)';world.append(p);
  if(room==='door'){const i=el('div','st-inside'),l=el('div','st-leaf');put(i,43.4,32.6,13.8,41);put(l,43.4,32.6,13.8,41);i.style.backgroundImage='url("'+A('living-wide.webp')+'")';l.style.backgroundSize=100/13.8*100+'% '+100/41*100+'%';l.style.backgroundPosition=43.4/(100-13.8)*100+'% '+32.6/(100-41)*100+'%';world.append(i,l)}
  if(room==='living'){const t=el('div','st-tv','<img alt="">');put(t,47.5,27.9,20.8,21.6);t.firstChild.src=A(CH[0][1]);world.append(t)}
  world.append(el('div','st-dim'),life);
  const mood=pick(['petal','sun','mist'],6);for(const [k,x,y,z,d] of [...R.life,...(room==='door'?mood==='petal'?[20,44,66,88].map((x,i)=>['petal',x,'',.9+i*.1,-i*3.1]):mood==='mist'?[['mist']]:[['sun'],['petal',70]]:[])]){const i=el('i','st-'+k);if(x!=null)i.style.left=x+'%';if(y)i.style.top=y+'%';if(z)i.style.scale='';if(z&&k==='glow')i.style.width=17*z+'cqw';if(d)i.style.animationDelay=d+'s';life.append(i)}
 }
 let row=0;for(const [name,x,y,w,h,f,o={}] of R.things){if(tiles&&!o.tile)continue;const b=el('button','st-hit'+(o.main?' main':''));b.type='button';b.setAttribute('aria-label',name);
  if(tiles){const [tx,ty,tw,th]=o.tile;b.classList.add('st-room');put(b,0,row*100/3,100,100/3);b.style.cssText+=`;border-radius:0;background-image:url("${A(R.pic())}");background-size:${1e4/tw}% ${1e4/th}%;background-position:${tx/(100-tw)*100}% ${ty/(100-th)*100}%;--tag:${row===2?'34%':'calc(100% - 52px)'}`;const g=el('i','st-glow');g.style.cssText=`position:absolute;pointer-events:none;width:46cqw;left:${[24,50,38][row]}%;top:36%`;b.append(g);b.onclick=()=>{world.style.setProperty('--ox','50%');walk(50,(row2(b)+.5)*33.3,{거실:'living',식탁:'table',서재:'study'}[name])};row++}
  else{put(b,x,y,w,h);if(o.img){const i=el('img','st-thing');i.src=A(o.img);i.alt='';b.append(i)}else if(o.book)b.append(el('span','st-book'));else if(!o.main)b.classList.add('bare');b.onclick=()=>{if(!busy)f(b)};if(o.side)b.style.setProperty('--side',o.side);if(o.tag)b.style.setProperty('--tag',o.tag)}
  b.append(el('span','st-tag',name));world.append(b)}
 if(!tiles){light();blooms();hide()}else stage.dataset.lamp='on';
 size();{const w=world;setTimeout(()=>w.classList.remove('st-enter'),1100)};
 const [t,h]=R.back,bk=$('.st-back');bk.innerHTML='<small>‹ '+t+'</small>'+R.name;bk.setAttribute('aria-label',t+'(으)로 돌아가기');bk.onclick=()=>{closeCard();h[0]==='#'?go(h.slice(1)):location.href=h};
 say(R.say());wave()}
const row2=b=>[...world.querySelectorAll('.st-room')].indexOf(b);
function sync(){const h=location.hash.slice(1),k=h.split('/')[0],on=Object.hasOwn(ROOMS,k),sub=on&&h!==k;document.body.classList.toggle('st-on',on);document.body.classList.toggle('st-sub',sub&&h!=='door/mail');stage.hidden=!on;card.hidden=true;card.onclick=null;if(!on){room='';cam.replaceChildren();world=null;fade.classList.remove('on');return}if(k!==room){room=k;build();if(k==='living')MyonLiving.list('plan').then(l=>{plans=l;if(room==='living'&&l.length)say(livingSay())}).catch(()=>{})}else if(!sub)say(ROOMS[k].say());if(sub)view.scrollTop=0}
addEventListener('hashchange',sync);let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(room)build()},200)});
addEventListener('keydown',e=>{if(e.key!=='Escape'||stage.hidden||document.querySelector('dialog[open]'))return;if(!card.hidden)closeCard();else if(document.body.classList.contains('st-sub'))go(room)});
sync();
})();
