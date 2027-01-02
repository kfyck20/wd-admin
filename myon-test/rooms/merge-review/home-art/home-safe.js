// 기록 챙기기: 나의 집에 적은 것을 암호로 잠근 파일 하나에 담고, 다른 기기의 나의 집에서 꺼낸다. 밖으로 보내지 않고, 아무것도 지우지 않는다.
// 나의 집 것만 담는다. 같은 브라우저에 민주, 민아 집의 기록이 있어도 넣지 않는다. 새 방이 기록함을 만들면 LS나 DB에 이름을 더한다.
window.MyonSafe=(()=>{'use strict';const stage=document.querySelector('#stage');if(!stage)return;
const PRE='WD:MYON:TEST30:',MAGIC='MYHOME1',MAX=200*1048576,LAST=PRE+'myon-home-safe-last-v1',PKEY='myon.village.prayer.test23.preview-home',MEET=PRE+'myon-village-clock-meetings-test38',PLAY=PRE+'myon-test40-play-v1';
const LS=['myon-test31-study-v1','myon-test40-play-v1','myon-test29-foyer-v1','myon-test27-home-mailbox-v1:welcome-read','myon-esther-english-mom-v1','myon-worship-v1'].map(k=>PRE+k).concat(MEET,'myon-test51-tv-v1');
const TALK='talk:rehearsal3:',own=r=>typeof r?.key==='string'&&(r.key.startsWith(TALK)||r.owner==='mom'&&/^(life|album|mail):mom:/.test(r.key));
// 기록함 이름, 칸, 그 칸에서 나의 집 것 고르기
const DB=[['myon-test24-couple-living-v1','records'],['myon-test23-family-table-v1','records'],['myon-test25-couple-bedroom-v1','listening'],['myon-test30-hobby-v1','creations'],['myon-test21-terrace-scratch-v1','records'],['myon-test28-memories-v1','entries',own],['myon-test28-memories-v1','media']];
const enc=s=>new TextEncoder().encode(s),dec=b=>new TextDecoder().decode(b),J=s=>{try{return JSON.parse(s)}catch{return undefined}},fail=t=>Object.assign(Error(t),{say:t}),day=t=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric'}).format(t);
const derive=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',enc(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
// 기록함은 각 방이 먼저 만든다. 아직 없으면 빈 것으로 본다(기도실만 여기서 만들 수 있다)
const open=(n,make)=>new Promise((ok,no)=>{const q=window.MYON30DB.open(n,1);q.onupgradeneeded=()=>{if(make)q.result.createObjectStore('records');else q.transaction.abort()};q.onsuccess=()=>ok(q.result);q.onerror=()=>make?no(q.error):ok(null);q.onblocked=()=>no(fail('나의 집이 열린 다른 창을 닫고 다시 해 주세요.'))});
const get=(db,s,key)=>new Promise((ok,no)=>{const q=db.transaction(s).objectStore(s)[key===undefined?'getAll':'get'](key);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function read(){const d={ls:{},db:{},pray:null};
 for(const k of LS){let v=localStorage.getItem(k);if(v==null)continue;if(k===MEET){const a=(J(v)||[]).filter(x=>x?.owner==='owner');if(!a.length)continue;v=JSON.stringify(a)}d.ls[k]=v}
 for(const [n,s,pick] of DB){const db=await open(n);if(!db)continue;try{d.db[n+'/'+s]=(await get(db,s)).filter(pick||(()=>true))}finally{db.close()}}
 const M='myon-test28-memories-v1/',ids=new Set((d.db[M+'entries']||[]).map(r=>r.id));if(d.db[M+'media'])d.db[M+'media']=d.db[M+'media'].filter(m=>ids.has(m.id));
 const p=await open('myon-village-prayer-test23',1);try{d.pray=await get(p,'records',PKEY)||null}finally{p.close()}return d}
function count(d){const s=J(d.ls[LS[0]])||{},f=J(d.ls[LS[2]])||{};let n=(s.agenda?.length||0)+(s.people?.length||0)+(s.records?.length||0)+Object.keys(s.days||{}).length+Object.values(f).filter(x=>x&&(x.items?.length||x.stops?.length||x.mirror||x.night)).length+(J(d.ls[MEET])?.length||0)+(J(d.ls['myon-test51-tv-v1'])?.list?.length||0)+(J(d.ls[PRE+'myon-worship-v1'])?.done?.length||0);for(const [k,l] of Object.entries(d.db))if(!k.endsWith('/media'))n+=l.length;return n+(d.pray?.table8?.length||0)}
// 사진과 음악은 따로 모으고 그 자리에는 번호만 남긴다
function flat(v,F){if(v instanceof Blob){F.push(v);return {$file:F.length-1}}if(Array.isArray(v))return v.map(x=>flat(x,F));if(v&&typeof v==='object'&&!(v instanceof Date))return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,flat(x,F)]));return v}
function full(v,F){if(Array.isArray(v))return v.map(x=>full(x,F));if(v&&typeof v==='object'){if(Number.isInteger(v.$file)){if(!F[v.$file])throw fail('파일이 온전하지 않아요.');return F[v.$file]}return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,full(x,F)]))}return v}
function body(d){const F=[],info=flat({v:1,house:'home',made:Date.now(),...d},F);info.files=F.map(f=>({name:f.name,type:f.type,size:f.size,time:f.lastModified}));const head=enc(JSON.stringify(info)),n=new DataView(new ArrayBuffer(4));n.setUint32(0,head.length);return new Blob([n,head,...F])}
async function pack(pw){const d=await read();let b=body(d),light=false;
 if(b.size>MAX){const k='myon-test25-couple-bedroom-v1/listening';d.db[k]=(d.db[k]||[]).filter(r=>!Object.values(r).some(x=>x instanceof Blob));b=body(d);light=true}
 if(b.size>MAX)throw fail('사진과 영상이 너무 많아요. 200MB까지 담을 수 있어요.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 return {n:count(d),light,file:new Blob([MAGIC,salt,iv,await crypto.subtle.encrypt({name:'AES-GCM',iv},await derive(pw,salt),await b.arrayBuffer())],{type:'application/octet-stream'})}}
async function unpack(f,pw){if(f.size>MAX+1048576)throw fail('나의 집 기록 파일이 아니에요.');const b=new Uint8Array(await f.arrayBuffer());const zip=dec(b.slice(0,7))==='MYHOME2';if(!zip&&dec(b.slice(0,7))!==MAGIC)throw fail('나의 집 기록 파일이 아니에요.');
 let p;try{p=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(23,35)},await derive(pw,b.slice(7,23)),b.slice(35))}catch{throw fail('암호가 달라요. 다시 적어 보세요.')}
 if(zip)p=await new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 let at=new DataView(p).getUint32(0)+4;const i=J(dec(p.slice(4,at)));if(i?.house!=='home'||!Array.isArray(i.files))throw fail('나의 집 기록 파일이 아니에요.');
 const F=i.files.map(m=>{const s=p.slice(at,at+=m.size);return m.name===undefined?new Blob([s],{type:m.type}):new File([s],m.name,{type:m.type,lastModified:m.time})});if(at!==p.byteLength)throw fail('파일이 온전하지 않아요.');
 const d=full({ls:i.ls,db:i.db,pray:i.pray||null},F),names=DB.map(x=>x[0]+'/'+x[1]);if(!d.ls||!d.db||!Object.entries(d.ls).every(([k,v])=>LS.includes(k)&&typeof v==='string')||!Object.entries(d.db).every(([k,l])=>names.includes(k)&&Array.isArray(l))||!(d.db['myon-test28-memories-v1/entries']||[]).every(own))throw fail('파일이 온전하지 않아요.');return d}
