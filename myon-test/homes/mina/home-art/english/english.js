// 에스더의 하루 10분 영어: 거실에 들어오면 에스더가 와 있고, 언제든 부를 수도 있다.
// 쓰는 법: <script defer src=".../english/lessons.js"></script><script defer src=".../english/english.js" data-who="mom|mina"></script> 두 줄이면 된다.
// 점수, 순위, 밀린 날은 없다. 진도는 이 기기에만 남고, 따라 말한 녹음은 화면을 닫으면 사라진다. 어디로도 보내지 않는다.
window.EstherEnglish10=(()=>{'use strict';const me=document.currentScript,WHO=me.dataset.who,MOM=WHO==='mom',base=new URL('.',me.src),A=f=>new URL(f,base).href,L=window.EstherLessons,stage=document.querySelector('#stage');if(!stage||!L)return;
const ROOM=MOM?'living':'mina-my-live',KEY=MOM?'myon-esther-english-mom-v1':'v47.mina.esther-english-v1',t=(a,b)=>MOM?a:b,calm=matchMedia('(prefers-reduced-motion: reduce)');
const el=(n,c,h)=>{const x=document.createElement(n);if(c)x.className=c;if(h!=null)x.innerHTML=h;return x},esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),btn=(h,f,c='')=>{const b=el('button',c,h);b.type='button';b.onclick=f;return b};
const ico=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>',I={x:'M6 6l12 12M18 6L6 18',ear:'M4 10v4h4l5 4V6L8 10H4M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11',slow:'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2',mic:'M12 4a2.5 2.5 0 00-2.5 2.5v5a2.5 2.5 0 005 0v-5A2.5 2.5 0 0012 4zM6.5 11.5a5.5 5.5 0 0011 0M12 17v3',stop:'M8 8h8v8H8z',go:'M5 12h14M13 6l6 6-6 6',cal:'M5 7h14v12H5zM5 11h14M9 4v4M15 4v4',play:'M8 5.5v13l10-6.5z'};
{const c=el('link');c.rel='stylesheet';c.href=A('english.css?v=3');document.head.append(c)}
/* 기록: 배운 날, 쉬움과 보통, 오는 시간 */
let d={done:{},level:'easy',at:null};try{const p=JSON.parse(window.MYON30Storage.getItem(KEY)||'null');if(p&&typeof p.done==='object')d={...d,...p}}catch{}
const keep=()=>{try{window.MYON30Storage.setItem(KEY,JSON.stringify(d))}catch{}},two=n=>String(n).padStart(2,'0'),today=(x=new Date())=>x.getFullYear()+'-'+two(x.getMonth()+1)+'-'+two(x.getDate());
const fin=()=>Object.values(d.done).includes(today()),next=()=>L.days.find(x=>!d.done[x.id])||[...L.days].sort((a,b)=>d.done[a.id].localeCompare(d.done[b.id]))[0];
// 오는 때: 아직 정하지 않았으면 하루 한 번 아무 때나, 정했으면 그 시간 30분 전부터 세 시간. 'call'은 부를 때만
function due(){if(fin()||d.at==='call')return false;if(!d.at)return true;const n=new Date(),[h,m]=d.at.split(':').map(Number),gap=(n.getHours()*60+n.getMinutes()-h*60-m+1440)%1440;return gap<=180||gap>=1410}
const clock=v=>{const [h,m]=v.split(':').map(Number);return (h<12?'아침 ':h<18?'낮 ':'저녁 ')+(h%12||12)+'시'+(m?' '+m+'분':'')};
const mine=(s,k)=>s.replace('{ME}',L.ME[WHO][k]),line=p=>({en:mine(p[0],0),ko:mine(p[1],1),so:mine(p[2]||'',2)});
/* 목소리: 기기 안의 목소리를 먼저 쓴다 */
const TTS=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);let turn=0,keepU=[],noVoice=false;
const voice=l=>{const V=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(l)),us=V.filter(v=>/en[-_]us/i.test(v.lang)),P=l==='en'&&us.length?us:V,nice=/samantha|ava|allison|aria|jenny|zira|female|google us/i;return P.find(v=>v.localService&&nice.test(v.name))||P.find(v=>v.localService)||P[0]};if(TTS)speechSynthesis.getVoices();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function quiet(){turn++;keepU=[];if(TTS)speechSynthesis.cancel();player.pause();if(rec)try{rec.drop=true;rec.stop()}catch{};if(root)root.classList.remove('talking','yours')}
// 한 문장을 읽고 끝나면 이어 간다. 목소리가 없는 기기에서는 읽는 데 걸릴 만큼만 기다린다
const read=(s,{lang='en',rate=.92}={})=>new Promise(ok=>{const my=turn,u=TTS&&new SpeechSynthesisUtterance(s);let on=false,g1,g2;const end=()=>{clearTimeout(g1);clearTimeout(g2);if(my===turn)root?.classList.remove('talking');ok(my===turn)};if(!u){noVoice=true;return end()}
 const v=voice(lang);u.lang=lang==='en'?'en-US':'ko-KR';if(v)u.voice=v;u.rate=rate;u.onstart=()=>{on=true;if(lang==='en')noVoice=false;if(my===turn)root?.classList.add('talking')};u.onend=end;u.onerror=()=>{if(!on&&lang==='en'&&my===turn)noVoice=true;end()};keepU.push(u);speechSynthesis.speak(u);g1=setTimeout(()=>{if(!on){if(lang==='en')noVoice=true;end()}},3500);g2=setTimeout(end,4000+s.length*220)});
