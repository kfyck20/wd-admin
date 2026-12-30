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
  function render(route){
    leave();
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
  }else window.MyonAttic={render,leave,hasRoute:r=>r!=='shared-3'&&Object.hasOwn(paths,r)};
})();
