(()=>{
 const source=document.currentScript, delivery=source.hasAttribute('data-delivery');
 const base=new URL('.',source.src);
 const style=document.createElement('link');
 style.rel='stylesheet';style.href=new URL('companion.css?v=31',base);document.head.append(style);
 if(delivery){const tone=document.createElement('script');tone.src=new URL('../home-art/tone.js?v=nest1-261231',base);document.head.append(tone);for(const f of ['page.js','rider-room.js']){const n=document.createElement('script');n.async=false;n.src=new URL('../home-art/'+f+'?v=page2-261231',base);document.head.append(n)}}
 const avatar=new URL('../family-assets/mill-guide.webp',base).href;
 const button=document.createElement('button');
 button.id='joy-float';button.type='button';button.setAttribute('aria-label','조이와 이동하기');button.setAttribute('aria-haspopup','dialog');
 button.innerHTML='<img alt="" src="'+avatar+'"><span>조이</span>';
 if(delivery)button.classList.add('joy-delivery');
 const panel=document.createElement('dialog');panel.id='joy-menu';panel.setAttribute('aria-labelledby','joy-question');
 panel.innerHTML='<div><img src="'+avatar+'" alt="조이"><strong id="joy-question">종훈님, 어디로 갈까요?</strong><button type="button" aria-label="조이 닫기">×</button></div><nav></nav>';
 for(const [route,title] of [['shared-door','현관'],['shared-0','거실'],['shared-1','식탁'],['shared-home','나의 집'],['inside','나의 일터'],['village','처음으로'],['room-2','퇴근하기'],['guide-world','조이 소개']]){
   const a=document.createElement('a');a.href=(delivery?'./test73.html':'')+'#'+route;a.textContent=title;panel.querySelector('nav').append(a);
 }
 if(!delivery)for(const [type,text] of [['ask','귀찮아!'],['paste','복붙'],['rates','단가 보기']]){
  const b=document.createElement('a');b.href='#village';b.textContent=text;b.dataset.open31=type;
  b.onclick=e=>{e.preventDefault();panel.close()};panel.querySelector('nav').prepend(b);
 }
 panel.onclick=e=>{if(e.target.closest('button,a')||e.target===panel)panel.close()};
 addEventListener('hashchange',()=>panel.close());
 const open=e=>{e.preventDefault();panel.showModal()};
 button.onclick=open;
 document.body.append(button,panel);
 const hero=document.querySelector('[data-joy-trigger]');
 if(hero){
   hero.onclick=open;hero.setAttribute('aria-haspopup','dialog');
   if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{button.hidden=entry.intersectionRatio>=.85},{threshold:[0,.85,1]}).observe(hero);
 }
})();