/* 내 목소리: 이 화면 안에서만 들어 보고 사라진다 */
const player=new Audio();let rec=null,clip='';const toss=()=>{if(clip)URL.revokeObjectURL(clip);clip=''};
/* 화면 */
let root,pane,bubble,LES,LV,saidKo;
const say=(s)=>{bubble.textContent=s;bubble.classList.remove('in');void bubble.offsetWidth;bubble.classList.add('in')};
const steps=i=>root.querySelectorAll('.ee-step i').forEach((n,k)=>{n.className=k<i?'past':k===i?'now':''});
function put(...n){pane.replaceChildren(...n.filter(Boolean));pane.scrollTop=0;if(!calm.matches)[...pane.children].forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:460,delay:i*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));pane.focus({preventScroll:true})}
const mute=()=>noVoice?t('이 기기에는 영어 목소리가 없어요. 소리 글자를 보고 읽어 보세요.','이 기기엔 영어 목소리가 없네. 소리 글자를 보고 읽어 봐.'):'';
function open(){if(root)return;visitor?.classList.add('gone');LES=next();LV=d.level;noVoice=false;
 const F=window.MyonFamily,wide=innerWidth>=innerHeight,eve=stage.dataset.sky==='night',pic=F?F.pic('my-live',wide):new URL('../v12/living-'+(wide?'pc':'phone')+(eve?'-eve':'')+'.webp',base).href;
 root=el('section','ee','<img class="ee-bg" alt=""><div class="ee-who"><img alt="에스더"><p class="ee-say" role="status"></p></div><div class="ee-box"><div class="ee-step" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="ee-pane" tabindex="-1"></div></div>');root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','에스더의 하루 10분 영어');root.querySelector('.ee-bg').src=pic;root.querySelector('.ee-who img').src=A('esther.webp');const x=btn(ico(I.x),()=>history.back(),'ee-x');x.setAttribute('aria-label','닫기');(innerWidth>=innerHeight?root.querySelector('.ee-box'):root).append(x);pane=root.querySelector('.ee-pane');bubble=root.querySelector('.ee-say');document.body.append(root);root.back=document.activeElement;stage.inert=true;history.pushState({esther:1},'',location.href);hello()}
function shut(){if(!root)return;if(fin()){const b=stage.querySelector('.st-say');if(b)b.textContent=t('에스더가 다음에 또 온대요.','에스더가 다음에 또 온대!')}quiet();toss();const r=root;root=null;stage.inert=false;r.classList.add('bye');setTimeout(()=>r.remove(),calm.matches?0:420);place();(visitor&&!visitor.hidden?visitor:call)?.focus?.({preventScroll:true})}
addEventListener('popstate',shut);addEventListener('hashchange',shut);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&root)quiet()});
document.addEventListener('keydown',e=>{if(!root)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();history.back()}if(e.key==='Tab'){const f=[...root.querySelectorAll('button:not([disabled]),input,a[href]')].filter(n=>n.offsetWidth),a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}},true);
/* 1. 인사 */
function hello(){steps(0);const old=Object.keys(d.done).filter(k=>L.days.some(x=>x.id===k)),h=new Date().getHours(),hi=MOM?(h<11?'대표님, 좋은 아침이에요.':h<18?'대표님, 저 왔어요.':'대표님, 오늘도 애쓰셨어요.'):(h<11?'민아야, 좋은 아침!':h<18?'민아야, 나 왔어!':'민아야, 오늘도 수고했어.'),talk=hi+' '+t('오늘은 이 세 마디만 해요.','오늘은 이 세 마디만 하자.');say(talk);
 const lv=el('div','ee-lv');lv.setAttribute('role','group');lv.setAttribute('aria-label','어려운 정도');const list=el('ol','ee-three'),draw=()=>{lv.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===LV));list.replaceChildren(...LES[LV].say.map(p=>{const x=line(p);return el('li','','<b>'+esc(x.en.replace(/\|/g,''))+'</b><span>'+esc(x.ko)+'</span>')}))};
 for(const [k,n] of [['easy','쉬움'],['mid','보통']]){const b=btn(n,()=>{LV=d.level=k;keep();draw()});b.dataset.k=k;lv.append(b)}draw();
 const book=old.length?el('div','ee-book','<small>'+t('지난 도장을 누르면 그날 말을 다시 해요','지난 도장을 누르면 그날 말을 다시 해')+'</small>'):null;if(book){const r=el('div');for(const x of L.days)if(d.done[x.id]){const b=btn(stamp(x),()=>{LES=x;hello()});b.setAttribute('aria-label',x.title+' 다시 하기');b.setAttribute('aria-pressed',x===LES);r.append(b)}book.append(r)}
 const head=el('div','ee-head','<h2>'+LES.title+'</h2>');head.append(lv);put(head,list,btn(t('시작할게요','시작할래')+ico(I.go),()=>{quiet();phrase(0)},'ee-main'),book);
 quiet();read(talk,{lang:'ko',rate:1})}
