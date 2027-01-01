/* 온이와 말로 이야기하기(대표님 "내가 온이에게 말로해서 애들일 알아서하게", 2027-01-01).
   - 단추 한 번이면 듣고, 대답하고, 다시 듣는다. 일정과 할 일은 먼저 비서 온이(sec.js)의 규칙으로 읽고, 모르는 말씀만 AI에게 묻는다
   - AI에는 고객님 이름과 번호를 가린 글만 보낸다. 대화는 이 화면의 기억에만 두고 저장하지 않는다
   - 넣기는 늘 카드로 보여 드리고 "응" 하시거나 누르셔야 된다. 일 맡기기는 글을 복사해 드릴 뿐 보내지 않는다 */
(window.IEROOM=window.IEROOM||{}).talking=({$,esc,C,X,HUB})=>{
const R=window.IEROOM,V=()=>R.secv,L=window.IELINK,SR=window.SpeechRecognition||window.webkitSpeechRecognition,TTS=window.speechSynthesis;
const YES=/^(응+|어|네+|예|그래|좋아|맞아|오케이|ok|넣어|그렇게)([\s,]*(요|줘|해|해줘|넣어|넣어줘|맞아|맞아요|좋아|그래|그렇게|이대로|부탁해))*[\s.!~]*$/i,NO=/^(아니|아냐|취소|됐어|하지\s*마)[가-힣\s]{0,8}[.!~]*$/,END=/^(이제\s*)?(그만(하자|할게|해)?|됐어|끝|쉬어|대화\s*(끝|그만))(요|이야)?[\s.!~]*$/;
let log=[],h=[],names=[],conv=0,st='',rec=null,live='',miss=0,turn=0,job=null,watch=0,loud=1,voice=null;
const open=()=>!!$('#sheet:not([hidden]) .rp.v'),paint=()=>{if(talking())mood();V().paint()},say1=(r,t)=>{log.push({r,t});if(log.length>40)log.shift()};
/* ---- 살아 움직이는 온이: 이미 있는 그림줄을 쓴다. [그림, 장수, 한 장의 가로/세로, 차례, 한 장 시간, 되풀이 시작 자리(-1은 한 번만)] ---- */
const ACT={walk:['oni-motion/walk',8,1,[0,1,2,3,4,5,6,7],106,-1],idle:['of_onis',14,12/17,[0,0,0,0,0,0,1,2,3,4,3,2,1,0,0,0,0,7,8,9,10,11,10,9,8,7],150,0],hi:['oni8-bye',6,1,[0,1,2,3,2,1,2,3,2,0],170,-1],bow:['oni8-bye',6,1,[0,4,4,4,4,4,0],190,-1],listen:['oni6-listen',8,1,[0,1,2,3,4,5,4,3],200,3],think:['oni6-search',8,1,[0,1,2,3,4,5,6,7],150,0],speak:['of_onis',14,12/17,[0,1,2,9,10,11,10,3,4,3,2,1],170,0],write:['oni5-type',8,1,[0,1,2,3,4,5,6,7],130,0],give:['oni5-give',6,1,[0,1,2,3,4,5,5,5,5,5,5,5],150,-1]};
const calm=matchMedia('(prefers-reduced-motion:reduce)');let am='',ai=0,at=0,once=[];
const look=()=>{const [src,n,w,f]=ACT[am||'idle'];return `aspect-ratio:${w};background-image:url(img/${src}.webp);background-size:${n*100}% 100%;background-position:${f[ai]/(n-1)*100}% 0`};
const act=k=>{clearTimeout(at);am=k;ai=0;tick()};
const tick=()=>{const e=$('#tkfr'),b=$('#tks');if(e)e.style.cssText=look();if(b)b.dataset.m=am;const [,,,f,ms,lp]=ACT[am];if(calm.matches&&lp>=0)return;at=setTimeout(()=>{if(!talking()||!open()){am='';return}if(++ai>=f.length){if(lp<0){const k=once.shift()||st||'idle';return act(k)}ai=lp}tick()},calm.matches?f.length*ms:ms)};
/* 지금 하는 일에 맞춰 바꾼다. 한 번 하는 몸짓(인사, 봉투)은 끝까지 하고 넘어간다 */
const mood=(...k)=>{if(k.length){once=k.slice(1);return act(k[0])}const w=st||'idle';if(!am)return act(w);if(ACT[am][5]<0||am===w)return;act(w)};
const talking=()=>!!(conv||st||log.length);
/* ---- 이름 가리기 ---- */
const tag=(n,k)=>{let i=names.findIndex(x=>x.n===n);if(i<0)i=names.push({n,k,t:(k?'고객':'손님')+(names.filter(x=>!x.k===!k).length+1)})-1;return names[i].t};
const hide=t=>{let s=String(t);for(const k of Object.keys(C).filter(k=>C[k].n).sort((a,b)=>C[b].n.length-C[a].n.length))if(s.includes(C[k].n))s=s.split(C[k].n).join(tag(C[k].n,k));
 s=s.replace(/([가-힣]{2,4})(\s?)(님|씨)/g,(m,n,g,e)=>/^(고객|손님)$/.test(n)||/(날|글|아저|아가|솜|말|마음|맵)씨$/.test(m)||V().kept(n)?m:tag(n,'')+g+e);
 return s.replace(/(\d{4})\s*[-.]\s*(\d{1,2})\s*[-.]\s*(\d{1,2})\.?/g,(m,y,a,b)=>`${y}년 ${+a}월 ${+b}일`).replace(/(?<!\d)\d{7,}(?=\s*원)/g,n=>(+n).toLocaleString('ko-KR')).replace(/\d[\d\s.-]{6,}\d/g,'번호')};
const show=t=>{let s=String(t||'');for(const x of [...names].sort((a,b)=>b.t.length-a.t.length||b.t.localeCompare(a.t)))s=s.split(x.t).join(x.n);return s};
/* ---- 소리 ---- */
const pick=()=>{const v=(TTS?.getVoices()||[]).filter(v=>/^ko/i.test(v.lang));return voice=v.find(v=>v.localService)||v[0]||null};
/* 기기 안의 목소리가 아니면 읽을 글이 밖으로 나가므로 이름을 빼고 읽는다 */
const speak=t=>new Promise(go=>{if(!loud||!TTS||!t)return setTimeout(go,conv?500:0);const v=pick(),u=new SpeechSynthesisUtterance(v?.localService?t:V().safe(t).length<118?V().safe(t):hide(t));u.lang='ko-KR';if(v)u.voice=v;u.rate=1.05;let d=0;const f=()=>{if(!d){d=1;clearTimeout(w);go()}},w=setTimeout(f,5000+t.length*260);u.onend=u.onerror=f;TTS.cancel();TTS.speak(u)});
const stop=m=>{turn++;conv=0;st='';live=m||'';clearInterval(watch);try{rec?.abort()}catch{}rec=null;TTS?.cancel();if(open())paint()};
function listen(){if(!conv||!open())return stop();const me=++turn,r=rec=new SR;let got='',bad='';st='listen';live='';r.lang='ko-KR';r.interimResults=true;r.continuous=false;
 r.onresult=e=>{if(me!==turn)return;got=[...e.results].map(x=>x[0].transcript).join(' ').trim();const b=$('#tkl');if(b)b.textContent=got};
 r.onerror=e=>{bad=e.error};
 r.onend=()=>{if(me!==turn)return;rec=null;if(got){miss=0;return void hear(got,1)}
  if(bad==='not-allowed'||bad==='service-not-allowed')return stop('마이크가 막혀 있어요. 주소 옆의 자물쇠를 눌러 마이크를 허용해 주세요.');
  if(bad&&bad!=='no-speech'&&bad!=='aborted')return stop(bad==='network'?'인터넷이 불안해서 말씀을 못 들었어요.':bad==='audio-capture'?'마이크를 찾지 못했어요.':'말씀을 듣지 못했어요. 다시 눌러 주세요.');
  if(++miss<2)return listen();stop('말씀이 없으셔서 쉬고 있어요. 다시 누르시면 들을게요.')};
 try{r.start()}catch{return stop('마이크를 켜지 못했어요. 다시 눌러 주세요.')}paint()}
/* ---- 대답 ---- */
const answer=async(t,me,m)=>{if(me!==turn)return;say1('o',t);st='speak';live='';if(m)mood(m,'speak');paint();await speak(t);if(me!==turn)return;if(conv)listen();else{st='';paint()}};
const settle=async()=>{for(let i=0;i<160&&V().now().busy;i++)await new Promise(r=>setTimeout(r,250));const n=V().now();return n.note||n.err||'확인하지 못했어요. 화면을 봐 주세요.'};
const asks=P=>P.y==='add'?`${P.a.map(V().tell).join('. 그리고 ')}. 이렇게 넣을까요?`:P.a.length>1?'비슷한 일이 여럿 있어요. 화면에서 골라 주세요.':P.y==='done'?`${P.a[0].t}, 이 일을 마치셨어요?`:P.d?`${P.a[0].t}, 이 날로 미룰까요?`:'언제로 미룰까요? 화면에서 날짜를 골라 주세요.';
const today=()=>{const e=V().evs(),t=V().tks(),hh=x=>x?`${+x.slice(0,2)<12?'오전':'오후'} ${+x.slice(0,2)%12||12}시${+x.slice(3)?` ${+x.slice(3)}분`:''} `:'';const g=HUB.goog?.()||{},no=L&&!g.e?.items;
 return `${no?'구글 일정은 아직 읽지 못했어요.':e.length?`오늘 일정은 ${e.length}건이에요. ${e.slice(0,5).map(x=>hh(x.h)+x.t).join(', ')}.`:'오늘 일정은 없어요.'} ${t.length?`할 일은 ${t.length}건이에요. ${t.slice(0,4).map(x=>x.t).join(', ')}.`:'오늘까지 하실 일은 없어요.'}`};
const WDS='일월화수목금토',stamp=()=>{const d=new Date(Date.now()+324e5);return d.toISOString().slice(0,16).replace('T',' ')+' '+WDS[d.getUTCDay()]};
const DAY=v=>/^\d{4}-\d\d-\d\d$/.test(v)&&!isNaN(new Date(v+'T12:00'))?v:'',HM=v=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v)?v:'';
const item=i=>{const w=names.find(x=>x.t===i.who),ev=i.kind==='event',t=show(i.title).trim().slice(0,80);return {k:ev?'cal':'todo',w:w?.k||null,t:w&&!w.k?`${w.n}님 ${t}`:t,d:DAY(i.date),h:ev?HM(i.time):'',by:''}};
const io=b=>L?.oniTalk?L.oniTalk(b):Promise.reject(Error('연습 화면에서는 AI에게 보내지 않아요. 일정과 할 일은 말씀하시면 돼요.'));
async function think(q,me){const m=hide(q).slice(0,600);st='think';paint();let r;
 try{r=await(R.talk.io||io)({q:m,h:h.slice(-12),now:stamp()})}catch(e){return answer(e.message||'제가 답을 못 만들었어요. 한 번만 다시 말씀해 주세요.',me)}
 if(me!==turn)return;const s=typeof r?.say==='string'&&r.say.trim()?r.say.trim().slice(0,600):'';
 if(r?.act==='add'&&Array.isArray(r.items)){const a=r.items.slice(0,5).map(item).filter(x=>x.t);if(a.length){const no=a.some(x=>x.k==='cal'&&!x.d);keep(m,s||'카드로 보여 드렸어요.');V().propose(a);return answer(no?show(s)||'날짜를 골라 주세요.':asks(V().now().P),me)}}
 if(r?.act==='day'){keep(m,'오늘 일정을 읽어 드렸어요.');return answer(today(),me)}
 if(r?.act==='mail'){keep(m,'메일을 알려 드렸어요.');V().hear('메일 왔어?',1);return answer(V().now().note||V().now().err,me)}
 if(r?.act==='job'&&['나온','노아','하라'].includes(r.job?.to)&&r.job.title){const t=x=>String(x||'').replace(/(고객|손님)\d+/g,'고객');job={to:r.job.to,t:t(r.job.title).slice(0,120),d:t(r.job.detail).slice(0,1000),ok:0};keep(m,s||'맡길 글을 적었어요.');return answer(`${job.to}에게 맡길 글을 적었어요. 글 복사를 누르시고 ${job.to} 대화창에 붙여 주세요.`,me,'give')}
 if(!s)return answer('제가 답을 못 만들었어요. 한 번만 다시 말씀해 주세요.',me);keep(m,s);return answer(show(s),me)}
