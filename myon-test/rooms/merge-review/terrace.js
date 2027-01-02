'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const content = byId('terrace-content');
  const eras = [
    ['before','태어나기 전','life0-before-6b01af0414e1a276.webp'],
    ['child','어린 시절','life1-child-3394ae9f1868c17c.webp'],
    ['teens','10대','life2-teens-5dd6e10f9328c46f.webp'],
    ['twenties','20대','life3-twenties-ec940382f64733b7.webp'],
    ['thirties','30대','life4-thirties-d9d0c97daa37c9d2.webp'],
    ['forties','40대','life5-forties-5b504756ca9e0e5d.webp'],
    ['fifties','50대','life6-fifties-3c2da3395d8e22bd.webp'],
    ['sixties','60대','life7-sixties-cd4b66eb461a9f30.webp'],
    ['later','70대 이후','life8-beyond-9d0a9a505501e8f9.webp'],
    ['seventies','70대','life8-beyond-9d0a9a505501e8f9.webp'],
    ['beyond','80대 이후','life8-beyond-9d0a9a505501e8f9.webp']
  ];
  const horizons = [1,3,5,10,20,30], nextEras = ['fifties','sixties','seventies','beyond'];
  const path = name => 'house-assets/'+name;
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2);
  let rows=[], route='terrace', returnRoute='study', carouselId='fifties', urls=[];
  // Deliberately not the production house storage key or Supabase. Test-only, local browser.
  const DB='myon-test21-terrace-scratch-v1', STORE='records';
  let dbPromise;
  function openDB(){
    if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
      const req=window.MYON30DB.open(DB,1);
      req.onupgradeneeded=()=>req.result.createObjectStore(STORE,{keyPath:'id'});
      req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
    });
    return dbPromise;
  }
  async function allDB(){
    const db=await openDB();
    return new Promise((resolve,reject)=>{const req=db.transaction(STORE).objectStore(STORE).getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
  }
  async function persist(record){
    const db=await openDB();
    await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(record);tx.oncomplete=resolve;tx.onerror=tx.onabort=()=>reject(tx.error||new Error('저장하지 못했습니다.'))});
  }
  function create(tag, txt='', cls=''){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
  function button(label,fn,cls=''){const n=create('button',label,cls);n.type='button';n.onclick=fn;return n}
  function go(value){location.hash=value}
  function list(type){return rows.filter(r=>r.type===type).sort((a,b)=>String(a.created||a.date).localeCompare(String(b.created||b.date)))}
  function currentEra(){const reached=nextEras.filter(id=>rows.some(r=>r.type==='memory'&&r.frame===id&&r.beginsEra===true));return reached.at(-1)||'fifties'}
  const era=(id)=>eras.find(e=>e[0]===id);
  const eraTitle=e=>nextEras.includes(e[0])?'나의 '+e[1]:e[1];
  function isImage(f){return f instanceof Blob&&f.type.startsWith('image/')&&!f.type.includes('svg')}
  function urlFor(f){const u=URL.createObjectURL(f);urls.push(u);return u}
  function clearURLs(){for(const u of urls)URL.revokeObjectURL(u);urls=[]}
  function img(src,alt='',cls=''){const i=create('img','',cls);i.src=src;i.alt=alt;return i}
  function recordsFor(id){return list('memory').filter(r=>r.frame===id)}
  function cover(e){const f=recordsFor(e[0]).flatMap(r=>r.files||[]).find(isImage);return f?urlFor(f):path(e[2])}
  function showFiles(parent,files){
    for(const f of files||[]){
      if(!(f instanceof Blob))continue;
      const u=urlFor(f);
      if(isImage(f)){const pic=img(u,f.name||'액자 속 사진');pic.loading='lazy';parent.append(pic)}
      else if(f.type.startsWith('audio/')){const a=create('audio');a.controls=true;a.src=u;a.preload='none';parent.append(a)}
      else {const a=create('a',f.name||'첨부 자료');a.href=u;a.download=f.name||'attachment';parent.append(a)}
    }
  }
  function stamp(r){const d=create('time',r.date||'');if(r.date)d.dateTime=r.date;return d}
  function recordBlock(r){const box=create('article','','terrace-entry');box.append(stamp(r));if(r.body)box.append(create('p',r.body,'terrace-prose'));showFiles(box,r.files);return box}
  function setHeading(title,greeting,backLabel,back,mode){
    byId('house-title').textContent=title;byId('house-greeting').textContent=greeting;byId('house-forward').textContent=backLabel;byId('house-forward').setAttribute('aria-label',backLabel);returnRoute=back;byId('house-visual').dataset.terraceMode=mode;
  }
  function compose({title,question,placeholder,saveLabel,type,frame,year,dreamId,beginsEra=false,onSaved}){
    if(document.getElementById('terrace-compose'))return;
    const dialog=create('dialog');dialog.id='terrace-compose';dialog.setAttribute('aria-labelledby','terrace-compose-title');
    const form=create('form');form.method='dialog';
    const h=create('h2',title);h.id='terrace-compose-title';
    const label=create('label',question),area=create('textarea');area.placeholder=placeholder;area.maxLength=30000;label.append(area);
    const fl=create('label','사진·음성·자료 담기'),file=create('input');file.type='file';file.multiple=true;file.accept='image/*,audio/*,application/pdf,text/plain';fl.append(file);
    const status=create('p');status.setAttribute('role','status');
    const actions=create('div','','terrace-dialog-actions'),cancel=button('취소',()=>dialog.close()),save=create('button',saveLabel,'terrace-save');save.type='submit';actions.append(cancel,save);
    form.append(h,label,fl,create('small','여기 적으신 것은 이 기기에만 담겨요.'),status,actions);dialog.append(form);document.body.append(dialog);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    form.onsubmit=async e=>{
      e.preventDefault();
      const body=area.value.trim(),files=Array.from(file.files||[]).filter(f=>!f.type.includes('svg'));
      if(!body&&!files.length){status.textContent='글이나 사진·음성·자료를 하나 담아주세요.';return}
      if(files.length>12||files.some(f=>f.size>10*1024*1024)||files.reduce((n,f)=>n+f.size,0)>30*1024*1024){status.textContent='파일은 12개, 각 10MB 및 합계 30MB 이내로 담아주세요.';return}
      save.disabled=true;cancel.disabled=true;status.textContent='';
      const now=new Date();const record={id:uid(),type,body,files,date:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(now),created:now.toISOString()};
      if(frame)record.frame=frame;if(year)record.year=year;if(dreamId){record.dreamId=dreamId;record.who='나에게'}if(beginsEra)record.beginsEra=true;
      try{await persist(record);rows.push(record);dialog.close();onSaved?.(record);if(location.hash.slice(1)===route)render(route)}
      catch{save.disabled=false;cancel.disabled=false;status.textContent='이 브라우저에 저장하지 못했어요. 저장 공간을 확인해 주세요.'}
    };
    dialog.showModal();area.focus();
  }
  function writeMemory(id,beginsEra=false,source='garden'){
    const e=era(id);if(!e)return;
    compose({title:eraTitle(e)+' · 이야기 이어쓰기',question:'어떤 이야기가 떠오르세요?',placeholder:'한 줄을 쓰거나 사진만 담아도 좋아요.',saveLabel:'액자에 담기',type:'memory',frame:id,beginsEra,onSaved:()=>go('terrace/album/'+id+'/'+source)});
  }
  function writeDream(year){
    compose({title:year+'년 후의 나',question:'그때 어떤 모습으로 살고 싶으세요?',placeholder:'마음에 그려지는 장면을 한 줄 남겨보세요.',saveLabel:'미래의 책에 담기',type:'dream',year,onSaved:r=>go('terrace/future/'+year+'/'+r.id)});
  }
  function writeReply(dream){
    compose({title:'지금의 내가 답장하기',question:'오늘의 답장',placeholder:'지금 돌아보니…',saveLabel:'답장 간직하기',type:'letter',dreamId:dream.id,onSaved:()=>render(route)});
  }
  function gallery(source){
    const section=create('section','','terrace-gallery'),head=create('div','','terrace-gallery-head'),arrows=create('div','','terrace-arrows'),strip=create('div','','terrace-strip');
    strip.setAttribute('aria-label','시절별 추억의 액자');
    const prev=button('‹',()=>step(-1)),next=button('›',()=>step(1));prev.setAttribute('aria-label','이전 액자');next.setAttribute('aria-label','다음 액자');arrows.append(prev,next);head.append(create('h3','추억의 액자'),arrows);
    const visible=eras.filter(e=>!['sixties','later','seventies','beyond'].includes(e[0])||recordsFor(e[0]).length);
    const nodes=visible.map(e=>{
      const b=button('',()=>{carouselId=e[0];go('terrace/album/'+e[0]+'/'+source)},'terrace-frame');
      b.dataset.key=e[0];b.setAttribute('aria-label',eraTitle(e)+' 액자 열기');
      b.append(img(cover(e),''),create('span',eraTitle(e)));
      if(e[0]===currentEra())b.append(create('small','살아가는 중'));
      strip.append(b);return b;
    });
    const trail=button('',()=>go('terrace/trail/'+source),'terrace-frame future');trail.dataset.key='trail';trail.append(img(path('flower-da72a57df2cfa8be.webp'),''),create('span','앞으로 써 갈 이야기'));strip.append(trail);nodes.push(trail);
    function update(){prev.disabled=strip.scrollLeft<2;next.disabled=strip.scrollLeft>=strip.scrollWidth-strip.clientWidth-2}
    function step(dir){const x=strip.getBoundingClientRect().left,nearest=nodes.reduce((a,b)=>Math.abs(a.getBoundingClientRect().left-x)<Math.abs(b.getBoundingClientRect().left-x)?a:b);const n=nodes[Math.max(0,Math.min(nodes.length-1,nodes.indexOf(nearest)+dir))];carouselId=n.dataset.key;strip.scrollTo({left:strip.scrollLeft+n.getBoundingClientRect().left-x,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
    strip.addEventListener('scroll',update,{passive:true});section.append(head,strip);content.append(section);
    requestAnimationFrame(()=>{if(!strip.isConnected)return;const n=nodes.find(b=>b.dataset.key===carouselId);if(n)strip.scrollLeft+=n.getBoundingClientRect().left-strip.getBoundingClientRect().left;update()});
  }
  function render(raw='terrace'){
    route=raw==='veranda'?'terrace':raw;
    const [,mode='garden',param='',choice='']=route.split('/');
    clearURLs();content.replaceChildren();
    const from=choice==='seat'||param==='seat'?'seat':'garden';
    if(mode==='album'&&era(param)){
      const e=era(param);carouselId=param;setHeading(eraTitle(e),e[0]===currentEra()?'살아가는 중':'추억의 액자',from==='seat'?'그네로 돌아가기':'테라스로 돌아가기',from==='seat'?'terrace/seat':'terrace','album');
      content.append(img(cover(e),eraTitle(e)+' 액자 표지','terrace-album-cover'));
      const records=recordsFor(e[0]);
      if(!records.length)content.append(create('p','여기에 두고 싶은 사진이나 이야기가 있나요?','terrace-quiet'));
      records.forEach(r=>content.append(recordBlock(r)));
      content.append(button(e[0]===currentEra()?'오늘의 한 장면 남기기':'이야기 이어쓰기',()=>writeMemory(e[0],false,from),'terrace-primary'));
      return;
    }
    if(mode==='future'){
      const year=horizons.includes(Number(param))?Number(param):1;
      setHeading('내가 그리는 삶','테라스의 그네 · 미래의 책','그네로 돌아가기','terrace/seat','seat');
      const nav=create('nav','','terrace-years');nav.setAttribute('aria-label','미래의 책 목차');
      for(const y of horizons){const b=button(y+'년 후',()=>go('terrace/future/'+y));b.setAttribute('aria-pressed',String(y===year));nav.append(b)}content.append(nav);
      const group=list('dream').filter(r=>r.year===year),dream=group.find(r=>r.id===choice)||group.at(-1);
      if(group.length>1){const label=create('label','이 시기에 쓴 글','terrace-select'),select=create('select');for(const r of group){const o=create('option',(r.date||'')+' · '+(r.body||'사진으로 그린 미래').split('\n')[0].slice(0,40));o.value=r.id;select.append(o)}select.value=dream.id;select.onchange=()=>go('terrace/future/'+year+'/'+select.value);label.append(select);content.append(label)}
      const book=create('article','','terrace-book');book.append(create('h3',year+'년 후의 나'));
      if(!dream){book.append(create('p','그때의 하루를 상상하며, 떠오르는 것부터 적어보세요.'),button('이 시기의 나 쓰기',()=>writeDream(year),'terrace-primary'))}
      else {book.append(stamp(dream));if(dream.body)book.append(create('p',dream.body,'terrace-prose'));showFiles(book,dream.files);book.append(button('이 시기의 새 글 쓰기',()=>writeDream(year)))}
      content.append(book);
      if(dream){const reply=create('article','','terrace-book');reply.append(create('h3','지금의 내가 쓰는 답장'));const replies=list('letter').filter(r=>r.dreamId===dream.id);for(const r of replies)reply.append(recordBlock(r));reply.append(button(replies.length?'새 답장 쓰기':'지금의 내가 답장하기',()=>writeReply(dream),'terrace-primary'));content.append(reply)}
      return;
    }
    if(mode==='trail'){
      setHeading('앞으로 써 갈 이야기','테라스 정원에서 새로운 시절을 열어요.',from==='seat'?'그네로 돌아가기':'테라스로 돌아가기',from==='seat'?'terrace/seat':'terrace','garden');
      content.append(img(path('flower-da72a57df2cfa8be.webp'),'수국과 꽃길','terrace-album-cover'),button('내가 그리는 삶 펼치기',()=>go('terrace/future/1'),'terrace-primary'));
      const next=nextEras[nextEras.indexOf(currentEra())+1];if(next)content.append(button(eraTitle(era(next))+' 첫 장면 쓰기',()=>writeMemory(next,true,from)));
      return;
    }
    const seated=mode==='seat';
    setHeading(seated?'잠시, 그네에서':'나만의 테라스',seated?'차 한 잔 곁에 두고 쉬어가세요.':'그네에 앉거나 마음 가는 액자를 펼쳐보세요.',seated?'테라스로 돌아가기':'서재로 돌아가기',seated?'terrace':'study',seated?'seat':'garden');
    const ways=create('div','','terrace-actions');
    if(!seated)ways.append(button('그네에 앉기',()=>go('terrace/seat'),'terrace-primary'));
    ways.append(button('내가 그리는 삶 · 미래의 책',()=>go('terrace/future/1'),seated?'terrace-primary':''));
    content.append(ways);gallery(seated?'seat':'garden');
  }
  // 살아 있는 테라스(home-art/stage.js)에서 쓰는 길. 저장하는 곳과 형식은 위 기록과 같다.
  async function albums(){try{rows=await allDB()}catch{}return eras.filter(e=>!['sixties','later','seventies','beyond'].includes(e[0])||recordsFor(e[0]).length).map(e=>({id:e[0],title:eraTitle(e),src:cover(e),count:recordsFor(e[0]).length,now:e[0]===currentEra()}))}
  async function wish(body){
    const now=new Date(),record={id:uid(),type:'dream',body,files:[],date:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(now),created:now.toISOString(),year:1};
    await persist(record);rows.push(record);
  }
  // 서재의 시절의 책(home-art/life-books.js)에서 쓰는 길. 다른 창에서 적은 것을 덮지 않게 그때마다 새로 읽는다.
  const savedOrder=(a,b)=>String(a.created||a.date).localeCompare(String(b.created||b.date));
  async function pages(frames,dreams){
    rows=await allDB();const answered=new Set(rows.filter(r=>r.type==='letter').map(r=>r.dreamId));
    return rows.filter(r=>r.type==='memory'&&frames.includes(r.frame)||dreams&&r.type==='dream'&&dreams.includes(r.year)).sort(savedOrder).map(r=>({...r,canRemove:!r.beginsEra&&!answered.has(r.id)}));
  }
  async function add(part){
    const now=new Date(),record={id:uid(),files:[],date:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(now),created:now.toISOString(),...part};
    await persist(record);rows.push(record);return record;
  }
  async function edit(id,{body,mark}){
    rows=await allDB();const r=rows.find(x=>x.id===id);if(!r)throw new Error('missing');
    r.body=body;if(mark)r.mark=mark;else delete r.mark;await persist(r);return r;
  }
  async function remove(id){
    const db=await openDB();await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=resolve;tx.onerror=tx.onabort=()=>reject(tx.error||new Error('remove'))});rows=await allDB();
  }
  window.MyonTerrace={albums,wish,render,pages,add,edit,remove,backRoute:()=>returnRoute};
  // No requests to production, no session/access tokens, no actual-record read.
  allDB().then(r=>{rows=r;if(location.hash.slice(1)==='terrace'||location.hash.slice(1)==='veranda'||location.hash.slice(1).startsWith('terrace/'))render(location.hash.slice(1))}).catch(()=>{});
})();
