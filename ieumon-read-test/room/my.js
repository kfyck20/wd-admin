/* 유리방 "나만의 방". 지점장실 옆 유리방과 그 안쪽은 이 파일과 room/my.css에서만 고친다.
   - 온이에게 무슨 말이든 하는 방이다(대표님 2026-12-30). 퇴근은 유리문으로 하고, 나가면 대문 없이 해안마을 사옥 앞이다
   - 대표님 계정이 확인된 화면에서만 만든다. 그 판단은 myon-door.js가 하고 paint(on)으로 알려 준다
   - 이야기는 이미 있는 개인 메모(memo) 끝에 날짜와 함께 이어 적는다. 새 저장소는 만들지 않는다. 온이의 대답은 정해 둔 말뿐이다
   - 계획, 메모, 자료는 private-room.js의 창을, 퇴근은 app.js의 기존 퇴근(leave)을 그대로 쓴다
   - 기록은 안쪽 방에 들어왔을 때만 읽고, 나가거나 로그아웃하면 화면과 기억에서 지운다 */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),L=window.IELINK,PRACTICE=!L,BG='img/boss-glass-bg.webp?v=2',KEY='ieumon-private-design',MAX=8000;
const VILLAGE='/myon-test/village/',ART='img/my-room/',LISTEN='img/oni-motion/rest.webp';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),two=n=>String(n).padStart(2,'0');
/* 창밖은 마이온 마을과 같은 기준(서울 시각 6시, 17시, 20시)으로 바뀐다 */
const hour=()=>new Date().getHours(),sky=()=>{const h=(new Date().getUTCHours()+9)%24;return h<6||h>=20?'night':h>=17?'evening':'day'};
const BYE=/^(온이야[\s,.!~]*)?(나\s*)?(이제\s*)?(그만\s*)?퇴근(하자|할래|할게)[\s.!~]*$/; // 이 말만 적으면 퇴근 확인 창을 연다
let on=false,inside=false,want=0,rows=null,say='ask',text='',heard=null,note='',bad=false,busy=false,turn=0,watch=0,walking=false,nodded=0,nodding=0;
const press=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;document.body.append(b);b.click();b.remove()};
const forget=()=>{turn++;rows=null;heard=null;say='ask';note='';bad=false;clearInterval(watch)};

/* ---------- 기록: 이미 있는 개인 메모 한 칸 ---------- */
const MARK=/(?:^|\n)— 이야기 (\d{4}\.\d{1,2}\.\d{1,2} \d{2}:\d{2})\n/;
const local=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||[]}catch{return []}};
async function call(a,d){if(!PRACTICE)return L.privateRoomCall(a,d);const l=local();if(a==='list')return l;const r={kind:d.kind,body:d.body,updated_at:new Date().toISOString()};sessionStorage.setItem(KEY,JSON.stringify([...l.filter(x=>x.kind!==d.kind),r]));return r}
const list=async()=>{const d=await call('list');if(!Array.isArray(d))throw Error('기록을 확인하지 못했어요.');return d};
const memo=l=>l?.find(x=>x.kind==='memo');
const stories=()=>{const p=String(memo(rows)?.body||'').split(MARK),o=[];for(let i=1;i<p.length;i+=2)o.push([p[i],p[i+1].trim()]);return o.reverse()};
const when=s=>{const m=/^(\d+)\.(\d+)\.(\d+) (\d+):(\d+)$/.exec(s);if(!m)return s;const h=+m[4];return `${+m[1]===new Date().getFullYear()?'':m[1]+'년 '}${+m[2]}월 ${+m[3]}일 ${h<6?'새벽':h<12?'아침':h<17?'낮':h<21?'저녁':'밤'} ${h%12||12}:${m[5]}`};
async function load(){const me=++turn;tip('기록을 가져오는 중이에요');
 try{const d=await list();if(me!==turn||!inside)return;rows=d;tip('')}
 catch{if(me!==turn||!inside)return;rows=null;tip('지난 기록을 읽지 못했어요. 이야기는 적으실 수 있어요.',true)}
 if(say==='past')paper()}