const keep=(q,a)=>{h.push({r:'u',t:q},{r:'o',t:hide(a).slice(0,800)||'네.'});if(h.length>12)h=h.slice(-12)};
/* 소리에서 온 '세 시'를 '3시'로 */
const HR={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12},num=q=>q.replace(/(^|[\s가-힣])(열한|열두|열|한|두|세|네|다섯|여섯|일곱|여덟|아홉)\s?시(?=\s|에|반|까지|쯤|$)/g,(m,a,b)=>a+HR[b]+'시');
/* 의견이나 말씀 방법을 여쭈시는 것은 화면 열기가 아니라 이야기다 */
const CHAT=/(뭐라고|어떻게\s*(말|하|대|해|풀|달래)|(좋을까|할까|될까|어떨까|괜찮을까)|생각해|어떤\s*말|왜\s|뭐가\s*(좋|어울|나을))/;
async function hear(q0,v){const q=num(q0),me=++turn,n=V().now(),P=n.P;say1('u',q);st='think';
 if(P){if(YES.test(q)){if(n.goog)return answer('구글 허락이 한 번 필요해요. 화면의 단추를 눌러 주세요.',me);
   if(P.y==='add')void V().put();else if(P.a.length===1&&(P.y==='done'||P.d)){const x=P.a[0];X[P.y==='done'?'secd':'secm'](x.tid?'h'+x.tid:x.id)}else return answer(asks(P),me);st='write';paint();const t=await settle();return answer(t,me,V().now().err?'':'bow')}
  if(NO.test(q)){X.secno();return answer('네, 넣지 않을게요.',me)}}
 if(END.test(q)){say1('o','네, 필요하시면 불러 주세요.');return stop()}
 if(V().hear(q,1)){const s=V().now();return answer(s.P?asks(s.P):s.note||s.err||today(),me)}
 /* 화면 열기처럼 이미 아는 부탁은 그 길로. 이야기는 AI에게 */
 if(!CHAT.test(q)&&HUB.say?.(q)){if(open())return answer('네, 열어 드렸어요.',me);say1('o','네, 열어 드렸어요.');conv=0;st='';turn++;void speak('네, 열어 드렸어요.');return}
 /* 글로 여쭈신 것은 메뉴와 책장에서 먼저 찾는다 */
 if(!v&&!conv&&!CHAT.test(q)&&HUB.side?.look?.(q)){log.pop();st='';if(!log.length){X.onitab('do');return}}
 return think(q,me)}
