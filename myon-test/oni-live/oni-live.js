/* 살아 있는 온이: 마을과 나의 집에서 같은 온이가 걸어 나와 듣고, 묻고, 답한다(대표님 "온이가 이음온처럼 활성화 안됬네", 2027-01-02).
   - 답은 oni-words.js에 적어 둔 말에서 고른다. 온이의 AI가 열려 있으면(window.ONI_TALK_STATUS, ONI_TALK_SEND) 모르는 말씀만 AI에게 묻는다.
   - 나눈 말은 이 화면에만 두고 저장하지 않는다. 일정은 카드로 보여 드리고 "넣어 주세요"를 누르시거나 "응" 하셔야 나의 집 일정에 들어간다.
   - 화면마다 다른 것(갈 곳, 일정 넣는 길, 모두 보기)은 oni-village.js, oni-home.js가 알려 준다. */
(()=>{'use strict';if(window.MyonOni)return;const base=document.currentScript.src,IMG=f=>new URL('../village/live/oni-'+f+'.webp',base).href;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),SR=window.SpeechRecognition||window.webkitSpeechRecognition,TTS=window.speechSynthesis;
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;if(t==='button')n.type='button';return n},svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const MIC=svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),STOP=svg('<rect x="7" y="7" width="10" height="10" rx="2"/>'),UP=svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),EAR=v=>svg('<path d="M4 9v6h4l5 4V5L8 9z"/>'+(v?'<path d="M16.5 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>':'<path d="M17 9.500l5 5M22 9.500l-5 5"/>'));
const YES=/^(응+|어|네+|예|그래|좋아|맞아|오케이|ok|그렇게|넣어|부탁해)(요|줘|줘요|주세요|해|해줘|해주세요|넣어줘|좋아)*$/i,NO=/^(아니|아니요|아니야|아냐|아니에요|취소|됐어|괜찮아|하지마|넣지마)(요)?$/,END=/^(이제)?(그만(하자|할게|해)?|끝|쉬어|대화끝|들어가|잘가)(요)?$/;
const PRIVATE=/\d{6}\s*-?\s*[1-4]\d{6}|(?:\d{4}[\s-]?){3}\d{4}|01\d[\s-]?\d{3,4}[\s-]?\d{4}|[\w.+-]+@[\w-]+\.\w+|비밀번호\s*(는|가|:)/;
let P,ui,st='idle',last=null,card=null,hist=[],turn=0,conv=0,rec=null,miss=0,ai=false,ctl=null,loud=true,anim=0,back=null;
try{loud=localStorage.getItem('WD:MYON:oni-sound')!=='off'}catch{}
for(const f of ['smile','blink','wave-1','wave-2','welcome'])new Image().src=IMG(f);
/* 몸짓: 선 모습은 그림 다섯 장과 따로 움직이는 머리, 새싹, 입. 걷기, 듣기, 글쓰기, 편지 드리기는 이음온 온이의 이어지는 그림줄에 마이온 옷 색을 입힌 것(img/).
   그림줄: [장수, 차례, 한 장 시간, 되풀이 시작 자리(-1은 한 번만)] */
const STRIP={walk:[8,[0,1,2,3,4,5,6,7,0,1,2,3],100,-1],listen:[8,[0,1,2,3,4,5,4,3],200,3],think:[8,[0,1,2,3,4,5,6,7],130,0,'write'],write:[8,[0,1,2,3,4,5,6,7],130,0],give:[6,[0,1,2,3,4,5],150,5]},SHEET=k=>new URL('img/'+(STRIP[k][4]||k)+'.webp?v=1',base).href;
for(const k of ['walk','listen','write','give'])new Image().src=SHEET(k);
const ACT={idle:[['smile',2600],['blink',170],['smile',1900],['blink',150],['smile',180],['blink',150]],hi:[['wave-1',300],['wave-2',300],['wave-1',300],['wave-2',300],['wave-1',260]],listen:[['smile',2100],['blink',160]],speak:[['smile',900],['welcome',1100],['smile',500],['blink',150],['wave-1',800]],joy:[['welcome',380],['blink',420],['welcome',500]]};
function act(k,then){clearTimeout(anim);if(!ui)return;ui.root.dataset.m=k;let i=0;const Z=STRIP[k];ui.root.classList.toggle('strip',!!Z);if(Z){const [n,f,ms,lp]=Z;ui.strip.style.backgroundImage='url('+SHEET(k)+')';ui.strip.style.backgroundSize=n*100+'% 100%';const t=()=>{if(!ui)return;ui.strip.style.backgroundPosition=f[i]/(n-1)*100+'% 0';if(calm.matches)return;anim=setTimeout(()=>{if(++i>=f.length){if(lp<0)return act(then||'idle');i=lp}t()},ms)};return t()}
 const L=ACT[k],step=()=>{if(!ui)return;if(i===L.length){if(then)return act(then);i=0}const [f,ms]=L[i++];for(const p of ui.pics)p.src=IMG(f);ui.root.classList.toggle('calm-arms',f==='smile'||f==='blink');if(!calm.matches)anim=setTimeout(step,ms)};step()}