/* 끝에 이어 적고, 서버에서 다시 읽어 맞는지 본다. 다른 화면에서 메모를 고쳤으면 한 번만 새로 읽어 다시 적는다 */
async function put(t){const d=new Date(),at=`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()} ${two(d.getHours())}:${two(d.getMinutes())}`;
 for(let k=0;;k++){const old=memo(await list()),b=String(old?.body||'').trimEnd(),body=(b?b+'\n\n':'')+'— 이야기 '+at+'\n'+t;
  if(body.length>MAX)throw Error('메모 칸이 가득 찼어요. 계획·메모·자료에서 메모를 덜어 주세요.');
  try{await call('save',{kind:'memo',body,expected:old?.updated_at||null})}catch(e){if(!k&&/다른 화면/.test(e?.message||''))continue;throw e}
  const l=await list();if(memo(l)?.body!==body)throw Error('저장됐는지 확인하지 못했어요. 지난 이야기를 먼저 봐 주세요.');return [l,[at,t]]}}
/* 맡기기. 저장하지 못하면 적으신 글은 그대로 두고 까닭을 말한다. 돌려주는 값은 app.js의 퇴근 저장이 쓴다 */
async function tell(){const t=text.trim();if(busy)return '저장하는 중입니다';if(!t){$('.my-paper textarea')?.focus();return 0}
 busy=true;const me=++turn;lock();tip('온이가 담고 있어요');
 try{const [l,s]=await put(t);if(text.trim()===t)text='';if(me===turn){if(inside){rows=l;heard=s;say='heard';nod(true)}note='';bad=false}return 1}
 catch(e){const m=e?.message||'저장하지 못했어요. 글은 그대로 있어요.';if(me===turn){note=m;bad=true}return m.replace(/\.$/,'')}
 finally{busy=false;if(inside)paper()}}
const lock=()=>{for(const e of document.querySelectorAll('.my-paper textarea,.my-tell'))e.disabled=busy};
function tip(t,x=false){note=t;bad=x;const e=$('.my-note');if(!e)return;e.textContent=t||(PRACTICE?'연습 화면이라 이 창에만 남아요':matchMedia('(pointer:coarse)').matches?'자판의 마이크를 누르면 말로도 적혀요':'대표님만 볼 수 있어요');e.classList.toggle('bad',x);e.classList.toggle('usual',!t);fit()}

/* ---------- 방 그림(노아 04차). 1800×1200 한 장 위에 창밖, 방, 온이를 같은 비율로 겹친다. 방은 한 번에 한 장만 보인다 ---------- */
const img=(c,f)=>`<img class="${c}" src="${f}" alt="" draggable="false">`;
const html=()=>`<section class="my-room" aria-label="나만의 방"><div class="my-in"><button type="button" class="my-back" data-my="back">‹ 지점장실</button><div class="my-scene">${img('view',ART+'view-'+sky()+'.webp')}${img('shut',ART+'room-closed.webp')}${img('open',ART+'room-open.webp')}<button type="button" class="my-glassdoor" data-my="door" aria-pressed="false" aria-label="유리문 열고 닫기"></button>${img('oni listen',LISTEN)}${img('oni nod',ART+'oni-nod.webp')}<button type="button" class="my-out" data-my="out">퇴근하기</button></div><div class="my-paper"></div></div></section>`;
/* 창밖이 먼저 오고 방이 나타난다. 그림을 못 받아도 글은 적을 수 있다 */
function scene(){const r=$('.my-scene');if(!r)return;Promise.all(['.view','.shut'].map(c=>$(c,r).decode().catch(()=>{}))).then(()=>r.classList.add('on'))}
function door(open){const r=$('.my-scene');if(!r)return;const v=open??!r.classList.contains('opened');r.classList.toggle('opened',v);$('.my-glassdoor',r).setAttribute('aria-pressed',v)}
function light(){const v=$('.my-scene .view'),f=ART+'view-'+sky()+'.webp';if(v&&v.getAttribute('src')!==f)v.src=f}
/* 온이는 앉아서 듣다가, 말이 한 문장 끝나면 가끔 한 번 고개를 끄덕인다 */
function nod(now){if(!now&&Date.now()-nodded<9000||matchMedia('(prefers-reduced-motion:reduce)').matches)return;nodded=Date.now();const r=$('.my-scene');r?.classList.add('nodding');clearTimeout(nodding);nodding=setTimeout(()=>$('.my-scene')?.classList.remove('nodding'),1000)}
/* 휴대폰: 자판이 올라오면 남은 자리에 방을 맞추고, 적는 칸은 글만큼만 늘린다. 값은 room/my.css의 휴대폰 부분에서만 쓴다 */
function fit(){const r=$('.my-room'),p=$('.my-paper',r||document);if(!r||!p)return;const v=window.visualViewport,h=v&&v.scale<1.05?v.height:innerHeight,t=$('textarea',p),set=(k,n)=>r.style.setProperty(k,Math.round(n)+'px');
 set('--vh',h);set('--vt',v&&v.scale<1.05?v.offsetTop:0);r.classList.toggle('low',h<560);
 if(t){set('--th',0);const n=t.scrollHeight;set('--th',Math.min(n,Math.max(50,Math.min(154,h*.3))));r.classList.toggle('long',n>90)}
 set('--b',p.offsetHeight)}
