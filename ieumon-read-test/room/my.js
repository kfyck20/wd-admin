/* 유리방 "나만의 방". 지점장실 옆 유리방과 그 안쪽은 이 파일과 room/my.css에서만 고친다.
   - 온이에게 무슨 말이든 하는 방이다(대표님 2026-12-30). 퇴근은 유리문으로 하고, 나가면 대문 없이 해안마을 사옥 앞이다
   - 대표님 계정이 확인된 화면에서만 만든다. 그 판단은 myon-door.js가 하고 paint(on)으로 알려 준다
   - 이야기는 이미 있는 개인 메모(memo) 끝에 날짜와 함께 이어 적는다. 새 저장소는 만들지 않는다. 온이의 대답은 정해 둔 말뿐이다
   - 계획, 메모, 자료는 private-room.js의 창을, 퇴근은 app.js의 기존 퇴근(leave)을 그대로 쓴다
   - 기록은 안쪽 방에 들어왔을 때만 읽고, 나가거나 로그아웃하면 화면과 기억에서 지운다 */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),L=window.IELINK,PRACTICE=!L,BG='img/boss-glass-bg.webp?v=2',KEY='ieumon-private-design',MAX=8000;
const VILLAGE='/myon-test/village/',ART={day:VILLAGE+'art-02.webp',evening:VILLAGE+'art-00.webp',night:VILLAGE+'art-00.webp'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),two=n=>String(n).padStart(2,'0');
const hour=()=>new Date().getHours(),sky=()=>{const h=hour();return h>=19||h<6?'night':h>=17?'evening':'day'};
let on=false,inside=false,want=0,rows=null,say='ask',text='',heard=null,note='',bad=false,busy=false,turn=0,watch=0,walking=false;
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
 try{const [l,s]=await put(t);if(text.trim()===t)text='';if(me===turn){if(inside){rows=l;heard=s;say='heard'}note='';bad=false}return 1}
 catch(e){const m=e?.message||'저장하지 못했어요. 글은 그대로 있어요.';if(me===turn){note=m;bad=true}return m.replace(/\.$/,'')}
 finally{busy=false;if(inside)paper()}}
const lock=()=>{for(const e of document.querySelectorAll('.my-paper textarea,.my-tell'))e.disabled=busy};
function tip(t,x=false){note=t;bad=x;const e=$('.my-note');if(!e)return;e.textContent=t||(PRACTICE?'연습 화면이라 이 창에만 남아요':matchMedia('(pointer:coarse)').matches?'자판의 마이크를 누르면 말로도 적혀요':'대표님만 볼 수 있어요');e.classList.toggle('bad',x)}

