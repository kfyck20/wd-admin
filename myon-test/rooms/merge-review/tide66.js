(()=>{
const map=document.querySelector('#map'),bar=document.querySelector('#coast65'),layer=document.createElement('div'),toggle=document.createElement('button'),style=document.createElement('style');
try{window.MYON30Session.setItem('village62','66')}catch{}
style.textContent=`
#tide66{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2;contain:strict}
#tide66 i{position:absolute;display:block;animation:breath66 5s ease-in-out infinite alternate}
#tide66 .mist{animation:wind66 62s ease-in-out infinite alternate;background:radial-gradient(ellipse at 48% 65%,#fff9,transparent 51%),radial-gradient(ellipse at 32% 74%,#fffb,transparent 36%),radial-gradient(ellipse at 65% 75%,#fff9,transparent 39%)}
#tide66 .surf{border-bottom:1.5px solid #f9ffffbb;border-radius:0 0 60% 40%;box-shadow:0 2px 3px #d9fffe55;animation:roll66 6s ease-in-out infinite}
#tide66 .glint{background:radial-gradient(ellipse,#fff,transparent 70%);animation-duration:2.7s}
#tide66 .lamp{background:radial-gradient(ellipse,#fffad2 1%,#ffd673aa 9%,#ffac4538 35%,transparent 70%);animation-duration:6s}
#tide66 .lit{background:radial-gradient(ellipse,#ffdf86aa,transparent 70%);mix-blend-mode:screen;animation-duration:8s}
[data-coast=day] #tide66 :is(.lamp,.lit){display:none}
[data-coast=night] #tide66 :is(.mist,.surf,.glint){filter:brightness(.55)}
#tide66.still i{animation-play-state:paused}
#coast65 #toggle66{font-size:12px;padding:9px 7px;background:#e6eee9;color:#204939}
@keyframes wind66{from{transform:translateX(-23%);opacity:.31}to{transform:translateX(37%);opacity:.6}}
@keyframes roll66{0%{opacity:0;transform:translate(24%,-38%) rotate(var(--r))}48%{opacity:.8}100%{opacity:0;transform:translate(-12%,48%) rotate(var(--r))}}
@keyframes breath66{from{opacity:.22}to{opacity:.94}}
`;
document.head.append(style);layer.id='tide66';layer.setAttribute('aria-hidden','true');map.append(layer);
let n=0;
function add(type,x,y,w,h,r=0){
const a=document.createElement('i');a.className=type;
a.style.cssText='left:'+((x-w/2)/4.3)+'%;top:'+((y-h/2+44.5)/5.087)+'%;width:'+w/4.3+'%;height:'+h/5.087+'%;--r:'+r+'deg;animation-delay:-'+(++n*1.87)+'s';layer.append(a)}
add('mist',64,-29,115,24);add('mist',262,-34,90,18);
for(const [x,y,r,w] of [[389,109,17,32],[409,120,20,27],[408,166,-21,29],[389,178,-22,22],[404,193,9,32],[416,205,14,18],[407,302,17,24],[415,317,15,23],[418,368,-12,18],[417,401,-26,18],[419,424,16,14]])add('surf',x,y,w,7,r);
for(const [x,y] of [[123,45],[156,40],[137,52],[370,75],[407,80],[391,91],[419,95],[411,177],[401,187],[421,222],[412,295],[424,329],[420,405]])add('glint',x,y,8,1.6);
for(const [x,y] of [[75,110],[117,110],[228,119],[323,119],[293,269],[356,266],[159,399],[181,399],[324,271]])add('lamp',x,y,18,18);
for(const [x,y,w] of [[175,244,69],[93,245,32],[265,179,56],[303,100,30],[324,244,29],[55,178,28],[312,360,40],[170,408,11]])add('lit',x,y,w,22);
style.textContent+="#tide66 .post{background:linear-gradient(#fff7bd 22%,#554333 22%);border-radius:40% 40% 10% 10%;animation:none}";for(const [x,y] of [[348,390],[380,376],[397,358],[209,384],[144,431]]){add("post",x,y+3,1.7,8);add("lamp",x,y,16,16)}
toggle.id='toggle66';toggle.type='button';bar.querySelector('small').before(toggle);
const pref=matchMedia('(prefers-reduced-motion: reduce)');
let paused=pref.matches;try{paused=paused||window.MYON30Storage.tide66==='off'}catch{}
function sync(){toggle.textContent=paused?'재생':'멈춤';toggle.setAttribute('aria-label',paused?'풍경 재생':'풍경 멈춤');layer.classList.toggle('still',paused||document.hidden)}
toggle.onclick=e=>{e.stopPropagation();paused=!paused;try{window.MYON30Storage.tide66=paused?'off':'on'}catch{}sync()};
pref.onchange=e=>{if(e.matches){paused=true;sync()}};document.addEventListener('visibilitychange',sync);sync()
})();
