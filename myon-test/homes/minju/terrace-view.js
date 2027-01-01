(() => {
  const card=document.querySelector('.veranda26');
  if(!card)return;
  const $=sel=>card.querySelector(sel);
  const lilac=document.body.classList.contains('lilac');
  const rail=$('.rail'),prev=$('[data-prev]'),next=$('[data-next]');
  const step=()=>rail.children.length>1?rail.children[1].offsetLeft-rail.children[0].offsetLeft:rail.clientWidth;
  function arrows(){
    if(!rail.clientWidth)return;
    prev.disabled=rail.scrollLeft<2;
    next.disabled=rail.scrollWidth-rail.clientWidth-rail.scrollLeft<2;
  }
  function slide(dir){
    const target=Math.round(rail.scrollLeft/step())+dir;
    rail.scrollTo({left:target*step(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  prev.onclick=()=>slide(-1);next.onclick=()=>slide(1);
  rail.addEventListener('scroll',arrows,{passive:true});
  rail.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    const dir=e.key==='ArrowLeft'?-1:1;
    if(e.target===rail)slide(dir);
    else (dir===1?e.target.nextElementSibling:e.target.previousElementSibling)?.focus();
  });
  new ResizeObserver(arrows).observe(rail);
  const seat=$('[data-seat]'),hit=$('.seat-hit'),hello=$('.life-guide p'),intro=hello.textContent;
  function sit(on){
    card.classList.toggle('seated',on);seat.setAttribute('aria-pressed',String(on));
    seat.textContent=on?'테라스로 돌아가기':'그네에 앉기';
    hit.setAttribute('aria-label',on?'그네에서 일어나기':'그림 속 그네에 앉기');
    hello.textContent=on?(lilac?'따뜻한 차를 곁에 두고 잠깐 쉬자. 오늘은 어떤 사진을 같이 볼까?':'그네에 기대어 잠깐 쉬자. 오늘 기억하고 싶은 건 뭐야?'):intro;
    $('.life-copy h2').textContent=on?'잠시, 그네에서':'나만의 테라스';
    if(on && $('.life-art').getBoundingClientRect().top<0)card.scrollIntoView({block:'start'});
  }
  hit.onclick=seat.onclick=()=>sit(!card.classList.contains('seated'));
  $('[data-dream-book]').onclick=()=>$('[data-dream]').click();
  window.addEventListener('hashchange',()=>{sit(false);requestAnimationFrame(arrows)});
  arrows();
})();