/* ---------- 방 그림. 유리문과 창밖, 의자는 노아 그림이 오면 이 자리를 바꾼다 ---------- */
const INK='#6b3f22',WOOD='#c58a55',SKY={day:['#6fbdf5','#d9f0fd','#3a9be0','#1f74c4','#8cc46a','#7ab65c','#fff'],evening:['#7c63b8','#ffc79a','#6f6fc0','#4a4f9e','#6d9068','#5c8059','#ffe3d6'],night:['#1d2a58','#4a5590','#263a75','#1a2a5c','#3c5f55','#33544b','#aab6dc']};
const door=(id,k,x,y,w,h)=>{const c=SKY[k],lit=k==='day'?'#a7683d':'#ffd97a',n=4,pw=w/n;let s=`<rect x="${x-20}" y="${y-22}" width="${w+40}" height="${h+24}" rx="10" fill="${WOOD}" stroke="${INK}" stroke-width="3.5"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 580 ${h}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}a" x2="0" y2="1"><stop stop-color="${c[0]}"/><stop offset=".62" stop-color="${c[1]}"/></linearGradient><linearGradient id="${id}b" x2="0" y2="1"><stop stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient></defs>
<rect width="580" height="${h}" fill="url(#${id}a)"/>${k==='night'?'<g fill="#fff6d8"><circle cx="440" cy="62" r="19"/><circle cx="90" cy="54" r="2.4"/><circle cx="190" cy="96" r="2"/><circle cx="262" cy="42" r="2.4"/><circle cx="350" cy="104" r="2"/><circle cx="520" cy="112" r="2.2"/></g>':`<g fill="${c[6]}"><path d="M70 62q6-22 28-20 12-20 34-8 22-4 24 18 16 0 16 12H58q0-2 12-2z"/><path d="M400 88q5-17 22-15 10-15 27-6 17-3 19 13 13 0 13 9h-90q0-1 9-1z" opacity=".9"/></g>`}
<rect y="174" width="580" height="96" fill="url(#${id}b)"/><g stroke="#fff" stroke-opacity=".38" stroke-width="3" stroke-linecap="round"><path d="M40 200h46M210 192h60M330 214h52M470 198h40M150 226h60"/></g><g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M340 206l20-46v46z" fill="#fff"/><path d="M364 206v-34l15 34z" fill="#eef5fb"/><path d="M332 210h54l-9 11h-36z" fill="#f2efe8"/></g>
<path d="M0 250q90-26 190-8t190 0 200-8v90H0z" fill="${c[4]}"/><path d="M0 276q140-30 300-10t280-10v80H0z" fill="${c[5]}"/><g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M96 252v-38h62v38z" fill="#fff3df"/><path d="M88 216l39-28 39 28z" fill="#e58a62"/><rect x="118" y="230" width="16" height="22" fill="${lit}"/><path d="M440 256v-42h70v42z" fill="#fff3df"/><path d="M430 216l45-26 45 26z" fill="#5a7796"/><rect x="466" y="232" width="17" height="24" fill="${lit}"/></g><g fill="#4f9a48" stroke="${INK}" stroke-width="2.2"><path d="M36 276a22 22 0 1 1 30 0z"/><path d="M190 262a15 15 0 1 1 21 0z"/><path d="M536 282a22 22 0 1 1 30 0z"/></g></svg>`;
 for(let i=0;i<n;i++){const a=x+i*pw;s+=`<rect x="${a+5}" y="${y+4}" width="${pw-10}" height="${h-8}" fill="none" stroke="${INK}" stroke-width="14"/><rect x="${a+5}" y="${y+4}" width="${pw-10}" height="${h-8}" fill="none" stroke="${WOOD}" stroke-width="8.5"/><path d="M${a+24} ${y+h*.52}L${a+pw*.62} ${y+24}h16L${a+24} ${y+h*.66}z" fill="#fff" opacity="${k==='day'?.22:.12}"/>`}
 for(const q of [-15,9])s+=`<rect x="${x+w/2+q}" y="${y+h*.45}" width="6" height="52" rx="3" fill="#f0c45c" stroke="${INK}" stroke-width="2"/>`;return s};
const chair=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M26 176l-8 30M174 176l8 30" stroke-width="12" stroke-linecap="round"/><path d="M34 118V52Q34 4 100 4t66 48v66z" fill="#fbeedb"/><path d="M52 118V60q0-36 48-36t48 36v58z" fill="#f4dfc2" stroke-width="2.5"/><path d="M36 112h128v44H36z" fill="#fff6e8"/><path d="M4 108q0-22 20-22t20 22v72H12q-8 0-8-8zM196 108q0-22-20-22t-20 22v72h32q8 0 8-8z" fill="#fbeedb"/><path d="M40 152h120v28H40z" fill="#f4dfc2"/></g>`;
const pic=(c,vb,dw,cx,cy,k)=>`<svg class="${c}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="img/my-room-bg.webp" width="1800" height="700"/>${door('my-'+c,k,330,112,dw,290)}<ellipse cx="600" cy="560" rx="330" ry="66" fill="#fdf3e2" stroke="#d9b98f" stroke-width="3"/>${chair(cx,cy)}${k==='night'?'<rect width="1800" height="700" fill="#1b2350" opacity=".16"/>':''}</svg>`;
const html=()=>{const k=sky();return `<section class="my-room" aria-label="나만의 방"><div class="my-in"><div class="my-scene">${pic('tall','250 60 740 620',580,330,384,k)}${pic('wide','285 0 960 700',510,350,400,k)}<button type="button" class="my-out" data-my="out" aria-label="유리문으로 퇴근하기"><b>퇴근하기</b></button><img class="oni" src="img/oni-pose/hello.webp" alt=""></div><div class="my-paper"></div></div></section>`};
function paper(){const p=$('.my-paper');if(!p)return;$('.my-in').dataset.say=say;
 const foot=(a,b)=>`<div class="my-foot"><button type="button" data-my="${a}">${b} ›</button><button type="button" data-a="privateRoom">계획·메모·자료 ›</button></div>`,li=s=>`<li><time>${esc(when(s[0]))}</time>${esc(s[1])}</li>`;
 if(say==='heard'&&heard)p.innerHTML=`<h2 tabindex="-1">잘 들었어요.</h2><p class="s">여기에 그대로 담아 둘게요.</p><ul class="my-list">${li(heard)}</ul><div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell" data-my="ask">더 이야기하기</button></div>${foot('past','지난 이야기')}`;
 else if(say==='past'){const l=stories();p.innerHTML=`<h2 tabindex="-1">지난 이야기</h2><p class="s">${rows?l.length?l.length+'개를 담아 두었어요.':'아직 담아 둔 이야기가 없어요.':'기록을 읽지 못했어요.'}</p><ul class="my-list" tabindex="0" aria-label="지난 이야기 목록">${l.map(li).join('')}</ul><div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell" data-my="ask">이야기하기</button></div>${foot('ask','돌아가기')}`}
 else{p.innerHTML=`<h2>${hour()>=5&&hour()<12?'오늘은 어떠세요?':'오늘은 어떠셨어요?'}</h2><p class="s">생각, 꿈, 힘든 일, 무슨 말이든 괜찮아요.</p><textarea maxlength="4000" aria-label="온이에게 이야기하기" placeholder="여기에 편하게 적어 주세요"></textarea><div class="my-act"><span class="my-note" role="status"></span><button type="button" class="my-tell" data-my="tell">온이에게 맡기기</button></div>${foot('past','지난 이야기')}`;const t=$('textarea',p);t.value=text;t.addEventListener('input',()=>{text=t.value})}
 lock();tip(note,bad)}
