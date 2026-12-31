/* TEST24: only explicitly selected couple-room records; no personal or production records. */
(()=>{
'use strict';
const DB='myon-test24-couple-living-v1', STORE='records';
const labels={talk:'우리 이야기',plan:'우리 약속',album:'우리 앨범',media:'TV·함께 듣는 음악'};
const desc={talk:'함께 나누고 싶은 오늘의 이야기',plan:'두 분이 함께할 약속과 하고 싶은 일',album:'두 분이 함께 보기로 한 사진과 기억',media:'함께 보고 듣고 싶은 영상과 음악'};
let rows=[],active='living',err='',urls=[];
const db=new Promise((resolve,reject)=>{const req=window.MYON30DB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE,{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
function today(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-')}
const root=()=>document.getElementById('living-content');
function el(tag,attrs={},...children){const n=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onClick')n.onclick=v;else if(v!=null)n.setAttribute(k,String(v))}for(const c of children.flat())if(c!=null)n.append(c instanceof Node?c:document.createTextNode(String(c)));return n}
function btn(t,fn,cls='living-action'){return el('button',{type:'button',class:cls,onClick:fn},t)}
const note=t=>el('p',{class:'living-note'},t);
function href(title,route){return el('a',{href:'#'+route},title)}
function external(title,url){return el('a',{href:url,target:'_blank',rel:'noopener noreferrer'},title)}
function mediaURL(blob){const u=URL.createObjectURL(blob);urls.push(u);return u}
function cleanup(){for(const u of urls)URL.revokeObjectURL(u);urls=[]}
window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#living'))cleanup()});
async function load(){const d=await db;rows=await new Promise((res,rej)=>{const r=d.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function save(r){const d=await db;await new Promise((res,rej)=>{const t=d.transaction(STORE,'readwrite');t.objectStore(STORE).put({...r,id:r.id||crypto.randomUUID(),scope:'couple-test',shared:true,updated:new Date().toISOString()});t.oncomplete=res;t.onerror=t.onabort=()=>rej(t.error||Error('저장할 수 없어요.'))});await load()}
const refresh=()=>{if(location.hash.startsWith('#living'))render(location.hash.slice(1))};
load().then(refresh).catch(()=>{err='시험 저장소를 열지 못했어요.';refresh()});
const list=k=>rows.filter(r=>r.type===k&&r.scope==='couple-test'&&r.shared===true).sort((a,b)=>b.date.localeCompare(a.date)||b.updated.localeCompare(a.updated));
function field(f,l,type,value='',attrs={}){const n=el(type==='textarea'?'textarea':'input',type==='textarea'?attrs:{type,...attrs});if(type!=='file')n.value=value??'';f.append(el('label',{},l,n));return n}
function select(f,l,opts,v){const n=el('select');opts.forEach(o=>n.append(el('option',{value:o},o)));n.value=v||opts[0];f.append(el('label',{},l,n));return n}
function check(f,l,v=false,required=false){const n=el('input',{type:'checkbox',required:required?'':null});n.checked=v;f.append(el('label',{class:'living-check'},n,el('span',{},l)));return n}
function edit(type,r){
 const d=el('dialog',{class:'living-form','aria-label':(r?'수정 · ':'새 기록 · ')+labels[type]});const f=el('form');d.append(el('h2',{},(r?'수정 · ':'새 기록 · ')+labels[type]),f);
 const date=field(f,type==='plan'?'약속 날짜':'날짜','date',r?.date||today(),{required:''}),title=field(f,'제목','text',r?.title||'',{required:'',maxlength:120});
 const body=field(f,type==='talk'?'함께 기억할 이야기':type==='plan'?'함께할 일':'함께 남길 한 줄','textarea',r?.body||'',{maxlength:1200});
 let file=null,link=null,kind=null,done=null;
 if(type==='plan')done=check(f,'약속 완료',r?.done);
 if(type==='album')file=field(f,'공동 앨범에 담을 사진','file','',{accept:'image/png,image/jpeg,image/webp,image/gif'});
 if(type==='media'){kind=select(f,'구분',['영상','음악'],r?.kind);link=field(f,'영상·음악 링크 (선택)','url',r?.link||'',{placeholder:'https://'});file=field(f,'함께 듣기로 한 음성 파일 (선택)','file','',{accept:'audio/*'});}
 const consent=check(f,'두 분이 함께 보아도 되는 시험 기록만 담습니다.',!!r,true);
 const error=el('p',{class:'living-error',role:'alert'}),submit=el('button',{type:'submit',class:'primary'},'우리 거실에 저장');
 f.append(note('실제 가족 사진·비밀·개인기록은 입력하지 마세요. 이 TEST 데이터는 현재 브라우저에만 보관됩니다.'),error,el('div',{class:'living-form-actions'},btn('취소',()=>d.close()),submit));
 f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;error.textContent='';try{
  if(!title.value.trim()||!consent.checked)throw Error('제목과 공동 기록 확인을 해 주세요.');
  let data={...r,type,date:date.value,title:title.value.trim(),body:body.value.trim()};
  if(type==='plan')data.done=done.checked;
  if(type==='album'||type==='media'){const selected=file.files[0];if(selected){const valid=type==='album'?['image/png','image/jpeg','image/webp','image/gif'].includes(selected.type):selected.type.startsWith('audio/');if(!valid)throw Error('지원되는 파일을 선택해 주세요.');if(selected.size>15*1024*1024)throw Error('15MB 이하 파일을 선택해 주세요.');data.file=selected;data.fileName=selected.name}}
  if(type==='album'&&!data.file)throw Error('사진을 한 장 선택해 주세요.');
  if(type==='media'){data.kind=kind.value;data.link=link.value.trim();if(data.link){let u=new URL(data.link);if(u.protocol!=='https:'||u.username||u.password)throw Error('안전한 HTTPS 링크를 입력해 주세요.')}if(!data.link&&!data.file)throw Error('링크나 음성 파일을 하나 선택해 주세요.')}
  await save(data);d.close();refresh()
 }catch(e){error.textContent=e.message||'저장하지 못했어요.';submit.disabled=false}};
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
function card(r){
 const c=el('article',{class:'living-card'},el('h3',{},r.title),el('small',{},r.date+(r.type==='plan'?' · '+(r.done?'완료':'예정'):r.type==='media'?' · '+r.kind:'')));
 if(r.type==='album'&&r.file)c.append(el('img',{src:mediaURL(r.file),alt:r.title,loading:'lazy'}));
 if(r.body)c.append(el('p',{},r.body));
 if(r.type==='media'){if(r.file)c.append(el('audio',{controls:'',src:mediaURL(r.file),preload:'none','aria-label':r.title}));if(r.link)c.append(external('저장한 영상·음악 열기',r.link))}
 c.append(btn('기록 수정',()=>edit(r.type,r)));return c
}
function render(route='living'){
 const p=root();if(!p)return;active=route;cleanup();p.replaceChildren();let k=route.split('/')[1];
 if(err)p.append(note(err));
 if(!labels[k]){const nav=el('nav',{class:'living-menu','aria-label':'우리 거실 메뉴'});for(const id of Object.keys(labels))nav.append(el('a',{href:'#living/'+id},labels[id],el('small',{},desc[id])));p.append(nav);return}
 const nav=el('nav',{class:'living-nav','aria-label':'거실 메뉴'},href('거실','living'));for(const id of Object.keys(labels))nav.append(el('a',{href:'#living/'+id,'aria-current':id===k?'page':null},labels[id]));p.append(nav);
 document.getElementById('house-title').textContent=labels[k];document.getElementById('house-greeting').textContent=desc[k];const back=document.getElementById('house-forward');back.textContent='거실로 돌아가기';back.setAttribute('aria-label','거실로 돌아가기');
 if(k==='media')p.append(el('section',{class:'living-tv'},el('strong',{},'거실 TV'),external('YouTube 구독 보기','https://www.youtube.com/feed/subscriptions')),note('영상이나 음악 링크는 직접 눌렀을 때만 외부에서 열립니다.'));
 const action={talk:'우리 이야기 남기기',plan:'함께할 약속 적기',album:'공동 앨범에 사진 담기',media:'영상·음악 담기'}[k];
 p.append(btn(action,()=>edit(k),'primary'));
 const items=list(k);if(!items.length)p.append(note({talk:'오늘 함께 나눈 이야기부터 남겨보세요.',plan:'함께하고 싶은 일을 적어보세요.',album:'두 분이 함께 보고 싶은 사진을 골라 담아보세요.',media:'아직 함께 볼 영상이나 음악이 없어요.'}[k]));for(const item of items)p.append(card(item))
}
const reloadCouple37=()=>{if(location.hash.startsWith('#living'))load().then(refresh).catch(()=>{err='시험 저장소를 열지 못했어요.';refresh()})};window.addEventListener('hashchange',reloadCouple37);window.addEventListener('focus',reloadCouple37);
async function quick(type,text,file,date){const data={type,date:date||today(),title:(text||'').trim().slice(0,120)||today()+' 사진',body:'',shared:true};if(file){if(!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type))throw Error('사진 파일을 골라 주세요.');if(file.size>15*1024*1024)throw Error('15MB 이하 사진을 골라 주세요.');data.file=file;data.fileName=file.name}await save(data);return data}
window.MyonLiving={render,list:async k=>{await load();return list(k)},quick,keep:save,backRoute:()=>active==='living'?'home':'living'}
})();
