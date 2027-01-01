/* 새 마을 지도: 빈 땅 위에 집을 한 채씩 올린다. 집 목록은 map2-place.js. 길, 단추, 저장소, 온이와 걷기는 앞의 것을 그대로 쓴다. */
(()=>{'use strict';
const root=document.documentElement,$=s=>document.querySelector(s),map=$('#map'),L=window.MYON_MAP2,T=window.__MYON06_TEST__;
if(!root.classList.contains('vp')||!map||!L||!T?.nodes)return;
root.classList.add('m2');
const NAME={myhome:'나의 집',minju:'민주의 집',mina:'민아의 집',mill:'종훈의 아지트',hq:'사옥',tower:'시계탑',stop:'마을 정류장',church:'예수나무교회',tree:'성장의 나무',grace:'은혜의 뜰',health:'건강생활센터',parents:'부모님 집',oni:'온이의 집'};
const el=(t,c)=>{const n=document.createElement(t);if(c)n.className=c;return n},tall=matchMedia('(max-width:1099px),(max-aspect-ratio:1/1)'),side=()=>tall.matches?'phone':'pc';
const land=map.querySelector('.mapimg'),clk=$('.clock31'),old=map.querySelector('.fx31:not(.m2fx)');
const homes=el('div','m2homes'),tone=el('div','m2tone'),lits=el('div','m2lits'),fx=el('div','fx31 m2fx'),hits=el('div','m2hits');for(const n of [homes,tone,lits,fx])n.setAttribute('aria-hidden','true');
land.after(homes,tone,lits,fx,hits);
for(const b of map.querySelectorAll('.hit,.place'))b.remove();
const all=[];
for(const h of L){
 const pic=el('img','m2b');pic.alt='';pic.src='live/map2/'+h.art+'.webp?v=1';homes.append(pic);let lit=null;if(h.lit){lit=el('img','m2b');lit.alt='';lit.src='live/map2/'+h.art+'-lit.webp?v=1';lits.append(lit)}
 const b=el('button','hit m2hit');b.type='button';b.dataset.go=h.go;b.setAttribute('aria-label',NAME[h.go]);const s=el('span');s.textContent=NAME[h.go];b.append(s);hits.append(b);
 const up=v=>()=>{pic.classList.toggle('up',v);lit?.classList.toggle('up',v)};b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')up(true)()});b.addEventListener('pointerleave',up(false));b.addEventListener('focus',up(true));b.addEventListener('blur',up(false));
 all.push([h,pic,lit,b,s]);
}
if(clk){hits.prepend(clk);clk.classList.add('m2clock')}old?.remove();
/* 바다: 반짝임과 갈매기 */
const gull='<svg viewBox="0 0 40 14"><path d="M1 9C8 1 15 2 20 9 25 2 32 1 39 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
for(let i=0;i<14;i++){const g=el('i','gl31');g.style.cssText=`left:${3+i*7.1%96}%;top:${.8+i*1.7%3.6}%;--d:-${i*.77%4}s`;fx.append(g)}
for(const [x,y,d,w] of [[72,3,3,2],[88,5,13,1.5]]){const g=el('i','gull31');g.style.cssText=`left:${x}%;top:${y}%;--d:-${d}s;width:${w}%`;g.innerHTML=gull;fx.append(g)}
/* 온이와 걷기: 새 길. 자리는 pc 2000x1125, phone 923x2000 */
const W={pc:[2000,1125,{start:[645,1000],b1:[645,1098],s1:[680,722],sw:[765,705],w:[747,600],nw:[790,490],n1:[848,462],n2:[1150,462],ne:[1215,490],e:[1262,600],se:[1225,705],s:[1000,752],home:[271,372],h1:[330,394],h2:[560,402],h3:[700,440],minju:[775,372],mina:[1250,372],mill:[1725,372],j1:[1640,400],j2:[1380,425],hq:[285,712],o1:[340,735],o2:[520,733],stop:[640,706],church:[1452,712],c1:[1440,742],c0:[1330,732],tree:[1790,712],t1:[1750,745],grace:[312,1078],g1:[330,1098],b2:[1001,1098],b3:[1278,1098],b4:[1455,1098],b5:[1795,1098],health:[1001,1078],parents:[1455,1078],oni:[1795,1078],r1:[1278,850],r2:[1215,738],tower:[1000,748]},
 'start-b1 start-s1 s1-sw sw-w w-nw nw-n1 n1-n2 n2-ne ne-e e-se se-s s-sw tower-s home-h1 h1-h2 h2-h3 h3-nw minju-n1 mina-n2 mill-j1 j1-j2 j2-ne hq-o1 o1-o2 o2-s1 stop-s1 church-c1 c1-c0 c0-se c1-t1 t1-tree grace-g1 g1-b1 b1-b2 b2-b3 b3-b4 b4-b5 b2-health b4-parents b5-oni b3-r1 r1-r2 r2-se'],
 phone:[923,2000,{start:[458,1540],s:[458,1400],s2:[458,1492],rw:[260,1290],re:[640,1290],n:[453,1100],v:[453,600],home:[232,445],h1:[300,510],minju:[702,445],m1:[600,512],mina:[223,836],i1:[310,920],i2:[385,1050],i3:[330,1180],mill:[690,836],j1:[590,920],j2:[522,1050],j3:[590,1180],hq:[124,1256],o1:[180,1312],church:[706,1260],c1:[706,1316],tree:[834,1260],t1:[800,1312],tower:[458,1376],stop:[590,1500],p2:[655,1560],p3:[662,1800],p4:[610,1862],k1:[430,1568],parents:[252,1562],b:[458,1862],grace:[143,1826],g1:[200,1862],health:[460,1830],oni:[797,1826],e1:[740,1862]},
 'start-s2 s2-s s-rw s-re tower-s n-v v-h1 h1-home v-m1 m1-minju rw-i3 i3-i2 i2-i1 i1-mina re-j3 j3-j2 j2-j1 j1-mill n-i2 n-j2 hq-o1 o1-rw re-c1 c1-church c1-t1 t1-tree s2-stop stop-p2 p2-p3 p3-p4 p4-b start-k1 k1-parents b-g1 g1-grace b-health p4-e1 e1-oni']};
function roads(){const [w,h,n,e]=W[side()];for(const k of Object.keys(T.nodes))if(!n[k])delete T.nodes[k];
 for(const [k,[x,y]] of Object.entries(n)){const v=[x/w*550,(y/h*1428-125)/1303*594];T.nodes[k]?T.nodes[k].splice(0,2,...v):T.nodes[k]=v}
 T.edges.splice(0,T.edges.length,...e.split(' ').map(x=>x.split('-')));
 for(const {go} of L){T.targets[go]=go==='myhome'?'home':go;if(!T.choices[go]){T.choices[go]=NAME[go]}}
 const sel=$('#m06-select');if(sel)for(const {go} of L)if(![...sel.options].some(o=>o.value===go))sel.add(new Option(NAME[go],go));
 T.reset()}
function put(){const k=side();land.src='live/map2/land-'+k+'.webp?v=1';
 for(const [h,pic,lit,b,s] of all){const [x,y,w,t]=h[k],q=h.box,c=`left:${x}%;top:${y}%;width:${w}%;height:${t}%`;for(const i of [pic,lit])if(i)i.style.cssText=c;
  const a=h.go==='tower'?[.33,q[1],.67,q[3]]:q,bw=(a[2]-a[0])*w,z=Math.round((y+t*q[3])*10);b.style.cssText=`left:${x+a[0]*w}%;top:${y+a[1]*t}%;width:${bw}%;height:${(a[3]-a[1])*t}%;z-index:${z+(h.go==='church'?200:0)}`;pic.style.zIndex=z;s.style.left=(h.gx-a[0])/(a[2]-a[0])*100+'%';
  if(h.go==='tower'&&clk)clk.style.cssText=`left:${x+w*.5}%;top:${y+t*.311}%;width:${w*.098}%`}
 roads()}
put();tall.addEventListener('change',put);
/* 온이는 지도 안 큰길에 서서 맞는다 */
const g=$('#guide31'),say=el('p','m2say');say.setAttribute('aria-hidden','true');g.prepend(say);map.append(g);
const src=$('.say31'),tip=src?.querySelector('p');let off=0;
function speak(){const home=root.classList.contains('cared31');if(home&&say.querySelector('a'))return;say.replaceChildren(document.createTextNode(home?'오늘도 수고하셨어요. 집에서 편히 쉬어요.':tip?.textContent||''));if(home){const a=src.querySelector('.home31');if(a){const c=el('a');c.href=a.href;c.textContent=a.textContent;say.append(c);say.removeAttribute('aria-hidden')}}
 say.classList.add('on');clearTimeout(off);if(!home)off=setTimeout(()=>say.classList.remove('on'),7000)}
if(tip){speak();new MutationObserver(speak).observe(tip,{childList:true,characterData:true,subtree:true});new MutationObserver(()=>{if(root.classList.contains('cared31'))speak()}).observe(root,{attributes:true,attributeFilter:['class']})}
})();