const mood=s=>{st=s;if(!ui)return;act(s);ui.root.dataset.st=s;ui.mic.innerHTML=(s==='listen'||conv?STOP:MIC)+'<span>'+(s==='listen'?'듣고 있어요. 누르면 멈춰요':s==='think'?'생각하고 있어요':conv?'누르면 멈춰요':'온이에게 말하기')+'</span>'};
/* 소리: 기기 안의 목소리가 있을 때만 읽는다. 글이 밖으로 나가지 않게 */
const voice=()=>(TTS?.getVoices()||[]).find(v=>/^ko/i.test(v.lang)&&v.localService);
const speak=t=>new Promise(go=>{const v=loud&&voice();if(!v)return setTimeout(go,Math.min(3800,900+t.length*45));const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.voice=v;u.rate=1.02;u.pitch=1.15;let d=0;const f=()=>{if(!d){d=1;clearTimeout(w);go()}},w=setTimeout(f,4000+t.length*260);u.onend=u.onerror=f;TTS.cancel();TTS.speak(u)});
function quiet(){turn++;conv=0;ctl?.abort();try{rec?.abort()}catch{}rec=null;TTS?.cancel();if(ui)mood('idle')}
/* 화면에 대답 놓기: 한마디와 단추 두 개까지 */
function line(t){ui.line.textContent=t;if(!calm.matches)ui.line.animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})}
function buttons(L){ui.acts.replaceChildren(...L.map(([t,f,main])=>{const b=el('button',main?'main':'',t);b.onclick=()=>f();return b}))}
async function answer(a,q){const me=++turn;if(q){ui.you.textContent=q;ui.you.hidden=false}else ui.you.hidden=true;last=a;card=a.card||null;line(a.t);
 ui.card.hidden=!card;if(card){ui.card.replaceChildren(el('b','',card.when),el('strong','',card.title),el('small','','이 기기의 나의 집 일정에 들어가요.'));buttons([[card.yes||'넣어 주세요',()=>agree(),1],['아니에요',()=>decline()]])}else buttons((a.a||[]).slice(0,a.tips?3:2));
 if(q){hist.push({role:'user',text:q.slice(0,300)},{role:'oni',text:a.t.slice(0,300)});hist=hist.slice(-6)}
 mood('speak');if(a.act)act(a.act);else if(a.joy)act('joy','speak');await speak(a.t);if(me!==turn||!ui)return;if(a.go){conv=0;ui.root.classList.add('away');act('walk');await new Promise(r=>setTimeout(r,calm.matches?0:850));if(me!==turn||!ui)return;leave();return a.go()}if(conv)return listen();mood('idle')}
