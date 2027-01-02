/* 유리방 "나만의 방". 지점장실 옆 유리방과 그 안쪽은 이 파일과 room/my.css에서만 고친다.
   - 대표님의 아이디어 작업공간이다(대표님 2026-12-31). 가운데가 아이디어 책상이고, 온이는 옆에서 오늘 하루를 보고한다
   - 보고는 오늘 날짜로 남은 기록만 말한다(work.js의 myDay). 어느 방에 들어가셨는지는 저장하지 않으므로 말하지 않는다
   - 퇴근은 유리문으로 하고, 나가면 대문 없이 해안마을 사옥 앞이다
   - 대표님 계정이 확인된 화면에서만 만든다. 그 판단은 myon-door.js가 하고 paint(on)으로 알려 준다
   - 아이디어는 이미 있는 개인 메모(memo) 끝에 날짜와 함께 이어 적는다. 새 저장소는 만들지 않는다. 전에 적으신 이야기도 같은 자리에서 보인다
   - 계획, 메모, 자료는 private-room.js의 창을, 퇴근은 app.js의 기존 퇴근(leave)을 그대로 쓴다
   - 기록은 안쪽 방에 들어왔을 때만 읽고, 나가거나 로그아웃하면 화면과 기억에서 지운다 */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),L=window.IELINK,PRACTICE=!L,BG='img/boss-glass-bg.webp?v=3',KEY='ieumon-private-design',MAX=8000;
const VILLAGE='https://admin.wdwave.kr/myon-test/village/',ART='img/my-room/',LISTEN='img/oni-motion/rest.webp';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),two=n=>String(n).padStart(2,'0');
/* 창밖은 마이온 마을과 같은 기준(서울 시각 6시, 17시, 20시)으로 바뀐다 */
const hour=()=>new Date().getHours(),sky=()=>{const h=(new Date().getUTCHours()+9)%24;return h<6||h>=20?'night':h>=17?'evening':'day'};
const BYE=/^(온이야[\s,.!~]*)?(나\s*)?(이제\s*)?(그만\s*)?퇴근(하자|할래|할게)[\s.!~]*$/; // 이 말만 적으면 퇴근 확인 창을 연다
addEventListener('input',e=>{if(e.target.id==='my-last')text=e.target.value});
let on=false,inside=false,want=0,rows=null,say='ask',text='',day='',note='',bad=false,busy=false,turn=0,watch=0,walking=false,nodded=0,nodding=0,way='',wayErr='';
const press=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;document.body.append(b);b.click();b.remove()};
const forget=()=>{turn++;way='';wayErr='';rows=null;day='';say='ask';note='';bad=false;clearInterval(watch)};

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
 catch{if(me!==turn||!inside)return;rows=null;tip('지난 기록을 읽지 못했어요. 새 글은 적으실 수 있어요.',true)}
 paper(1)}
/* 끝에 이어 적고, 서버에서 다시 읽어 맞는지 본다. 다른 화면에서 메모를 고쳤으면 한 번만 새로 읽어 다시 적는다 */
async function put(t){const d=new Date(),at=`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()} ${two(d.getHours())}:${two(d.getMinutes())}`;
 for(let k=0;;k++){const old=memo(await list()),b=String(old?.body||'').trimEnd(),body=(b?b+'\n\n':'')+'— 이야기 '+at+'\n'+t;
  if(body.length>MAX)throw Error('메모 칸이 가득 찼어요. 계획·메모·자료에서 메모를 덜어 주세요.');
  try{await call('save',{kind:'memo',body,expected:old?.updated_at||null})}catch(e){if(!k&&/다른 화면/.test(e?.message||''))continue;throw e}
  const l=await list();if(memo(l)?.body!==body)throw Error('저장됐는지 확인하지 못했어요. 모두 보기에서 먼저 봐 주세요.');return [l,[at,t]]}}