/* 2. 오늘의 세 마디 */
function phrase(i){steps(1);toss();const P=LES[LV].say[i],x=line(P),bits=x.en.split('|'),full=bits.join('');let heard=false;
 const en=el('p','ee-en');en.lang='en';bits.forEach((s,k)=>{if(k)en.append(' ');const b=btn(esc(s.trim()),()=>{quiet();light(k);read(s,{rate:.72}).then(ok=>ok&&light(-1))});en.append(b)});
 const light=k=>[...en.querySelectorAll('button')].forEach((b,n)=>b.classList.toggle('on',n===k||k===99)),note=el('p','ee-note'),tip=s=>{note.textContent=mute()||s};note.setAttribute('role','status');
 // 들려주고, 끊어서 따라 할 틈을 주고, 마지막에 이어서 한 번 더
 async function guide(){quiet();const my=turn;say(t('먼저 그냥 들어 보세요.','먼저 그냥 들어 봐.'));light(99);if(!await read(full))return;await wait(500);if(my!==turn)return;
  say(t('이제 저를 따라 해 보세요.','이제 나를 따라 해 봐.'));for(const [k,s] of (bits.length>1?[...bits,full]:[full,full]).entries()){light(bits.length>1&&k<bits.length?k:99);if(!await read(s,{rate:.74}))return;root.classList.add('yours');tip(t('지금 따라 하세요','지금 따라 해'));await wait(1300+s.length*75);if(my!==turn)return;root.classList.remove('yours')}
  light(-1);heard=true;tip('');say(t('좋아요. 내 목소리도 한번 들어 보실래요?','좋아. 네 목소리도 한번 들어 볼래?'));nx.classList.add('ready')}
 const ear=(ic,n,f)=>btn('<i>'+ico(ic)+'</i>'+n,f),row=el('div','ee-tools'),hear=r=>async()=>{quiet();light(99);if(await read(full,{rate:r}))light(-1);tip('')};
 const mic=ear(I.mic,'내 목소리',async()=>{if(rec)return rec.stop();quiet();light(-1);const my=turn;try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(my!==turn||!root)return s.getTracks().forEach(k=>k.stop());const m=rec=new MediaRecorder(s),B=[];m.ondataavailable=e=>e.data.size&&B.push(e.data);const lim=setTimeout(()=>m.state!=='inactive'&&m.stop(),15000);
   m.onstop=()=>{clearTimeout(lim);s.getTracks().forEach(k=>k.stop());rec=null;mic.classList.remove('on');mic.lastChild.textContent='다시 녹음';root?.classList.remove('yours');if(m.drop||!B.length||!mic.isConnected)return;toss();clip=URL.createObjectURL(new Blob(B,{type:m.mimeType||B[0].type}));both.hidden=false;note.textContent=t('녹음은 이 화면을 닫으면 사라져요.','녹음은 이 화면을 닫으면 사라져.');compare()};
   m.start();mic.classList.add('on');mic.lastChild.textContent='다 했어요';root.classList.add('yours');say(t('듣고 있어요. 천천히 말해 보세요.','듣고 있어. 천천히 말해 봐.'));note.textContent=x.so}catch{rec=null;note.textContent=t('마이크를 쓸 수 없어요. 소리 내어 따라 하시기만 해도 돼요.','마이크를 쓸 수 없네. 소리 내어 따라 하기만 해도 돼.')}});
 const both=btn('<i>'+ico(I.play)+'</i>'+t('이어서 듣기','이어서 듣기'),()=>compare());both.hidden=true;
 async function compare(){quiet();const my=turn;say(t('제 목소리, 그다음 대표님 목소리예요.','내 목소리, 그다음 네 목소리야.'));if(!await read(full)||my!==turn)return;await wait(300);if(my!==turn)return;player.src=clip;player.onended=()=>{if(my===turn)say(t('소리 내어 말했으니 벌써 반은 했어요.','소리 내어 말했으니 벌써 반은 한 거야.'))};player.play().catch(()=>{note.textContent=t('이 기기에서는 녹음을 들을 수 없어요.','이 기기에선 녹음을 들을 수 없네.')})}
 row.append(ear(I.ear,'듣기',hear(.92)),ear(I.slow,'천천히',hear(.62)),mic,both);
 const nx=btn((i<2?'다음 말':t('이야기해 보기','이야기해 보기'))+ico(I.go),()=>{quiet();i<2?phrase(i+1):scene()},'ee-main');
 put(el('small','ee-n','오늘의 말 '+(i+1)+' / 3'),el('p','ee-ko',esc(x.ko)),en,el('p','ee-so',esc(x.so)),row,note,nx);guide()}
