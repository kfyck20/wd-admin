/* 온이의 하루: 출근과 업무 동작(대표님이 전달하신 노아 05차 그림 27장과 건물, 2027-01-01).
   - 영상이 아니라 그림을 실제 상태에 맞춰 넘긴다. 동작이 끝났다고 일이 끝난 것으로 치지 않는다
   - 출근은 그날 처음 들어올 때 한 번, 3초 남짓. 사무실은 그동안 이미 뒤에서 열리고 있고, 어디를 눌러도 바로 들어간다
   - 그림을 제때 못 받으면 기다리게 하지 않고 건너뛴다. 움직임을 줄인 기기에서는 나오지 않는다 */
(()=>{const R=window.IEROOM=window.IEROOM||{},P=['walk','arrive','type','give'].map(n=>`img/oni5-${n}.webp${n==="arrive"?"?v=2":""}`),BG='img/ieumon-front.webp',calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,q=new URLSearchParams(location.search);
/* 한 줄로 이은 그림(n칸)을 적힌 차례대로 넘기는 키프레임. 마지막 칸은 그대로 머문다 */
const kf=(name,n,o)=>`@keyframes ${name}{${o.map((f,i)=>`${(i/o.length*100).toFixed(3)}%{background-position:${((f-1)/(n-1)*100).toFixed(3)}% 0}`).join('')}100%{background-position:${((o.at(-1)-1)/(n-1)*100).toFixed(3)}% 0}}`;
const T=[1,2,3,4,5,6],A=[1,2,3,4,5,5,5,4,3,2];
const CSS=`.odf{display:block;aspect-ratio:1;background-repeat:no-repeat;background-position:0 0}
.odf.odty{background-image:url(${P[2]});background-size:800% 100%;animation:odt 2.333s step-end infinite}.odf.odgi{background-image:url(${P[3]});background-size:600% 100%;background-position:100% 0}.odf.odgi.on{animation:odg .6s step-end both}
${kf('odt',8,[...T,...T,...T,...T,7,8,7,1])}${kf('odg',6,T)}${kf('odw',8,[1,2,3,4,5,6,7,8])}${kf('oda',5,A)}
#oday{position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:linear-gradient(#6bb6ee 0 50%,#c79a80 50%);cursor:pointer;animation:odin .18s both}@keyframes odin{from{opacity:0}}
#oday .odbg{--h:max(56.25vw,min(100vh,160vw));--h:max(56.25vw,min(100dvh,160vw));position:absolute;left:50%;top:50%;height:var(--h);aspect-ratio:16/9;transform:translate(-50%,-50%);background:url(${BG}) center/100% 100%;transform-origin:50% 62%}
#oday .odsg{position:absolute;left:37.6%;width:25.4%;top:35.6%;height:7.4%;display:grid;place-items:center;color:#f6dc9a;font-weight:800;font-size:calc(var(--h)*.05);letter-spacing:.14em;text-indent:.14em;line-height:1}
#oday .odst{position:absolute;left:50%;bottom:5.5%;height:54%;aspect-ratio:1;margin-left:calc(var(--h)*-.27);transform:translateX(-112.5%);animation:odgo 1.6s linear forwards}#oday .odst .odf{position:absolute;inset:0;height:100%}@keyframes odgo{to{transform:none}}
#oday .odwk{background-image:url(${P[0]});background-size:800% 100%;animation:odw .667s step-end infinite}#oday .odar{background-image:url(${P[1]});background-size:500% 100%;visibility:hidden}
#oday.hi .odwk{visibility:hidden}#oday.hi .odar{visibility:visible;animation:oda 1.111s step-end both}
#oday p{position:absolute;left:0;right:0;top:max(24px,env(safe-area-inset-top));margin:0;display:grid;place-items:center;padding:0 16px}#oday p span{background:#fff;color:#1c2433;border-radius:16px;padding:12px 20px;font-size:20px;font-weight:700;box-shadow:0 6px 20px #1c243333;word-break:keep-all;text-align:center}
#oday button{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));min-height:52px;padding:10px 20px;border:1px solid #c9d0dd;border-radius:14px;background:#fff;color:#1c2433;font:inherit;font-size:17px;font-weight:700;cursor:pointer}#oday button:focus-visible{outline:3px solid #22708c;outline-offset:2px}
#oday.go{opacity:0;transition:opacity .42s ease-in .08s;pointer-events:none}#oday.go .odbg{transform:translate(-50%,-50%) scale(2.1);transition:transform .5s cubic-bezier(.5,0,.7,1)}
@media(prefers-reduced-motion:reduce){.odf{animation:none!important}}`;
const css=document.createElement('style');css.textContent=CSS;document.head.append(css);
const load=u=>{const i=new Image();i.src=u;return i.decode().then(()=>1,()=>0)};let pre=null;const ready=()=>pre??=Promise.all([load(BG),load(P[0]),load(P[1])]).then(a=>a.every(Boolean));
const KEY='ieumon:oni-day',TD=()=>new Date(Date.now()+324e5).toISOString().slice(0,10),seen=()=>{try{return localStorage.getItem(KEY)===TD()}catch{return true}},again=q.get('day')==='1';
/* 설계사 대문(fc.html)은 들어온 뒤 인사 장면이 따로 있어 겹치지 않게 둔다 */const due=()=>!calm()&&!/\/fc\.html$/.test(location.pathname)&&(again||!seen()&&!q.get('room'));
let now=null;
R.oday={type:(l='자료를 읽는 온이')=>`<i class="odf odty" role="img" aria-label="${l}"></i>`,give:on=>`<i class="odf odgi${on?' on':''}" role="img" aria-label="봉투를 두 손으로 건네는 온이"></i>`,warm:()=>P.slice(2).forEach(load),
 /* 로그인에 성공해 사무실이 그려진 바로 뒤에만 부른다 */
 async come(){if(now||!due())return;const at=now={};if(!await Promise.race([ready(),new Promise(r=>setTimeout(r,500))])||now!==at||document.querySelector('.ie38-login#vill')){now=null;return}
  try{localStorage.setItem(KEY,TD())}catch{}
  const back=document.activeElement,o=document.createElement('div');o.id='oday';o.setAttribute('role','dialog');o.setAttribute('aria-label','온이 출근');o.innerHTML='<div class="odbg"><b class="odsg" aria-hidden="true">이음온</b><div class="odst"><i class="odf odwk"></i><i class="odf odar"></i></div></div><p role="status"><span>온이가 출근하고 있어요.</span></p><button type="button">바로 들어가기</button>';
  const t=[],end=()=>{if(now!==at)return;now=null;t.forEach(clearTimeout);removeEventListener('keydown',key,true);o.classList.add('go');setTimeout(()=>o.remove(),560);if(back?.isConnected&&back!==document.body)back.focus?.({preventScroll:true})},key=e=>{e.preventDefault();e.stopPropagation();end()};
  o.onclick=e=>{e.stopPropagation();end()};addEventListener('keydown',key,true);document.body.append(o);o.querySelector('button').focus({preventScroll:true});
  t.push(setTimeout(()=>{o.classList.add('hi');o.querySelector('p span').textContent='안녕하세요. 오늘도 같이 일해요.'},1600),setTimeout(end,3100))},end(){document.querySelector('#oday')?.click()}};
if(due())setTimeout(ready,300);
})();
