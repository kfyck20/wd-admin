/* TEST23: preserve original family table/ledger concepts, isolated test-only records. */
(()=>{
'use strict';
const DB='myon-test23-family-table-v1', STORE='records';
const parents=['엄마','아빠','시어머니','시아버지'],children=['민주','민아'];let personal=false;const people=()=>personal?children:parents;
const labels={care:'가족 챙김',food:'음식 바구니',meal:'식사 쪽지',letter:'식탁 위 편지',ledger:'부부 살림장부'};
const descriptions={care:'양가 부모님에게 마음을 쓰는 일',food:'좋았던 음식, 사진, 가게 기록',meal:'함께 먹은 한 끼와 기억',letter:'전하고 싶은 마음을 식탁에',ledger:'공동생활비·공동 수입과 지출'};
const root=()=>document.getElementById('family-table-content');
let records=[],selected=parents[0],preview=false,letterPerson='',month=today().slice(0,7),query='',active='table',error='';
function today(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-')}
const won=n=>Number(n).toLocaleString('ko-KR')+'원';
function el(tag,attrs={},...children){const n=document.createElement(tag);for(const[k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onClick')n.onclick=v;else if(k==='text')n.textContent=v;else if(v!==undefined&&v!==null)n.setAttribute(k,String(v))}for(const c of children.flat())if(c!=null)n.append(c instanceof Node?c:document.createTextNode(String(c)));return n}
function button(text,fn,cls='table-soft'){return el('button',{type:'button',class:cls,onClick:fn},text)}
const link=(t,r)=>el('a',{href:'#'+r},t);
const empty=t=>el('p',{class:'table-empty'},t);
const box=(title,...items)=>el('section',{class:'table-box'},el('h3',{},title),...items);
const list=type=>records.filter(r=>r.type===type).sort((a,b)=>b.date.localeCompare(a.date)||b.updated.localeCompare(a.updated));
let dbPromise=new Promise((resolve,reject)=>{const req=window.MYON30DB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE,{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
async function load(){const db=await dbPromise;records=await new Promise((resolve,reject)=>{const req=db.transaction(STORE).objectStore(STORE).getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function write(row){const db=await dbPromise;const data={...row,id:row.id||crypto.randomUUID(),updated:new Date().toISOString()};await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(data);tx.oncomplete=resolve;tx.onerror=tx.onabort=()=>reject(tx.error||Error('저장 실패'))});await load();return data}
function safeRefresh(){if((location.hash.startsWith('#table')||location.hash.startsWith('#study/family')))render(location.hash.slice(1))}
load().then(safeRefresh).catch(()=>{error='기록함을 열지 못했어요. 브라우저 설정을 확인해 주세요.';safeRefresh()});
function formField(p,label,type,value='',opts={}){const control=el(type==='textarea'?'textarea':'input',type==='textarea'?opts:{type,...opts});if(type!=='file')control.value=value??'';p.append(el('label',{},label,control));return control}
function select(p,label,options,value){const control=el('select');for(const entry of options){const [v,t]=Array.isArray(entry)?entry:[entry,entry];control.append(el('option',{value:v},t))}control.value=value??(Array.isArray(options[0])?options[0][0]:options[0]);p.append(el('label',{},label,control));return control}
function check(p,label,checked=false){const x=el('input',{type:'checkbox'});x.checked=checked;p.append(el('label',{class:'table-check'},x,el('span',{},label)));return x}
function dialog(title,build){
 const old=document.querySelector('.table-dialog');if(old){old.close();old.remove()}
 const d=el('dialog',{class:'table-dialog','aria-label':title});d.append(el('h2',{},title));const content=el('div');d.append(content);document.body.append(d);d.onclose=()=>d.remove();build(content,d);d.showModal();
}
function compose(title,label,build,after){dialog(title,(p,d)=>{
 const f=el('form'), get=build(f), msg=el('p',{class:'table-error',role:'alert'}),submit=el('button',{type:'submit',class:'primary'},label);
 f.append(el('p',{class:'table-note'},'여기 적으신 것은 이 기기에만 담겨요. 보내지지 않아요.'),msg,el('div',{class:'table-row'},button('취소',()=>d.close()),submit));
 f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;msg.textContent='';try{const row=await get();await write(row);d.close();if(after)after(row);safeRefresh()}catch(err){msg.textContent=err.message||'저장하지 못했습니다.';submit.disabled=false}};
 p.append(f)
})}
function record(row,details,fn,picture=false){return el('button',{type:'button',class:'table-record',onClick:fn},picture&&row.picture?el('img',{src:row.picture,alt:'음식 사진'}):null,el('strong',{},row.title),el('small',{},details))}
function peoplePills(current,change){return el('div',{class:'table-pills'},...people().map(p=>el('button',{type:'button','aria-pressed':String(p===current),onClick:()=>change(p)},p)))}
function readRow(row,details,edit,extra=[]){dialog(row.title,(p,d)=>{p.append(el('p',{class:'table-note'},details));if(row.picture)p.append(el('img',{class:'table-picture',src:row.picture,alt:row.title}));if(row.memo||row.body)p.append(el('p',{style:'white-space:pre-wrap;overflow-wrap:anywhere'},row.memo||row.body));p.append(...extra,el('div',{class:'table-row'},button('닫기',()=>d.close()),button('기록 수정',edit,'primary')))})}
function careEdit(r){
 compose(r?'챙김 기록 수정':'가족 챙김 기록','챙김 기록 저장',p=>{
  const person=select(p,'누구를 챙길까요?',people(),r?.person||selected);
  const kind=select(p,'종류',['안부·전화','방문·약속','생일·기념일','식사·선물','건강 챙김','기타'],r?.kind);
  const date=formField(p,'챙길 날짜','date',r?.date||today(),{required:''});
  const title=formField(p,'무엇을 챙길까요?','text',r?.title||'',{required:'',maxlength:120});
  const memo=formField(p,'기억할 말','textarea',r?.memo||'',{maxlength:800});
  const done=check(p,'챙김 완료',r?.done),share=check(p,'부부가 함께 챙길 일로 표시',r?.shared);if(personal)share.closest('label').style.display='none';
  const set=()=>{const locked=personal||children.includes(person.value);share.disabled=locked;if(locked)share.checked=false};person.onchange=set;set();
  return ()=>{if(!title.value.trim())throw Error('챙길 일을 적어 주세요.');return {...r,type:'care',person:person.value,kind:kind.value,date:date.value,title:title.value.trim(),memo:memo.value.trim(),done:done.checked,shared:!personal&&!children.includes(person.value)&&share.checked}}
 },row=>{selected=row.person;preview=false})
}
function care(p){
 p.append(box('소중한 사람들',peoplePills(preview?'':selected,x=>{selected=x;preview=false;safeRefresh()}),personal?null:el('div',{class:'table-pills'},el('button',{type:'button','aria-pressed':String(preview),onClick:()=>{preview=!preview;safeRefresh()}},preview?'부부 함께 챙김 (미리보기)':'부부 함께 챙김 미리보기')),empty(preview?'함께 챙기도록 선택한 부모님 기록만 표시합니다. 실제 권한 공유는 아닙니다.':['민주','민아'].includes(selected)?'대표님 개인 챙김 기록 · 종훈님에게 자동으로 공유하지 않아요.':'대표님 개인 챙김 기록 · 부부 함께 챙길 일은 직접 선택할 수 있어요.')));
 const c=box(preview?'함께 챙길 일':selected+' 챙김');
 const rows=list('care').filter(r=>people().includes(r.person)&&(preview?r.shared:r.person===selected));
 if(!rows.length)c.append(empty('아직 챙김 기록이 없어요.'));
 rows.forEach(r=>c.append(record(r,[r.person,r.date,r.kind,r.done?'완료':'챙길 일',r.shared?'부부 함께 챙김':'나만 보기'].join(' · '),()=>readRow(r,r.date+' · '+r.kind,()=>careEdit(r)))));
 if(!preview)c.append(button('챙김 기록 남기기',()=>careEdit(),'primary'));p.append(c);
}
async function photo(file){
 const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');for(const edge of [960,720,480]){const scale=Math.min(1,edge/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));ctx.drawImage(img,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/webp',.72);if(/^data:image\/(webp|png);base64,/.test(data)&&data.length<=135000)return data}throw Error('사진을 줄여서 다시 담아 주세요.')}finally{URL.revokeObjectURL(url)}
}
function foodEdit(r){compose(r?'음식 기록 수정':'음식 사진·기록 담기','음식 바구니에 저장',p=>{
 const title=formField(p,'음식 또는 가게 이름','text',r?.title||'',{required:'',maxlength:120}),menu=formField(p,'메뉴','text',r?.menu||'',{maxlength:160}),area=formField(p,'동네 또는 장소','text',r?.area||'',{maxlength:160}),memo=formField(p,'기억할 말','textarea',r?.memo||'',{maxlength:800}),file=formField(p,'음식 사진','file','',{accept:'image/*'});
 return async()=>{if(!title.value.trim())throw Error('음식 이름을 적어 주세요.');return {...r,type:'table-food',date:r?.date||today(),title:title.value.trim(),menu:menu.value.trim(),area:area.value.trim(),memo:memo.value.trim(),picture:file.files[0]?await photo(file.files[0]):r?.picture||''}}
})}
function mealEdit(r,food){compose(r?'식사 쪽지 수정':'식사 쪽지 남기기','식사 쪽지 저장',p=>{
 const title=formField(p,'오늘 먹은 메뉴','text',r?.title||food?.menu||'',{required:'',maxlength:120}),kind=select(p,'구분',['집밥 수첩','배달·외식'],r?.kind),memo=formField(p,'나중에 기억할 한 줄','textarea',r?.memo||'',{maxlength:800}),linked=select(p,'연결할 음식 기록',[['','선택 안 함'],...list('table-food').map(x=>[x.id,x.title])],r?.foodId||food?.id||'');
 return ()=>{if(!title.value.trim())throw Error('메뉴를 적어 주세요.');return {...r,type:'table-meal',date:r?.date||today(),title:title.value.trim(),kind:kind.value,memo:memo.value.trim(),foodId:linked.value}}
})}
function viewFood(r){readRow(r,[r.date,r.menu,r.area].filter(Boolean).join(' · '),()=>foodEdit(r),[button('식사 쪽지 남기기',()=>mealEdit(null,r),'primary')])}
function viewMeal(r){const f=records.find(x=>x.id===r.foodId&&x.type==='table-food');readRow(r,[r.date,r.kind].join(' · '),()=>mealEdit(r),f?[button('연결된 음식 사진 열기',()=>viewFood(f))]:[])}
const norm=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
function food(p){
 p.append(button('음식 사진·기록 담기',()=>foodEdit(),'primary'));
 const search=el('form',{class:'table-search'}), input=el('input',{type:'search','aria-label':'기억나는 말로 찾기',placeholder:'메뉴나 가게·동네로 찾기'});input.value=query;
 search.append(input,el('button',{type:'submit',class:'table-soft'},'찾기'));search.onsubmit=e=>{e.preventDefault();query=input.value.trim();safeRefresh()};p.append(search);
 const rows=list('table-food').filter(r=>!query||query.split(/\s+/).every(t=>[r.title,r.menu,r.area,r.memo].some(v=>norm(v).includes(norm(t)))));
 if(!rows.length)p.append(empty(query?'찾은 음식 기록이 없어요.':'맛있었던 음식의 사진이나 한 줄부터 남겨 보세요.'));
 rows.forEach(r=>p.append(record(r,[r.menu,r.area,r.date].filter(Boolean).join(' · '),()=>viewFood(r),true)))
}
function meal(p){p.append(button('식사 쪽지 남기기',()=>mealEdit(),'primary'));const rows=list('table-meal');if(!rows.length)p.append(empty('아직 남긴 식사 쪽지가 없어요.'));rows.forEach(r=>p.append(record(r,[r.date,r.kind,r.memo].filter(Boolean).join(' · '),()=>viewMeal(r))))}
function letterEdit(r){compose(r?'편지 수정':'식탁 위에 편지 놓기','편지 보관',p=>{
 const who=select(p,'받는 사람',(personal?children:['종훈',...parents]),r?.who||letterPerson),title=formField(p,'제목','text',r?.title||'',{required:'',maxlength:120}),body=formField(p,'전하고 싶은 마음','textarea',r?.body||'',{required:'',maxlength:2500}),when=select(p,'전할 시점',['지금 전하고 싶은 편지','나중에 전하고 싶은 편지'],r?.when);
 return ()=>{if(!title.value.trim()||!body.value.trim())throw Error('제목과 마음을 적어 주세요.');return {...r,type:'letter',who:who.value,date:r?.date||today(),title:title.value.trim(),body:body.value.trim(),when:when.value,place:'table'}}
 },r=>letterPerson=r.who)}
function letter(p){const options=personal?children:['종훈',...parents];p.append(empty('받는 사람을 고른 뒤 편지를 놓아요. 선택한 사람 외에는 자동 공유하지 않으며 실제로 발송하지 않습니다.'),el('div',{class:'table-pills'},...options.map(x=>el('button',{type:'button','aria-pressed':String(x===(letterPerson||options[0])),onClick:()=>{letterPerson=x;safeRefresh()}},x))),button('편지 놓기',()=>letterEdit(),'primary'));let rows=list('letter').filter(r=>options.includes(r.who)&&r.who===(letterPerson||options[0]));if(!rows.length)p.append(empty('이 사람에게 놓은 편지가 없어요.'));rows.forEach(r=>p.append(record(r,r.date+' · '+r.when,()=>readRow(r,r.who+' · '+r.when,()=>letterEdit(r)))))}
function moneyEdit(r){compose(r?'부부 살림 기록 수정':'공동생활비 수입·지출 적기','장부에 저장',p=>{
 const kind=select(p,'구분',['지출','수입'],r?.kind),date=formField(p,'날짜','date',r?.date||today(),{required:''}),title=formField(p,'내역','text',r?.title||'',{required:'',maxlength:120}),category=select(p,'분류',['식비·장보기','주거·공과금','교통·차량','건강·생활','부부 여가','함께 챙기는 가족','공동 수입','기타 공동생활비'],r?.category),price=formField(p,'금액 (원)','number',r?.price||'',{min:1,max:999999999999,step:1,inputmode:'numeric',required:''}),payer=select(p,'기록 구분',['우리 공동','대표님','종훈님'],r?.payer),memo=formField(p,'메모 (선택)','textarea',r?.memo||'',{maxlength:500});
 return ()=>{const n=Number(price.value);if(!Number.isSafeInteger(n)||n<=0||n>999999999999)throw Error('금액을 확인해 주세요.');if(!title.value.trim())throw Error('내역을 적어 주세요.');return {...r,type:'money',scope:'couple-test',kind:kind.value,date:date.value,title:title.value.trim(),category:category.value,price:n,payer:payer.value,memo:memo.value.trim()}}
 },r=>month=r.date.slice(0,7))}
function ledger(p){
 p.append(empty('두 분이 함께 관리하기로 한 생활비만 적어요. 개인 재정이나 회사 돈은 포함하지 않습니다.'));
 const m=el('input',{type:'month','aria-label':'장부 월'});m.value=month;m.onchange=()=>{if(m.value){month=m.value;safeRefresh()}};p.append(el('label',{},'장부 월 ',m));
 const rows=list('money').filter(r=>r.scope==='couple-test'&&r.date.startsWith(month)),sum=k=>rows.filter(r=>r.kind===k).reduce((n,r)=>n+r.price,0),inc=sum('수입'),exp=sum('지출');
 const summary=el('div',{class:'table-summary'},...([['이달 수입',inc],['이달 지출',exp],['수입 − 지출',inc-exp]].map(([label,n])=>el('div',{},label,el('strong',{},won(n))))));
 p.append(box('이번 달 우리 살림',summary),button('수입·지출 적기',()=>moneyEdit(),'primary'));
 const c=box('장부 내역');if(!rows.length)c.append(empty('아직 이달에 적은 내역이 없어요.'));
 rows.forEach(r=>c.append(record(r,[r.date,r.category,r.payer,r.kind+' '+won(r.price)].join(' · '),()=>readRow(r,r.date+' · '+r.kind+' '+won(r.price),()=>moneyEdit(r)))));p.append(c)
}
function render(route='table'){
 active=route;const p=root();if(!p)return;p.replaceChildren();personal=route.startsWith('study/family');let k=personal?(route.split('/')[2]||'care'):(route.split('/')[1]||'');if(!people().includes(selected))selected=people()[0];if(personal)preview=false;const letterOptions=personal?children:['종훈',...parents];if(!letterOptions.includes(letterPerson))letterPerson=records.filter(r=>r.type==='letter'&&letterOptions.includes(r.who)).sort((a,b)=>String(b.updated).localeCompare(String(a.updated)))[0]?.who||'';
 if(error)p.append(empty(error));if(personal){k=k==='letter'?'letter':'care';const nav=el('nav',{class:'table-tabs','aria-label':'나의 서재 개인 기록'},link('서재','study'),el('a',{href:'#study/family','aria-current':k==='care'?'page':null},'민주·민아 챙김'),el('a',{href:'#study/family/letter','aria-current':k==='letter'?'page':null},'개인 편지'));p.append(nav);document.getElementById('house-title').textContent=k==='care'?'민주·민아 챙김':'민주·민아에게 편지';document.getElementById('house-greeting').textContent='대표님만의 서재 기록이에요.';const back=document.getElementById('house-forward');back.textContent='서재로 돌아가기';back.setAttribute('aria-label','서재로 돌아가기');(k==='care'?care:letter)(p);return}
 if(!labels[k]){
  const menu=el('nav',{class:'table-menu','aria-label':'가족 식탁 메뉴'});
  for(const id of Object.keys(labels))menu.append(el('a',{href:'#table/'+id},labels[id],el('small',{},descriptions[id])));
  p.append(menu);return
 }
 const nav=el('nav',{class:'table-tabs','aria-label':'식탁 메뉴'},link('식탁','table'));for(const id of Object.keys(labels))nav.append(el('a',{href:'#table/'+id,'aria-current':id===k?'page':null},labels[id]));p.append(nav);
 const target=document.getElementById('house-title');if(target)target.textContent=labels[k];
 const greeting=document.getElementById('house-greeting');if(greeting)greeting.textContent=descriptions[k];
 const back=document.getElementById('house-forward');if(back){back.textContent='식탁으로 돌아가기';back.setAttribute('aria-label','식탁으로 돌아가기')}
 ({care,food,meal,letter,ledger})[k](p)
}
const reloadCouple37=()=>{if(location.hash.startsWith('#table'))load().then(safeRefresh).catch(()=>{error='기록함을 열지 못했어요.';safeRefresh()})};window.addEventListener('hashchange',reloadCouple37);window.addEventListener('focus',reloadCouple37);
window.MyonFamilyTable={parents,today,photo,list:async t=>{await load();return list(t)},quick:async r=>{const saved=await write({date:today(),...r});if(r.type==='letter'&&['종훈',...parents].includes(r.who))letterPerson=r.who;return saved},render,backRoute:()=>active.startsWith('study/family')?'study':active==='table'?'home':'table'};
})();
