// 이사 가방: 이 집에 적은 것을 모두 암호로 잠근 파일 하나에 담고, 새 집에서 푼다. 밖으로 보내지 않고, 옛 집의 기록은 지우지 않는다.
window.MyonMove=(()=>{'use strict';
const NEW=document.documentElement.hasAttribute('data-gift'),PRE=window.MYON_PREFIX||'WD:MYON:TEST30:',ME=document.currentScript.dataset.house,H={
 mina:{name:'민아',ns:'v47.mina.',book:'sisters01-mina-test28-memories-v1',plan:'sisters01-mina-test33-mina-v1',growth:'sisters01-mina-test34-mina-growth-v1',meet:'sisters01-mina-clock-meetings-test38',mail:'sisters01-mina-test28-mina-mailbox-v1:welcome-read'},
 minju:{name:'민주',ns:'',book:'myon-test28-memories-v1',plan:'myon-test32-minju-v1',meet:'myon-village-clock-meetings-test38',mail:'myon-test28-minju-mailbox-v1:welcome-read',pray:'lilac'}}[ME],NS=H.ns,PLAY='myon-test41-'+ME+'-play-v1',BOOK=NS+(NEW?'house-book-'+ME+'-v1':H.book),PRAY='myon-village-prayer-test23',PKEY=H.pray&&'myon.village.prayer.test23.'+(NEW?'gift-':'preview-')+H.pray,MAGIC='MYMOVE1',MAX=200*1048576;
// 옛 집과 새 집에서 이름이 다른 칸
const PAIR=[[H.meet,'house-meetings-'+ME],[H.mail,'gift-'+ME+'-mailbox-v1:welcome-read']].map(p=>p.map(x=>NS+x));
const common=k=>(PAIR.find(p=>p[0]===k)||[,k])[1],here=k=>NEW?k:(PAIR.find(p=>p[1]===k)||[k])[0],mine=k=>k===PLAY||(NS?k.startsWith(NS):[H.plan,...PAIR.flat()].includes(k));
const enc=s=>new TextEncoder().encode(s),dec=b=>new TextDecoder().decode(b),J=s=>{try{return JSON.parse(s)}catch{return undefined}};
const fail=t=>Object.assign(Error(t),{say:t});
const derive=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',enc(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const open=(n=BOOK,make)=>new Promise((ok,no)=>{const q=window.MYON30DB.open(n,make?1:undefined);q.onupgradeneeded=()=>make?q.result.createObjectStore('records'):q.transaction.abort();q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
// 기도실은 수첩 한 권이 기록 하나다
const pray=async()=>{if(!PKEY)return null;const db=await open(PRAY,1);try{return await new Promise((ok,no)=>{const q=db.transaction('records').objectStore('records').get(PKEY);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>no(q.error)})}finally{db.close()}};
// 받은 앨범과 우편함의 사진은 새 집의 "가족 앨범"에서 보이도록 앨범 기록으로 바꾼다. 연습용 예시 그림은 담지 않는다
const WHO={mom:'엄마',minju:'민주',mina:'민아'};
function tidy({rows,media=[],...d}){const by=new Map(media.map(m=>[m.id,m])),got=new Map();for(const r of rows){if(r.kind==='life')continue;const m=by.get(r.id);if(!m||!m.files?.length||!m.files.every(f=>f instanceof Blob))continue;const g=got.get(r.id)||{m,t:0,s:{}};g.t=Math.max(g.t,r.time||0);for(const [k,v] of r.kind==='album'?Object.entries(r.stories||{}):[[r.from,r.text]])if(v)g.s[k]=v;got.set(r.id,g)}
 return {...d,rows:[...rows.filter(r=>r.kind==='life'),...[...got].map(([id,g])=>({key:'life:'+ME+':alb-'+id,id:'alb-'+id,owner:ME,kind:'life',section:'album',author:ME,time:g.t,date:new Date(g.t+324e5).toISOString().slice(0,10),title:g.m.title||'받은 앨범',body:Object.entries(g.s).map(([k,v])=>(WHO[k]||'')+': '+v).join('\n'),files:g.m.files}))]}}
const ownRow=r=>r&&r.owner===ME&&typeof r.key==='string'&&new RegExp('^(life|album|mail):'+ME+':').test(r.key);
async function read(){
 const ls={};for(const k of Object.keys(localStorage))if(k.startsWith(PRE)&&mine(k.slice(PRE.length)))ls[common(k.slice(PRE.length))]=localStorage.getItem(k);
 // 약속 공책은 여러 집이 함께 쓰므로 내가 적은 것만 담는다
 const mk=PAIR[0][1];if(ls[mk]){const a=(J(ls[mk])||[]).filter(x=>x&&x.owner===ME).map(x=>({...x,recipient:''}));a.length?ls[mk]=JSON.stringify(a):delete ls[mk]}
 const db=await open();try{const [rows,keys,vals]=await new Promise((ok,no)=>{const t=db.transaction(['entries','media']),a=t.objectStore('entries').getAll(),b=t.objectStore('media').getAllKeys(),c=t.objectStore('media').getAll();t.oncomplete=()=>ok([a.result,b.result,c.result]);t.onabort=()=>no(t.error)});
 const own=rows.filter(ownRow),ids=new Set(own.map(r=>r.id));return tidy({ls,pray:await pray(),rows:own,media:vals.filter((_,i)=>ids.has(keys[i]))})}finally{db.close()}}
// 사진과 영상은 따로 모으고 그 자리에는 번호만 남긴다
function flat(v,files){if(v instanceof Blob){files.push(v);return {$file:files.length-1}}if(Array.isArray(v))return v.map(x=>flat(x,files));if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,flat(x,files)]));return v}
function full(v,files){if(Array.isArray(v))return v.map(x=>full(x,files));if(v&&typeof v==='object'){if(Number.isInteger(v.$file)){if(!files[v.$file])throw fail('이사 가방이 온전하지 않아.');return files[v.$file]}return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,full(x,files)]))}return v}
async function pack(pw){
 const d=await read(),files=[],info=flat({v:1,house:ME,made:Date.now(),ls:d.ls,rows:d.rows,pray:d.pray},files);info.files=files.map(f=>({name:f.name,type:f.type,size:f.size,time:f.lastModified}));
 const head=enc(JSON.stringify(info)),n=new DataView(new ArrayBuffer(4));n.setUint32(0,head.length);const body=new Blob([n,head,...files]);if(body.size>MAX)throw fail('사진과 영상이 너무 많아. 200MB까지 담을 수 있어.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 return new Blob([MAGIC,salt,iv,await crypto.subtle.encrypt({name:'AES-GCM',iv},await derive(pw,salt),await body.arrayBuffer())],{type:'application/octet-stream'})}
async function unpack(f,pw){
 if(!f||f.size>MAX+1048576)throw fail('이사 가방 파일을 골라 줘.');const b=new Uint8Array(await f.arrayBuffer());if(dec(b.slice(0,7))!==MAGIC)throw fail('이사 가방 파일이 아니야.');
 let p;try{p=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(23,35)},await derive(pw,b.slice(7,23)),b.slice(35))}catch{throw fail('암호가 다르거나 파일이 손상됐어.')}
 let at=new DataView(p).getUint32(0)+4;const info=JSON.parse(dec(p.slice(4,at)));if(info.house!==ME)throw fail('다른 집의 이사 가방이야.');
 const files=info.files.map(m=>{const s=p.slice(at,at+=m.size);return m.name===undefined?new Blob([s],{type:m.type}):new File([s],m.name,{type:m.type,lastModified:m.time})});if(at!==p.byteLength)throw fail('이사 가방이 온전하지 않아.');
 const d=full({ls:info.ls,rows:info.rows,media:info.media||[],pray:info.pray||null},files);if(!d.rows.every(ownRow)||!Object.entries(d.ls).every(([k,v])=>mine(k)&&typeof v==='string'))throw fail('이사 가방이 온전하지 않아.');return tidy(d)}
