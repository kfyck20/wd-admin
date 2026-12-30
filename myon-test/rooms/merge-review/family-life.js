// A page belongs to a single book. Nothing is sent to another household.
(() => {
  'use strict';
  const store = window.familyPages;
  if (!store) return;
  const me = store.me, child = me !== 'mom', lilac = me === 'minju';
  const gift = document.documentElement.hasAttribute('data-gift');
  const who = lilac ? '민주' : child ? '민아' : '엄마';
  const call = lilac ? '민주야' : '민아야';
  const $ = s => document.querySelector(s);
  const make = (tag, str='', c='') => {
    const e=document.createElement(tag);e.className=c;e.textContent=str;return e;
  };
  const button = (label,fn,c='') => {
    const el=make('button',label,c);el.type='button';el.onclick=fn;return el;
  };
  const times = [1,3,5,10,20];
  const childhood = {birth:'탄생',hundred:'백일',first:'첫돌',five:'5살',ten:'10살 무렵',twelve:'12살',fifteen:'15살'};
  const chapters = {...childhood,saigon:'2019년 호치민',twenty:'20살',after:'20살 이후'};
  // 2019 came before the younger sister's fifteenth birthday.
  if(me==='mina'){
    const keys=['birth','hundred','first','five','ten','twelve','saigon','fifteen','twenty','after'];
    const ordered=keys.map(k=>[k,chapters[k]]);
    for(const k of keys)delete chapters[k];
    Object.assign(chapters,Object.fromEntries(ordered));
  }
  const sectionNames = {...chapters, letter:'엄마가 '+who+'에게',blessing:'엄마가 남긴 말씀과 기도 편지',
    homeletter:lilac?'서울에 전할 안부':'오늘의 이야기',album:'가족 앨범',playlist:lilac?'같이 보고 싶은 것':'나의 플레이리스트',
    recipe:'엄마의 레시피',table:'함께 먹던 음식',mealprayer:'식탁의 감사 기도',menu:lilac?'코틀랜드 밥상':'내가 만든 한 끼',
    read:'독서 노트',learn:'나의 공부',...Object.fromEntries(times.map(n=>['dream'+n,n+'년 뒤의 나']))};
  const motherPages=[...Object.keys(childhood),'letter','blessing','recipe','table'];
  const prompts={
    birth:'처음 품에 안았을 때 들려주고 싶었던 말',hundred:'백일 사진 속 옷과 함께 있던 사람들',first:'돌상에 차렸던 것과 그날 있었던 일',
    five:'다섯 살에 자주 하던 말이나 좋아하던 놀이',ten:'그 무렵 함께 다니던 길과 자주 가던 곳',
    twelve:'열두 살 때 좋아하던 것과 함께 보낸 하루',fifteen:'열다섯 살 무렵의 사진과 그날의 이야기',
    saigon:'호치민에서 찍은 사진과 그날 있었던 일',twenty:'스무 살에 처음 해 본 일',after:'이어 두고 싶은 날의 이야기',
    letter:call+',',blessing:'이 말씀을 너에게 전하고 싶은 이유',learn:'배운 내용과 다음에 해 볼 일',
    homeletter:lilac?'서울에 보내고 싶은 소식':'사진에 남기고 싶은 오늘의 이야기',album:'사진 속 사람과 그날의 이야기',
    recipe:'만드는 순서와 엄마만의 요령',menu:'재료와 조리 순서',table:'어디서 누구와 먹었는지',read:'다시 읽고 싶은 문장과 쪽수',
    mealprayer:'오늘 감사한 일과 기도',playlist:'다시 듣고 싶은 부분이나 함께 보고 싶은 장면'
  };
  const drafts = {
    minju:['사랑하는 민주야,','','서울에서 네가 사는 코틀랜드의 시간을 들여다볼 때가 있어. 엄마가 하루를 시작할 때, 우리 민주는 오늘 하루를 어떻게 보냈을까 하고.','','네 서재에 앉았다가 유리문을 열면 꽃이 보이도록 했어. 그곳에 네가 태어난 날부터 엄마가 기억하는 이야기를 한 장씩 놓아두고 싶었어. 언젠가 너와 그 사진들을 나란히 앉아 넘겨 보고 싶다.','','그다음 장에는 네가 살고 싶은 날들을 적어 봐. 엄마는 네가 그려 가는 삶을 위해 기도할게. 아주 평범한 하루를 보낸 날에도, 네가 내 딸이라 참 기뻐.','','사랑해, 민주야. 엄마가.'],
    mina:['사랑하는 민아야,','','네 집을 준비하면서 서재 문을 열면 햇살이 드는 그네가 보이면 좋겠다고 생각했어. 좋아하는 노래 한 곡 틀어 놓고, 아무것도 안 해도 좋은 네 자리가 있었으면 했거든.','','식탁에는 언젠가 너와 같이 만들어 먹고 싶은 음식들을 적어 둘게. 네가 만든 한 끼도 궁금해. 기회가 되면 우리 같은 식탁에 앉아 천천히 밥 먹자.','','민아야, 무언가 처음 해 보는 날에도, 생각만큼 잘되지 않은 날에도 엄마한테는 네 얘기가 다 소중해. 네가 네 속도로 걸어가는 하루하루를 위해 기도할게.','','사랑해, 민아야. 엄마가.']
  };
  const zone=lilac?'America/New_York':'Asia/Seoul';
  const nowDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone}).format(new Date());
  const dateText=d=>d?d.split('-').map((part,i)=>Number(part)+['년','월','일'][i]).join(' '):'';
  const friendlyTime=value=>{
    if(!value)return '';
    const [h,m]=value.split(':').map(Number);
    return (h<12?'오전 ':h>=20?'밤 ':'오후 ')+(h%12||12)+'시 '+m+'분';
  };
  const safeLink=s=>{try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u.href:''}catch{return ''}};
  const rail=$('.veranda26 .rail'), frameURLs=new Map();
  if(child && rail){
    const labels={birth:'태어난 날',first:'첫돌',five:'다섯 살',ten:'열 살 무렵',twelve:'열두 살',fifteen:'열다섯 살',twenty:'스무 살',after:'스무 살 이후'};
    const order=[...Object.keys(childhood),'saigon','twenty','after'];
    for(const [key,title] of Object.entries(chapters)){
      const b=button('',()=>loadPage(key),'snapshot');b.dataset.leaf=key;
      const ix=order.indexOf(key),pic=make('span','','picture');
      if(ix===9)pic.classList.add('later');
      else pic.style.backgroundPosition=(ix%3)*50+'% '+Math.floor(ix/3)*50+'%';
      b.append(pic,make('strong',labels[key]||title),make('small','','caption'));
      rail.append(b);
    }
  }
  function updateFrames(){
    if(!rail)return;
    rail.querySelectorAll('[data-leaf]').forEach(b=>{
      const key=b.dataset.leaf,records=rows.filter(r=>r.section===key);
      const photo=records.flatMap(r=>r.files||[]).find(f=>f.type.startsWith('image/'));
      const pic=b.querySelector('.picture');
      const old=frameURLs.get(key);
      if(old){URL.revokeObjectURL(old);frameURLs.delete(key)}
      pic.replaceChildren();
      if(photo){
        const url=URL.createObjectURL(photo),img=make('img');img.src=url;img.alt='';frameURLs.set(key,url);pic.append(img);
      }
      b.querySelector('.caption').textContent=records.length?records.length+'개의 기록':
        childhood[key]?'엄마가 담는 이야기':key==='saigon'?'우리 가족의 한 페이지':'내가 이어 쓰는 이야기';
    });
  }
  const dbReady=store.seed().then(()=>true,()=>false);
  const book=make('dialog','','life-book');
  book.setAttribute('aria-labelledby','family-title');
  document.body.append(book);
  let rows=[],page='',version=0,dirty=false,busy=false;
  const urls=[];
  const forget=()=>{urls.splice(0).forEach(url=>URL.revokeObjectURL(url));book.querySelectorAll('video,audio').forEach(n=>n.pause())};
  const leave=()=>!busy&&(!dirty||confirm('아직 저장하지 않은 글이 있어요. 이 페이지를 나갈까요?'));
  const close=()=>{if(leave()){dirty=false;book.close()}};
  book.oncancel=e=>{e.preventDefault();close()};
  book.onclose=()=>{if(book.open)return;forget();book.replaceChildren();version++;dirty=false};
  window.addEventListener('hashchange',()=>{if(book.open&&!busy)book.close()});
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
  const named=(el,attrs)=>{for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
  function layout(kicker,title){
    dirty=false;forget();version++;
    const h=make('h2',title);h.id='family-title';h.tabIndex=-1;
    const top=make('div','','book-top'),label=make('div');
    label.append(make('small',kicker),h);
    top.append(label,button('닫기',close,'quiet'));
    const body=make('div','','book-body');
    book.replaceChildren(top,body);
    if(!book.open)book.showModal();
    h.focus({preventScroll:true});book.scrollTop=0;
    return body;
  }
  const refresh=async()=>{await dbReady;rows=await store.list();badges()};
  function badges(){
    updateFrames();
    for(const b of document.querySelectorAll('[data-leaf]')){
      const n=rows.filter(r=>r.section===b.dataset.leaf).length;
      b.classList.toggle('filled',n>0);
      if(n)b.title=n+'개 기록';else b.removeAttribute('title');
    }
    const b=$('[data-porch-letter]');
    if(b)b.textContent=rows.some(r=>r.section==='letter')?'엄마의 편지 읽기':gift?'엄마의 선물 열기':'엄마의 첫 편지 준비하기';
  }
  const objectURL=file=>{const s=URL.createObjectURL(file);urls.push(s);return s};
  function showMedia(file,root){
    const video=file.type.startsWith('video/'),audio=file.type.startsWith('audio/');
    const e=make(video?'video':audio?'audio':'img');
    if(video||audio){e.controls=true;e.preload='metadata';e.playsInline=true}
    else {e.alt=file.name||'앨범 사진';e.loading='lazy'}
    e.src=objectURL(file);root.append(e);
  }
  const ownerOf=r=>r.author==='mom'?'엄마':who;
  function record(row,root){
    const article=make('article','','book-entry');
    const meta=make('div','','book-meta');
    meta.append(make('small',[ownerOf(row),dateText(row.date),friendlyTime(row.clock)].filter(Boolean).join('  ·  ')),
      ...(gift && row.author==='mom'?[]:[button('수정',()=>edit(row),'quiet')]));
    article.append(meta);
    if(row.place)article.append(make('h3',row.place));
    if(row.title)article.append(make('h3',row.title));
    if(row.ingredients)article.append(make('p','재료  ·  '+row.ingredients,'entry-quote'));
    if(row.verse)article.append(make('blockquote',row.verse,'entry-quote'));
    if(row.body)article.append(make('p',row.body,'manuscript'));
    if(row.prayer)article.append(make('b','기도'),make('p',row.prayer,'manuscript'));
    if(row.step)article.append(make('p','첫걸음  ·  '+row.step,'entry-quote'));
    if(safeLink(row.link)){
      const a=make('a','저장한 링크 열기 ↗','life-link');a.href=safeLink(row.link);a.target='_blank';a.rel='noopener noreferrer';article.append(a);
    }
    for(const f of row.files||[])showMedia(f,article);
    root.append(article);
  }
  function open(key){
    if(!sectionNames[key]||!leave())return;
    page=key;const section=sectionNames[key],dream=page.startsWith('dream'),life=Object.keys(chapters).includes(page);
    const entries=rows.filter(r=>r.section===page).sort((a,b)=>(a.date||'').localeCompare(b.date||'')||a.time-b.time);
    const body=layout(dream?'테라스  /  내가 그리는 삶':life?who+'의 테라스  /  추억의 액자':who+'의 집',dream?'미래의 책':section);
    if(dream){
      const tab=make('div','','horizons');
      for(const n of times){
        const b=button(n+'년 뒤',()=>open('dream'+n));b.dataset.period=n;
        b.setAttribute('aria-pressed',String(key==='dream'+n));tab.append(b);
      }
      body.append(tab,make('h3',section));
      if(child&&!entries.length){
        const ideas=lilac?[
          '내년 이맘때, 코틀랜드에서 어떤 아침을 맞고 싶어?',
          '3년 뒤에 꾸준히 하고 싶은 일이나 새로 배워 보고 싶은 게 있어?',
          '5년 뒤, 소중한 사람들과 어떤 식탁에 둘러앉아 있을까?',
          '10년 뒤 어느 평범한 하루, 어디에서 무엇을 하며 지낼까?',
          '먼 훗날의 내가 오늘의 나에게 고맙다고 할 일은 뭘까?'
        ]:[
          '내년 이맘때, 혼자서도 즐겁게 할 수 있으면 좋을 일은 뭘까?',
          '3년 동안 차근차근 배우고 싶은 건 뭐야?',
          '5년 뒤 내 방 창가에는 무엇을 놓아두고 싶어?',
          '10년 뒤, 누구와 어떤 일을 하며 웃고 싶어?',
          '20년이 지나도 간직하고 싶은 지금의 나는 어떤 모습일까?'
        ];
        body.append(make('p',ideas[times.indexOf(Number(page.slice(5)))],'entry-quote'));
      }
    }
    if(gift && ['letter','blessing'].includes(page)){
      for(const entry of entries) record(entry,body);
      if(!entries.length)body.append(make('p','엄마가 건넨 선물 파일을 열면 이곳에서 편지를 읽을 수 있어요.'));
      body.append(button('엄마의 선물 열기',packageBook,'life-primary'));return;
    }
    if(!entries.length){edit(null,body);return}
    for(const entry of entries)record(entry,body);
    body.append(button(dream?'꿈과 기도 더 쓰기':key==='letter'?'편지 한 통 더 쓰기':'사진과 이야기 더 담기',()=>edit(null),'life-primary'));
    turn(body);
  }
  function turn(body){
    if(!child||!chapters[page])return;
    const keys=Object.keys(chapters),i=keys.indexOf(page);
    const nav=make('nav','','leaf-turn');
    if(i)nav.append(button('‹ '+chapters[keys[i-1]],()=>open(keys[i-1]),'quiet'));
    if(i<keys.length-1)nav.append(button(chapters[keys[i+1]]+' ›',()=>open(keys[i+1]),'quiet next'));
    else nav.append(button('미래의 책 ›',()=>open('dream1'),'quiet next'));
    body.append(nav);
  }
  const support=/^(image\/(jpeg|webp|png|gif|avif)|video\/(mp4|webm|quicktime)|audio\/(webm|mpeg|mp4|wav|ogg|x-m4a|aac))$/;
  function edit(initial,host){
    const r=initial||{},isDream=page.startsWith('dream'),isBirth=page==='birth'&&(!initial? !rows.some(e=>e.id==='birth'):r.id==='birth');
    const preferMom=!gift&&(motherPages.includes(page)||page==='saigon'||!child);
    const body=host||layout(who+'의 집',sectionNames[page]);
    const form=make('form','','family-form');
    const field=(key,label,type='text',value=r[key]||'',placeholder='')=>{
      const wrap=make('label',label),input=make(type==='long'?'textarea':'input');
      if(type!=='long')input.type=type;
      input.name=key;input.value=value;input.placeholder=placeholder;
      input.maxLength=type==='long'?24000:500;
      wrap.append(input);form.append(wrap);return input;
    };
    const by=r.author||(preferMom?'mom':me);
    if(child&&!gift&&['saigon','table','album','mealprayer','recipe'].includes(page)){
      const label=make('label','기록하는 사람'),s=make('select');s.name='author';s.add(new Option('엄마','mom'));s.add(new Option(who,me));s.value=by;label.append(s);form.append(label);
    }else if(child)form.append(make('p',by==='mom'?('엄마가 '+who+'에게 남기는 기록'):'내가 직접 쓰는 페이지','author'));
    const date=field('date',isBirth?'태어난 날':isDream?'쓰는 날':'날짜를 안다면','date',r.date||(isDream?nowDate():''));
    if(page==='saigon'){date.min='2019-01-01';date.max='2019-12-31'}
    if(isBirth){field('clock','태어난 시간','time');field('place','태어난 곳')}
    if(!isDream&&page!=='letter'&&!isBirth&&page!=='blessing')field('title',({recipe:'음식 이름',read:'책 제목과 지은이',playlist:'영상이나 곡 이름',menu:'메뉴',after:'나이 또는 제목'})[page]||'제목');
    if(page==='recipe')field('ingredients','재료와 분량','long');
    if(page==='blessing')field('verse','전하고 싶은 말씀과 성경 구절','long');
    if(['learn','playlist','read'].includes(page))field('link','링크가 있다면','url');
    const area=field('body',isDream?'내가 이루고 싶은 꿈':page==='letter'?'편지':page==='recipe'?'만드는 순서':page==='blessing'?'엄마의 편지':'이야기','long',r.body||'',prompts[page]||'');
    if(page==='letter'){
      area.rows=10;
      if(!r.id&&!rows.some(r=>r.section==='letter')){
        const hint=make('p','편지 초안은 고쳐서 저장한 뒤에만 앨범에 남아요.','fine');
        const draft=button('편지 초안 펼치기',()=>{if(!area.value||confirm('지금 쓴 글을 초안으로 바꿀까요?')){area.value=drafts[me].join('\n');dirty=true;area.focus()}},'quiet');
        area.after(draft,hint);
      }
    }
    if(isDream||page==='blessing')field('prayer',isDream?'이 꿈을 위한 나의 기도':'아이를 위한 기도','long');
    if(isDream)field('step','오늘 시작할 수 있는 작은 일');
    const files=[...(r.files||[])],thumbs=make('div','','file-tray'),msg=make('p','','fine');
    const picker=field('media','사진 · 영상 · 목소리','file');
    picker.multiple=true;picker.accept='image/jpeg,image/webp,image/gif,image/png,image/avif,video/mp4,video/webm,video/quicktime,audio/*';
    const preview=()=>{thumbs.replaceChildren();for(const [i,f] of files.entries()){
      const box=make('div');showMedia(f,box);box.append(button('빼기',()=>{files.splice(i,1);dirty=true;preview()},'quiet'));thumbs.append(box)
    }};
    picker.onchange=()=>{
      const add=Array.from(picker.files);picker.value='';
      if(files.length+add.length>20||add.some(f=>!support.test(f.type)||!f.size)||[...files,...add].reduce((s,x)=>s+x.size,0)>52428800){
        msg.textContent='한 번에 20개, 합계 50MB 이내의 사진, MP4, MP3 또는 M4A 파일을 골라 주세요.';return
      }
      files.push(...add);msg.textContent='';preview();
    };
    preview();
    const submit=make('button',isDream?'꿈과 기도 저장':page==='letter'?'편지 저장':'이 페이지 저장','life-primary');
    submit.type='submit';msg.setAttribute('role','status');
    form.append(thumbs,msg,submit,make('small','이 브라우저에만 저장돼요. 외부로 전송되지 않아요.','fine'));
    form.oninput=()=>{dirty=true};
    form.onsubmit=async e=>{
      e.preventDefault();if(busy)return;
      const item={id:r.id||(isBirth&&!gift?'birth':crypto.randomUUID()),time:r.time||Date.now(),section:page,author:by,files};
      for(const input of form.elements)if(input.name&&input.type!=='file')item[input.name]=input.value.trim();
      if(item.link&&!safeLink(item.link)){msg.textContent='http 또는 https로 시작하는 주소를 확인해 주세요.';return}
      if(!files.length&&!['title','body','verse','prayer','place','clock','step','ingredients','link'].some(k=>item[k])&&!(isBirth&&item.date)){msg.textContent='사진이나 글을 먼저 담아 주세요.';return}
      submit.disabled=busy=true;
      try{await store.save([item]);await refresh();dirty=busy=false;open(page)}
      catch{msg.textContent='저장할 수 없어요. 브라우저의 저장 공간을 확인해 주세요.'}
      finally{submit.disabled=busy=false}
    };
    if(initial)form.append(button('이 기록 삭제',async()=>{
      if(busy||!confirm('이 기록과 첨부한 파일을 이 기기에서 삭제할까요?'))return;
      try{await store.remove(r.id);await refresh();dirty=false;open(page)}catch{msg.textContent='삭제하지 못했어요.'}
    },'quiet'));
    if(!host)form.append(button('기록으로 돌아가기',()=>open(page),'quiet'));
    body.append(form);turn(body);
  }
  async function loadPage(key){
    if(book.open)return;
    try{await refresh();open(key)}catch{layout('마이온','저장 공간을 열지 못했어요.').append(make('p','브라우저의 사이트 저장 권한을 확인해 주세요.'))}
  }
  window.openFamilyLeaf=loadPage;
  document.querySelectorAll('[data-leaf]').forEach(b=>b.onclick=()=>loadPage(b.dataset.leaf));
  if(child){
    const porch=button('엄마의 첫 편지 준비하기',()=>gift&&!rows.some(r=>r.section==='letter')?packageBook():loadPage('letter'),'porch-letter');
    porch.setAttribute('data-porch-letter','');
    $('[data-page=door] .hero-copy').append(porch);
    const letters=button('엄마의 편지',()=>loadPage('letter'),'porch-letter');
    $('[data-page=mail] .secondary').after(letters);
    $('[data-dream]').onclick=()=>loadPage('dream1');
    const hours=$('.two-cities');
    if(hours){
      const render=()=>{hours.replaceChildren();for(const [title,tz] of [['코틀랜드','America/New_York'],['서울','Asia/Seoul']])
        hours.append(make('span',title+'  '+new Intl.DateTimeFormat('ko-KR',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:tz}).format(new Date())))};
      render();setInterval(render,30000);
    }
  }
  dbReady.then(async ok=>{
    if(!ok){const p=make('p','탄생 기록을 열지 못했어요. 원래의 개인 링크로 다시 열어 주세요.','fine');document.body.prepend(p)}
    try{await refresh()}catch{}
  });
  // A portable keepsake only contains pages marked as written by the mother.
  // Existing records win on import. Never include a diary, plans or private prayers.
  if(!child)return;
  const giftSource=r=>r.author==='mom'&&[...motherPages,'saigon','mealprayer','album'].includes(r.section);
  const bytes=s=>new TextEncoder().encode(s),decode=a=>new TextDecoder().decode(a);
  const magic='MYONE01';
  const derive=async(pw,salt)=>{
    const key=await crypto.subtle.importKey('raw',bytes(pw),'PBKDF2',false,['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},key,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  };
  async function seal(list,pw){
    const raw=[],meta=list.map(r=>({...r,files:r.files.map(f=>{raw.push(f);return {name:f.name,type:f.type,size:f.size}})}));
    const info=bytes(JSON.stringify({book:me,list:meta})),length=new DataView(new ArrayBuffer(4));length.setUint32(0,info.length);
    const payload=new Blob([length,info,...raw]);
    if(payload.size>150*1024*1024)throw Error('limit');
    const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
    const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await derive(pw,salt),await payload.arrayBuffer());
    return new Blob([magic,salt,iv,data],{type:'application/octet-stream'});
  }
  async function unpack(file,pw){
    if(!file||file.size>151*1024*1024)throw Error('file');
    const src=new Uint8Array(await file.arrayBuffer());
    if(decode(src.slice(0,7))!==magic)throw Error('file');
    const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:src.slice(23,35)},await derive(pw,src.slice(7,23)),src.slice(35));
    let pos=new DataView(buf).getUint32(0)+4;
    const data=JSON.parse(decode(buf.slice(4,pos)));
    if(data.book!==me)throw Error('house');
    const out=[];
    for(const row of data.list){
      if(!giftSource(row)||!(/^(birth|[a-f0-9-]{36})$/.test(row.id))||!Array.isArray(row.files))throw Error('file');
      const files=row.files.map(f=>{
        if(!support.test(f.type)||!Number.isSafeInteger(f.size)||f.size<1)throw Error('file');
        const start=pos;pos+=f.size;
        return new File([buf.slice(start,pos)],String(f.name),{type:f.type});
      });
      const item={id:row.id,files,time:Number(row.time)||0,section:row.section,author:'mom'};
      for(const k of ['title','date','clock','body','prayer','verse','place','ingredients'])if(typeof row[k]==='string')item[k]=row[k];
      if(!rows.some(r=>r.id===item.id)&&!out.some(r=>r.id===item.id))out.push(item);
    }
    if(pos!==buf.byteLength)throw Error('file');
    return out;
  }
  async function packageBook(){
    const wrap=layout('엄마가 '+who+'에게','선물 보관함');
    try{await refresh()}catch{wrap.textContent='저장 공간을 확인해 주세요.';return}
    const list=rows.filter(giftSource);
    if(gift)wrap.append(make('p','엄마가 건넨 파일을 골라 암호로 열어 보세요. 편지는 우편함에, 어린 시절 사진은 테라스에, 기도 편지는 기도실에 놓여요.'));
    else wrap.append(make('p','엄마가 남긴 기록만 골라 암호로 잠근 파일로 보관해요. 이 집에서 다시 열 수 있어요. '+who+'의 일기와 미래의 책은 포함되지 않아요.'));
    const form=make('form','','family-form');
    const checks=(gift?[]:list).map(r=>{
      const label=make('label','','pick-line'),check=make('input');check.type='checkbox';check.checked=true;
      label.append(check,make('span',[sectionNames[r.section],dateText(r.date),r.title||r.body?.slice(0,26)].filter(Boolean).join(' · ')));form.append(label);
      return check;
    });
    const label=make('label','선물 파일 암호 · 8자 이상');
    const pw=named(make('input'),{type:'password',minlength:8,autocomplete:'new-password',required:''});label.append(pw);
    const save=button('선물 파일 저장',()=>run(false),'life-primary');
    const pick=named(make('input'),{type:'file',accept:'.myon'}),load=button('이 집으로 가져오기',()=>run(true),'quiet');
    const where=make('label','이미 보관한 선물 파일');where.append(pick);
    const notice=named(make('p','','fine'),{role:'status'});
    form.onsubmit=e=>e.preventDefault();
    form.append(label,make('small',gift?'이 기기에만 담겨요. 엄마가 보내 준 파일도 따로 보관해 주세요.':'암호는 복구할 수 없어요. 파일과 따로 보관해 주세요.','fine'),save,where,load,notice);
    if(gift){save.remove();form.prepend(where);load.className='life-primary';pw.autocomplete='off'}
    wrap.append(form);
    async function run(read){
      if(!pw.reportValidity()||busy||(gift&&!read))return;
      busy=save.disabled=load.disabled=true;notice.textContent='선물 파일을 확인하고 있어요.';
      try{
        if(read){
          await refresh();const items=await unpack(pick.files[0],pw.value);
          if(!items.length){notice.textContent='이미 보관 중인 기록이에요.';return}
          if(!confirm(items.length+'개 기록을 이 집에 더할까요? 기존 기록은 유지됩니다.')){notice.textContent='가져오기를 취소했어요.';return}
          await store.save(items);await refresh();notice.textContent=items.length+'개 기록을 가져왔어요.';
        }else{
          const chosen=list.filter((_,i)=>checks[i].checked);
          if(!chosen.length){notice.textContent='저장한 엄마의 기록을 먼저 골라 주세요.';return}
          const url=URL.createObjectURL(await seal(chosen,pw.value)),a=make('a');
          a.href=url;a.download='MYONE-'+me+'-'+nowDate()+'.myon';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
          notice.textContent='다운로드를 요청했어요. 저장된 .myon 파일을 확인해 주세요.';
        }
        pw.value='';
      }catch(e){notice.textContent=({limit:'150MB 이내로 나눠서 골라 주세요.',house:'다른 집의 선물 파일이에요.'})[e.message]||'암호, 선물 파일과 저장 공간을 확인해 주세요.'}
      finally{busy=save.disabled=load.disabled=false}
    }
  }
  $('.veranda26 [data-letter]').onclick=()=>loadPage('letter');
  $('.veranda26 [data-mom-album]').onclick=async()=>{
    try{
      await refresh();
      const body=layout(who+'의 테라스','엄마의 추억 앨범');
      const list=rows.filter(r=>giftSource(r)&&(chapters[r.section]||r.section==='album'||r.section==='table'));
      if(!list.length)body.append(make('p',gift?'엄마의 선물을 열면 엄마가 담아 둔 사진과 이야기가 여기에 한 장씩 모여요.':'추억의 액자에서 엄마가 기록한 사진과 이야기가 여기에 모여요.'));
      for(const k of [...Object.keys(chapters),'album','table']){
        const group=list.filter(r=>r.section===k);
        if(!group.length)continue;
        body.append(make('h3',sectionNames[k]));
        for(const r of group.reverse())record(r,body);
      }
      body.append(button(gift?'엄마의 선물 파일 열기':'선물 보관함 열기',packageBook,'life-primary'));
    }catch{layout(who+'의 테라스','앨범을 열 수 없어요.').append(make('p','이 브라우저의 저장 공간을 확인해 주세요.'))}
  };
  const bottom=make('div','','keepsake');
  bottom.append(make('small','이 브라우저에만 저장돼요.'),button('엄마의 선물 보관함  ›',packageBook));
  $('[data-page=terrace] .life-card').after(bottom);
  const light=button('엄마의 선물 보관함  ›',packageBook,'porch-letter');
  $('[data-page=mail] .secondary').after(light);
})();