function paper(){const p=$('.my-paper');if(!p)return;$('.my-room').dataset.say=say==='heard'&&heard?'heard':say==='past'?'past':'ask';
 const foot=(a,b)=>`<div class="my-foot"><button type="button" data-my="${a}">${b} ›</button><button type="button" data-a="privateRoom">계획·메모·자료 ›</button></div>`,li=s=>`<li><time>${esc(when(s[0]))}</time>${esc(s[1])}</li>`;
 if(say==='heard'&&heard)p.innerHTML=`<div class="my-say"><h2 tabindex="-1">잘 들었어요.</h2><p class="s">여기에 그대로 담아 둘게요.</p></div><ul class="my-list" tabindex="0" aria-label="방금 한 이야기">${li(heard)}</ul><textarea class="my-more" maxlength="4000" rows="1" aria-label="온이에게 더 이야기하기" placeholder="더 이야기하기"></textarea><div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell my-more" data-my="tell">맡기기</button><button type="button" class="my-tell my-again" data-my="ask">더 이야기하기</button></div>${foot('past','지난 이야기')}`;
 else if(say==='past'){const l=stories();p.innerHTML=`<h2 tabindex="-1">지난 이야기</h2><p class="s">${rows?l.length?l.length+'개를 담아 두었어요.':'아직 담아 둔 이야기가 없어요.':'기록을 읽지 못했어요.'}</p><ul class="my-list" tabindex="0" aria-label="지난 이야기 목록">${l.map(li).join('')}</ul><div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell" data-my="ask">이야기하기</button></div>${foot('ask','돌아가기')}`}
 else{p.innerHTML=`<div class="my-say"><h2>${hour()>=5&&hour()<12?'오늘은 어떠세요?':'오늘은 어떠셨어요?'}</h2><p class="s">생각, 꿈, 힘든 일, 무슨 말이든 괜찮아요.</p></div><textarea maxlength="4000" rows="1" aria-label="온이에게 이야기하기" placeholder="여기에 편하게 적어 주세요"></textarea><div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell" data-my="tell"><span class="my-w">온이에게 </span>맡기기</button></div>${foot('past','지난 이야기')}`}
 const t=$('textarea',p);if(t){t.value=text;t.addEventListener('input',()=>{text=t.value;fit();if(/[.!?。\n]\s*$/.test(text))nod()})}
 lock();tip(note,bad)}
const turnTo=v=>{say=v;note='';bad=false;paper();(v==='ask'?$('.my-paper textarea'):$('.my-paper h2'))?.focus({preventScroll:innerWidth>820})};

/* 계획·메모·자료 창이 닫히면 기록을 새로 읽는다 */
function follow(){clearInterval(watch);let seen=false,n=0;watch=setInterval(()=>{if($('#ie-private-room'))seen=true;else if(seen||++n>15){clearInterval(watch);if(seen&&inside)void load()}},200)}
function head(){const b=$('#win #back'),h=$('#win .wb h1');if(!b||!h)return;
 if(inside){if(!b.dataset.my){b.dataset.my='back';b.dataset.was=b.textContent;h.dataset.was=h.textContent}if(b.textContent!=='‹ 지점장실')b.textContent='‹ 지점장실';if(h.textContent!=='나만의 방')h.textContent='나만의 방'}
 else if(b.dataset.my){b.textContent=b.dataset.was;h.textContent=h.dataset.was;delete b.dataset.my;delete b.dataset.was;delete h.dataset.was}}