/* 합치기: 새 집에 이미 적은 것은 그대로 두고, 없는 것만 더한다 */
const id=x=>x&&typeof x==='object'&&x.id!=null?'#'+x.id:JSON.stringify(x);
function join(a,b,c){if(Array.isArray(a)&&Array.isArray(b)){const left={};for(const x of a)left[id(x)]=(left[id(x)]||0)+1;const add=b.filter(x=>{const k=id(x);if(left[k]>0){left[k]--;const old=a.find(y=>id(y)===k);if(JSON.stringify(old)!==JSON.stringify(x))c.kept++;return false}return true});c.added+=add.length;return [...a,...add]}
 if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){const o={...a};for(const k of Object.keys(b))if(Object.hasOwn(a,k))o[k]=join(a[k],b[k],c);else{o[k]=b[k];c.added++}return o}
 if(a===b)return a;if(a===''||a==null||a===false||a===0){c.added++;return b}if(b!==''&&b!=null)c.kept++;return a}
async function put(d){
 const c={added:0,kept:0},before=new Map(),db=await open();let pdb,pnew=false;
 const pput=v=>new Promise((ok,no)=>{const t=pdb.transaction('records','readwrite'),s=t.objectStore('records');v?s.put(v,PKEY):s.delete(PKEY);t.oncomplete=ok;t.onabort=()=>no(t.error||Error())});
 try{
  if(d.pray&&PKEY){const cur=await pray();if(!cur){pdb=await open(PRAY,1);await pput(d.pray);pnew=true;c.added++}else if(cur.time!==d.pray.time)c.pray=1}
  for(const [k0,v] of Object.entries(d.ls)){const k=PRE+here(k0),cur=localStorage.getItem(k);before.set(k,cur);if(cur===v)continue;let w=v;if(cur==null)c.added++;else{const a=J(cur),b=J(v),q=k0===PLAY?{added:0,kept:0}:c;w=a!==undefined&&b!==undefined?JSON.stringify(k0===PLAY?join(b,a,q):join(a,b,q)):(c.kept++,cur)}localStorage.setItem(k,w)}
  await new Promise((ok,no)=>{const t=db.transaction('entries','readwrite'),e=t.objectStore('entries');t.oncomplete=ok;t.onabort=()=>no(t.error||Error());
   const put1=(s,key,r)=>{const q=s.get(key);q.onsuccess=()=>{if(!q.result){s.put(r);c.added++}else if(JSON.stringify(flat(q.result,[]))!==JSON.stringify(flat(r,[])))c.kept++}};for(const r of d.rows)put1(e,r.key,r)})
 }catch(e){for(const [k,v] of before)try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}if(pnew)await pput(null).catch(()=>{});throw e.name==='QuotaExceededError'?fail('이 기기에 빈자리가 모자라. 아무것도 바꾸지 않았어.'):e}finally{db.close();pdb?.close()}
 return c}
