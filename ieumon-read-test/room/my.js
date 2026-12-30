/* 유리방 "나만의 방". 지점장실 옆 유리방과 그 안쪽(나만의 작업장, 마이온 마을로 가는 문)은 이 파일과 room/my.css에서만 고친다.
   - 대표님 계정이 확인된 화면에서만 만든다. 그 판단은 myon-door.js가 하고 paint(on)으로 알려 준다
   - 문은 myon-door.js의 안내 창을, 작업장은 private-room.js의 창과 저장을 그대로 쓴다. 새 저장소는 만들지 않는다
   - 개인 기록은 안쪽 방에 들어왔을 때만 읽고, 나가거나 로그아웃하면 화면과 기억에서 지운다 */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),L=window.IELINK,PRACTICE=!L,BG='img/boss-glass-bg.webp',KEY='ieumon-private-design';
const KINDS=[['plan','업무계획','오늘 집중할 일과 다음 행동을 적어 두세요.'],['memo','아이디어·메모','떠오른 생각을 자유롭게 적어 두세요.'],['reference','참고자료','필요한 자료의 제목과 링크를 모아 두세요.']];
let on=false,inside=false,want=0,rows=null,note='',turn=0,watch=0;
const press=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;document.body.append(b);b.click();b.remove()};
const forget=()=>{turn++;rows=null;note='';clearInterval(watch)};
function fill(){const r=$('.my-room');if(!r)return;$('.my-note',r).textContent=note;
 for(const [k,,hint] of KINDS){const p=$('[data-kind='+k+'] p',r),t=String(rows?.find(x=>x.kind===k)?.body||'').trim().slice(0,400);p.textContent=t||(rows?hint:'');p.classList.toggle('no',!t)}}
/* 읽기만 한다. 고치고 저장하는 일은 기존 작업장 창이 맡는다 */
async function load(){const me=++turn;note='기록을 가져오는 중이에요';fill();
 try{let d;if(PRACTICE){try{d=JSON.parse(sessionStorage.getItem(KEY))||[]}catch{d=[]}}else d=await L.privateRoomCall('list');
  if(me!==turn||!inside)return;if(!Array.isArray(d))throw 0;rows=d;note=PRACTICE?'연습 화면이라 이 창에만 남아요':'대표님만 볼 수 있어요'}
 catch{if(me!==turn||!inside)return;rows=null;note='기록을 읽지 못했어요. 카드를 누르면 다시 읽어요'}fill()}
/* 작업장 창이 열리면 누른 칸으로 가고, 닫히면 카드를 새로 읽는다 */
function follow(kind){clearInterval(watch);let seen=false,went=false,n=0;watch=setInterval(()=>{const d=$('#ie-private-room');
 if(d){seen=true;const t=kind&&$('[data-ip-kind="'+kind+'"]',d);if(t&&!went&&!t.disabled){went=true;t.focus();t.scrollIntoView({block:'center'})}}
 else if(seen||++n>15){clearInterval(watch);if(seen&&inside)void load()}},200)}
const html=()=>`<section class="my-room" aria-label="나만의 방"><div class="my-scene"><img src="img/private-room-live-bg.webp" width="2103" height="748" alt="바다가 보이는 나만의 방"><button type="button" class="my-desk" data-a="privateRoom" aria-label="나만의 작업장 열기"><b>나만의 작업장</b></button><button type="button" class="my-door" data-my="gate" aria-label="마이온 마을로 가는 문"><i class="my-art" aria-hidden="true"></i><b>마이온 마을</b></button></div><div class="my-work"><header><h2>나만의 작업장</h2><span class="my-note" role="status"></span></header><div class="my-cards">${KINDS.map(([k,t])=>`<button type="button" data-a="privateRoom" data-kind="${k}"><b>${t}</b><p></p></button>`).join('')}</div></div></section>`;
function head(){const b=$('#win #back'),h=$('#win .wb h1');if(!b||!h)return;
 if(inside){if(!b.dataset.my){b.dataset.my='back';b.dataset.was=b.textContent;h.dataset.was=h.textContent}if(b.textContent!=='‹ 지점장실')b.textContent='‹ 지점장실';if(h.textContent!=='나만의 방')h.textContent='나만의 방'}
 else if(b.dataset.my){b.textContent=b.dataset.was;h.textContent=h.dataset.was;delete b.dataset.my;delete b.dataset.was;delete h.dataset.was}}
function names(){for(const b of document.querySelectorAll('.iehome-nav [data-a=privateRoom]')){const n=on?'나만의 방':'나만의 작업장',t=$('.ie-nav-text',b);if(t&&t.textContent!==n){t.textContent=n;b.title=n;b.setAttribute('aria-label',n)}}}
function enter(){const g=$('#win .ie8-boss-grid');if(!on||!g||inside)return;inside=true;want=0;paint(on);$('#win .body').scrollTop=0;$('#win #back')?.focus({preventScroll:true});void load()}
function leave(){if(!inside)return;inside=false;forget();paint(on);$('.my-enter')?.focus({preventScroll:true})}
function paint(v){on=v;names();const g=$('#win .ie8-boss-grid');
 if(!g){if(inside){inside=false;forget()}return true}
 const art=$('.ie8-boss-art',g),bg=$('.ie8-boss-bg',art);
 if(!on){inside=false;want=0;forget();$('.my-room')?.remove();$('.my-enter',g)?.remove();if(art.classList.contains('my-glass')){art.classList.remove('my-glass');bg.src=bg.dataset.was}g.classList.remove('my-on');g.hidden=false;head();return true}
 if(!$('.my-enter',art)){g.classList.add('my-on');art.classList.add('my-glass');bg.dataset.was=bg.getAttribute('src');bg.src=BG;art.insertAdjacentHTML('beforeend','<button type="button" class="my-enter" data-my="enter" aria-label="유리방, 나만의 방으로 들어가기"></button>')}
 if(want&&Date.now()<want){enter();return true}
 if(g.hidden!==inside)g.hidden=inside;
 const r=$('.my-room');if(inside&&!r){g.insertAdjacentHTML('beforebegin',html());fill()}else if(!inside&&r)r.remove();
 head();return true}
/* 방 바깥의 "나만의 방" 메뉴는 안쪽 방으로, 방 안의 카드와 책상은 기존 작업장 창으로 이어진다 */
addEventListener('click',e=>{if(!on)return;const t=e.target.closest?.('[data-a=privateRoom],[data-my=enter],[data-my=back]');if(!t)return;
 if(t.closest('.my-room')){follow(t.dataset.kind);return}
 e.preventDefault();e.stopImmediatePropagation();
 if(t.dataset.my==='back')return leave();
 if(inside)return;
 if($('#win .ie8-boss-grid')&&!document.body.classList.contains('engo'))return enter();
 want=Date.now()+4000;press('room:boss')},true);
addEventListener('keydown',e=>{if(e.key!=='Escape'||!inside||$('dialog[open]')||document.body.classList.contains('engo')||$('#sheet')?.hidden===false)return;e.preventDefault();e.stopImmediatePropagation();leave()},true);
addEventListener('ielink-out',()=>paint(false));addEventListener('pagehide',forget);
(window.IEROOM=window.IEROOM||{}).my=Object.freeze({paint});
})();
