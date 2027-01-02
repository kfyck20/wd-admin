// One original room, four entrances. Only isolated rehearsal entries may be written here.
(() => {
  'use strict';
  const script=document.currentScript;
  const base=new URL('.',script.src);
  const home=script.dataset.home||'home';
  const shared=home==='shared',family=home!=='home';
  const daughter=home==='lilac'||home==='sage';
  const gift=document.documentElement.hasAttribute('data-gift');
  const back=shared?'shared-home':family?'inside':'home';
  const root=document.querySelector('[data-prayer-room]');
  const paths={prayer:7,'prayer/read':6,'prayer/journal':3,'prayer/qt':1,'prayer/worship':2,'prayer/bookmarks':4,'prayer/history':5,'prayer/thanks':8,'prayer/answers':9,'prayer/quiet':10,'shared-3':7};
  let frame,booksCache;
  async function books(){
    // Read the already packaged text, never run the community application's code.
    if(!booksCache)booksCache=(async()=>{
      const resp=await fetch(new URL('eunhye-original/',base),{credentials:'same-origin'});
      if(!resp.ok)throw Error('성경 본문을 열 수 없어요.');
      const doc=await resp.text();
      const start=doc.indexOf('id="bible">');
      if(start<0)throw Error('성경 본문을 찾지 못했어요.');
      const rows=JSON.parse(doc.slice(start+11,doc.indexOf('</script>',start)));
      if(!Array.isArray(rows)||rows.length!==66||rows.some(b=>!b.chapters?.length))throw Error('본문을 확인해 주세요.');
      return rows;
    })().catch(err=>{booksCache=null;throw err});
    return booksCache;
  }
  function leave(){
    if(!frame)return;
    frame.remove();frame=null;
    document.body.classList.remove('prayer-visible');
  }
  function exit(key){
    if(!frame || frame.contentWindow.canClose26?.()===false)return;
    if(key==='bible'&&home==='home'){
      location.hash='prayer/read';return;
    }
    const target={
      table:shared?'shared-1':family?'dining':'table',
      main:daughter?'inside':family?'village':'study/today',
      desk:daughter?'room-1':back,mail:daughter?'mail':back,
      home:back,bible:shared?'shared-3':'prayer/read',
      oni:family?back:'oni',talk:family?back:'oni',report:family?back:'hq/lobby'
    };
    if(key==='bible'&&family){render('prayer/read');return}
    location.hash=target[key]||back;
  }
  // 감사 한 줄: 화면 밖에서 원래 기도실을 열어, 원래 감사 일기 쓰기와 똑같이 저장한다.
  let quiet=Promise.resolve();
  function thank(text){
    const job=quiet.then(()=>new Promise((ok,no)=>{
      const f=document.createElement('iframe');f.title='감사 일기 저장';f.setAttribute('aria-hidden','true');f.tabIndex=-1;
      f.style.cssText='position:fixed;left:-2000px;top:0;width:600px;height:700px;border:0;opacity:0;pointer-events:none';
      f.link26=Object.freeze({owner:(gift?'gift-':'preview-')+home,child:'',tab:8,start:'prayer',exit(){},books,check(){if(!f.isConnected)throw Error('닫힘')}});
      const end=e=>{clearInterval(t);clearTimeout(z);f.remove();e?no(e):ok()};let sent=false;
      const z=setTimeout(()=>end(Error('시간 초과')),20000),t=setInterval(()=>{const d=f.contentDocument;if(!d)return;
        const s=d.querySelector('#saved9');
        if(!sent){const b=d.querySelector('[data-a="thanks15"]');if(!b)return;b.click();const i=d.querySelector('dialog [name=body]');if(!i)return;i.value=text;sent=true;d.querySelector('dialog form [type=submit]').click();return}
        if(s?.dataset.problem==='true')end(Error('저장 실패'));else if(/저장됨/.test(s?.textContent||''))end();
      },120);
      f.src=new URL('prayer-room.html?v=32',base);document.body.append(f);
    }));
    quiet=job.catch(()=>{});return job;
  }
  // 마음에 담은 말씀 한 절: 원래 말씀 책갈피에 담는다. 이미 담은 절이면 그대로 둔다.
  function keep(n){
    const job=quiet.then(()=>new Promise((ok,no)=>{
      const f=document.createElement('iframe');f.title='말씀 책갈피 저장';f.setAttribute('aria-hidden','true');f.tabIndex=-1;
      f.style.cssText='position:fixed;left:-2000px;top:0;width:600px;height:700px;border:0;opacity:0;pointer-events:none';
      f.link26=Object.freeze({owner:(gift?'gift-':'preview-')+home,child:'',tab:6,start:'prayer',exit(){},books,check(){if(!f.isConnected)throw Error('닫힘')}});
      let sent=false;const end=e=>{clearInterval(t);clearTimeout(z);f.remove();e?no(e):ok()};
      const z=setTimeout(()=>end(Error('시간 초과')),25000),t=setInterval(()=>{const d=f.contentDocument,a=d?.querySelector('.word14');if(!a)return;
        if(!sent){sent=true;const b=d.createElement('button');b.type='button';b.hidden=true;b.dataset.a='heart13:'+n;a.append(b);b.click();return}
        if(d.querySelector('dialog[open]'))return end();
        const s=d.querySelector('#saved9');if(s?.dataset.problem==='true')end(Error('저장 실패'));else if(/저장됨/.test(s?.textContent||''))end();
      },150);
      f.src=new URL('prayer-room.html?v=32',base);document.body.append(f);
    }));
    quiet=job.catch(()=>{});return job;
  }
  function render(route){
    leave();
    // 기도실 첫 화면은 살아 있는 방(home-art/stage.js)이 보여 준다
    if(home==='home'&&route==='prayer'&&document.getElementById('stage'))return;
    document.body.classList.add('prayer-visible');
    frame=document.createElement('iframe');
    const current=frame;
    frame.title='은혜의 기도실';
    frame.setAttribute('allow','clipboard-write');
    frame.link26=Object.freeze({
      owner:(gift?'gift-':'preview-')+home,child:daughter?document.querySelector('[data-page=inside] h2').textContent:'',tab:paths[route]||7,start:'prayer',exit,books,
      check(){if(frame!==current||!current.isConnected)throw Error('기도실을 다시 열어 주세요.')}
    });
    if((home==='lilac'||home==='sage') && window.openFamilyLeaf){
      frame.addEventListener('load',()=>{
        const doc=current.contentDocument;
        if(!doc)return;
        function addLetter(){
          const shelf=doc.querySelector('.chap15 .shelf15');
          if(!shelf||doc.getElementById('family-letter'))return;
          const b=doc.createElement('button');
          b.type='button';b.id='family-letter';b.className='btn';
          b.style.cssText='display:block;width:100%;margin:12px 0 0;background:#f8f1e4;border:1px solid #dcc59c;color:#604727;padding:12px;border-radius:12px;font-weight:bold';
          b.textContent='엄마가 남긴 말씀과 기도 편지  ›';
          b.onclick=()=>window.openFamilyLeaf('blessing');
          shelf.after(b);
        }
        new MutationObserver(addLetter).observe(doc.body,{childList:true,subtree:true});
        addLetter();
      });
    }
    if(home==='home')frame.addEventListener('load',()=>current.contentDocument?.addEventListener('click',e=>{
      if(e.target.closest?.('[data-a="ptab11:7"]')){e.preventDefault();e.stopImmediatePropagation();location.hash='prayer'}
    },true));
    frame.src=new URL('prayer-room.html?v=32',base);
    root.replaceChildren(frame);
  }
  if(family){
    const change=()=>{
      const route=location.hash.slice(1);
      if(route===(shared?'shared-3':'prayer'))render(route);else leave();
    };
    addEventListener('hashchange',change);
    change();
  }else window.MyonAttic={thank,keep,render,leave,hasRoute:r=>r!=='shared-3'&&Object.hasOwn(paths,r)};
})();