/* 3. 짧은 주고받기 */
function scene(){steps(2);const r=LES.role;const s=t('이제 제가 '+r+'이에요. 마음에 드는 대답을 골라 말해 보세요.','이제 내가 '+r+'이야. 마음에 드는 대답을 골라 말해 봐.');say(s);
 put(el('small','ee-n','짧은 이야기'),el('h2','',MOM?LES.scene:LES.scene.replace(/돼요\./,'돼.').replace(/요\./g,'.')),el('p','ee-sub',t('틀린 대답은 없어요. 둘 다 좋은 말이에요.','틀린 대답은 없어. 둘 다 좋은 말이야.')),btn('시작'+ico(I.go),()=>{quiet();talk(0)},'ee-main'));read(s,{lang:'ko',rate:1})}
async function talk(i){root.classList.add('chat');const T=LES[LV].talk,[en,ko,R]=T[i];say('');bubble.innerHTML='<small>에스더가 하는 '+esc(LES.role)+' 역할</small><b lang="en">'+esc(en)+'</b><span>'+esc(ko)+'</span>';const you=el('div','ee-you'),note=el('p','ee-note');note.setAttribute('role','status');
 const ask=el('div','ee-ask','<small class="ee-n">'+(LES.role==='승무원'?'승무원과':'에이든과')+' 이야기 '+(i+1)+' / '+T.length+'</small>');const again=btn('<i>'+ico(I.ear)+'</i>다시 듣기',()=>{quiet();read(en).then(()=>note.textContent=mute())},'ee-re');ask.append(again);
 for(const p of R){const x=line(p),b=btn('<b lang="en">'+esc(x.en)+'</b><span>'+esc(x.ko)+'</span><small>'+esc(x.so)+'</small>',()=>choose(b,x));you.append(b)}
 const nx=btn(t('말했어요','말했어')+ico(I.go),()=>{quiet();i<T.length-1?talk(i+1):end()},'ee-main');nx.hidden=true;
 async function choose(b,x){quiet();you.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',n===b));nx.hidden=false;note.textContent='';const ok=await read(x.en,{rate:.8});if(!ok)return;root.classList.add('yours');note.textContent=mute()||t('이제 소리 내어 말해 보세요.','이제 소리 내어 말해 봐.')}
 put(ask,you,note,nx);quiet();await read(en)}
/* 4. 마무리 */
const stamp=x=>'<span class="ee-stamp"><em>'+(L.days.indexOf(x)+1)+'</em><b>'+x.title+'</b></span>';
function end(){root.classList.remove('chat');steps(3);d.done[LES.id]=today();keep();const n=next(),s=t('오늘 세 마디, 끝까지 소리 내어 말하셨어요. 정말 잘하셨어요.','오늘 세 마디, 끝까지 소리 내어 말했어. 정말 잘했어.');say(s);
 const st=el('div','ee-done',stamp(LES)),when=el('div','ee-when','<p>'+t('다음에는 언제 올까요?','다음엔 언제 올까?')+'</p>'),ch=el('div'),note=el('p','ee-note'),inp=el('input');note.setAttribute('role','status');inp.type='time';inp.setAttribute('aria-label','오는 시간 고르기');
 const set=v=>{d.at=v;keep();draw();note.textContent=v==='call'?t('부르실 때만 올게요.','부를 때만 올게.'):t(clock(v)+'쯤 거실에 와 있을게요.',clock(v)+'쯤 거실에 와 있을게.')},OPT=[['08:00','아침 8시'],['13:00','낮 1시'],['20:00','저녁 8시'],['call',t('부를 때만','부를 때만')]],draw=()=>{const own=d.at&&!OPT.some(o=>o[0]===d.at);ch.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.at));lab.classList.toggle('on',!!own);lab.firstChild.textContent=own?clock(d.at):'다른 시간';cal.hidden=!d.at||d.at==='call'};
 const lab=el('label','','<span></span>');lab.append(inp);inp.onchange=()=>inp.value&&set(inp.value);inp.onclick=()=>{try{inp.showPicker()}catch{}};for(const [v,n] of OPT){const b=btn(n,()=>set(v));b.dataset.v=v;ch.append(b)}ch.insertBefore(lab,ch.lastChild);
 const cal=btn(ico(I.cal)+t('휴대폰 달력에 알림 넣기','휴대폰 달력에 알림 넣기'),()=>{ics();note.textContent=t('달력 파일을 만들었어요. 열어서 추가를 누르면 그 시간에 달력이 알려 드려요.','달력 파일을 만들었어. 열어서 추가를 누르면 그 시간에 달력이 알려 줘.')},'ee-link');draw();when.append(ch,cal,note);
 put(st,el('p','ee-sub big',t('다음 이야기는 ','다음 이야기는 ')+'<b>'+n.title+'</b>'),when,btn(t('에스더, 다음에 또 봐요','에스더, 다음에 또 봐'),()=>history.back(),'ee-main'));quiet();read(s,{lang:'ko',rate:1})}