/* ---- 그림 ---- */
const ic=d=>`<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const mic=ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),spk=v=>ic('<path d="M4 9v6h4l5 4V5L8 9z"/>'+(v?'<path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>':'<path d="M17 9.5l5 5M22 9.5l-5 5"/>'));
const jobv=()=>job?`<div class="tkj"><b>${job.to}에게 맡길 일</b><p>${esc(job.t)}</p>${job.d?`<small>${esc(job.d)}</small>`:''}<div><button class="go" data-a="tkcp">${job.ok?'복사했어요':'글 복사'}</button><button data-a="tkjx">지우기</button></div></div>`:'';
const word=()=>live||{listen:'듣고 있어요',think:'생각하고 있어요',speak:'말씀드리고 있어요',write:'적고 있어요'}[st]||'말씀하세요';
/* 이야기하시는 동안에는 보고를 접고 온이가 크게 나온다 */
const stage=()=>`<div class="tks" id="tks" data-m="${am||'idle'}"><button type="button" class="tko" data-a="tkhi" aria-label="온이 부르기"><i id="tkfr" style="${look()}"></i></button><div><p id="tkl" role="status">${esc(word())}</p><span class="tkq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><button type="button" class="tkr" data-a="tkrp">보고 보기</button></div><button type="button" class="rpx" data-a="shut" aria-label="닫기">×</button></div>`;
/* 위에는 방금 나눈 말씀만. 카드나 알림에 이미 보이는 대답은 되풀이하지 않는다 */
const top=()=>{if(!talking())return '';const n=V().now();let l=log.slice(-2);if(l[1]?.r==='o'&&(n.P?.y==='add'||n.note===l[1].t||n.err===l[1].t||job&&/맡길 글을 적었어요/.test(l[1].t)))l=l.slice(0,1);return `${stage()}${l.length?`<div class="tkg" role="log" aria-label="온이와 나눈 이야기">${l.map(m=>`<p class="${m.r}"><span>${m.r==='u'?'대표님':'온이'}</span>${esc(m.t)}</p>`).join('')}</div>`:''}${jobv()}`};
const bar=()=>{const on=talking(),b={listen:'누르면 멈춰요',think:'생각하고 있어요',write:'적고 있어요',speak:'누르면 멈춰요'}[st]||'온이에게 말하기';
 return `<div class="tk${st?' '+st:''}">${on?'':`<p class="tkl" id="tkl" role="status">${esc(live)}</p>`}${SR?`<button type="button" class="tkb" data-a="tkgo">${mic}<span>${b}</span></button>`:'<p class="tkn">이 창은 마이크를 못 써요. 크롬에서 여시거나, 아래 칸을 누르고 자판의 마이크로 말씀하세요.</p>'}</div><div class="tkf">${TTS?`<button type="button" class="${loud?'on':''}" data-a="tksn" aria-pressed="${!!loud}">${spk(loud)}소리 ${loud?'켜짐':'꺼짐'}</button>${log.some(m=>m.r==='o')?'<button type="button" data-a="tkre">다시 듣기</button>':''}`:''}${on?'':'<small>목소리는 브라우저가 글로 바꾸고, AI에는 고객님 이름을 가린 글만 가요.</small>'}</div>`};