/* 합치기: 이 기기의 것은 지우지 않는다. 없는 것은 더하고, 같은 기록은 나중에 고친 것을 남긴다 */
const id=x=>x&&typeof x==='object'&&x.id!=null?'#'+x.id:JSON.stringify(x),stamp=r=>{const t=r.updated||r.modified||r.created||r.time||0;return typeof t==='number'?t:Date.parse(t)||0},same=(a,b)=>JSON.stringify(flat(a,[]))===JSON.stringify(flat(b,[]));
function join(a,b,c){if(Array.isArray(a)&&Array.isArray(b)){const has=new Map(a.map(x=>[id(x),x])),add=b.filter(x=>{if(!has.has(id(x)))return true;if(!same(has.get(id(x)),x))c.kept++;return false});c.added+=add.length;return [...a,...add]}
 if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){const o={...a};for(const k of Object.keys(b))if(Object.hasOwn(a,k))o[k]=join(a[k],b[k],c);else{o[k]=b[k];if(b[k]!==''&&b[k]!=null)c.added++}return o}
 if(a===b)return a;if(a===''||a==null||a===false||a===0){if(b!==''&&b!=null)c.added++;return b}if(b!==''&&b!=null&&b!==false)c.kept++;return a}
async function put(d){const c={added:0,kept:0};
 // 기록함마다 한 번에 담는다. 도중에 멈춰도 이미 담긴 것은 그대로이고, 다시 하면 이어서 담긴다
 for(const [k,rows] of Object.entries(d.db)){if(!rows.length)continue;const [n,s]=k.split('/'),media=s==='media',db=await open(n);if(!db)throw fail('기록함을 열지 못했어요. 창을 닫고 다시 해 주세요.');
  try{await new Promise((ok,no)=>{const t=db.transaction(s,'readwrite'),o=t.objectStore(s);t.oncomplete=ok;t.onabort=()=>no(t.error||Error());for(const r of rows){const q=o.get(r[o.keyPath]);q.onsuccess=()=>{const old=q.result;if(!old){o.put(r);if(!media)c.added++}else if(!media&&!same(old,r)){if(stamp(r)>stamp(old)){o.put(r);c.added++}else c.kept++}}}})}finally{db.close()}}
 for(const [k,v] of Object.entries(d.ls)){const cur=localStorage.getItem(k);if(cur===v)continue;const q=k===PLAY?{added:0,kept:0}:c;let w=v;if(cur==null)q.added++;else{const a=J(cur),b=J(v);w=a&&b&&typeof a==='object'&&typeof b==='object'?JSON.stringify(join(a,b,q)):cur}localStorage.setItem(k,w)}
 // 기도실 수첩: 비어 있으면 통째로, 아니면 글만 더한다
 if(d.pray){const db=await open('myon-village-prayer-test23',1);try{await new Promise((ok,no)=>{const t=db.transaction('records','readwrite'),o=t.objectStore('records'),q=o.get(PKEY);t.oncomplete=ok;t.onabort=()=>no(t.error||Error());q.onsuccess=()=>{const old=q.result;if(!old){o.put(d.pray,PKEY);c.added+=d.pray.table8?.length||1;return}const was=c.added,rows=join(old.table8||[],d.pray.table8||[],c);if(c.added>was)o.put({...old,table8:rows,revision:Math.max(old.revision||0,d.pray.revision||0)+1,time:new Date().toISOString()},PKEY);for(const f of ['people','mine'])if(!same(old[f]??null,d.pray[f]??null))c.pray=1}})}finally{db.close()}}
 return c}
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
{const l=el('link');l.rel='stylesheet';l.href=new URL('home-safe.css?v=3',document.currentScript.src).href;document.head.append(l)}
// 주소 안에 잠가 담아 온 이야기. 주소의 # 뒤는 서버로 가지 않는다
const TALE='myon-tale',came=()=>{try{const t=sessionStorage.getItem(TALE);return t?new Blob([Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))]):null}catch{return null}};
// 실제 마이온으로 옮기기: 새 창으로 실제 마이온을 열고, 그 창에만 기록을 건넨다. 여기 기록은 지우지 않는다
const REAL='https://myon.wdwave.kr';
function carry(two,say){const x=el('button','hs-move'),t=el('b','','실제 마이온으로 옮기기'),s=el('small','','파일 없이 한 번에 가요');x.type='button';x.append(t,s);let w=null,d=null;
 addEventListener('message',e=>{if(e.origin!==REAL||!w||e.source!==w)return;if(e.data?.type==='myon-move:ready')d.then(v=>w.postMessage({type:'myon-move:take',d:v,n:count(v)},REAL)).catch(()=>{s.textContent='기록함을 열지 못했어요. 다시 눌러 주세요.'});if(e.data?.type==='myon-move:done'){t.textContent='실제 마이온으로 건너갔어요';s.textContent='여기 기록도 그대로 남아 있어요'}});
 x.onclick=()=>{d=read();d.catch(()=>{});w=window.open(REAL+'/new/move.html');if(!w)say('새 창이 막혔어요. 주소창 옆 알림에서 허용을 눌러 주세요.')};two.before(x)}
