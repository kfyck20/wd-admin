(()=>{
'use strict';
const $=id=>document.getElementById(id), names={mom:'엄마',minju:'민주',mina:'민아'};
const me=document.querySelector('[data-house]')?.dataset.house||'mom', who=names[me], others=Object.keys(names).filter(k=>k!==me);
const home=me==='mom', dialog=$('parcel'), form=$('parcel-form'), info=$('parcel-info');
function el(tag,text,cls){const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x}
function btn(t,fn,cls){const b=el('button',t,cls);b.type='button';b.onclick=fn;return b}
const row=(...kids)=>{const r=el('div',null,'mrow');r.append(...kids);return r};
function choices(field){
 field.replaceChildren(el('legend','누구에게 보낼까요?'));
 for(const p of others){const label=el('label'),c=el('input');c.type='checkbox';c.name='to';c.value=p;label.append(c,names[p]);field.append(label)}
}
function checked(field){return [...field.querySelectorAll('input:checked')].map(c=>c.value).filter(x=>others.includes(x))}
const scenes=['house-assets/table-97f99033a36742e1.webp','house-assets/seatD-52be91b61581134f.webp','house-assets/seatE-98bcff19bbf2f883.webp'];
const demos={photo:[scenes[0]],album:scenes,video:['family-assets/day.webm']};
const albumKey=(p,id)=>'album:'+p+':'+id, mailKey=(p,id,from)=>'mail:'+p+':'+id+':'+from;
function invitation(p,m,from,text){return {key:mailKey(p,m.id,from),owner:p,kind:'mail',id:m.id,from,text,state:'new',time:Date.now()}}
const gift=document.documentElement.hasAttribute('data-gift');
function openBook(name){return new Promise((resolve,reject)=>{
 const req=window.MYON30DB.open(name,1);
 req.onerror=()=>reject(req.error);
 req.onupgradeneeded=()=>{
  const db=req.result,box=db.createObjectStore('entries',{keyPath:'key'});box.createIndex('owner','owner');
  db.createObjectStore('media',{keyPath:'id'});
 };
 req.onsuccess=()=>resolve(req.result);
})}
const rehearsalBook='myon-test28-memories-v1';
const storage=openBook(gift?'house-book-'+me+'-v1':rehearsalBook);
async function tx(write,fn,book=storage){
 const db=await book;
 return new Promise((ok,bad)=>{
 const t=db.transaction(['entries','media'],write?'readwrite':'readonly');
 let result;
 t.oncomplete=()=>ok(result);t.onabort=()=>bad(t.error||Error('취소됨'));
 fn(t.objectStore('entries'),t.objectStore('media'),v=>result=v,t);
 });
}
// The only cross-preview data is the explicit practice conversation. No album index,
 // addresses, diaries or other participants. Reuse the existing TEST store as-is.
if (gift || home) {
 const prefix='talk:rehearsal3:', end=prefix+'\uffff';
 let shared;
 const write=(fn)=>tx(true,fn,shared??(shared=gift?openBook(rehearsalBook):storage));
 const read=(fn)=>tx(false,fn,shared??(shared=gift?openBook(rehearsalBook):storage));
 const roles=['mom','minju','mina'];
 window.trioRehearsal=Object.freeze({
   add:(from,text,files)=>write((s,_,done)=>{
     if(!roles.includes(from))throw Error('role');
     const time=Date.now(),key=prefix+time+'-'+crypto.randomUUID();
     s.add({key,time,from,text,files});done(key);
   }),
   latest:limit=>read((s,_,done)=>{
     const list=[],q=s.openCursor(IDBKeyRange.bound(prefix,end),'prev');
     q.onsuccess=()=>{const c=q.result;
       if(!c||list.length>=limit){done(list.reverse());return}
       if(roles.includes(c.value.from))list.push(c.value);c.continue()
     }
   }),
   unread:(from,last)=>read((s,_,done)=>{
     const q=s.openCursor(IDBKeyRange.bound(last?.startsWith(prefix)&&last<end?last:prefix,end,true,true),'prev');
     let n=0;q.onsuccess=()=>{const c=q.result;
       if(!c||n>=100){done(n);return}
       if(c.value.from!==from&&roles.includes(c.value.from))n++;
       c.continue();
     }
   })
 });
}
// Use the existing, local TEST album. Entries never leave the selected book.
const bookKey=(owner,id)=>'life:'+owner+':'+id;
window.familyPages=Object.freeze({
 me,
 list:()=>tx(false,(store,_,done)=>{
   const start=bookKey(me,'');
   const q=store.getAll(IDBKeyRange.bound(start,start+'\uffff'));
   q.onsuccess=()=>done(q.result.filter(r=>r.kind==='life'&&r.owner===me).sort((a,b)=>b.time-a.time));
 }),
 save:rows=>tx(true,store=>{for(const row of rows)store.put({...row,kind:'life',key:bookKey(me,row.id),owner:me})}),
 remove:id=>tx(true,store=>store.delete(bookKey(me,id))),
 seed:async()=>{
   if(gift||!window.firstPages)return;
   const initial=await window.firstPages;
   if(!initial)throw Error('bookmark');
   await tx(true,store=>{
     for(const owner of ['mina','minju']){
       const [date,clock,place]=initial[owner],key=bookKey(owner,'birth');
       const q=store.get(key);
       q.onsuccess=()=>{if(!q.result)store.add({owner,key,id:'birth',kind:'life',section:'birth',date,clock,place,time:0,author:'mom',files:[]})};
     }
   });
 }
});
if(gift||document.currentScript.hasAttribute("data-owner-shelf"))return;
const entries=()=>tx(false,(s,_,done)=>{const q=s.index('owner').getAll(me);q.onsuccess=()=>done(q.result.sort((a,b)=>b.time-a.time))});
const media=id=>tx(false,(_,s,done)=>{const q=s.get(id);q.onsuccess=()=>done(q.result)});
function writeStory(id,text){
 return tx(true,s=>{const q=s.get(albumKey(me,id));q.onsuccess=()=>{const a=q.result;if(a){a.stories[me]=text;s.put(a)}}});
}
function decide(msg,accept){
 return tx(true,(s,_,done,t)=>{
 const q=s.get(msg.key);q.onsuccess=()=>{
 const cur=q.result;
 if(!cur||cur.owner!==me||cur.time!==msg.time){t.abort();return}
 if(!accept){cur.state='later';s.put(cur);return}
 const key=albumKey(me,cur.id),r=s.get(key);
 r.onsuccess=()=>{
 const a=r.result||{key,owner:me,id:cur.id,kind:'album',stories:{}};
 a.stories[cur.from]=cur.text;a.time=Date.now();s.put(a);s.delete(cur.key);done(a);
 };
 };
 });
}
const error='저장하지 못했어요. 브라우저의 저장 권한과 여유 공간을 확인해 주세요.';
const many=(to)=>to.map(x=>names[x]).join(' · ');
function source(f){if(typeof f!=='string')return URL.createObjectURL(f);if(window.myonAsset)return window.myonAsset(f);if(window.frameElement?.id==='myon-preview-frame')return parent.myonAsset(f);return (home?'':'../')+f}
const players=new Set();
function stop(root){for(const p of [...players])if(root.contains(p.node)||!p.node.isConnected){p.release();players.delete(p)}}
function show(m){
 const wrap=el('div',null,'mmedia'),stage=el('div'),count=el('span');let index=0,url;
 function clear(){stage.querySelector('video')?.pause();if(url?.startsWith('blob:'))URL.revokeObjectURL(url);stage.replaceChildren()}
 function display(){
 clear();const video=m.type==='영상',v=el(video?'video':'img');
 if(video){v.controls=true;v.playsInline=true;v.preload='metadata'}else v.alt=m.title+' '+(index+1);
 v.onerror=()=>{if(v.isConnected)stage.replaceChildren(el('p','이 파일을 재생하거나 표시할 수 없어요.'))};
 url=source(m.files[index]);v.src=url;stage.append(v);count.textContent=(index+1)+' / '+m.files.length;
 }
 wrap.append(stage);if(m.files.length>1)wrap.append(row(btn('이전',()=>{index=(index+m.files.length-1)%m.files.length;display()}),count,btn('다음',()=>{index=(index+1)%m.files.length;display()})));
 display();players.add({node:wrap,release:clear});return wrap;
}
function label(m){return (m.example?'예시 · ':'')+m.type+(m.type==='앨범'?' '+m.files.length+'장':'')}
const file=$('media-files'),preview=$('parcel-preview'),title=$('parcel-name'),note=$('my-story');
let picked=null;
choices(form.querySelector('fieldset'));
$('parcel-title').textContent=who+'의 추억 보내기';
function pick(files,example=false){
 stop(preview);preview.replaceChildren();info.textContent='';picked=null;
 for(const b of form.querySelectorAll('[data-demo]'))b.setAttribute('aria-pressed',String(demos[b.dataset.demo]===files));
 if(!files.length)return;
 const video=example?files===demos.video:files[0].type.startsWith('video/');
 if(!example&&(files.length>20||files.reduce((s,x)=>s+x.size,0)>52428800||files.some(f=>!f.size)||(video?files.length!==1||!['video/mp4','video/webm'].includes(files[0].type):files.some(f=>!['image/jpeg','image/webp','image/png','image/gif'].includes(f.type))))){info.textContent='사진 1~20장 또는 영상 한 편을 50MB 이내로 골라 주세요.';return}
 picked={type:video?'영상':files.length>1?'앨범':'사진',files,example,title:'미리보기'};
 preview.append(el('small',label(picked)),show(picked));
}
file.onchange=()=>pick([...file.files]);
form.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{file.value='';pick(demos[b.dataset.demo],true)});
document.querySelectorAll('[data-send]').forEach(b=>b.onclick=()=>{info.textContent='';dialog.showModal()});
dialog.querySelector('[data-close]').onclick=()=>dialog.close();
dialog.onclose=()=>{form.reset();pick([])};
form.onsubmit=async e=>{
 e.preventDefault();const to=checked(form);if(!to.length||!picked){info.textContent='받는 사람과 보낼 자료를 골라 주세요.';return}
 const id=crypto.randomUUID(),m={...picked,id,title:title.value.trim()||who+'의 추억 '+picked.type},text=note.value.trim();
 const send=form.querySelector('[type=submit]');send.disabled=true;
 try{
 await tx(true,(s,a)=>{a.add(m);s.add({key:albumKey(me,id),owner:me,kind:'album',id,stories:{[me]:text},time:Date.now()});for(const p of to)s.add(invitation(p,m,me,text))});
 form.reset();pick([]);info.textContent=m.title+' · '+many(to)+' 우편함에 도착했어요. 각자 수락하면 앨범에 담겨요.';info.scrollIntoView({block:'nearest'});refresh();
 }catch{info.textContent=error}finally{send.disabled=false}
};
const inbox=$('mail-memory'),shelves=[...document.querySelectorAll('[data-shelf]')].map(b=>home?$('mom-shelf'):b.closest('section'));
function status(p){p.setAttribute('role','status');return p}
function resetShelf(s){for(const v of s.querySelectorAll('.mem-list,.view-memory')){stop(v);v.hidden=true;v.replaceChildren()}}
async function openShelf(s,focusId){
 resetShelf(s);const list=s.querySelector('.mem-list');list.hidden=false;
 list.append(row(el('h3',who+'의 추억 앨범'),btn('접기',()=>resetShelf(s))));
 try{const albums=(await entries()).filter(a=>a.kind==='album');if(!albums.length)list.append(el('p','우편함에서 받은 앨범을 수락하면 여기서 볼 수 있어요.'));

 for(const a of albums){const m=await media(a.id);const b=btn(m.title,()=>view(s,a,m));b.append(el('small',label(m)+' · '+Object.values(a.stories).filter(Boolean).length+'개의 기억'));list.append(b);
 if(a.id===focusId){view(s,a,m);return}}
 }catch{list.append(el('p',error))}
 list.scrollIntoView({block:'nearest'});
}
function view(s,a,m){
 resetShelf(s);const v=s.querySelector('.view-memory');v.hidden=false;
 v.append(btn('앨범 목록',()=>openShelf(s)),el('h3',m.title),el('small',label(m)),show(m));
 const stories=el('div'),open=btn('그날 이야기 펼치기',()=>{stories.hidden=!stories.hidden;open.textContent=stories.hidden?'그날 이야기 펼치기':'이야기 접기'});
 stories.hidden=true;
 function letters(){
 stories.replaceChildren();
 for(const k of Object.keys(names))if(a.stories[k]){const card=el('details',null,'mstory');card.append(el('summary',names[k]+'의 기억'),el('p',a.stories[k]));stories.append(card)}
 if(!stories.childElementCount)stories.append(el('p','첫 기억을 남겨 보세요.'));
 }
 letters();v.append(open,stories);
 const area=el('textarea');area.maxLength=1500;area.rows=3;area.value=a.stories[me]||'';area.placeholder=who+'의 기억을 적어 주세요.';area.setAttribute('aria-label',who+'의 기억');
 const response=status(el('p')),save=btn('내 기억 저장',async()=>{
 try{await writeStory(m.id,area.value.trim());a.stories[me]=area.value.trim();letters();response.textContent='내 앨범에만 저장했어요.'}catch{response.textContent=error}
 },'keep');
 const share=el('details'),recipients=el('fieldset');choices(recipients);
 share.append(el('summary','내 기억 보내기'),el('small','원본 자료와 내가 쓴 글만 보내요. 다른 사람의 글은 포함하지 않아요.'),recipients,btn('선택한 우편함에 보내기',async()=>{
 const to=checked(recipients),text=area.value.trim();
 if(!to.length||!text||text!==a.stories[me]){response.textContent='내 기억을 먼저 저장하고 받을 사람을 골라 주세요.';return}
 try{await tx(true,s=>{for(const p of to)s.put(invitation(p,m,me,text))});response.textContent=many(to)+' 우편함에 보냈어요. 수락하면 같은 추억에 내 이야기가 더해져요.';share.open=false;choices(recipients)}catch{response.textContent=error}
 },'keep'));
 v.append(el('h3','내 기억 쓰기'),area,save,share,response);v.scrollIntoView({block:'start'});
}
let next=null,epoch=0;
function go(id,page){
 next=id;
 if(home)location.hash=page;
 else if(window.frameElement?.id==='myon-preview-frame')parent.location.hash='family/'+me+'/'+page;
 else location.hash=page;
}
function renderInvite(msg,m){
 const card=el('article',null,'mcard'),notice=status(el('p'));
 const tag=el('small',msg.state==='later'?'나중에 보기':'새 추억');
 card.append(tag,el('h3','추억 한 장이 도착했어요.'));
 const later=btn('나중에',()=>choose(false)),keep=btn('테라스 앨범에 담기',()=>choose(true),'keep');
 async function choose(yes){
 keep.disabled=later.disabled=true;
 try{
 await decide(msg,yes);
 if(!yes){msg.state='later';tag.textContent='나중에 보기';notice.textContent='우편함에 남겨 뒀어요.'}
 else{
 card.replaceChildren(el('h3','테라스 앨범에 담았어요.'),btn('테라스에서 보기',()=>go(m.id,'terrace'),'keep'));
 }
 updateSignal(await entries());
 }catch{notice.textContent=error}finally{keep.disabled=later.disabled=false}
 }
 card.append(row(keep,later),notice);return card;
}
function updateSignal(items){
 const fresh=items.some(i=>i.kind==='mail'&&i.state==='new');
 if(home){$('entry-mailbox').dataset.mem=fresh?'yes':'no';return}
 const lamp=document.querySelector('.signal');lamp.dataset.media=fresh?'new':'none';lamp.hidden=!fresh&&lamp.dataset.letter==='read';lamp.textContent=fresh?'새 추억':'새 편지';
}
async function refresh(){
 const seq=++epoch;stop(inbox);inbox.replaceChildren();shelves.forEach(resetShelf);
 if(home)$('mom-shelf').hidden=!/^#(study|terrace|terrace\/all)$/.test(location.hash);
 const active=shelves.find(s=>!s.hidden);
 if(active&&next){const id=next;next=null;openShelf(active,id)}
 try{
 const all=await entries();if(seq!==epoch)return;updateSignal(all);
 if(home?location.hash!=='#door/mail':inbox.closest('section').hidden)return;
 const msgs=all.filter(i=>i.kind==='mail');
 if(!msgs.length)inbox.append(el('p','도착한 추억은 모두 확인했어요.','note'));
 for(const msg of msgs){const m=await media(msg.id);if(seq!==epoch)return;inbox.append(renderInvite(msg,m))}
 }catch{inbox.append(el('p',error))}
}
for(const s of shelves)s.querySelector('[data-shelf]').onclick=()=>openShelf(s);
window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();refresh()});
window.addEventListener('pageshow',refresh);refresh();
})();
