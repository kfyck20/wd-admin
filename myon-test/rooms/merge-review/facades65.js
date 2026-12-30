(() => {
  const get = id => document.getElementById(id);
  const map=get('map');
  const ns='http://www.w3.org/2000/svg';
  function node(parent,name,attr) {
    const el=document.createElementNS(ns,name);
    for(const [k,v] of Object.entries(attr))el.setAttribute(k,v);
    parent.append(el);return el;
  }
  function art(parent,box,cls=''){
    return node(parent,'svg',{viewBox:'0 0 '+box,class:'facade-art '+cls,'aria-hidden':'true',focusable:'false'});
  }
  const overlay=art(map,'1207 1428');
  const hits={tower:[189,152,176,333],minju:[636,295,305,148],mill:[75,486,257,125],hq:[664,460,319,131],
    myhome:[255,588,514,150],mina:[810,658,236,151],church:[10,736,437,243],health:[640,811,444,176]};
  function hit(id){return id==='tower'?get('tower-open'):map.querySelector(id==='health'?'.health-spot':'[data-bldg="'+id+'"]')}
  for(const [key,[x,y,w,h]] of Object.entries(hits)){
  }
  // The labels stay attached to the photographed thresholds at every zoom level.
  const doors={tower:[277,479],minju:[785,428],mill:[207,598],hq:[835,592],
    myhome:[505,715],mina:[920,793],church:[209,946],health:[832,970]};
  for(const [id,[cx,cy]] of Object.entries(doors)){
    const button=hit(id),[x,y,w,h]=hits[id];
    const name=document.createElement('span');
    name.className='garden-name';
    name.setAttribute('aria-hidden','true');
    name.textContent=id==='tower'?'시계탑':button.getAttribute('aria-label');
    name.style.left=((cx-x)*100/w)+'%';
    name.style.top=((cy-y)*100/h)+'%';
    button.append(name);
  }
  let serial=0;
  function brassCross(svg,x,y,k){
    const tint='sun-gold-'+(++serial),gradient=node(node(svg,'defs',{}),'linearGradient',{id:tint,x2:'90%',y2:'40%'});
    ['#bd7c2c','#ffdb84','#fff0b3','#d9953b'].forEach((color,i)=>node(gradient,'stop',{offset:i/3,'stop-color':color}));
    const g=node(svg,'g',{transform:'translate('+x+' '+y+') scale('+k+')'});
    const d='M-5 0V-77H-36V-87H-5V-119H5V-87H36V-77H5V0Z';
    node(g,'path',{d,transform:'translate(1.8 1.8)',fill:'#966225'});
    node(g,'path',{d,fill:'url(#'+tint+')',stroke:'#a56d2d','stroke-width':1});
    node(g,'path',{d:'M-4 -2V-78H-35V-86H-4V-118H4M5 -86H35',stroke:'#fff7c6','stroke-width':1.6,fill:'none'});
    node(g,'path',{d:'M-12 0H12L8 -7H-8Z',fill:'#a06427'});
  }
  const hands=[];
  function dial(svg,x,y,r){
    const g=node(svg,'g',{transform:'translate('+x+' '+y+') scale('+r/26+')'});
    node(g,'circle',{r:26,fill:'#ffe7b6',stroke:'#94591e','stroke-width':1.2});
    for(let i=0;i<12;i++)node(g,'path',{d:'M0 -24v'+(i%3?3:5),transform:'rotate('+i*30+')',stroke:'#482c13','stroke-width':i%3?1.1:1.9});
    const hand=(len,w)=>node(g,'path',{d:'M0 2V-'+len,stroke:'#352015','stroke-width':w,'stroke-linecap':'round'});
    hands.push([hand(13,2.6),hand(19,1.8)]);
    node(g,'circle',{r:2,fill:'#ba6f23'});
  }
  
  dial(overlay,272,403,30);
  if(get('veranda-markers')){
    const deck=art(get('veranda-markers'),'1774 887');
    brassCross(deck,469,312,.8);
    dial(deck,469,370,22);
  }
  if(get('study-veranda')?.classList.contains('garden-door')){
    brassCross(art(get('house-visual'),'1086 724','study-cross'),405,258,.32);
  }
  if(get('porch-entrance'))dial(art(get('porch-entrance'),'768 512','face-cover'),385.5,57,52);
  window.paintVillageClock=(h,m)=>{
    for(const [hour,minute] of hands){
      hour.setAttribute('transform','rotate('+(h%12*30+m/2)+')');
      minute.setAttribute('transform','rotate('+m*6+')');
    }
  };
  if(typeof updateClocks==='function')updateClocks();
  const pane=get('panorama'),zoom=get('map-size');
  zoom.onclick=()=>{
    const big=pane.classList.toggle('enlarged');
    zoom.setAttribute('aria-pressed',String(big));zoom.textContent=big?'한눈에 보기':'크게 보기';
    pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)/2;
    pane.scrollTop=big?Math.max(0,map.clientHeight*.42-pane.clientHeight/2):0;
    pane.scrollIntoView({block:'center'});
  };
})();