async function build(b,tale){const box=tale&&came();b.classList.add('hs');const h=el('h2','',tale?'내 이야기 꽂기':'기록 챙기기'),p=el('p','hs-say'),two=el('div','hs-two'),f=el('form','hs-form'),note=el('p','hs-note');note.setAttribute('role','status');b.append(h,p,two,f,note);f.hidden=true;let n=0,busy=false,mode='';
 const face=()=>{if(tale)return p.textContent='받아 두신 이야기 파일을 골라 주세요.';const t=+localStorage.getItem(LAST);p.textContent=n?'이 기기에 기록 '+n+'개가 있어요. '+(t?day(t)+'에 챙기셨어요.':'아직 챙겨 두지 않으셨어요.'):'이 기기에는 아직 기록이 없어요.'};
 try{n=count(await read());face()}catch(e){p.textContent=e.say||'기록함을 열지 못했어요. 창을 닫고 다시 해 주세요.';return}
 const file=el('input');file.type='file';file.hidden=true;file.setAttribute('aria-label','나의 집 기록 파일');const pw=el('input','hs-pw');pw.type='text';pw.autocomplete='off';pw.autocapitalize='none';pw.spellcheck=false;pw.minLength=8;pw.setAttribute('aria-label','암호');const go=el('button','hs-go');f.append(file,pw,go);
 const pick=m=>{mode=m;if(tale){two.hidden=true;p.textContent=box?'암호를 적고 책에 꽂기를 눌러 주세요.':'이제 암호를 적어 주세요.'}note.textContent=box?'':m==='in'?file.files[0].name:'암호를 잊으시면 열 수 없어요. 꼭 적어 두세요.';f.hidden=false;pw.value='';pw.placeholder=tale?'암호':m==='in'?'그때 정한 암호':'암호 정하기 (8자 이상)';go.textContent=tale?'책에 꽂기':m==='in'?'꺼내기':'파일로 담기';for(const x of two.children)x.setAttribute('aria-pressed',x.dataset.m===m);pw.focus()};
 if(tale){pw.inputMode='numeric';pw.oninput=()=>{note.textContent=''};two.classList.add('one')}
 for(const [m,t,s] of tale?[['in','파일 고르기','my-story-books']]:[['out','파일로 챙기기','잃어버리지 않게'],['in','챙긴 파일 꺼내기','다른 기기의 기록을 여기로']]){const x=el('button');x.type='button';x.dataset.m=m;x.append(el('b','',t),el('small','',s));x.onclick=()=>{if(busy)return;if(m==='in')file.click();else if(!n)note.textContent='아직 담을 기록이 없어요.';else pick('out')};two.append(x)}
 if(!tale&&n)carry(two,t=>{note.textContent=t});
 file.onchange=()=>{if(file.files[0])pick('in')};if(box)pick('in');
 f.onsubmit=async e=>{e.preventDefault();if(busy)return;if(pw.value.length<8){note.textContent='암호는 8자 이상이에요.';return pw.focus()}busy=go.disabled=true;note.textContent=mode==='in'?'꺼내는 중이에요.':'담는 중이에요.';
  try{if(mode==='out'){const r=await pack(pw.value),u=URL.createObjectURL(r.file),a=el('a');a.href=u;a.download='myhome-'+new Date(Date.now()+324e5).toISOString().slice(0,10)+'.myonbag';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);try{localStorage.setItem(LAST,Date.now())}catch{}n=r.n;face();f.hidden=true;note.textContent='기록 '+r.n+'개를 파일에 담아 내려받기로 보냈어요. '+(r.light?'음악은 너무 커서 빠졌어요. ':'')+'내려받은 파일이 있는지 꼭 봐 주세요.'}
   else{const c=await put(await unpack(box||file.files[0],pw.value));if(tale)try{sessionStorage.removeItem(TALE);localStorage.setItem('myon-tale-in',1)}catch{}f.hidden=true;two.hidden=true;p.textContent=tale?(c.added?'이야기 '+c.added+'장이 책에 꽂혔어요.':'이야기가 이미 모두 꽂혀 있어요.'):c.added?'기록 '+c.added+'개가 이 집에 들어왔어요.':'새로 더할 기록이 없어요. 모두 여기 있어요.';note.textContent=(c.kept?'서로 다른 '+c.kept+'곳은 이 기기의 것을 그대로 두었어요. ':'')+(c.pray?'기도실의 사람과 내 정보는 이 기기의 것을 그대로 두었어요.':'');const k=el('button','hs-go',tale?'책장 열기':'집으로');k.type='button';k.onclick=()=>tale?location.replace(location.pathname+'?shelf#study'):location.reload();b.append(k);k.focus()}
  }catch(x){note.textContent=x.say||(x.name==='QuotaExceededError'?'이 기기에 빈자리가 모자라요. 적으신 것은 그대로 있어요.':'하지 못했어요. 적으신 것은 그대로 있어요. 잠시 뒤 다시 해 주세요.')}finally{busy=go.disabled=false}}}