const turnTo=v=>{say=v;note='';bad=false;paper();(v==='ask'?$('.my-paper textarea'):$('.my-paper h2'))?.focus({preventScroll:innerWidth>820})};

/* 계획·메모·자료 창이 닫히면 기록을 새로 읽는다 */
function follow(){clearInterval(watch);let seen=false,n=0;watch=setInterval(()=>{if($('#ie-private-room'))seen=true;else if(seen||++n>15){clearInterval(watch);if(seen&&inside)void load()}},200)}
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
 const r=$('.my-room');if(inside&&!r){g.insertAdjacentHTML('beforebegin',html());paper()}else if(!inside&&r)r.remove();
 head();return true}
const back=()=>{if(!on)return;if(inside)return $('.my-paper textarea')?turnTo('ask'):undefined;if($('#win .ie8-boss-grid')&&!document.body.classList.contains('engo'))return enter();want=Date.now()+4000;press('room:boss')};

/* ---------- 퇴근길. 기존 퇴근이 끝난 뒤에만 나온다. 마을 주소에는 아무것도 덧붙이지 않는다 ---------- */
function out(){const i=new Image;i.src=ART[sky()];press('leave');walking=true}
function bye(){text='';const go=walking;walking=false;forget();if(!go||$('.my-walk'))return;
 const k=sky(),d=document.createElement('dialog');d.className='my-walk';d.dataset.sky=k;d.setAttribute('aria-labelledby','my-walk-t');
 d.innerHTML=`<div class="v" aria-hidden="true"><img src="${ART[k]}" alt=""><i></i></div><div class="g"></div><div class="c"><h2 id="my-walk-t">오늘도 애쓰셨어요.</h2><p>사옥을 나왔어요. 이제 집으로 가는 길이에요.</p><div class="b"><a href="${VILLAGE}" rel="noreferrer">해안마을로 걸어가기</a><button type="button">여기서 마치기</button></div></div>`;
 $('.v img',d).onerror=()=>$('.v',d)?.remove();$('.b button',d).onclick=()=>d.close();d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()}

/* 방 바깥의 "나만의 방" 메뉴는 안쪽 방으로, 방 안의 계획·메모·자료는 기존 작업장 창으로 이어진다 */
addEventListener('click',e=>{if(e.target.closest?.('[data-a=leave],[data-a=shut],[data-a=byego]'))walking=false;
 if(!on)return;const t=e.target.closest?.('[data-a=privateRoom],[data-my]');if(!t)return;const m=t.dataset.my;
 if(t.closest('.my-room')&&!m){follow();return}
 if(!['enter','back','out','tell','ask','past'].includes(m)&&t.dataset.a!=='privateRoom')return;
 e.preventDefault();e.stopImmediatePropagation();
 if(m==='back')return leave();if(m==='out')return out();if(m==='tell')return void tell().then(v=>{if(v===1&&inside)$('.my-paper h2')?.focus({preventScroll:true})});if(m==='ask'||m==='past')return turnTo(m);
 if(!inside)back()},true);
addEventListener('keydown',e=>{if(e.key!=='Escape'||!inside||$('dialog[open]')||document.body.classList.contains('engo')||$('#sheet')?.hidden===false)return;e.preventDefault();e.stopImmediatePropagation();leave()},true);
addEventListener('ielink-out',()=>{text='';paint(false)});addEventListener('pagehide',()=>{text='';forget()});
(window.IEROOM=window.IEROOM||{}).my=Object.freeze({paint,back,bye,draft:()=>on&&text.trim()?{t:text,save:tell}:null});
})();
