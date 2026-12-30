/* TEST30: 개인 취미방. 운영 기록, 공동 거실, 가족 기록과 독립된 브라우저 저장소. */
(()=>{
'use strict';
const DB='myon-test30-hobby-v1',STORE='creations',SUNO='https://suno.com/',MY_SUNO='https://suno.com/@kfcyk20';
let records=[],active='hobby',loaded=false,problem='',notice='',urls=[],loadPromise;
const root=()=>document.getElementById('hobby-actions');
function el(tag,attrs={},...children){const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>{if(k==='class')n.className=v;else if(k==='onClick')n.onclick=v;else if(v!==null&&v!==undefined)n.setAttribute(k,String(v))});for(const c of children.flat())if(c!==null&&c!==undefined)n.append(c instanceof Node?c:document.createTextNode(String(c)));return n}
const button=(t,fn,cls='hobby-secondary')=>el('button',{type:'button',class:cls,onClick:fn},t);
const link=(t,h,desc)=>el('a',{href:h,class:'hobby-nav'},el('strong',{},t),desc?el('small',{},desc):null);
const suno=()=>el('a',{href:SUNO,target:'_blank',rel:'noopener noreferrer',class:'hobby-primary'},'수노에서 노래 만들기');
const mySuno=()=>el('a',{href:MY_SUNO,target:'_blank',rel:'noopener noreferrer',class:'hobby-song-link'},'내 수노 작품');
const note=t=>el('p',{class:'hobby-note'},t);
const open=()=>{if(!loadPromise)loadPromise=new Promise((resolve,reject)=>{try{const r=window.MYON30DB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('저장소가 다른 창에서 사용 중이에요.'))}catch(e){reject(e)}});return loadPromise};
async function read(){const db=await open();records=await new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});loaded=true;problem=''}
async function put(r){const db=await open();await new Promise((resolve,reject)=>{const t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(r);t.oncomplete=resolve;t.onerror=t.onabort=()=>reject(t.error||Error('기록을 저장할 수 없어요.'))});await read()}
const now=()=>new Date().toISOString();
function localDate(v){return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium'}).format(new Date(v))}
function cleanup(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}
function safeURL(t){const u=new URL(t);if(u.protocol!=='https:'||u.username||u.password)throw Error('https://로 시작하는 안전한 링크를 입력해 주세요.');return u.href}
function field(f,label,tag,attrs={},value=''){const n=el(tag,attrs);if(attrs.type!=='file')n.value=value||'';f.append(el('label',{class:'hobby-field'},el('span',{},label),n));return n}
function draftText(r){return [r.title?'제목: '+r.title:'',r.idea?'창작 아이디어: '+r.idea:'',r.lyrics?'가사:\n'+r.lyrics:'',r.style?'음악 스타일: '+r.style:''].filter(Boolean).join('\n\n')}
async function copyDraft(r,out){const content=draftText(r);try{await navigator.clipboard.writeText(content);out.textContent='복사했어요. 수노에서 직접 붙여넣으면 돼요.'}catch{const area=el('textarea',{'aria-label':'복사할 창작 노트',readonly:'',rows:'6'});area.value=content;out.replaceChildren(document.createTextNode('아래 내용을 선택하여 직접 복사해 주세요.'),area);area.focus();area.select()}}
function form(r=null,finished=false){
 const d=el('dialog',{class:'hobby-dialog','aria-label':finished?'완성곡 담기':'창작 노트'}),f=el('form');d.append(el('h2',{},finished?'완성곡 담기':r?'창작 노트 수정':'새 창작 노트'),f);
 const title=field(f,'제목','input',{type:'text',required:'',maxlength:'100',placeholder:'노래나 창작의 제목'},r?.title);
 const idea=field(f,'떠오른 생각 · 메모','textarea',{rows:'3',maxlength:'3000',placeholder:'이 창작을 시작한 이유나 기억하고 싶은 생각'},r?.idea);
 const lyrics=field(f,'가사','textarea',{rows:'5',maxlength:'10000',placeholder:'직접 쓴 가사나 초안'},r?.lyrics);
 const style=field(f,'음악 분위기 · 수노 프롬프트','textarea',{rows:'3',maxlength:'2000',placeholder:'예: 따뜻한 어쿠스틱, 잔잔한 피아노'},r?.style);
 let url,file;
 if(finished){url=field(f,'수노 완성곡 링크 (선택)','input',{type:'url',placeholder:'https://suno.com/…'},r?.url);file=field(f,'음원 파일 (선택, 20MB 이하)','input',{type:'file',accept:'audio/*'});if(r?.audio)f.append(note('기존 음원: '+r.audioName+' · 새 파일이 없으면 유지합니다.'))}
 const feedback=el('p',{class:'hobby-error',role:'alert'});const submit=el('button',{type:'submit',class:'hobby-primary'},finished?'나의 음악함에 저장':'창작 노트에 저장');
 f.append(note('시험용 내용을 사용하세요. 수노로 자동 전송하지 않으며, 기록은 이 브라우저에만 남습니다.'),feedback,el('div',{class:'hobby-form-buttons'},button('취소',()=>d.close()),submit));
 f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;feedback.textContent='';try{
  if(!title.value.trim())throw Error('제목을 적어 주세요.');
  const data={id:r?.id||crypto.randomUUID(),title:title.value.trim(),idea:idea.value.trim(),lyrics:lyrics.value.trim(),style:style.value.trim(),state:finished?'song':'draft',created:r?.created||now(),modified:now(),scope:'private-hobby-test'};
  if(finished){data.url=url.value.trim()?safeURL(url.value.trim()):'';data.audio=r?.audio||null;data.audioName=r?.audioName||'';const chosen=file.files[0];if(chosen){if(!chosen.type.startsWith('audio/'))throw Error('음원 파일을 선택해 주세요.');if(chosen.size>20*1024*1024)throw Error('20MB 이하의 음원 파일을 선택해 주세요.');data.audio=chosen;data.audioName=chosen.name}if(!data.audio&&!data.url)throw Error('완성곡 링크 또는 음원 파일을 하나 넣어 주세요.')}
  await put(data);notice=finished?'완성곡을 나의 음악함에 담았어요.':'창작 노트를 저장했어요.';d.close();const target=finished?'hobby/songs':'hobby/notes';if(location.hash==='#'+target)render(target);else location.hash=target
 }catch(e){feedback.textContent=e.message||'저장하지 못했어요.';submit.disabled=false}};
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
function recordCard(r){
 const c=el('article',{class:'hobby-record'},el('h3',{},r.title),el('small',{},localDate(r.modified)+(r.state==='song'?' · 완성곡':' · 창작 중')));
 for(const [label,value] of [['떠오른 생각',r.idea],['가사',r.lyrics],['음악 분위기',r.style]])if(value){const det=el('details',{},el('summary',{},label),el('p',{},value));c.append(det)}
 if(r.state==='song'){if(r.audio){const u=URL.createObjectURL(r.audio);urls.push(u);c.append(el('audio',{controls:'',preload:'none',src:u,'aria-label':r.title+' 음원'}))}if(r.url)c.append(el('a',{href:r.url,target:'_blank',rel:'noopener noreferrer',class:'hobby-song-link'},'완성곡 열기'))}
 const feedback=el('div',{class:'hobby-copy-status',role:'status','aria-live':'polite'});
 const actions=el('div',{class:'hobby-card-actions'},button('수정',()=>form(r,r.state==='song')),button('창작 내용 복사',()=>copyDraft(r,feedback)));
 if(r.state==='draft')actions.append(button('완성곡 담기',()=>form(r,true),'hobby-primary'));
 c.append(actions,feedback);return c
}
function render(route='hobby'){
 active=['hobby/notes','hobby/songs'].includes(route)?route:'hobby';cleanup();const host=root();if(!host)return;host.replaceChildren();
 if(active==='hobby'){
  host.append(el('div',{class:'hobby-intro'},suno(),mySuno()),el('nav',{class:'hobby-menu','aria-label':'취미방 메뉴'},link('창작 노트','#hobby/notes','아이디어 · 가사 · 음악 분위기'),link('나의 음악함','#hobby/songs','완성곡 링크 · 음원 모아 듣기')));
 }else{
  const song=active==='hobby/songs',filtered=records.filter(r=>r.scope==='private-hobby-test'&&r.state===(song?'song':'draft')).sort((a,b)=>b.modified.localeCompare(a.modified));
  host.append(el('a',{class:'hobby-back',href:'#hobby'},'취미방으로 돌아가기'),el('div',{class:'hobby-head'},el('h2',{},song?'나의 음악함':'창작 노트'),button(song?'완성곡 추가':'새 노트',()=>form(null,song),'hobby-primary')),song?mySuno():suno());
  if(notice){host.append(el('p',{class:'hobby-saved',role:'status'},notice));notice=''}
  if(!loaded&&!problem)host.append(note('기록을 불러오는 중이에요.'));
  else if(!filtered.length&&!problem)host.append(el('div',{class:'hobby-empty'},song?'아직 담은 완성곡이 없어요.':'떠오른 첫 아이디어를 적어 보세요.'));
  else filtered.forEach(r=>host.append(recordCard(r)));
 }
 if(problem)host.append(el('p',{class:'hobby-error',role:'alert'},problem));
 host.append(note('나만의 취미방 · TEST 기록은 현재 브라우저에만 보관됩니다.')); 
}
function leave(){cleanup()}
// 취미방 그림에서 바로 쓰는 것. 원래 저장소에 그대로 담는다(그림은 state 'picture', 노랫말은 창작 노트).
const quick=async text=>{const t=text.trim();if(!t)throw Error('한 줄을 적어 주세요.');await put({id:crypto.randomUUID(),title:t.slice(0,30),idea:'',lyrics:t.slice(0,10000),style:'',state:'draft',created:now(),modified:now(),scope:'private-hobby-test'})};
const hang=async image=>put({id:crypto.randomUUID(),title:'내 그림',image,state:'picture',created:now(),modified:now(),scope:'private-hobby-test'});
const pictures=async()=>{await read();return records.filter(r=>r.state==='picture'&&r.image).sort((a,b)=>b.created.localeCompare(a.created))};
window.MyonHobby={quick,hang,pictures,render,leave,backRoute:()=>active==='hobby'?'home':'hobby'};
read().then(()=>{if(location.hash.startsWith('#hobby'))render(location.hash.slice(1))}).catch(()=>{problem='시험 저장소를 열지 못했어요. 브라우저의 저장 설정을 확인해 주세요.';if(location.hash.startsWith('#hobby'))render(location.hash.slice(1))})
})();