function names(){for(const b of document.querySelectorAll('.iehome-nav [data-a=privateRoom]')){const n=on?'나만의 방':'나만의 작업장',t=$('.ie-nav-text',b);if(t&&t.textContent!==n){t.textContent=n;b.title=n;b.setAttribute('aria-label',n)}}}
function enter(){const g=$('#win .ie8-boss-grid');if(!on||!g||inside)return;inside=true;want=0;paint(on);$('#win .body').scrollTop=0;($('.my-back')?.offsetParent?$('.my-back'):$('#win #back'))?.focus({preventScroll:true});void load()}
function leave(){if(!inside)return;inside=false;forget();paint(on);$('.my-enter')?.focus({preventScroll:true})}
function paint(v){on=v;names();const g=$('#win .ie8-boss-grid');
 if(!g){if(inside){inside=false;forget()}return true}
 const art=$('.ie8-boss-art',g),bg=$('.ie8-boss-bg',art);
 if(!on){inside=false;want=0;forget();$('.my-room')?.remove();$('.my-enter',g)?.remove();if(art.classList.contains('my-glass')){art.classList.remove('my-glass');bg.src=bg.dataset.was}g.classList.remove('my-on');g.hidden=false;head();return true}
 if(!$('.my-enter',art)){g.classList.add('my-on');art.classList.add('my-glass');bg.dataset.was=bg.getAttribute('src');bg.src=BG;art.insertAdjacentHTML('beforeend','<button type="button" class="my-enter" data-my="enter" aria-label="유리방, 나만의 방으로 들어가기"></button>')}
 if(want&&Date.now()<want){enter();return true}
 if(g.hidden!==inside)g.hidden=inside;
 const r=$('.my-room');if(inside&&!r){g.insertAdjacentHTML('beforebegin',html());paper();scene()}else if(!inside&&r)r.remove();else if(r)light();
 head();return true}
const back=()=>{if(!on)return;if(inside)return $('.my-paper textarea')?turnTo('ask'):undefined;if($('#win .ie8-boss-grid')&&!document.body.classList.contains('engo'))return enter();want=Date.now()+4000;press('room:boss')};

/* ---------- 퇴근길. 기존 퇴근이 끝난 뒤에만 나온다. 마을 주소에는 아무것도 덧붙이지 않는다 ---------- */
const tall=()=>matchMedia('(max-aspect-ratio:1/1)').matches,home=()=>ART+'homeward-'+(tall()?'phone':'pc')+'.webp';
function out(){const i=new Image;i.src=home();door(true);press('leave');walking=true}
function bye(){text='';const go=walking;walking=false;forget();if(!go||$('.my-walk'))return;
 const d=document.createElement('dialog');d.className='my-walk';d.dataset.sky=sky();d.setAttribute('aria-labelledby','my-walk-t');
 d.innerHTML=`<picture><source media="(max-aspect-ratio:1/1)" srcset="${ART}homeward-phone.webp"><img src="${ART}homeward-pc.webp" alt=""></picture><div class="c"><h2 id="my-walk-t">오늘도 애쓰셨어요.</h2><p>사옥을 나왔어요. 이제 집으로 가는 길이에요.</p><div class="b"><a href="${VILLAGE}" rel="noreferrer">해안마을로 걸어가기</a><button type="button">여기서 마치기</button></div></div>`;
 $('img',d).onerror=()=>$('picture',d)?.remove();$('.b button',d).onclick=()=>d.close();d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()}

/* 방 바깥의 "나만의 방" 메뉴는 안쪽 방으로, 방 안의 계획·메모·자료는 기존 작업장 창으로 이어진다 */
addEventListener('click',e=>{if(e.target.closest?.('[data-a=leave],[data-a=shut],[data-a=byego]')){if(walking)door(false);walking=false}
 if(!on)return;const t=e.target.closest?.('[data-a=privateRoom],[data-my]');if(!t)return;const m=t.dataset.my;
 if(t.closest('.my-room')&&!m){follow();return}
 if(!['enter','back','out','door','tell','ask','past'].includes(m)&&t.dataset.a!=='privateRoom')return;
 e.preventDefault();e.stopImmediatePropagation();
 if(m==='back')return leave();if(m==='out')return out();if(m==='door')return door();if(m==='tell'&&BYE.test(text.trim())){text='';paper();return out()}if(m==='tell')return void tell().then(v=>{if(v===1&&inside)$('.my-paper h2')?.focus({preventScroll:true})});if(m==='ask'||m==='past')return turnTo(m);
 if(!inside)back()},true);
addEventListener('keydown',e=>{if(e.key!=='Escape'||!inside||$('dialog[open]')||document.body.classList.contains('engo')||$('#sheet')?.hidden===false)return;e.preventDefault();e.stopImmediatePropagation();leave()},true);
window.visualViewport?.addEventListener('resize',fit);window.visualViewport?.addEventListener('scroll',fit);addEventListener('resize',fit);
addEventListener('ielink-out',()=>{text='';paint(false)});addEventListener('pagehide',()=>{text='';forget()});
(window.IEROOM=window.IEROOM||{}).my=Object.freeze({paint,back,bye,draft:()=>on&&text.trim()?{t:text,save:tell}:null});
})();