/* 맡기기. 저장하지 못하면 적으신 글은 그대로 두고 까닭을 말한다. 돌려주는 값은 app.js의 퇴근 저장이 쓴다 */
async function tell(){const t=text.trim();if(busy)return '저장하는 중입니다';if(!t){$('.my-paper textarea')?.focus();return 0}
 busy=true;const me=++turn;lock();tip('붙이고 있어요');
 try{const [l]=await put(t);if(text.trim()===t)text='';if(me===turn){note='';bad=false;if(inside){rows=l;nod(true);note='책상에 붙였어요'}}return 1}
 catch(e){const m=e?.message||'저장하지 못했어요. 글은 그대로 있어요.';if(me===turn){note=m;bad=true}return m.replace(/\.$/,'')}
 finally{busy=false;if(inside)paper(1)}}
const lock=()=>{for(const e of document.querySelectorAll('.my-paper textarea,.my-tell'))e.disabled=busy};
function tip(t,x=false){note=t;bad=x;const e=$('.my-note');if(!e)return;e.textContent=t||(PRACTICE?'연습 화면이라 이 창에만 남아요':matchMedia('(pointer:coarse)').matches?'자판의 마이크를 누르면 말로도 적혀요':'');e.classList.toggle('bad',x);e.classList.toggle('usual',!t);fit()}

/* ---------- 방 그림(노아 04차). 1800×1200 한 장 위에 창밖, 방, 온이를 같은 비율로 겹친다. 방은 한 번에 한 장만 보인다 ---------- */
const img=(c,f)=>`<img class="${c}" src="${f}" alt="" draggable="false">`;
const html=()=>`<section class="my-room" aria-label="나만의 방"><div class="my-in"><button type="button" class="my-back" data-my="back">‹ 지점장실</button><div class="my-scene">${img('view',ART+'view-'+sky()+'.webp')}${img('shut',ART+'room-closed.webp')}${img('open',ART+'room-open.webp')}<button type="button" class="my-glassdoor" data-my="door" aria-pressed="false" aria-label="뒷길로 나가는 유리문"><span class="my-sign bk" aria-hidden="true">뒷길</span></button>${img('oni listen',LISTEN)}${img('oni nod',ART+'oni-nod.webp')}<span class="my-sign in" aria-hidden="true">나만의 방</span></div><div class="my-way" role="dialog" aria-label="뒷길" hidden></div><section class="my-rep" aria-label="온이의 하루 보고"></section><div class="my-paper"></div></div></section>`;
/* 창밖이 먼저 오고 방이 나타난다. 그림을 못 받아도 글은 적을 수 있다 */
function scene(){const r=$('.my-scene');if(!r)return;Promise.all(['.view','.shut'].map(c=>$(c,r).decode().catch(()=>{}))).then(()=>r.classList.add('on'))}
function door(open){const r=$('.my-scene');if(!r)return;const v=open??!r.classList.contains('opened');r.classList.toggle('opened',v);$('.my-glassdoor',r).setAttribute('aria-pressed',v)}
function light(){const v=$('.my-scene .view'),f=ART+'view-'+sky()+'.webp';if(v&&v.getAttribute('src')!==f)v.src=f}
/* 온이는 앉아서 듣다가, 말이 한 문장 끝나면 가끔 한 번 고개를 끄덕인다 */
function nod(now){if(!now&&Date.now()-nodded<9000||matchMedia('(prefers-reduced-motion:reduce)').matches)return;nodded=Date.now();const r=$('.my-scene');r?.classList.add('nodding');clearTimeout(nodding);nodding=setTimeout(()=>$('.my-scene')?.classList.remove('nodding'),1000)}
/* 휴대폰: 자판이 올라오면 남은 자리에 방을 맞추고, 적는 칸은 글만큼만 늘린다. 값은 room/my.css의 휴대폰 부분에서만 쓴다 */
function fit(){const r=$('.my-room'),p=$('.my-paper',r||document);if(!r||!p)return;const v=window.visualViewport,h=v&&v.scale<1.05?v.height:innerHeight,t=$('textarea',p),set=(k,n)=>r.style.setProperty(k,Math.round(n)+'px');
 set('--vh',h);set('--vt',v&&v.scale<1.05?v.offsetTop:0);r.classList.toggle('low',h<560);r.classList.toggle('mid',h<760);
 if(t){set('--th',0);t.style.overflow='hidden';const n=t.scrollHeight;t.style.overflow='';set('--th',Math.min(n,Math.max(50,Math.min(154,h*.3))))}
 set('--b',p.offsetHeight);const q=$('.my-rep',r);if(q?.offsetHeight)set('--r',q.offsetHeight)}
