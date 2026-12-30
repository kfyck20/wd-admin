// Owner-only rehearsal. No account lookup, link forwarding, network or automatic sharing.
(() => {
  'use strict';
  const script=document.currentScript, role=script.dataset.role;
  const people={mom:['엄마','온이','house-assets/oni-leaf-14206659272be648.webp'],
    minju:['민주','에스더','family-assets/minju-guide-test34.webp'],
    mina:['민아','룻','family-assets/mina-guide-test34.webp']};
  if(!Object.hasOwn(people,role)||!window.trioRehearsal)return;
  const db=window.trioRehearsal;
  const [me,guide,src]=people[role],asset=p=>new URL(p,script.src).href;
  const el=(tag,cl='',text='')=>{const node=document.createElement(tag);node.className=cl;node.textContent=text;return node};
  const makeBtn=(label,cl,fn)=>{const b=el('button',cl,label);b.type='button';b.onclick=fn;return b};
  const onMenu=document.getElementById('village-oni');
  let mascot=document.getElementById('call-oni');
  const localKey='trio-preview-26.',seenKey=localKey+'seen.'+role;
  const get=k=>{try{return window.MYON30Storage.getItem(k)||''}catch{return ''}};
  const put=(k,v)=>{try{window.MYON30Storage.setItem(k,v)}catch{}};
  const room=el('dialog','trio-room');room.id='trio-room';
  room.setAttribute('aria-labelledby','trio-heading');
  room.innerHTML=`<div class="trio-head"><div><h2 id="trio-heading">우리 TALK</h2><p>엄마 · 민주 · 민아</p></div>
  <button class="trio-close" type="button">닫기</button></div>
  <div class="trio-notice"><strong></strong>이 브라우저에서만 보이는 연습 대화예요. 실제로 전송되지 않아요.</div>
  <div class="trio-log" role="log" aria-label="세 사람의 대화" aria-live="polite" tabindex="0"></div>
  <form class="trio-form"><div class="trio-files"></div>
  <div class="trio-write"><button type="button" class="trio-add" aria-label="사진이나 영상 첨부" title="사진이나 영상 첨부">＋</button>
  <input class="trio-upload" type="file" multiple hidden accept="image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm,video/quicktime">
  <textarea rows="1" maxlength="2400" aria-label="세 사람에게 남길 말" placeholder="안부 한마디"></textarea><button class="trio-save" type="submit">남기기</button></div>
  <div class="trio-error" role="status"></div></form>
  <div class="trio-prefs"></div>`;
  document.body.append(room);
  const $=s=>room.querySelector(s),log=$('.trio-log'),field=$('textarea'),send=$('.trio-save'),upload=$('.trio-upload');
  $('.trio-notice strong').textContent=me+' 화면 · ';
  let files=[],limit=40,revision=0,activeUrls=[],sending=false,returnTo,channel;
  const urls=()=>{activeUrls.splice(0).forEach(u=>URL.revokeObjectURL(u))};
  const asLocal=d=>new Intl.DateTimeFormat('ko-KR',{timeZone:role==='minju'?'America/New_York':'Asia/Seoul',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'}).format(d);
  const error=s=>$('.trio-error').textContent=s;
  const notify=()=>{const end=log.scrollHeight-log.scrollTop-log.clientHeight;
    if(room.open && !document.hidden && end<20 && log.dataset.newest){put(seenKey,log.dataset.newest);badge(0)}
  };
  log.onscroll=notify;
  function showRow(m){
    const self=m.from===role;
    const item=el('div','trio-item'+(self?' own':''));
    const avatar=el('img','trio-face');avatar.src=asset(people[m.from][2]);avatar.alt='';
    const body=el('div','trio-body'),bubble=el('div','trio-bubble');
    body.append(el('strong','',self?me+' · 나':people[m.from][0]));
    for(const f of m.files){
      const vid=f.type.startsWith('video/'),node=el(vid?'video':'img','trio-media');
      node.src=URL.createObjectURL(f);activeUrls.push(node.src);
      if(vid){node.controls=true;node.playsInline=true;node.preload='metadata'}
      else node.alt='함께 담은 사진';
      bubble.append(node);
    }
    if(m.text)bubble.append(el('p','',m.text));
    const t=el('time','',asLocal(m.time));t.dateTime=new Date(m.time).toISOString();
    body.append(bubble,t);item.append(avatar,body);return item;
  }
  async function update(force=false,older=false){
    const v=++revision;
    try{
      if(!room.open){
        const count=await db.unread(role,get(seenKey));
        if(v===revision)badge(count);return;
      }
      const list=await db.latest(limit+1);
      if(v!==revision||!room.open)return;
      const follow=force||log.scrollHeight-log.scrollTop-log.clientHeight<36;
      const height=log.scrollHeight,top=log.scrollTop;
      if(!force&&!older&&list.length && log.dataset.newest===list.at(-1).key){notify();return}
      const frag=document.createDocumentFragment();
      if(list.length>limit){
        list.shift();frag.append(makeBtn('이전 대화 보기','trio-earlier',()=>{limit+=40;update(false,true)}));
      }
      if(!list.length){
        const empty=el('div','trio-empty');
        const portraits=el('div','trio-portraits');
        for(const [,name,path] of Object.values(people)){
          const face=el('img','');face.src=asset(path);face.alt=name;portraits.append(face);
        }
        empty.append(portraits,el('b','','우리 셋의 대화방'),el('p','','오늘 본 풍경이나 반가운 소식을 남겨 보세요.'));
        frag.append(empty);
      }
      urls();for(const m of list)frag.append(showRow(m));
      log.replaceChildren(frag);log.dataset.newest=list.at(-1)?.key||'';
      log.scrollTop=older?log.scrollHeight-height+top:follow?log.scrollHeight:top;
      notify();
    }catch{error('대화를 열 수 없어요. 이 브라우저의 저장 공간을 확인해 주세요.')}
  }
  function open(from,media=false){
    if(onMenu?.open){onMenu.close();from=mascot}
    if(!room.open){returnTo=from;room.showModal();update(true)}
    if(media)upload.click();
  }
  $('.trio-close').onclick=()=>room.close();
  room.onclose=()=>{revision++;urls();log.replaceChildren();delete log.dataset.newest;limit=40;
    if(returnTo?.isConnected)returnTo.focus({preventScroll:true});update()};
  const add=$('.trio-add');
  add.onclick=()=>upload.click();
  function attached(){
    const tray=$('.trio-files');tray.replaceChildren();
    files.forEach((f,i)=>tray.append(makeBtn((i+1)+'. '+(f.type.startsWith('video')?'영상':'사진')+' ×','',()=>{files.splice(i,1);attached()})));
    send.disabled=sending||(!files.length&&!field.value.trim());
  }
  upload.onchange=()=>{
    const incoming=Array.from(upload.files);upload.value='';
    const chosen=files.concat(incoming);
    if(chosen.length>10||chosen.some(f=>!f.size||!(/^(image\/(webp|png|jpeg|gif|avif)|video\/(mp4|webm|quicktime))$/).test(f.type))||chosen.reduce((n,f)=>n+f.size,0)>30*1024*1024){
      error('사진과 영상은 한 번에 10개, 총 30MB까지 담을 수 있어요.');return;
    }
    files=chosen;error('');attached();
  };
  field.oninput=()=>{field.style.height='auto';field.style.height=Math.min(112,field.scrollHeight+2)+'px';attached()};
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&matchMedia('(pointer:fine)').matches){e.preventDefault();if(!send.disabled)send.click()}};
  $('.trio-form').onsubmit=async e=>{
    e.preventDefault();
    if(sending||(!field.value.trim()&&!files.length))return;
    sending=true;field.readOnly=add.disabled=send.disabled=true;error('');
    try{
      const key=await db.add(role,field.value.trim(),files);
      files=[];field.value='';field.style.height='auto';attached();
      put(localKey+'changed',key);channel?.postMessage('refresh');await update(true);
      if(room.open)field.focus();
    }catch{error('저장할 수 없어요. 내용은 그대로 두었습니다.')}
    finally{sending=field.readOnly=add.disabled=false;attached()}
  };
  attached();
  const dotted=[];
  function mark(b){const dot=el('span','trio-dot');dot.hidden=true;dotted.push(dot);b.append(dot)}
  function badge(n){for(const dot of dotted){dot.hidden=!n;dot.textContent=n>99?'99+':n?String(n):'';dot.setAttribute('aria-label','새 대화 '+n+'개')}}
  for(const b of document.querySelectorAll('[data-trio]')){mark(b);b.onclick=()=>open(b)}
  for(const b of document.querySelectorAll('[data-trio-media]'))b.onclick=()=>open(b,true);
  let jump=()=>{};
  if(!mascot){
    mascot=makeBtn('','trio-mascot',()=>open(mascot));
    mascot.setAttribute('aria-label',guide+'와 우리 TALK 열기');mascot.setAttribute('aria-haspopup','dialog');
    const face=el('img','trio-buddy');face.alt='';face.src=asset(src);face.draggable=false;
    mascot.append(face,el('span','trio-tag',guide+' · 톡'));
    document.body.append(mascot);
    const pref=$('.trio-prefs'),motion=matchMedia('(prefers-reduced-motion:reduce)');
    let paused=get(localKey+'still.'+role)==='1',left=get(localKey+'side.'+role)==='left';
    const toggle=makeBtn('','',()=>{paused=!paused;put(localKey+'still.'+role,paused?'1':'0');configure()});
    const side=makeBtn('','',()=>{left=!left;put(localKey+'side.'+role,left?'left':'right');configure()});
    pref.append(toggle,side);
    function configure(){
      mascot.classList.toggle('left',left);toggle.hidden=motion.matches;
      toggle.textContent=guide+' '+(paused?'움직이기':'잠깐 쉬기');
      side.textContent=guide+' '+(left?'오른쪽으로':'왼쪽으로');
      if(paused||motion.matches)face.getAnimations().forEach(a=>a.cancel());
    }
    motion.addEventListener('change',configure);configure();
    // Two short steps; keep the control itself still for touch, mouse and keyboard.
    jump=()=>{
      if(paused||motion.matches||document.hidden||!mascot.offsetWidth||mascot.matches(':hover,:focus-visible')||face.getAnimations().length)return;
      const direction=left?1:-1;
      face.animate([0,.11,.25,.40,.49,.63,.78,.87,1].map((t,i)=>({
        offset:t,transform:'translate('+(direction*[0,6,13,20,22,16,8,3,0][i])+'px,'+[0,-12,-17,-8,0,-10,-12,-6,0][i]+'px) rotate('+(direction*[0,3,5,3,0,-3,-5,-3,0][i])+'deg)'
      })),{duration:960,easing:'linear'});
    };
    face.onload=()=>setTimeout(jump,500);setInterval(jump,16500);
    document.body.classList.add('with-trio');
    for(const img of document.querySelectorAll('.life-guide img,.hello img,.mina-guide img,.minju-guide img')){
      if(!img.src.includes('guide-test34'))continue;
      const btn=makeBtn('','trio-inline',()=>open(btn));btn.setAttribute('aria-label',guide+'와 우리 TALK 열기');
      img.replaceWith(btn);btn.append(img);
    }
  }
  mark(mascot);
  window.addEventListener('hashchange',()=>{if(room.open)room.close();setTimeout(jump,350)});
  window.addEventListener('pageshow',()=>update());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
  try{channel=new BroadcastChannel(localKey+'notices');channel.onmessage=()=>update()}catch{}
  window.addEventListener('storage',e=>{if(e.key===seenKey||(!channel&&e.key===localKey+'changed'))update()});
  update();
})();
