// 가족 토크(연습): 거실의 사진 액자에 꽂힌 쪽지를 누르면 대화가 펼쳐진다. 나의 집, 민주 집, 민아 집이 같은 연습 기록을 읽는다.
// 아직 밖으로 보내지 않는다. 기록은 "우리 TALK" 연습과 같은 곳(이 브라우저)에 담긴다. 사람을 더할 때는 PEOPLE과 ME에 한 줄씩 적는다.
(()=>{'use strict';const stage=document.querySelector('#stage');if(!stage||window.MyonChat)return;
const base=new URL('.',document.currentScript.src),A=f=>new URL(f,base).href,house=window.MyonFamily?window.MyonFamily.C.id:'home';
const ME={home:['mom','home-living','Asia/Seoul'],minju:['minju','minju-room-0','America/New_York'],mina:['mina','mina-my-live','Asia/Seoul']}[house];if(!ME)return;
const [me,room,zone]=ME,PEOPLE={mom:['엄마','../house-assets/oni-leaf-14206659272be648.webp'],minju:['민주','../family-assets/minju-guide-test34.webp'],mina:['민아','../family-assets/mina-guide-test34.webp']};
const QUICK=me==='mom'?['밥은 먹었니?','보고 싶다','사랑해']:['나 잘 있어','보고 싶어','사랑해'];
// 예시: 가족의 실제 글과 사진이 아니라 마을 그림과 지어낸 말
const ago=m=>Date.now()-m*6e4,EX=[{from:'mina',time:ago(52),pic:'../../13/mina47/live/terrace-pc.webp',text:'오늘 바다색 좀 봐'},{from:'minju',time:ago(41),text:'예쁘다! 여기는 벌써 저녁이야'},{from:'mom',time:ago(33),text:'둘 다 밥은 먹었니?'},{from:'minju',time:ago(12),pic:'../minju/live/dining-pc-eve.webp',text:'지금 차리는 중'},{from:'mina',time:ago(4),text:'나도 거기 앉고 싶다'}].filter(x=>x);
{const c=document.createElement('link');c.rel='stylesheet';c.href=A('family-chat.css?v=1');document.head.append(c)}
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
let draw,seenEx=false,urls=[];
const seen=()=>{try{return store.getItem(SEEN)||''}catch{return ''}};
function build(body){const top=el('div','fc-top'),h=el('h2','','가족 토크'),p=el('p','fc-two','서울 '+clock(Date.now(),'Asia/Seoul')+'  ·  코틀랜드 '+clock(Date.now(),'America/New_York'));top.append(h,p);
 const tell=el('p','fc-tell','연습이에요. 아직 서로에게 가지 않아요.'),log=el('div','fc-log');log.setAttribute('role','log');log.setAttribute('aria-label','엄마, 민주, 민아의 대화');log.tabIndex=0;
 const row=(m,ex)=>{const own=m.from===me,a=el('div','fc-row'+(own?' own':'')),b=el('div','fc-say');if(!own){a.append(face(m.from));b.append(el('b','',PEOPLE[m.from][0]))}const L=ex?(m.pic?[A(m.pic)]:[]):(m.files||[]).filter(f=>f.type.startsWith('image/')).map(f=>{const u=URL.createObjectURL(f);urls.push(u);return u});for(const s of L){const i=el('img','fc-pic');i.src=s;i.alt=PEOPLE[m.from][0]+'의 사진';i.onload=()=>{log.scrollTop=log.scrollHeight};b.append(i)}if(!ex&&(m.files||[]).some(f=>f.type.startsWith('video/')))b.append(el('p','fc-txt','영상을 남겼어요'));if(m.text)b.append(el('p','fc-txt',m.text));b.append(el('time','',(ex?'예시 · ':'')+clock(m.time)));a.append(b);return a};
 draw=async()=>{let L=[];try{L=await list()}catch{err.textContent='이 브라우저에서는 연습 글을 담을 수 없어요.'}if(!log.isConnected)return;urls.splice(0).forEach(URL.revokeObjectURL);log.replaceChildren(...EX.map(m=>row(m,1)),...L.map(m=>row(m)));log.scrollTop=log.scrollHeight;seenEx=true;try{if(L.length)store.setItem(SEEN,L.at(-1).key)}catch{}note()};
 const quick=el('div','fc-quick'),f=el('form','fc-form'),cam=el('button','fc-cam'),i=el('input'),go=el('button','fc-go'),file=el('input'),err=el('p','fc-err');err.setAttribute('role','status');
 const send=async(t,fs=[])=>{err.textContent='';try{await add(t,fs);await draw();window.MyonFamily?.chime?.(659,880)}catch{err.textContent='담지 못했어요. 다시 눌러 주세요.';throw 0}};
 for(const t of QUICK){const b=el('button','',t);b.type='button';b.onclick=()=>send(t).catch(()=>{});quick.append(b)}
 cam.type='button';cam.setAttribute('aria-label','사진 고르기');cam.innerHTML=svg('M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 100 7 3.5 3.5 0 000-7z');cam.onclick=()=>file.click();file.type='file';file.accept='image/*';file.hidden=true;file.onchange=async()=>{const x=file.files[0];file.value='';if(!x)return;try{await send('',[await shrink(x)])}catch{err.textContent='이 사진은 담지 못했어요. 다른 사진을 골라 주세요.'}};
 i.maxLength=300;i.placeholder='한마디';i.setAttribute('aria-label','가족에게 한마디');go.setAttribute('aria-label','남기기');go.innerHTML=svg('M12 19V5M6 11l6-6 6 6');f.append(cam,i,go,file);f.onsubmit=async e=>{e.preventDefault();const v=i.value.trim();if(!v)return i.focus();try{await send(v);i.value=''}catch{}};
 body.classList.add('fc-body');body.append(top,tell,log,quick,f,err);draw()}
function tap(b){if(stage.dataset.lens||stage.dataset.swing||stage.dataset.sleep)return;const r=b.getBoundingClientRect(),left=house==='mina';window.MyonLens.show(b,{title:'가족 토크',pc:[left?.74:.26,.5],ph:[.5,.16],zpc:1.5,zph:1.5,cls:'fc'+(left?' left':'')},build)}
// 액자 아래 모서리에 꽂힌 쪽지
async function note(){const w=stage.querySelector('.st-world'),fr=w?.querySelector('.photo9');if(!fr||stage.dataset.room!==room&&house!=='home')return;if(house==='home'&&!/living/.test(stage.dataset.room||''))return;let b=w.querySelector('.fc-note');
 if(!b){b=el('button','st-hit bare fc-note');b.type='button';b.dataset.n='가족 토크';b.append(el('span','st-tag','가족 토크'),el('span','fc-card'));b.onclick=()=>tap(b);w.append(b)}
 Object.assign(b.style,{left:`calc(${fr.style.left} + ${fr.style.width} * ${house==='home'?.72:.5})`,top:`calc(${fr.style.top} + ${fr.style.height})`});
 let L=[];try{L=await list()}catch{}const s=seen(),all=[...EX,...L],last=all.findLast(m=>m.from!==me),fresh=(seenEx?[]:EX.filter((m,i)=>i>EX.findLastIndex(x=>x.from===me))).filter(m=>m.from!==me).length+L.filter(m=>m.from!==me&&m.key>s).length,c=b.querySelector('.fc-card'),t=el('span','fc-line');t.append(el('b','',PEOPLE[last.from][0]),document.createTextNode(last.text||'사진 한 장'));c.replaceChildren(face(last.from),t);if(fresh){const n=el('em','',String(fresh));c.append(n)}b.setAttribute('aria-label','가족 토크'+(fresh?', 새 글 '+fresh+'개':''))}
new MutationObserver(M=>{if(M.some(m=>m.type==='attributes'||[...m.addedNodes].some(n=>n.classList?.contains('st-world'))))note()}).observe(stage,{childList:true,subtree:true,attributes:true,attributeFilter:['data-room']});
note();window.MyonChat={open:()=>{const b=stage.querySelector('.fc-note');b&&tap(b)}}})();