/* ---------- 온이의 하루 보고. 줄을 누르면 그 업무로 간다. 고객이 여러 분이면 줄 아래에 이름을 편다 ---------- */
const data=()=>{try{return window.IEROOM.day?.()||null}catch(e){console.error(e);return null}};
function told(d){if(!d)return {h:'오늘 하루를 정리하고 있어요',s:'자료를 다 읽으면 말씀드릴게요.',li:''};
 const h=hour(),n=d.n,b=x=>`<span>${esc(x.k)}</span><b>${esc(x.t)}</b><i aria-hidden="true">›</i>`,part=d.part?'<li class="my-part">읽지 못한 자료가 있어서 빠진 일이 있을 수 있어요.</li>':d.goo?'':'<li class="my-part g">구글 할 일은 읽지 못해 빼고 말씀드려요.</li>';
 return {h:!d.done?'오늘 남기신 기록은 아직 없어요':h>=17||h<5?'대표님, 오늘 하루 이랬어요':'대표님, 여기까지 하셨어요',
  s:d.done?d.rooms.join('과 ')+'에 남은 기록이에요.':d.rows.length?'챙기실 일만 말씀드릴게요.':'일을 남기시면 여기서 말씀드릴게요.',
  m:[n.say&&`상담 기록 ${n.say}분`,n.rq&&`설계 요청 ${n.rq}곳`,n.left&&`남은 일 ${n.left}건`].filter(Boolean).map((x,i,a)=>`<span>${x}${i<a.length-1?',':''}</span>`).join(' '),any:d.rows.length>0,
  li:d.rows.map(x=>{const w=x.w||[],go=x.go||w.length===1&&w[0][1];return go?`<li><button type="button" data-a="${esc(go)}">${b(x)}</button></li>`:`<li><details><summary>${b(x)}</summary><div>${w.map(y=>`<button type="button" data-a="${esc(y[1])}">${esc(y[0])}</button>`).join('')}</div></details></li>`}).join('')+part}}
/* 달라진 것이 있을 때만 다시 그린다. 펼쳐 둔 줄이 닫히지 않게 한다 */
function report(){const p=$('.my-rep');if(!p)return;const t=told(data()),h=`<h2>${t.h}</h2><p class="s">${t.s}</p>${t.m?`<p class="m">${t.m}</p>`:''}${t.li?`<ul class="my-day">${t.li}</ul>`:''}${t.any?'<button type="button" class="my-hear" data-my="rep">자세히 듣기 ›</button>':''}`;
 if(h===day)return;day=h;p.innerHTML=h;const l=$('.my-paper .my-day');if(l)l.innerHTML=t.li;fit()}