function agree(){const c=card;if(!c)return;card=null;let ok=false;try{ok=c.save()!==false}catch{}const me=++turn;ui.card.hidden=true;buttons([]);line('네, 적고 있어요.');act('write');setTimeout(()=>{if(me===turn&&ui)answer(ok?{t:c.done||'네, 일정에 넣었어요.',joy:1,a:[P.agendaLink()]}:{t:'지금은 일정에 넣지 못했어요. 일정을 열어 직접 적어 주세요.',a:[P.agendaLink()]},'네')},calm.matches?0:1100)}
function decline(){card=null;answer({t:'네, 그대로 둘게요. 다시 말씀하셔도 돼요.'},'아니에요')}
/* 듣고 대답하기 */
async function ask(raw,spoken){const q=String(raw).trim().slice(0,300);if(!q||!ui)return;if(!spoken&&(conv||rec)){conv=0;try{rec?.abort()}catch{}rec=null}ctl?.abort();TTS?.cancel();const k=q.toLowerCase().replace(/[\s.,!?~…"'“”‘’]/g,'');
 if(YES.test(k)){if(card)return agree();if(last?.a?.length&&!last.tips)return last.a[0][1]()}
 if(NO.test(k)){if(card)return decline();return answer({t:'네, 알겠어요. 필요하시면 또 불러 주세요.'},q)}
 if(END.test(k)){conv=0;return answer({t:'네, 저는 여기 있을게요. 언제든 불러 주세요.'},q)}
 if(PRIVATE.test(q))return answer({t:'번호나 비밀번호는 저에게도 말씀하지 않으셔도 돼요. 그 부분은 빼고 다시 말씀해 주세요.'});
 const a=window.MyonOniWords.answer(q,k,P);if(a)return answer(a,q);
 if(ai){const me=++turn;ui.you.textContent=q;ui.you.hidden=false;line('음, 잠깐만요.');buttons([]);mood('think');ctl=new AbortController();try{const r=await window.ONI_TALK_SEND({message:q,history:hist.slice(-6),signal:ctl.signal});if(me!==turn||!ui)return;if(r?.remaining===0)ai=false;if(r?.answer)return answer({t:r.answer},q)}catch{if(me!==turn||!ui)return}return answer({t:'지금은 대답을 받지 못했어요. 조금 뒤에 다시 말씀해 주세요.'},q)}
 answer(window.MyonOniWords.unknown(q,P),q)}
function listen(){if(!conv||!ui)return;const me=++turn,r=rec=new SR;let got='',bad='';r.lang='ko-KR';r.interimResults=true;r.continuous=false;
 r.onresult=e=>{if(me!==turn)return;got=[...e.results].map(x=>x[0].transcript).join(' ').trim();ui.you.hidden=false;ui.you.textContent=got};
 r.onerror=e=>{bad=e.error};r.onend=()=>{if(me!==turn)return;rec=null;if(got){miss=0;return ask(got,1)}
  if(/not-allowed|service/.test(bad))return rest('마이크가 막혀 있어요. 주소 옆의 자물쇠를 눌러 마이크를 허용해 주세요.');if(bad==='network')return rest('인터넷이 불안해서 말씀을 못 들었어요.');if(bad==='audio-capture')return rest('마이크를 찾지 못했어요. 글로 적어 주셔도 돼요.');
  if(++miss<2)return listen();rest('말씀이 없으셔서 쉬고 있어요. 다시 누르시면 들을게요.')};
 try{r.start()}catch{return rest('마이크를 켜지 못했어요. 글로 적어 주셔도 돼요.')}mood('listen')}
function rest(t){quiet();line(t)}
/* 온이의 자리 */
function build(){const root=el('section','oni-live');root.setAttribute('role','dialog');root.setAttribute('aria-label','온이와 이야기');root.classList.toggle('night',!!P.night());
 const veil=el('div','ol-veil'),x=el('button','ol-x','×'),top=el('div','ol-top'),stage=el('button','ol-oni'),body=el('span','ol-body'),pics=['bd','hd','lf'].map(c=>el('img',c)),strip=el('i','ol-strip'),talk=el('div','ol-talk'),you=el('p','ol-you'),ln=el('p','ol-line'),wave=el('span','ol-wave'),crd=el('div','ol-card'),acts=el('div','ol-acts'),foot=el('div','ol-foot'),mic=el('button','ol-mic'),f=el('form','ol-ask'),i=el('input'),go=el('button','ol-go'),opt=el('div','ol-opt'),ear=el('button','ol-ear'),all=el('button','ol-all',P.allName),note=el('small','ol-note');
 x.setAttribute('aria-label','닫기');stage.setAttribute('aria-label','온이');for(const p of pics)p.alt='';body.append(...pics);body.insertAdjacentHTML('beforeend','<svg class="ol-mouth" viewBox="0 0 760 1000" aria-hidden="true"><g><path d="M361 389Q390 401 420 389Q423 424 390 426Q358 424 361 389Z" fill="#4a1f1c"/><path d="M371 413Q390 402 410 413Q404 424 390 424Q377 424 371 413Z" fill="#e88480"/></g></svg>');stage.append(body,strip);
 wave.setAttribute('aria-hidden','true');for(let n=0;n<5;n++)wave.append(el('i'));ln.setAttribute('role','status');i.type='text';i.maxLength=300;i.autocomplete='off';i.enterKeyHint='send';i.placeholder=SR?'글로 적으셔도 돼요':'여기에 적어 주세요';i.setAttribute('aria-label','온이에게 적기');go.type='submit';go.innerHTML=UP;go.setAttribute('aria-label','보내기');
 talk.append(you,ln,wave);top.append(stage,talk);f.append(i,go);opt.append(ear,all);if(SR)foot.append(mic);foot.append(f,opt,note);root.append(x,top,crd,acts,foot);document.body.append(veil,root);
 ui={root,veil,pics,strip,line:ln,you,card:crd,acts,mic,input:i,note};you.hidden=crd.hidden=true;
 const mark=()=>{ear.innerHTML=EAR(loud)+'<span>소리 '+(loud?'켜짐':'꺼짐')+'</span>';ear.setAttribute('aria-pressed',loud)};mark();ear.onclick=()=>{loud=!loud;try{localStorage.setItem('WD:MYON:oni-sound',loud?'on':'off')}catch{}if(!loud)TTS?.cancel();mark()};
 const hint=()=>{note.textContent=(ai?'모르는 말씀은 온이의 AI에게 물어봐요. ':'')+(SR?'목소리는 브라우저가 글로 바꿔요. ':'')+'나눈 말은 저장하지 않아요.'};hint();
 x.onclick=veil.onclick=close;all.onclick=()=>{leave();P.all()};f.onsubmit=e=>{e.preventDefault();const q=i.value;i.value='';q.trim()?ask(q):i.focus()};
 mic.onclick=()=>{if(conv||st==='listen')return rest('네, 멈췄어요. 다시 누르시면 들을게요.');try{TTS?.cancel()}catch{}conv=1;miss=0;ui.you.hidden=true;line('네, 말씀하세요.');buttons([]);listen()};
 stage.onclick=()=>{if(conv||st==='think')return;answer({t:['네, 대표님. 저 여기 있어요.','부르셨어요? 말씀하세요.','헤헤, 간지러워요.'][Math.random()*3|0],joy:1})};
 if(window.ONI_TALK_STATUS&&window.ONI_TALK_SEND){const c=new AbortController();Promise.resolve(window.ONI_TALK_STATUS({signal:c.signal})).then(r=>{ai=!!r?.open&&r.remaining!==0;if(ui)hint()}).catch(()=>{ai=false})}}
function leave(){if(!ui)return;quiet();clearTimeout(anim);const u=ui;ui=null;u.root.remove();u.veil.remove();document.documentElement.classList.remove('oni-on');removeEventListener('keydown',key,true)}
function close(){leave();hist=[];last=card=null;back?.focus?.({preventScroll:true})}
const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();close()}};
function open(){if(ui||!P)return;back=document.activeElement;build();document.documentElement.classList.add('oni-on');addEventListener('keydown',key,true);const h=window.MyonOniWords.hello(P);answer(h);if(calm.matches)act('hi','speak');else{ui.root.classList.add('come');act('walk','hi');const me=turn;setTimeout(()=>{if(!ui)return;ui.root.classList.remove('come');if(me===turn&&st!=='listen')act('hi',st==='speak'?'speak':'idle')},1180)}ui.root.tabIndex=-1;ui.root.focus({preventScroll:true})}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(conv||st==='speak'))quiet()});addEventListener('pagehide',leave);
window.MyonOni={open,close,ask,start(p){P=p;if(window.MyonOniWait){window.MyonOniWait=0;open()}},get state(){return {ready:!!P,open:!!ui,st,ai,card:!!card}}}})();
