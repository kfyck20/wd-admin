// 시절의 책: 서재 책장에 시절마다 한 권. 기록은 옥상 정원의 추억 앨범과 미래의 책(terrace.js)을 그대로 읽고 쓴다.
// 따로 저장하는 곳은 없다. 이 파일은 공개이므로 실제 이야기를 적지 않는다.
window.MyonLifeBooks=(()=>{'use strict';
const P=new URL('../house-assets/',document.currentScript.src).href,MARK={'사람':'#a9584c','일':'#47758b','믿음':'#80689a','꿈':'#9a6a1f'},calm=matchMedia('(prefers-reduced-motion: reduce)');
// 금박 무늬: 씨앗에서 시작해 싹이 트고, 꽃이 피고, 나무가 되고, 다시 아침 해로 이어진다. 잎 한 장을 돌려 가며 그린다
const L=(x,y,a,n=9)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C${n*.25} ${-n*.42} ${n*.7} ${-n*.4} ${n} 0C${n*.7} ${n*.4} ${n*.25} ${n*.42} 0 0z"/>`,S=d=>`<path class="s" d="${d}"/>`,O=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`,ring=(x,y,n,r,l,o=0)=>Array.from({length:n},(_,i)=>{const a=o+i*360/n,t=a*Math.PI/180;return L(+(x+r*Math.cos(t)).toFixed(1),+(y+r*Math.sin(t)).toFixed(1),+a.toFixed(1),l)}).join('');
const FOIL=[S('M9 27H39M24 30C24 36 20 38 18 42M24 30C24 37 27 39 31 41M24 30V44')+L(24,29,-90,15),
 S('M10 41H38M24 41V23')+L(24,24,-150,15)+L(24,24,-30,15),
 S('M24 43V13')+L(24,35,-155,12)+L(24,31,-25,12)+L(24,25,-150,11)+L(24,21,-30,11)+L(24,15,-90,10),
 S('M24 43V24')+L(24,38,-150,12)+L(24,34,-30,12)+L(24,26,-90,19)+L(23,26,-120,16)+L(25,26,-60,16),
 S('M24 43V26')+L(24,40,-25,12)+ring(24,18,8,3.6,9)+O(24,18,2.2),
 S('M24 44V22M24 34L16 26M24 31L32 23')+ring(24,17,11,5,8)+ring(24,17,6,0,5,15)+L(15,27,-150,7)+L(33,24,-30,7),
 S('M10 38C18 36 30 28 39 12')+L(17,35,-95,11)+L(23,31,-100,11)+L(29,25,-110,10)+L(20,34,25,11)+L(27,28,15,11)+L(33,21,5,10)+L(38,14,-65,8)+O(15,42,2)+O(25,38,2.4)+O(34,31,2.2),
 S('M21 42C10 38 7 24 14 12M27 42C38 38 41 24 34 12')+[[12,34,190],[9,27,205],[9,20,225]].map(a=>L(...a,8)).join('')+[[36,34,-10],[39,27,-25],[39,20,-45]].map(a=>L(...a,8)).join('')+[[14,36,-60],[11,28,-45],[12,20,-30]].map(a=>L(...a,7)).join('')+[[34,36,240],[37,28,225],[36,20,210]].map(a=>L(...a,7)).join('')+O(24,42,2),
 S('M8 34H40M13 39H35M18 44H30')+'<path d="M14 31a10 10 0 0 1 20 0z"/>'+[-170,-140,-115,-90,-65,-40,-10].map(a=>{const t=a*Math.PI/180;return L(+(24+13*Math.cos(t)).toFixed(1),+(30+13*Math.sin(t)).toFixed(1),a,8)}).join('')].map(x=>'<svg class="lb-foil" viewBox="0 0 48 48" aria-hidden="true">'+x+'</svg>');
// [이름, 제목, 표지, 가죽 색, 앨범의 시절, 질문]. '앞으로'는 70대 이후의 앨범과 미래의 책을 함께 읽는다
const BOOKS=[['before','태어나기 전','life0-before-6b01af0414e1a276','#f4ecde',['before'],'내가 오기 전, 우리 집은 어떤 모습이었을까요?'],['child','어린 시절','life1-child-3394ae9f1868c17c','#ead8bc',['child'],'어릴 때 가장 좋아하던 놀이는 무엇이었나요?'],['teens','10대','life2-teens-5dd6e10f9328c46f','#d9b898',['teens'],'그때 자주 듣던 노래가 있나요?'],['twenties','20대','life3-twenties-ec940382f64733b7','#c08a76',['twenties'],'처음으로 혼자 떠난 곳은 어디였나요?'],['thirties','30대','life4-thirties-d9d0c97daa37c9d2','#a2665b',['thirties'],'그 무렵 부엌에서는 어떤 냄새가 났나요?'],['forties','40대','life5-forties-5b504756ca9e0e5d','#8a4f4e',['forties'],'가장 많이 걷던 길은 어디였나요?'],['fifties','50대','life6-fifties-3c2da3395d8e22bd','#733b42',['fifties'],'요즘 나를 웃게 하는 것은 무엇인가요?'],['sixties','60대','life7-sixties-cd4b66eb461a9f30','#573832',['sixties'],'60대의 어느 아침을 떠올리면 무엇이 보이나요?'],['dream','나의 꿈','life8-beyond-9d0a9a505501e8f9','#f7f0e4',['later','seventies','beyond'],'꼭 한번 해 보고 싶은 일은 무엇인가요?']]
 .map(([k,t,pic,color,frames,ask],i)=>({k,t,c:'lb'+(i>2&&i<8?' deep':''),color,foil:FOIL[i],img:P+pic+'.webp',frames,dreams:false,ask,year:true}));
// 주제의 책 네 권. 장마다 기록이 따로 모이고, 저장하는 곳은 시절의 책과 같다. [장 이름, 묶음, 질문]
const V=new URL('v12/',document.currentScript.src).href,Y=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric'}).format(new Date()),W=x=>'<svg class="lb-foil" viewBox="0 0 48 48" aria-hidden="true">'+x+'</svg>',
 ch=(t,frame,ask)=>({t,frames:[frame],dreams:false,ask,add:{type:'memory',frame}});
const late=BOOKS.pop(),TOPICS=[
 {k:'me',t:'나라는 사람',color:'#d9b898',img:V+'study-pc.webp',at:'50% 62%',foil:W('<ellipse class="s" cx="24" cy="22" rx="12" ry="15"/><ellipse class="s" cx="24" cy="22" rx="9.4" ry="12.2"/>'+S('M24 37V45M18 45H30')+L(24,29,-90,15)+L(24,28,-150,9)+L(24,28,-30,9)),
  ch:[ch('나의 말','me-say','나를 한마디로 말하면 어떤 사람인가요?'),ch('성향','me-nature','무엇을 할 때 가장 나다운가요?'),ch('검사','me-test','검사에서 마음에 남은 말이 있나요?'),{...ch('참고','me-ref','사주나 점성술에서 기억해 두고 싶은 말이 있나요?'),back:true}]},
 {k:'love',t:'믿음과 사랑',color:'#8a4f4e',deep:1,img:V+'prayer-pc.webp',at:'50% 60%',foil:W('<path d="M24 41C8 30 8 17 15 14c4-1.600 7.500.5 9 4.500 1.500-4 5-6.100 9-4.500 7 3 7 16-9 27z"/>'+L(9,42,-20,9)+L(39,42,-160,9)),
  ch:[ch('신앙','love-faith','요즘 마음에 머무는 말씀이 있나요?'),ch('가족','love-family','가족에게 고마웠던 순간은 언제인가요?'),ch('깨달음','love-insight','살면서 새로 알게 된 것이 있나요?')]},
 {k:'work',t:'일과 배움',color:'#573832',deep:1,img:BOOKS[2].img,at:'50% 60%',foil:W('<path d="M23 20C18 15 11 14 6 15v20c6-1 12 0 17 4zM25 20c5-5 12-6 17-5v20c-6-1-12 0-17 4z"/>'+S('M6 39c7-1 13 1 18 4 5-3 11-5 18-4')+L(24,15,-90,11)+L(22,14,-140,8)+L(26,14,-40,8)),
  ch:[ch('걸어온 길','work-path','일하면서 가장 보람 있던 날은 언제인가요?'),ch('배움','work-learn','요즘 새로 배우는 것은 무엇인가요?'),ch('만든 것','work-make','내 손으로 만들어 자랑스러운 것은 무엇인가요?')]},
 {k:'dream',t:'나의 꿈',color:'#f7f0e4',img:late.img,foil:late.foil,
  ch:[{t:'올해',frames:['dream-'+Y,'later','seventies','beyond'],dreams:[1],ask:Y+'년에 꼭 해 보고 싶은 일은 무엇인가요?',add:{type:'memory',frame:'dream-'+Y}},...[3,5,10,20,30].map(n=>({t:n+'년',frames:[],dreams:[n],ask:n+'년 후의 나는 어떤 모습일까요?',add:{type:'dream',year:n}}))]}
].map(B=>({...B,c:'lb'+(B.deep?' deep':''),year:true}));
const SRC={note:'옮겨 적은 내 이야기',ai:'온이의 풀이 · 아직 확인 전',doc:'검사와 자료'};
const Ear=window.SpeechRecognition||window.webkitSpeechRecognition,MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/></svg>';
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;if(t==='button')n.type='button';return n};
const open=new Map(),now=B=>B.ch?B.ch[open.get(B.k)||0]:B,pages=(B,c=now(B))=>window.MyonTerrace.pages(c.frames,c.dreams),every=async()=>(await Promise.all([...BOOKS,...TOPICS].map(async b=>(await Promise.all((b.ch||[b]).map(c=>pages(b,c)))).flat().map(q=>({b,q}))))).flat();
let urls=[];const url=f=>{const u=URL.createObjectURL(f);urls.push(u);return u},free=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[]};
/* 책 한 권의 속장. h: lens의 writer, ico, I, chime, go, close, 다른 책으로 옮기는 jump. at: 몇째 장(또는 글의 id) */
async function leaf(B,box,h,at=0){let list=[],bad=false;try{if(B.ch&&typeof at==='string')for(let i=0;i<B.ch.length;i++)if((await pages(B,B.ch[i])).some(r=>r.id===at)){open.set(B.k,i);break}list=await pages(B)}catch{bad=true}const C=now(B);
 if(!box.isConnected)return;free();let n=typeof at==='string'?list.findIndex(r=>r.id===at):at;n=Math.max(0,Math.min(list.length-1,n));const p=list[n],turn=i=>leaf(B,box,h,i);
 const old=box.querySelector('.lb-leaf'),w=el('div','lb-leaf'),files=(p?.files||[]).filter(f=>f instanceof Blob),pics=files.filter(f=>f.type.startsWith('image/')&&!f.type.includes('svg')),m=el('img');m.src=pics[0]?url(pics[0]):B.img;m.alt=pics[0]?'이 이야기의 사진':'';if(pics[0])m.className='own';else if(B.at)m.style.objectPosition=B.at;const left=el('div','lb-l'),right=el('div','lb-r');left.append(el('h2','',B.t),m);w.append(left,right);
 if(B.ch){const tb=el('div','lb-tabs'+(B.ch.length>4?' six':''));tb.setAttribute('role','group');tb.setAttribute('aria-label',B.t+'의 장');B.ch.forEach((c,i)=>{if(c.back)return;const b=el('button','',c.t);b.setAttribute('aria-pressed',c===C);b.onclick=()=>{open.set(B.k,i);h.chime(587);leaf(B,box,h)};tb.append(b)});right.append(tb);if(C.back)right.append(el('p','lb-ref','맨 뒤 참고 장이에요. 신앙 이야기와 따로 둡니다.'))}
 const t=el('div','lb-text');
 if(p){if(SRC[p.src])t.classList.add(p.src);t.append(el('p','when',(SRC[p.src]||(p.year?p.year+'년 후의 나':'내가 한 말'))+' · '+(p.date||'').replace(/-0?/g,'. ')));if(p.body){const m=p.body.match(/^(?:(.{1,26})\n\n)?([\s\S]*?)(?:\n\n— (.+))?$/);if(m[1])t.append(el('h3','',m[1]));t.append(el('p','t',m[2]));if(m[3])t.append(el('p','from',m[3]))}
  if(MARK[p.mark]){const k=el('button','lb-mark',p.mark);t.classList.add('marked');k.style.setProperty('--m',MARK[p.mark]);k.setAttribute('aria-label',p.mark+' 책갈피. 같은 책갈피의 다음 이야기로');k.onclick=async()=>{const all=(await every()).filter(x=>x.q.mark===p.mark).map(x=>[x.b,x.q.id]),q=all[(all.findIndex(q=>q[1]===p.id)+1)%all.length];if(q[1]===p.id){say.textContent='이 책갈피는 아직 여기 하나예요.';return}h.chime(659,784);q[0]===B?turn(q[1]):h.jump(q[0],q[1])};t.append(k)}
  for(const f of pics.slice(1)){const i=el('img','more');i.src=url(f);i.alt='이 이야기의 사진';t.append(i)}
  for(const f of files)if(f.type.startsWith('audio/')){const a=el('audio');a.controls=true;a.preload='none';a.src=url(f);t.append(a)}else if(!pics.includes(f)){const a=el('a','lb-file',f.name||'담아 둔 자료');a.href=url(f);a.download=f.name||'자료';t.append(a)}}
 else t.append(el('h3','',bad?'책을 펼치지 못했어요':'아직 하얀 책이에요'),el('p','t',bad?'책장으로 돌아가 다시 펼쳐 주세요.':'떠오르는 장면 하나면 충분해요. 비워 두셔도 좋아요.'));
 right.append(t);const say=el('p','lb-say');say.setAttribute('role','status');
 if(p){const nav=el('div','lb-nav');if(list.length>1){for(const [d,l] of [[-1,'앞 장'],[1,'다음 장']]){const b=el('button','ar'+(d>0?' nx':''));b.innerHTML=h.ico(h.I.back);b.setAttribute('aria-label',l);b.disabled=!list[n+d];b.onclick=()=>{h.chime(587);turn(list[n+d].id)};nav.append(b);if(d<0)nav.append(el('span','',n+1+' / '+list.length))}}
  const e=el('button','ed','고치기');e.onclick=()=>edit(p);nav.append(e);right.append(nav)}
 right.append(say);
 function edit(p){const f=el('form','lb-edit'),a=el('textarea'),ms=el('div','lb-marks'),act=el('div','lb-act'),save=el('button','ln-main','저장하기'),no=el('button','soft','취소');let mark=MARK[p.mark]?p.mark:'';a.value=p.body||'';a.maxLength=30000;a.setAttribute('aria-label','이야기 고치기');save.type='submit';
  for(const k in MARK){const b=el('button','',k);b.style.setProperty('--m',MARK[k]);b.setAttribute('aria-pressed',mark===k);b.onclick=()=>{mark=mark===k?'':k;ms.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.textContent===mark))};ms.append(b)}
  no.onclick=()=>turn(p.id);act.append(no);
  if(p.canRemove){const d=el('button','soft','지우기');let sure=false;d.onclick=async()=>{if(!sure){sure=true;d.textContent='정말 지우기';say.textContent='한 번 더 누르면 지워지고 되돌릴 수 없어요.';return}try{await window.MyonTerrace.remove(p.id);await turn(Math.max(0,n-1))}catch{say.textContent='지우지 못했어요. 다시 눌러 주세요.'}};act.append(d)}
  f.onsubmit=async e=>{e.preventDefault();const v=a.value.trim();if(!v&&!files.length){say.textContent='글을 한 줄 남겨 주세요.';return}save.disabled=true;try{await window.MyonTerrace.edit(p.id,{body:v,mark});h.chime(784,988);await turn(p.id)}catch{save.disabled=false;say.textContent='저장하지 못했어요. 다시 눌러 주세요.'}};
  f.append(a,el('p','lb-cap','책갈피'),ms,save,act,say);w.classList.add('writing');right.replaceChildren(f);box.scrollTop=0;a.focus({preventScroll:true})}
 const f=el('button','ln-main lb-tell','말로 한 장 더하기');f.insertAdjacentHTML('afterbegin',MIC);f.onclick=()=>tell(true);
 /* 말로 쓰는 쪽지: 말씀이 글로 적히고, 손으로 고쳐 저장한다. 저장 전의 글은 이 창이 열려 있는 동안만 잠시 둔다 */
 function tell(talk){const key='myon-life-draft-'+(C.add?.frame||B.k+(C.add?.year||'')),F=el('form','lb-edit'),a=el('textarea'),st=el('p','lb-hear'),act=el('div','lb-act'),mic=el('button','soft',''),save=el('button','ln-main','저장하기'),no=el('button','lb-quit','그만두기');
  const ss={get(){try{return sessionStorage.getItem(key)||''}catch{return ''}},set(v){try{v?sessionStorage.setItem(key,v):sessionStorage.removeItem(key)}catch{}}};
  a.value=ss.get();a.maxLength=30000;a.placeholder=Ear?'편하게 말씀하세요. 여기에 글로 적힙니다.':'자판의 마이크를 누르고 말씀하시거나, 글로 적어 주세요.';a.setAttribute('aria-label',C.t+' 이야기');save.type='submit';st.setAttribute('role','status');
  let on=false,rec=null,quiet=0,watch=0;const show=()=>{mic.textContent=on?'잠깐 멈추기':a.value?'이어서 말하기':'말하기';mic.setAttribute('aria-pressed',on);st.classList.toggle('on',on);if(on)st.textContent='듣고 있어요'},
  stop=m=>{on=false;clearInterval(watch);const r=rec;rec=null;if(r){r.onresult=r.onend=r.onerror=null;try{r.abort()}catch{}}ss.set(a.value.trim());show();st.textContent=m||''},
  hear=()=>{const base=a.value.trim()?a.value.replace(/\s+$/,'')+' ':'',r=rec=new Ear;let got=false,err='';r.lang='ko-KR';r.interimResults=true;r.continuous=!/Android/i.test(navigator.userAgent);
   r.onresult=e=>{if(rec!==r)return;got=true;quiet=0;a.value=base+[...e.results].map(x=>x[0].transcript.trim()).join(' ');a.scrollTop=a.scrollHeight;ss.set(a.value)};
   r.onerror=e=>{err=e.error};
   r.onend=()=>{if(rec!==r)return;if(/not-allowed|service-not-allowed|audio-capture/.test(err))return stop('마이크가 막혀 있어요. 자판의 마이크를 누르고 말씀하셔도 됩니다.');if(err==='network')return stop('말을 알아듣지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.');if(!got&&++quiet>2)return stop('잠시 쉬고 있어요. 다시 누르시면 이어서 적어요.');setTimeout(()=>{if(on&&rec===r)hear()},150)};
   try{r.start()}catch{stop('말하기를 열지 못했어요. 글로 적어 주세요.')}},
  start=()=>{on=true;quiet=0;clearInterval(watch);watch=setInterval(()=>{if(!F.isConnected)stop()},400);show();hear()};
  a.oninput=()=>{if(on)stop();ss.set(a.value);show()};mic.onclick=()=>on?stop():start();no.onclick=()=>{if(on)stop();leaf(B,box,h,at)};
  F.onsubmit=async e=>{e.preventDefault();if(on)stop();const v=a.value.trim();if(!v){st.textContent='한 마디만 들려주세요.';return}save.disabled=true;try{const r=await window.MyonTerrace.add({...(C.add||{type:'memory',frame:B.frames[0]}),body:v});ss.set('');h.chime(784,988);await turn(r.id);const s=box.querySelector('.lb-say');if(s)s.textContent='책에 꽂아 두었어요.'}catch{save.disabled=false;st.textContent='저장하지 못했어요. 글은 그대로 있으니 다시 눌러 주세요.'}};
  if(Ear)act.append(mic);else act.classList.add('one');act.append(save);F.append(el('p','q',C.ask),a,st,act);if(Ear)F.append(el('p','lb-cap','말씀은 휴대폰이나 PC의 말 알아듣기(구글, 애플)를 거쳐 글이 됩니다.'));F.append(no);w.classList.add('writing');right.replaceChildren(F);box.scrollTop=0;show();if(talk&&Ear)start();else a.focus({preventScroll:true})}
 const more=el('button','ln-more','사진과 목소리로 남기기');more.insertAdjacentHTML('beforeend',h.ico(h.I.go));more.onclick=()=>{h.close();h.go('terrace/album/'+B.frames[0]+'/garden')};
 if(B.k==='dream')more.replaceChildren('옥상 정원의 미래의 책 보기'),more.insertAdjacentHTML('beforeend',h.ico(h.I.go)),more.onclick=()=>{h.close();h.go('terrace/future/'+(C.add.year||1))};
 const ref=B.ch?.findIndex(c=>c.back);if(ref>0)more.replaceChildren(C.back?'앞 장으로 돌아가기':'맨 뒤 참고 장 보기'),more.insertAdjacentHTML('beforeend',h.ico(h.I.go)),more.onclick=()=>{open.set(B.k,C.back?0:ref);h.chime(587);leaf(B,box,h)};
 if(!bad)right.append(el('p','q',C.ask),f);if(!bad&&(!B.ch||B.k==='dream'||ref>0))right.append(more);
 if(old){old.replaceWith(w);if(!calm.matches)t.animate([{opacity:0,transform:'translateX(30px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});box.scrollTop=0}else box.append(w)}
return{BOOKS,TOPICS,leaf}})();