/* ---------- 아이디어 책상 ---------- */
function paper(keep){const p=$('.my-paper');if(!p)return;const had=keep&&document.activeElement===$('textarea',p);$('.my-room').dataset.say=say;report();
 const l=stories(),none=rows?'':'<p class="my-none">기록을 읽지 못했어요.</p>',li=s=>`<li><time>${esc(when(s[0]))}</time>${esc(s[1])}</li>`,act=(c,m,t)=>`<div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell${c}" data-my="${m}">${t}</button></div>`;
 const cash=window.IEROOM.cash,tabs=cash?`<div class="ca-tabs" role="group" aria-label="무엇을 적을까요">${[['ask','아이디어'],['cash','장부']].map(([v,t])=>`<button type="button" data-my="${v}" aria-pressed="${say===v}"${say===v?' class="on"':''}>${t}</button>`).join('')}</div>`:'';
 if(say==='cash'&&cash)p.innerHTML=`${tabs}<h2 class="ca-hid" tabindex="-1">장부</h2>${cash.desk()}`;
 else if(say==='rep')p.innerHTML=`<h2 tabindex="-1">온이의 하루 보고</h2><p class="s">기록에 있는 일만 말씀드려요.</p><ul class="my-day">${told(data()).li}</ul>${act('','ask','아이디어 책상으로')}`;
 else if(say==='past')p.innerHTML=`<h2 tabindex="-1">모아 둔 생각</h2><p class="s">${rows?l.length?l.length+'개를 담아 두었어요.':'아직 담아 둔 글이 없어요.':'기록을 읽지 못했어요.'}</p><ul class="my-list" tabindex="0" aria-label="모아 둔 생각">${l.map(li).join('')}</ul>${act('','ask','책상으로')}<div class="my-foot"><button type="button" data-a="privateRoom">계획·메모·자료 ›</button></div>`;
 else p.innerHTML=`${tabs}<h2${cash?' class="ca-hid" tabindex="-1"':''}>아이디어 책상</h2><p class="s">떠오른 생각을 적어 두세요.<span> 대표님만 볼 수 있어요.</span></p><div class="my-w"><textarea maxlength="4000" rows="1" aria-label="새 아이디어" placeholder="새 아이디어를 적어 주세요"></textarea><button type="button" class="my-tell" data-my="tell">붙이기</button></div><span class="my-note" role="status"></span>${l.length?`<div class="my-pins">${l.slice(0,4).map(s=>`<button type="button" class="my-pin" data-my="past"><time>${esc(when(s[0]))}</time><span>${esc(s[1])}</span></button>`).join('')}</div>`:none||'<p class="my-none">첫 생각을 적어 주세요. 적으신 글은 여기에 붙어요.</p>'}<div class="my-foot"><button type="button" data-my="past">모두 보기${l.length?' '+l.length:''} ›</button><button type="button" data-a="privateRoom">계획·메모·자료 ›</button></div>`;
 const t=$('textarea',p);if(t){t.value=text;t.addEventListener('input',()=>{text=t.value;if(note&&!bad)note='';fit();if(/[.!?。\n]\s*$/.test(text))nod()});if(had)t.focus({preventScroll:true})}
 lock();tip(note,bad)}
const turnTo=v=>{say=v;note='';bad=false;paper();((v==='ask'||v==='cash')&&innerWidth>820?$('.my-paper textarea,.my-paper .ca-in'):$('.my-paper h2'))?.focus({preventScroll:true})};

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
 if(!$('.my-enter',art)){g.classList.add('my-on');art.classList.add('my-glass');bg.dataset.was=bg.getAttribute('src');bg.src=BG;art.insertAdjacentHTML('beforeend','<button type="button" class="my-enter" data-my="enter" aria-label="유리방, 나만의 방으로 들어가기"><span class="my-sign" aria-hidden="true">나만의 방</span></button>')}
 if(want&&Date.now()<want){enter();return true}
 if(g.hidden!==inside)g.hidden=inside;
 const r=$('.my-room');if(inside&&!r){g.insertAdjacentHTML('beforebegin',html());paper();scene()}else if(!inside&&r)r.remove();else if(r){light();report()}
 head();return true}
const back=()=>{if(!on)return;if(inside)return $('.my-paper textarea')?turnTo('ask'):undefined;if($('#win .ie8-boss-grid')&&!document.body.classList.contains('engo'))return enter();want=Date.now()+4000;press('room:boss')};