/* 가방에 든 것을 사람이 알아볼 말로 센다 */
const count=v=>{v=J(v);return Array.isArray(v)?v.length:0};
function list(d){const s=J(d.ls[NS+H.plan]||'')||{},L=[['편지, 일기, 미래의 책',d.rows.filter(r=>!r.files?.length).length],['사진과 영상이 있는 기록',d.rows.filter(r=>r.files?.length).length],['할 일과 일정',s.plans?.length||0],['나의 기록',s.notes?.length||0],['내려놓은 마음',Object.values(s.rest||{}).filter(Boolean).length],['옷장',count(d.ls[NS+'mina02-closet'])],['용돈 가계부',count(d.ls[NS+'mina04.cash'])],['배움 기록',count(d.ls[NS+H.growth])],['만날 약속',count(d.ls[PAIR[0][1]])],['기도실 수첩',d.pray?1:0]].filter(x=>x[1]);
 const known=new Set([NS+H.plan,NS+'mina02-closet',NS+'mina04.cash',NS+H.growth,PAIR[0][1],PAIR[1][1],PLAY]),more=Object.keys(d.ls).filter(k=>!known.has(k)).length;if(more)L.push(['그 밖의 메모',more]);return L}
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
{const l=el('link');l.rel='stylesheet';l.href=new URL('move.css',document.currentScript.src).href;document.head.append(l)}
const unit=L=>{const u=el('ul');for(const [n,c] of L){const li=el('li','',n);li.append(el('b','',c+'개'));u.append(li)}return u};
async function show(){
 document.getElementById('bag12')?.remove();const g=el('dialog');g.id='bag12';g.dataset.house=ME;g.setAttribute('aria-labelledby','bag12-t');const w=el('div'),h=el('div','top12'),t=el('h2','',NEW?'이사 가방 풀기':'이사 가방 싸기'),x=el('button','x12','×');t.id='bag12-t';x.type='button';x.setAttribute('aria-label','닫기');h.append(t,x);w.append(h);g.append(w);document.body.append(g);let busy=false;
 x.onclick=()=>{if(!busy)g.close()};g.oncancel=e=>{if(busy)e.preventDefault()};g.onclose=()=>g.remove();g.showModal();
 const info=el('p'),note=el('p');note.setAttribute('role','status');const f=el('form'),go=el('button','go12');f.style.cssText='display:grid;gap:16px';f.onsubmit=e=>e.preventDefault();
 const field=(n,a)=>{const l=el('label','',n),i=el('input');Object.assign(i,a);l.append(i);f.append(l);return i};let file;
 if(NEW){info.textContent='옛 집에서 싼 가방을 골라 줘. 새 집에 이미 적은 것은 그대로 둘게.';file=field('이사 가방 파일',{type:'file',accept:'.myonbag'});w.append(info)}
 else{let L;try{L=list(await read())}catch{info.textContent='기록을 열지 못했어. 창을 닫고 다시 해 줘.';w.append(info);return}
  info.textContent=L.length?'이 기기에 적어 둔 것을 모두 담아. 옛 집의 기록은 그대로 남아.':'이 기기에는 아직 담을 기록이 없어.';w.append(info);if(!L.length)return;w.append(unit(L))}
 const pw=field('가방 암호 (8자 이상)',{type:'password',autocomplete:NEW?'off':'new-password'}),pw2=NEW?null:field('암호 한 번 더',{type:'password',autocomplete:'new-password'});
 go.textContent=NEW?'새 집에 풀기':'가방 싸기';f.append(go);w.append(f,note);if(!NEW)w.append(el('p','','암호를 잊으면 다시 열 수 없어. 파일과 암호는 따로 보관해 줘.'));
 go.onclick=async()=>{if(busy)return;if(NEW&&!file.files[0])return note.textContent='이사 가방 파일을 골라 줘.';if(pw.value.length<8)return note.textContent='암호를 8자 이상 적어 줘.';if(pw2&&pw.value!==pw2.value)return note.textContent='두 암호가 달라.';
  busy=go.disabled=true;note.textContent=NEW?'가방을 풀고 있어.':'가방을 싸고 있어.';
  try{if(NEW){const d=await unpack(file.files[0],pw.value),c=await put(d);f.remove();t.textContent=c.added?'이사 끝!':'이미 모두 옮겼어';info.textContent=(c.added?'가방에 있던 것이 새 집에 들어왔어.':'새로 더할 것이 없어.')+(c.kept?' 새 집에서 고쳐 쓴 '+c.kept+'곳은 새 집 것으로 두었어.':'')+(c.pray?' 새 집 기도실에 이미 적은 것이 있어서, 옛 기도실 수첩은 넣지 않았어. 옛 집에는 그대로 있어.':'');note.textContent='';info.after(unit(list(d)));const k=el('button','go12','집 둘러보기');k.onclick=()=>location.reload();g.onclose=()=>location.reload();w.append(k);k.focus()}
   else{const b=await pack(pw.value),u=URL.createObjectURL(b),a=el('a');a.href=u;a.download=H.name+'집-이사가방-'+new Date(Date.now()+324e5).toISOString().slice(0,10)+'.myonbag';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);pw.value=pw2.value='';note.textContent='가방 파일을 내려받기로 보냈어. 내려받은 파일을 꼭 확인해 줘.'}
  }catch(e){note.textContent=e.say||'하지 못했어. 잠시 뒤 다시 해 줘. 기록은 그대로야.'}finally{busy=go.disabled=false}}}
return Object.freeze({open:show})})();
