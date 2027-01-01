// 가족 토크(연습): 어느 방에서나 오른쪽 위의 "가족 토크"를 누르면 대화가 펼쳐진다. 나의 집, 민주 집, 민아 집이 같은 연습 기록을 읽는다.
// 아직 밖으로 보내지 않는다. 기록은 "우리 TALK" 연습과 같은 곳(이 브라우저)에 담긴다. 사람을 더할 때는 PEOPLE과 ME에 한 줄씩 적는다.
(()=>{'use strict';const stage=document.querySelector('#stage');if(!stage||window.MyonChat)return;
const base=new URL('.',document.currentScript.src),A=f=>new URL(f,base).href,house=window.MyonFamily?window.MyonFamily.C.id:'home';
const ME={home:['mom','Asia/Seoul'],minju:['minju','America/New_York'],mina:['mina','Asia/Seoul']}[house];if(!ME)return;
const [me,zone]=ME,PEOPLE={mom:['엄마','chat/mom.webp'],minju:['민주','chat/minju.webp'],mina:['민아','chat/mina.webp']};
const QUICK=me==='mom'?['밥은 먹었니?','보고 싶다','사랑해']:['나 잘 있어','보고 싶어','사랑해'];
// 예시: 가족의 실제 글과 사진이 아니라 마을 그림과 지어낸 말
const ago=m=>Date.now()-m*6e4,EX=[{from:'mina',time:ago(52),pic:'chat/sea.webp',text:'오늘 바다색 좀 봐'},{from:'minju',time:ago(41),text:'예쁘다! 여기는 벌써 저녁이야'},{from:'mom',time:ago(33),text:'둘 다 밥은 먹었니?'},{from:'minju',time:ago(12),pic:'chat/table.webp',text:'지금 차리는 중'},{from:'mina',time:ago(4),text:'나도 거기 앉고 싶다'}].filter(x=>x);
{const c=document.createElement('link');c.rel='stylesheet';c.href=A('family-chat.css?v=4');document.head.append(c)}
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
const clock=(t,z=zone)=>new Intl.DateTimeFormat('ko-KR',{timeZone:z,hour:'numeric',minute:'2-digit'}).format(t),face=k=>{const i=el('span','fc-face '+k),m=el('img');m.src=A(PEOPLE[k][1]);m.alt='';i.append(m);return i};
// 저장: 기존 연습 대화방과 같은 기록함, 같은 모양
const KEY='talk:rehearsal3:',SEEN='trio-preview-26.seen.'+me,store=window.MYON30Storage;let db;
const open=()=>db??=new Promise((ok,no)=>{const q=window.MYON30DB.open('myon-test28-memories-v1',1);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('entries',{keyPath:'key'}).createIndex('owner','owner');d.createObjectStore('media',{keyPath:'id'})};q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const list=async()=>{const s=(await open()).transaction('entries').objectStore('entries');return new Promise((ok,no)=>{const q=s.getAll(IDBKeyRange.bound(KEY,KEY+'\uffff'));q.onsuccess=()=>ok(q.result.filter(r=>PEOPLE[r.from]).slice(-60));q.onerror=()=>no(q.error)})};
const add=async(text,files)=>{const d=await open(),time=Date.now(),key=KEY+time+'-'+crypto.randomUUID();await new Promise((ok,no)=>{const t=d.transaction('entries','readwrite');t.objectStore('entries').add({key,time,from:me,text,files});t.oncomplete=ok;t.onabort=()=>no(t.error)});try{store.setItem('trio-preview-26.changed',key)}catch{}bus?.postMessage('refresh')};
let bus;try{bus=new BroadcastChannel('trio-preview-26.notices');bus.onmessage=()=>{draw?.();note()}}catch{}
// 사진은 보내기 전에 줄인다(긴 쪽 1600)
const shrink=async f=>{const u=URL.createObjectURL(f),i=new Image();try{i.src=u;await i.decode();const k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.84));if(!b)throw 0;return new File([b],'photo.jpg',{type:'image/jpeg'})}finally{URL.revokeObjectURL(u)}};
const DRAFT='myon-family-chat-draft-v1',draft=v=>{try{if(v===undefined)return store.getItem(DRAFT)||'';v?store.setItem(DRAFT,v):store.removeItem(DRAFT)}catch{return ''}};
let draw,seenEx=false,urls=[];
const seen=()=>{try{return store.getItem(SEEN)||''}catch{return ''}};
function build(body){const top=el('div','fc-top'),h=el('h2','','가족 토크'),p=el('p','fc-two','서울 '+clock(Date.now(),'Asia/Seoul')+'  ·  코틀랜드 '+clock(Date.now(),'America/New_York'));top.append(h,p);
 const tell=el('p','fc-tell','연습이에요. 아직 서로에게 가지 않아요.'),log=el('div','fc-log');log.setAttribute('role','log');log.setAttribute('aria-label','엄마, 민주, 민아의 대화');log.tabIndex=0;
 const row=(m,ex)=>{const own=m.from===me,a=el('div','fc-row'+(own?' own':'')),b=el('div','fc-say');if(!own){a.append(face(m.from));b.append(el('b','',PEOPLE[m.from][0]))}const L=ex?(m.pic?[A(m.pic)]:[]):(m.files||[]).filter(f=>f.type.startsWith('image/')).map(f=>{const u=URL.createObjectURL(f);urls.push(u);return u});for(const s of L){const i=el('img','fc-pic');i.src=s;i.alt=PEOPLE[m.from][0]+'의 사진';i.onload=()=>{log.scrollTop=log.scrollHeight};b.append(i)}if(!ex&&(m.files||[]).some(f=>f.type.startsWith('video/')))b.append(el('p','fc-txt','영상을 남겼어요'));if(m.text)b.append(el('p','fc-txt',m.text));b.append(el('time','',(ex?'예시 · ':'')+clock(m.time)));a.append(b);return a};
 draw=async()=>{let L=[];try{L=await list()}catch{err.textContent='이 브라우저에서는 연습 글을 담을 수 없어요.'}if(!log.isConnected)return;urls.splice(0).forEach(URL.revokeObjectURL);log.replaceChildren(...EX.map(m=>row(m,1)),...L.map(m=>row(m)));log.scrollTop=log.scrollHeight;seenEx=true;try{if(L.length)store.setItem(SEEN,L.at(-1).key)}catch{}note()};
 const quick=el('div','fc-quick'),f=el('form','fc-form'),cam=el('button','fc-cam'),i=el('input'),go=el('button','fc-go'),file=el('input'),err=el('p','fc-err');err.setAttribute('role','status');
 go.onpointerdown=e=>e.preventDefault();new ResizeObserver(()=>{log.scrollTop=log.scrollHeight}).observe(log);const send=async(t,fs=[])=>{err.textContent='';try{await add(t,fs);await draw();window.MyonFamily?.chime?.(659,880)}catch{err.textContent='담지 못했어요. 다시 눌러 주세요.';throw 0}};
 for(const t of QUICK){const b=el('button','',t);b.type='button';b.onclick=()=>send(t).catch(()=>{});quick.append(b)}
 cam.type='button';cam.setAttribute('aria-label','사진 고르기');cam.innerHTML=svg('M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 100 7 3.5 3.5 0 000-7z');cam.onclick=()=>file.click();file.type='file';file.accept='image/*';file.hidden=true;file.onchange=async()=>{const x=file.files[0];file.value='';if(!x)return;try{await send('',[await shrink(x)])}catch{err.textContent='이 사진은 담지 못했어요. 다른 사진을 골라 주세요.'}};
 i.maxLength=300;i.enterKeyHint='send';i.autocomplete='off';i.value=draft();i.oninput=()=>draft(i.value);i.placeholder='한마디';i.setAttribute('aria-label','가족에게 한마디');go.setAttribute('aria-label','남기기');go.innerHTML=svg('M12 19V5M6 11l6-6 6 6');f.append(cam,i,go,file);f.onsubmit=async e=>{e.preventDefault();i.blur();const v=i.value.trim();i.value='';i.focus({preventScroll:true});if(!v)return;try{await send(v);draft(i.value)}catch{i.value=v;draft(v)}};
 body.classList.add('fc-body');body.append(top,tell,log,quick,f,err);draw()}
// 늘 같은 자리: 오른쪽 위. 물건, 안내, 말풍선, 사진에 가리지 않는다. 판이 열리거나 TV를 보는 동안만 숨는다
const call=el('button','fc-open');call.type='button';
function tap(){if(stage.dataset.lens||stage.dataset.tv)return;const g=stage.querySelector('.st-oni');window.MyonLens?.show(g,{title:'가족 토크',pc:[.2,.7],ph:[.5,.3],zpc:1,zph:1,cls:'fc'},build);if(stage.querySelector('.ln-panel.fc'))hold()}
// 휴대폰의 뒤로 가기: 집을 나가지 않고 대화만 접는다
let held=false;function hold(){history.pushState({fc:1},'');held=true;const o=new MutationObserver(()=>{if(stage.querySelector('.ln-panel.fc'))return;o.disconnect();if(held){held=false;if(history.state?.fc)history.back()}});o.observe(stage,{childList:true})}
addEventListener('popstate',()=>{if(held){held=false;window.MyonLens?.close()}});
call.onclick=e=>{e.stopPropagation();tap()};stage.append(call);
async function note(){let L=[];try{L=await list()}catch{}const s=seen(),last=[...EX,...L].findLast(m=>m.from!==me),ex=me==='mom'||seenEx||L.some(m=>m.from===me)?0:EX.filter((m,i)=>m.from!==me&&i>EX.findLastIndex(x=>x.from===me)).length,n=ex+L.filter(m=>m.from!==me&&m.key>s).length;call.replaceChildren(face(last.from),el('span','','가족 토크'));if(n)call.append(el('em','',String(n)));call.setAttribute('aria-label','가족 토크'+(n?', 새 글 '+n+'개':''))}
note();window.MyonChat={open:tap}})();