/* ---------- 퇴근길. 기존 퇴근이 끝난 뒤에만 나온다. 마을 주소에는 아무것도 덧붙이지 않는다 ---------- */
const tall=()=>matchMedia('(max-aspect-ratio:1/1)').matches,home=()=>ART+'homeward-'+(tall()?'phone':'pc')+'.webp';
/* 뒷길: 유리문을 누르면 마이온에 다녀올지, 오늘 퇴근할지 고른다. 퇴근 전에는 오늘 한 일과 내일 첫 일을 기록에서 가져와 한 번 보여 드린다 */
const shutWay=()=>{way='';wayErr='';const w=$('.my-way');if(w){w.hidden=true;w.innerHTML=''}$('.my-in')?.classList.remove('wayon');door(false);$('.my-glassdoor')?.focus({preventScroll:true})};
function goWay(k){const w=$('.my-way');if(!w)return;way=k;door(true);w.hidden=false;$('.my-in').classList.add('wayon');[home(),ART+'view-'+dusk()+'.webp','img/oni8-bye.webp'].forEach(u=>{new Image().src=u});
 if(k==='pick')w.innerHTML='<h2 tabindex="-1">어디로 가실까요?</h2><p>하던 일은 그대로 있어요.</p><button type="button" class="wb" data-my="myon"><b>마이온 다녀오기</b><small>새 창으로 열려요. 업무는 계속이에요</small></button><button type="button" class="wb g" data-my="sum"><b>오늘 퇴근하기</b><small>하루를 정리하고 뒷길로 나가요</small></button><button type="button" class="wx" data-my="stay">그대로 있을게요</button>';
 else{const d=data(),r=d?.rows||[],dn=r.slice(0,d?.done||0),f=k=>r.find(x=>x.k===k),li=(t,v)=>`<div class="wl"><span>${t}</span><p>${v}</p></div>`;
  w.innerHTML=`<h2 tabindex="-1">나가시기 전에 한 번만 볼게요</h2><p>${d?d.part?'읽지 못한 자료가 있어 빠진 일이 있을 수 있어요.':'모두 원래 기록에서 가져왔어요.':'아직 기록을 읽지 못했어요.'}</p>${d?li('오늘 한 일',dn.length?dn.slice(0,3).map(x=>esc(x.t)).join('<br>')+(dn.length>3?`<br>외 ${dn.length-3}가지`:''):'남은 기록이 없어요')+(f('남은 일')?li('남은 일',esc(f('남은 일').t)):'')+li('내일',f('내일')?esc(f('내일').t):'적어 둔 일이 없어요'):''}<label class="wl"><span>이야기</span><textarea id="my-last" rows="2" maxlength="1000" placeholder="남기고 싶은 한 줄 (안 적으셔도 돼요)">${esc(text)}</textarea></label><p class="we" role="alert"${wayErr?'':' hidden'}>${esc(wayErr)}</p><button type="button" class="wb g c" data-my="go"><b>뒷길로 나가기</b></button><button type="button" class="wx" data-my="stay">더 있을게요</button>`}
 $('h2',w).focus({preventScroll:true})}
/* 적으신 한 줄은 저장된 것을 확인한 뒤에 나간다. 저장하지 못한 다른 글이 있으면 원래 퇴근 창이 그대로 여쭌다 */
async function goOut(){const t=$('#my-last');if(busy)return;if(t)text=t.value;if(text.trim()){const b=$('.my-way [data-my=go]');if(b){b.disabled=true;b.innerHTML='<b>이야기를 남기고 있어요</b>'}const v=await tell();if(v!==1){if(inside&&way==='sum'){wayErr=typeof v==='string'?v+'. 글은 그대로 있어요.':'저장하지 못했어요. 글은 그대로 있어요.';goWay('sum')}return}if(!inside)return}
 out();const s=$('#sheet'),b=s&&$('[data-a=bye]',s);if(b&&!$('.drf',s)&&!$('#lvw',s)?.textContent&&!/주민번호/.test(s.textContent))b.click()}
function out(){const i=new Image;i.src=home();door(true);press('leave');walking=true}
/* 대표님이 사옥 앞 길을 걸어 마을 쪽으로 멀어지신다(노아 그림 8장). 자리는 그림 안의 길을 따라 [가로, 세로, 키]로 적고, 화면 크기에 맞춰 옮긴다 */
const ROAD={pc:[2400,1350,[[.56,.668,.2],[.42,.625,.165],[.325,.575,.132],[.245,.525,.1],[.182,.497,.08],[.2,.475,.066]]],phone:[1080,1920,[[.6,.607,.092],[.42,.588,.078],[.27,.555,.062],[.15,.51,.046],[.11,.485,.038],[.16,.462,.032]]]};
function stroll(d){const [w,h,P]=ROAD[tall()?'phone':'pc'],W=d.clientWidth,H=d.clientHeight,s=Math.max(W/w,H/h),ox=(W-w*s)/2,oy=H-h*s,e=document.createElement('i');e.className='mb';e.setAttribute('aria-hidden','true');$('picture',d)?.after(e);
 const at=P.map(([x,y,k])=>[ox+x*w*s,oy+y*h*s,k*h*s/440]),K=at.map(([x,y,k],i)=>({transform:`translate(${x-100}px,${y-440}px) scale(${k})`,opacity:i===at.length-1?0:1,offset:i/(at.length-1)}));K[0].opacity=0;K.splice(1,0,{opacity:1,offset:.06});K.splice(-1,0,{opacity:1,offset:.93});
 const a=e.animate?.(K,{duration:8200,delay:3200,fill:'both'});if(!a)return e.remove();a.onfinish=()=>e.remove();addEventListener('resize',()=>e.remove(),{once:true})}