/* 쉬는 동안 한 번 더 들려 드리기 */
const again=async(t,m)=>{const me=++turn;st='speak';mood(m||'speak','speak');paint();await speak(t);if(me===turn){st='';paint()}};
const copy=async t=>{try{await navigator.clipboard.writeText(t);return 1}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const r=document.execCommand('copy');a.remove();return r}};
Object.assign(X,{tkgo(){if(conv||st)return stop();try{TTS?.cancel();TTS?.speak(new SpeechSynthesisUtterance(' '))}catch{}pick();conv=1;miss=0;if(!log.length)mood('walk');clearInterval(watch);watch=setInterval(()=>{if(!open())stop()},400);listen()},
 tksn(){loud=loud?0:1;if(!loud)TTS?.cancel();paint()},tkre(){const m=[...log].reverse().find(m=>m.r==='o');if(!m||conv||st)return;loud=1;void again(m.t)},
 tkhi(){if(conv||st)return;void again(['네, 대표님. 말씀하세요.','저 여기 있어요, 대표님.','네, 대표님. 무엇을 도와드릴까요?'][Math.random()*3|0],'hi')},tkrp(){stop();log=[];job=null;live='';am='';clearTimeout(at);paint()},async tkcp(){if(job&&await copy(`[온이가 전하는 대표님 부탁]\n${job.t}${job.d?'\n'+job.d:''}`)){job.ok=1;paint()}},tkjx(){job=null;paint()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(conv||st))stop()});
const clear=V().clear;V().clear=()=>{stop();log=[];h=[];names=[];job=null;live='';return clear()};
R.talk={top,mic:bar,on:talking,say:()=>live,sr:!!SR,hide,show,/* 글로 적으신 말씀도 같은 길로 */typed(q){if(!V().mine())return false;if(conv||rec){turn++;try{rec?.abort()}catch{}rec=null}void hear(q,0);return true}};
};
