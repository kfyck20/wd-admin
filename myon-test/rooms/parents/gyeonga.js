/* 말하는 윤경이: 부모님께는 딸, 시댁에서는 며느리, 민주와 민아에게는 엄마의 말씨로 읽어 드린다. 진짜 통화가 아니라는 것을 늘 함께 보인다.
   직접 녹음한 말이 있으면 그 목소리로, 없으면 기기의 목소리로 읽는다. 녹음은 이 기기(IndexedDB)에만 남고 어디로도 보내지 않는다. 목소리를 흉내 내는 AI는 쓰지 않는다.
   그림 갈아 끼우기: 노아의 그림을 art/ 에 넣고 아래 ART에 이름을 적으면 그 자리에 선다. 비어 있으면 이름표와 말풍선만 보인다(없는 그림을 찾지 않는다). */
window.ParentsSelf=(()=>{'use strict';const H=window.ParentsHouse,G=H.grand,his=H.house==='his';
const ART=Object.fromEntries(['stand','talk','lips','greet','listen','praise','note','walk','face'].map(k=>[k,'art/yun-'+k+'.webp']));// 노아의 윤경이 R2. 모두 같은 바탕(450x816)과 발 자리. lips는 입 둘레만 떼어 얼굴이 같은 stand, talk, greet 위에 겹친다
const me=()=>G?'엄마':H.d.self||'윤경이',batch=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c<11172&&c%28>0},iam=w=>w+(batch(w)?'이에요':'예요');
const CALLS=his?['어머님, 아버님','어머님','아버님','어머니, 아버지','엄마, 아버지','엄마, 아빠']:['엄마, 아버지','엄마, 아빠','엄마','아버지','아빠','어머니, 아버지','어머니','아버님, 어머님'],call=()=>G?'얘들아':H.d.call||CALLS[0];
// 기록에 적힌 "어머니/아버지"를 부르는 말에 맞춘다
const mom=()=>(call().match(/엄마|어머님|어머니/)||[his?'어머님':'엄마'])[0],dad=()=>(call().match(/아빠|아버님|아버지/)||[his?'아버님':'아버지'])[0];
const tone=t=>G?t.replace(/보실래요/g,'볼래').replace(/주세요/g,'줘').replace(/보세요/g,'봐').replace(/하세요/g,'해').replace(/이에요/g,'이야').replace(/예요/g,'야').replace(/요(?=[.?!]|$)/g,''):t.replace(/어머니/g,mom()).replace(/아버지/g,dad());
// 녹음할 수 있는 말. 녹음이 없으면 이 글을 기기 목소리로 읽는다
const SLOT=G?{ghi:['인사',()=>'얘들아, 엄마야.'],gcall:['할머니께 전화하자고',()=>'할머니께 목소리 들려 드리자.'],gphoto:['새 사진',()=>'새 사진 걸어 뒀어. 액자를 눌러 봐.']}:{hi:['인사',()=>call()+', 저 '+iam(me())+'.'],care:['병원 가시는 날',()=>'오늘 병원 가시는 날이에요.'],pill:['약 드실 시간',()=>'약 드실 시간이에요. 드시고 나서 눌러 주세요.'],photo:['새 사진',()=>'새 사진 걸어 두었어요. 벽의 액자를 눌러 보세요.'],night:['밤 인사',()=>'오늘도 애쓰셨어요. 편히 주무세요.'],miss:['보고 싶을 때',()=>'저도 보고 싶어요. 언제든 전화하세요.'],love:['딸이 드리는 말 (1분까지, 아침 인사 때 들려요)',()=>'늘 생각하고 기도하고 있어요. 사랑해요.',60000]};
/* 녹음 보관: 사진첩과 다른 자리에, 집마다 따로 */
const clips={},db=()=>new Promise((ok,no)=>{const r=window.MYON30DB.open('parents-voice-'+H.house,1);r.onupgradeneeded=()=>r.result.createObjectStore('clip',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),run=async(mode,f)=>{const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction('clip',mode),r=f(t.objectStore('clip'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
const hold=c=>{if(clips[c.id])URL.revokeObjectURL(clips[c.id].url);clips[c.id]={...c,url:URL.createObjectURL(new Blob([c.data],{type:c.type}))}};
const loaded=H.demo?Promise.resolve():run('readonly',s=>s.getAll()).then(L=>L.forEach(hold)).catch(()=>{});
async function put(id,blob){const c={id,type:blob.type||'audio/mp4',data:await blob.arrayBuffer(),at:Date.now()};await run('readwrite',s=>s.put(c));hold(c)}
async function drop(id){const c=clips[id];await run('readwrite',s=>s.delete(id));URL.revokeObjectURL(c.url);delete clips[id];return async()=>{const k={id,type:c.type,data:c.data,at:c.at};await run('readwrite',s=>s.put(k));hold(k)}}
/* 모습: 들어오면 손 인사, 평소와 말할 때는 서고, 들을 때는 앉는다. 입은 소리가 나는 동안에만 움직인다 */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let mouth,hail;
function pose(k){clearTimeout(hail);if(k!=='walk')pic.parentNode.classList.remove('come');if(ART.stand)pic.dataset.pose=ART[k]?k:'stand'}
// 말하는 몸짓: 인사에는 손을 들고, 고맙고 반가운 말에는 두 손을 모으고, 나머지는 손을 내밀었다 내렸다 한다
const gesture=i=>{const t=box.children[i]?.textContent||'';return i<1&&/저 |안녕/.test(t)?'greet':/고마|사랑|보고 싶|아멘|기뻐|잘하셨|예쁘/.test(t)?'praise':i%2?'talk':'stand'};
function lips(on){clearTimeout(mouth);const t=pic.querySelector('.p-lips');if(!t)return;t.classList.remove('open');if(!on||still)return;const go=()=>{const o=t.classList.toggle('open');mouth=setTimeout(go,o?170+Math.random()*130:110+Math.random()*120)};go()}
const listen=on=>{if(on)pose('listen');else if(pic.dataset.pose==='listen')pose('stand')};
/* 말하기: 문장마다 차례로. 읽는 문장이 짙게 보인다 */
const canSpeak=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance),audio=new Audio();let turn=0,guard,keepU=[],box,pic,who;
// 기기 안의 한국어 목소리를 먼저 쓴다(글이 밖으로 나가지 않는다)
const voice=()=>{const L=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));return L.find(v=>v.localService)||L[0]};
const cut=t=>t.split(/(?<=[.?!])\s+/).filter(Boolean);
function segs(x){return (Array.isArray(x)?x:[{t:x}]).flatMap(s=>{const c=s.r&&clips[s.r];if(c)return [{t:SLOT[s.r][1](),c}];return cut(s.raw?s.t:tone(s.t)).map(t=>({t}))})}
function show(L){box.replaceChildren(...L.flatMap((s,i)=>{const n=document.createElement('span');n.textContent=s.t;return i?[' ',n]:[n]}))}
function state(on,i=-1,rec=false){const was=document.body.classList.contains('speaking');document.body.classList.toggle('speaking',on);[...box.children].forEach((n,k)=>n.classList.toggle('now',on&&k===i));const n=on&&box.children[i],b=box.parentNode;if(n&&b.scrollHeight>b.clientHeight+2)b.scrollTo({top:i?n.offsetTop-b.clientHeight/2:0,behavior:'smooth'});if(on)who.textContent=rec?'녹음한 목소리예요':'화면이 읽어 드려요';else who.textContent=G?'진짜 통화가 아니야':'진짜 통화가 아니에요';if(on)pose(gesture(i));else if(was&&ART.stand&&pic.dataset.pose!=='listen'){const n=/병원|안과|내과|치과|드실 약|약은/.test(box.textContent)&&!still;pose(n?'note':'stand');if(n)hail=setTimeout(()=>pose('stand'),2400)}lips(on);dispatchEvent(new CustomEvent('gyeonga',{detail:on}))}
function stop(){turn++;clearTimeout(guard);keepU=[];audio.pause();if(canSpeak)speechSynthesis.cancel();state(false)}
function speak(L){stop();const me=turn;let i=0;const end=()=>{if(me===turn){clearTimeout(guard);state(false)}},next=()=>{if(me!==turn)return;clearTimeout(guard);if(i>=L.length)return end();const s=L[i];
  if(s.c){const k=i++;state(true,k,true);audio.src=s.c.url;audio.onended=next;audio.onerror=()=>{if(me===turn)tell([{t:s.t,k}])};const p=audio.play();p?.catch(()=>{if(me===turn)tell([{t:s.t,k}])});return}
  const run=[];while(i<L.length&&!L[i].c)run.push({t:L[i].t,k:i++});tell(run)},
 tell=run=>{if(!canSpeak)return next();state(true,run[0].k);run.forEach((s,n)=>{const u=new SpeechSynthesisUtterance(s.t),v=voice();u.lang='ko-KR';if(v)u.voice=v;u.rate=.85;u.onstart=()=>{if(me===turn)state(true,s.k)};u.onend=u.onerror=()=>{if(me!==turn)return;lips(false);if(n===run.length-1)next()};keepU.push(u);speechSynthesis.speak(u)});guard=setTimeout(next,run.reduce((a,s)=>a+s.t.length*330+900,2500))};next()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function face(){const p=real(),n=document.querySelector('#gy .face'),src=ART.face||p?.face;n.innerHTML=src?'<img alt="">':'';if(src)n.firstChild.src=src;else n.textContent=[...me()][0];document.querySelector('#gy .who b').textContent=me()}
// 진짜 윤경이의 전화번호: 가족이 골라 둔 사람, 없으면 이름이 같은 사람
function real(){return H.d.people.find(p=>p.id===H.d.selfId)||H.d.people.find(p=>p.name===me()||(!G&&(p.name.includes(me())||me()==='윤경이'&&p.name.includes('윤경'))))}
function mount(){const g=document.querySelector('#gy');box=document.querySelector('#say');who=g.querySelector('.who small');pic=g.querySelector('.fig');if(ART.stand){for(const k of ['stand','talk','greet','listen','praise','note','walk','lips'])if(ART[k]){const i=new Image();i.alt='';i.className='p-'+k;i.src=ART[k];pic.append(i)}pic.hidden=false;g.classList.remove('noart');g.classList.add('art')}face();state(false);if(still)return pose('stand');pose('walk');g.classList.add('come');hail=setTimeout(()=>{pose('greet');hail=setTimeout(()=>pose('stand'),2400)},1100)}
/* 가족이 채우는 곳: 말씨와 목소리 */
let recd=null;const KEEP=20000;
function fields({sec,form,row,el,btn,esc,keep,note,again}){const P=H.d.people,cur=real()?.id||'';
 if(!G)sec('말하는 '+esc(me()),form('<label>이름<input name="n" maxlength="8" value="'+esc(me())+'" required></label><label>부르는 말<select name="c">'+CALLS.map(c=>'<option'+(c===call()?' selected':'')+'>'+c+'</option>').join('')+'</select></label><label>진짜 전화번호<select name="p"><option value="">고르지 않음</option>'+P.map(p=>'<option value="'+esc(p.id)+'"'+(p.id===cur?' selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label>','남기기',e=>{const n=e.n.value.trim();if(n&&keep({self:n,call:e.c.value,selfId:e.p.value},'남겼어요.'))again()}));
 sec(G?'엄마 목소리':'직접 녹음한 목소리',el('p','small','녹음은 이 기기에만 남아요. 부모님 기기에 넣으시려면 그 기기에서 녹음하시거나, 꺼낸 파일을 그 기기에서 넣어 주세요.'),clipList(Object.keys(SLOT).filter(k=>!/^(day|pray)/.test(k)),{el,btn,esc,note,again}))}
function clipList(keys,{el,btn,esc,note,again}){const list=el('div','clips');for(const k of keys){const [name,txt]=SLOT[k],c=clips[k],r=el('div','clip','<span><b>'+esc(name)+'</b><small>'+esc(txt())+'</small></span>'),acts=el('p'),no=()=>H.demo&&(note('예시 화면이라 남지 않아요.'),1);
  const save=async b=>{try{if(b.size>3e6)return note('너무 길어요. 조금 짧게 넣어 주세요.');await put(k,b);again();note('이 기기에 남겼어요. 이제 이 목소리로 말해요.')}catch{note('남기지 못했어요. 다시 해 주세요.')}};
  if(c){acts.append(btn('들어 보기',()=>{stop();audio.onended=audio.onerror=null;audio.src=c.url;audio.play().catch(()=>note('이 기기에서는 들을 수 없는 파일이에요.'))}),btn('빼기',async()=>{stop();try{const back=await drop(k);again();note('녹음을 뺐어요.',async()=>{await back();again();note('되돌렸어요.')})}catch{note('빼지 못했어요.')}},'soft'));const a=el('a','soft','파일로 꺼내기');a.href=c.url;a.download=name+(/mp4|m4a|aac/.test(c.type)?'.m4a':/webm/.test(c.type)?'.webm':/mpeg/.test(c.type)?'.mp3':'.audio');acts.append(a)}
  else{const b=btn('녹음하기',async()=>{if(no())return;if(recd)return recd.stop();stop();try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),m=recd=new MediaRecorder(s),L=[];let drop=false;m.ondataavailable=e=>e.data.size&&L.push(e.data);m.onstop=()=>{clearTimeout(t);s.getTracks().forEach(x=>x.stop());recd=null;if(!b.isConnected)drop=true;b.textContent='녹음하기';b.classList.remove('on');if(!drop&&L.length)save(new Blob(L,{type:m.mimeType||L[0].type}))};const t=setTimeout(()=>m.state!=='inactive'&&m.stop(),SLOT[k][2]||KEEP);m.start();b.textContent='다 했어요';b.classList.add('on');note('지금 말씀하세요. '+(SLOT[k][2]?SLOT[k][2]/60000+'분':'20초')+'까지 돼요.')}catch{recd=null;note('마이크를 쓸 수 없어요. "파일 넣기"로 넣어 주세요.')}}),f=el('label','soft file','파일 넣기<input type="file" accept="audio/*">');f.firstElementChild.onchange=e=>{const x=e.target.files[0];if(x&&!no())save(x)};acts.append(b,f)}
  r.append(acts);list.append(r)}return list}
addEventListener('hashchange',()=>{if(recd)try{recd.stop()}catch{}});
return {ART,CALLS,listen,mount,fields,clipList,speak,stop,segs,show,loaded,real,face,me,call,iam,mom,dad,SLOT,canSpeak,clips}})();