const dusk=()=>sky()==='night'?'night':'evening';
function bye(){text='';const go=walking;walking=false;forget();if(!go||$('.my-walk'))return;
 const d=document.createElement('dialog');d.className='my-walk';d.dataset.sky=sky();const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;d.setAttribute('aria-labelledby','my-walk-t');
 d.innerHTML=`<picture><source media="(max-aspect-ratio:1/1)" srcset="${ART}homeward-phone.webp"><img src="${ART}homeward-pc.webp" alt=""></picture><div class="c"><h2 id="my-walk-t">오늘도 애쓰셨어요.</h2><p>사옥을 나왔어요. 이제 집으로 가는 길이에요.</p><div class="b"><a href="${VILLAGE}" rel="noreferrer">해안마을로 걸어가기</a><button type="button">여기서 마치기</button></div></div>${calm?'':`<div class="my-path"><img src="${ART}view-${dusk()}.webp" alt=""><div class="po"><span role="status">조심히 가세요. 푹 쉬세요.</span><i class="bw" role="img" aria-label="손을 흔들고 인사하는 온이"></i></div><button type="button">건너뛰기</button></div>`}`;
 if(!calm){d.classList.add('onpath');const P=$('.my-path',d),end=()=>{if(!P.isConnected||P.classList.contains('off'))return;clearTimeout(tm);P.classList.add('off');d.classList.remove('onpath');stroll(d);setTimeout(()=>P.remove(),650);$('.b a',d)?.focus({preventScroll:true})},tm=setTimeout(end,3400);$('img',P).onerror=end;P.onclick=end;d.addEventListener('cancel',e=>{if(P.isConnected&&!P.classList.contains('off')){e.preventDefault();end()}})}
 $('img',d).onerror=()=>$('picture',d)?.remove();$('.b button',d).onclick=()=>d.close();d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()}

/* 방 바깥의 "나만의 방" 메뉴는 안쪽 방으로, 방 안의 계획·메모·자료는 기존 작업장 창으로 이어진다 */
addEventListener('click',e=>{if(e.target.closest?.('[data-a=leave],[data-a=shut],[data-a=byego]')){if(walking&&!way)door(false);walking=false}
 if(!on)return;const t=e.target.closest?.('[data-a=privateRoom],[data-my]');if(!t)return;const m=t.dataset.my;
 if(t.closest('.my-room')&&!m){follow();return}
 if(!['enter','back','out','door','tell','ask','cash','past','rep','myon','sum','stay','go'].includes(m)&&t.dataset.a!=='privateRoom')return;
 e.preventDefault();e.stopImmediatePropagation();
 if(m==='back')return leave();if(m==='stay')return shutWay();if(m==='sum'||m==='out')return goWay('sum');if(m==='go')return void goOut();if(m==='myon'){shutWay();return window.IEMYON?.go()}if(m==='door')return way?shutWay():goWay('pick');if(m==='tell'&&BYE.test(text.trim())){text='';paper();return goWay('sum')}if(m==='tell')return void tell().then(v=>{if(v===1&&inside&&innerWidth>820)$('.my-paper textarea')?.focus({preventScroll:true})});if(m==='cash')return void window.IEROOM.cash?.load().then(()=>inside&&turnTo('cash'));if(m==='ask'||m==='past'||m==='rep')return turnTo(m);
 if(!inside)back()},true);
addEventListener('keydown',e=>{if(e.key!=='Escape'||!inside||$('dialog[open]')||document.body.classList.contains('engo')||$('#sheet')?.hidden===false)return;e.preventDefault();e.stopImmediatePropagation();way?shutWay():leave()},true);
window.visualViewport?.addEventListener('resize',fit);window.visualViewport?.addEventListener('scroll',fit);addEventListener('resize',fit);
addEventListener('ielink-out',()=>{text='';paint(false)});addEventListener('pagehide',()=>{text='';forget()});
(window.IEROOM=window.IEROOM||{}).my=Object.freeze({paint,back,bye,cash:()=>{if(inside&&say==='cash')turnTo('cash')},draft:()=>on&&text.trim()?{t:text,save:tell}:null});
})();