// 화면을 닫아 둔 동안에는 스스로 찾아가 알릴 수 없다. 그래서 알림은 휴대폰 달력에 맡긴다
function ics(){const n=new Date(),[h,m]=d.at.split(':').map(Number),s=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,h,m),e=new Date(+s+6e5),f=x=>x.getFullYear()+two(x.getMonth()+1)+two(x.getDate())+'T'+two(x.getHours())+two(x.getMinutes())+'00',a=el('a'),u=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//myon//english//KO','BEGIN:VEVENT','UID:esther-english-'+WHO+'@myon','DTSTAMP:'+n.toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+f(s),'DTEND:'+f(e),'RRULE:FREQ=DAILY;COUNT=14','SUMMARY:에스더와 영어 10분','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:에스더가 거실에 와 있어요','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}));a.href=u;a.download='esther-english.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
/* 거실: 에스더가 와 있거나, 오른쪽 위에서 부른다 */
const visitor=btn('<img alt="" src="'+A('esther.webp')+'"><span>'+t('에스더와 영어 10분','에스더와 영어 10분')+'</span>',open,'ee-visitor'),call=btn('<i style="background-image:url('+A('esther.webp')+')"></i>영어 10분',open,'ee-call');call.setAttribute('aria-label','에스더 불러서 영어 10분 하기');visitor.hidden=call.hidden=true;stage.append(visitor,call);let told='';
function place(){const here=!stage.hidden&&stage.dataset.room===ROOM,v=here&&!root&&due();visitor.hidden=!v;visitor.classList.remove('gone');call.hidden=!here||!!root||v;if(v&&told!==today()){told=today();setTimeout(()=>{const b=stage.querySelector('.st-say');if(b&&!visitor.hidden){b.classList.remove('hush');b.textContent=t('에스더가 놀러 왔어요!','에스더가 놀러 왔어!')}},900)}}
new MutationObserver(place).observe(stage,{attributes:true,attributeFilter:['data-room','hidden']});setInterval(()=>{if(!root)place()},30000);place();
return {open}})();