// 브라우저에게 이 집의 기록을 함부로 비우지 말아 달라고 한 번 부탁한다(파이어폭스는 묻는 창이 떠서 하지 않는다)
addEventListener('pointerdown',()=>{try{if(!/Firefox/.test(navigator.userAgent))navigator.storage?.persisted?.().then(y=>y||navigator.storage.persist()).catch(()=>{})}catch{}},{once:true});
// 주소 끝이 ?put#study 면 이야기 꽂기가, ?shelf#study 면 책장이, ?move#study 면 기록 챙기기가 바로 열린다
const tale=()=>window.MyonLens?.show(stage.querySelector('.st-oni'),{title:'내 이야기 꽂기',pc:[.2,.7],ph:[.5,.3],zpc:1,zph:1,cls:'ask'},b=>build(b,true));
{const q=location.search.slice(1);if(q==='put'||q==='shelf'||q==='move'){let n=0;const t=setInterval(()=>{const s=stage.querySelector('button[aria-label="책장"]');if(++n>100)return clearInterval(t);if(!s||!s.offsetParent||!window.MyonLens||!stage.querySelector('.st-oni'))return;clearInterval(t);history.replaceState(null,'',location.pathname+location.hash);setTimeout(()=>q==='put'?tale():q==='move'?window.MyonSafe.open():s.click(),900)},150)}}
return Object.freeze({tale,open:()=>window.MyonLens?.show(stage.querySelector('.st-oni'),{title:'기록 챙기기',pc:[.2,.7],ph:[.5,.3],zpc:1,zph:1,cls:'ask'},build)})})();
