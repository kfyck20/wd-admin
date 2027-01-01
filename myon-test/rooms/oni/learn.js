// 배움의 뜰. 원장을 읽어 보여 주기만 한다. 원장에 쓰지 않고, 빈칸은 0으로 세지 않는다.
(()=>{'use strict';let L=null;const BASE=window.ONI_BASE||'',$=s=>document.querySelector(s),Y=$('#yard'),card=$('.card'),veil=$('.veil');
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},img=(c,f)=>{const n=el('img',c);n.alt='';n.src=BASE+'learn/'+f+'.webp';return n};
const h=+new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',hour:'numeric',hourCycle:'h23'}).format(new Date());Y.classList.toggle('night',h>=18||h<7);
const by=n=>L.domains.find(d=>d.name===n);let first=null; // 고른 화분은 이 화면에서만 기억한다
const say=t=>{$('.say').textContent=t};
let back;const close=()=>{card.hidden=veil.hidden=true;card.replaceChildren();back?.focus({preventScroll:true})};veil.onclick=close;addEventListener('keydown',e=>{if(card.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){const b=[...card.querySelectorAll('button')],i=b.indexOf(document.activeElement);if(card.querySelector('iframe')&&i!==(e.shiftKey?0:b.length-1))return;e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
function open(title,...body){back=document.activeElement;const x=el('button','x','×');x.type='button';x.setAttribute('aria-label','닫기');x.onclick=close;card.replaceChildren(x,el('h3','',title),...body);card.hidden=veil.hidden=false;x.focus({preventScroll:true})}
const list=o=>{const d=el('dl');for(const [k,v] of o)if(v)d.append(el('dt','',k),el('dd','',v));return d},hop=b=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')};
const B=[['마이온','생활',['생활·가족·관계','건강','신앙']],['이음온','보험',['보험 전문']],['두레온','업무',['업무 수행','경영·사업']],['깨움온','교육',['교육']],['그려온','브랜딩',['창의·브랜딩']]];let T=[''],t=0;
function draw(){const S=L.summary,live=L.transport!=='snapshot',X=L.test;
/* 배움의 길 */
const steps=[
 {t:'모으기',n:S.confirmed,d:S.total,u:'묶음',x:'자료 '+S.total+'묶음 가운데 '+S.confirmed+'묶음은 원본을 확인했어요. '+(S.total-S.confirmed)+'묶음은 자리만 알거나 비어 있어요.',y:'양을 세지 못한 자료가 '+S.collectionUnknown+'묶음이에요.'},
 {t:'검수',n:S.reviewKnown,d:S.total,u:'묶음',now:1,x:'검수한 양이 적힌 자료는 '+S.reviewKnown+'묶음이에요.'+(live?'':' 보험 실전 문제 50문항의 글 검수예요.'),y:'나머지 '+S.reviewUnknown+'묶음은 0이 아니라 적힌 기록이 없는 거예요.'+(live?'':' 온이의 집 기능 56개도 실제로 눌러 통과한 것은 0개로 적혀 있어요.')},
 {t:'시험',n:X?.pass,d:X?.target,u:X?.unit,x:X?(live?'시험 문제 ':'보험 실전 문제 ')+X.target+X.unit+'을 만들어 두었고, 통과한 것은 '+X.pass+X.unit+'이에요.':'시험 문제 수가 원장에 없어요.',y:X?'다른 분야는 시험 문제 수가 원장에 없어요.':''},
 {t:'파송',x:L.applied==null?'온이에게 실제로 들려 보낸 지식은 원장에 기록이 없어요.':'적용한 기록이 '+L.applied+'묶음에 적혀 있어요.',y:'검수와 시험을 지난 것 가운데 대표님이 고르신 것만 보내는 길이에요.'}];
$('.road').replaceChildren(el('h2','','배움의 길'),...steps.map(s=>{const b=el('button','step'+(s.now?' now':''));b.type='button';const bar=el('span','bar'),n=el('span','n'+(s.d?'':' none'));if(s.d){const i=el('i');i.style.width=s.n/s.d*100+'%';bar.append(i);n.append(el('strong','',s.n),' / '+s.d+' '+s.u)}else n.textContent='기록 없음';b.append(el('b','',s.t),bar,n);b.onclick=()=>open(s.t,el('p','',s.x),el('p','note',s.y));return b}));
/* 지식 화분: 새싹 크기는 원본을 확인한 비율, 꽃은 검수 기록이 있을 때만 */
const low=Math.min(...L.domains.map(d=>d.confirmed/d.total)),P=[[2,55],[12.2,55],[22.4,55],[2,76],[12.2,76],[22.4,76],[68.4,55],[78.6,55],[88.8,55],[68.4,76],[78.6,76],[88.8,76]];
$('.field').replaceChildren();L.domains.forEach((d,i)=>{const r=d.confirmed/d.total,b=el('button','pot'+(r===low?' dry':'')+(first===d.name?' first':''));b.type='button';b.dataset.n=d.name;b.style.cssText=`left:${P[i][0]}%;top:${P[i][1]}%;--w:9.2%;--s:${.42+.58*r};--d:${-i*.7}s`;const p=el('span','plant');p.append(img('p','pot'),el('i','soil'));if(r)p.append(img('s','sprout'));if(d.reviewKnown)p.append(img('f','bloom'));
 const n=el('span','name',d.name);n.append(el('em','',d.confirmed+'/'+d.total));b.append(p,n);b.setAttribute('aria-label',d.name+', '+d.total+'묶음 가운데 '+d.confirmed+'묶음 확인');
 b.onclick=()=>{hop(b);const go=el('button','btn',first===d.name?'먼저 채우기 거두기':'여기부터 채우기');go.type='button';go.onclick=()=>{first=first===d.name?null:d.name;document.querySelectorAll('.pot').forEach(x=>x.classList.toggle('first',x.dataset.n===first));close();say(first?first+' 화분부터 채울게요.':'다시 골고루 채울게요.')};
  const nx=el('p','next');nx.append(el('b','','부족한 것 '),d.gap);const nt=el('p','note','고르신 표시는 이 화면에만 보여요.');open(d.name,list([['모은 자료',d.total+'묶음 중 '+d.confirmed+'묶음 확인'],['주요 자료',d.top],['검수',d.reviewKnown?d.reviewKnown+'묶음 기록 있음':'기록 없음'],['맡은 이',d.owner]]),nx,go,nt)};$('.field').append(b)});
/* 온이들의 가방: 원장에 온이별 칸이 없어 분야를 이어서 센다 */
const sum=(l,k)=>l.reduce((a,n)=>a+by(n)[k],0),used=B.flatMap(b=>b[2]),share=L.domains.filter(d=>!used.includes(d.name)).map(d=>d.name);
const row=el('div','row');for(const [n,r,l] of B){const b=el('button','bag');b.type='button';b.append(img('','bag'),el('b','',n),el('small','',r),el('small','',sum(l,'confirmed')+'/'+sum(l,'total')));b.onclick=()=>{hop(b);const k=sum(l,'reviewKnown');open(n+' 온이의 가방',list([['맡은 배움',l.join(', ')],['모은 자료',sum(l,'total')+'묶음 중 '+sum(l,'confirmed')+'묶음 확인'],['검수',k?k+'묶음 기록 있음':'기록 없음'],['가져간 지식','기록 없음'],['가져온 소식','기록 없음']]),el('p','next','다녀오면 배운 것 하나, 막힌 것 하나를 담아 와서 나눔의 탁자에 올려요.'),el('p','note','원장에 온이별 칸이 없어 분야 숫자를 이어서 셌어요.'))};row.append(b)}
$('.bags').replaceChildren(el('h2','','온이들의 가방'),row,el('p','foot','다섯이 함께 쓰는 배움 '+sum(share,'confirmed')+'/'+sum(share,'total')));
/* 온이 */
const dry=L.domains.filter(d=>d.confirmed/d.total===low).map(d=>d.name).join(', ');T=['모은 것보다 검수가 급해요. '+S.total+'묶음 중 '+S.reviewKnown+'묶음만 검수 기록이 있어요.','제일 목마른 화분은 '+dry+'이에요.','새싹이 클수록 원본을 많이 확인한 거예요. 꽃은 검수한 화분에만 피어요.'];t=0;say(T[0])}
$('.oni button').onclick=()=>say(T[++t%T.length]);
/* 원장 받기: 공개 화면은 날짜가 적힌 사본만 쓴다. 소유자 전용 화면은 window.ONI_SOURCE(읽기 함수)를 먼저 넣어 두면 10초마다 읽는다.
   ONI_SOURCE()는 노아1 원장 모양의 Promise를 돌려준다. 권한 실패는 {code:'denied'}로 거절한다. 주소와 열쇠는 여기에 적지 않는다. */
const NAMES=['공통 지능','대표님 이해','업무 수행','보험 전문','경영·사업','생활·가족·관계','건강','신앙','교육','창의·브랜딩','기술 연구','안전·검수'],KEYS=['total','confirmed','collectionUnknown','reviewKnown','reviewUnknown'],num=n=>Number.isInteger(n)&&n>=0;
const pill=$('.asof'),clock=d=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit',second:'2-digit'}).format(d),subs=[],tell=()=>subs.forEach(f=>f());let key='',at=null,info=['',''];
function shape(r){const D=r?.domains,S=r?.summary;if(r?.schema!==1||r.mode!=='ledger'||!S||!Array.isArray(D)||D.length!==12||D.some((d,i)=>d.name!==NAMES[i]||!d.total||d.confirmed>d.total||KEYS.some(k=>!num(d[k])))||KEYS.some(k=>D.reduce((a,d)=>a+d[k],0)!==S[k]))throw Error('원장 모양이 달라요');
 if(r.transport==='snapshot')return r;const I=D.flatMap(d=>d.items||[]),q=I.filter(x=>num(x.testTarget)&&num(x.passed)),u=[...new Set(q.map(x=>x.unit))],ap=I.filter(x=>num(x.applied)).length;
 return {transport:r.transport,summary:S,test:q.length&&u.length===1?{pass:q.reduce((a,x)=>a+x.passed,0),target:q.reduce((a,x)=>a+x.testTarget,0),unit:u[0]}:null,applied:ap||null,domains:D.map(d=>({...Object.fromEntries(KEYS.map(k=>[k,d[k]])),name:d.name,gap:String(d.gap||'기록 없음'),owner:d.owner||[...new Set((d.items||[]).map(x=>x.owner).filter(Boolean))].join(', '),top:d.top||(d.items||[]).filter(x=>num(x.collected)).slice(0,2).map(x=>x.title+' '+x.collected+x.unit).join(', ')}))}}
function put(r){const n=shape(r),k=JSON.stringify(n);if(k===key)return;key=k;L=n;draw();tell()}
const mark=(s,x,c)=>{pill.textContent=s;info=[s,x];pill.dataset.state=c};pill.onclick=()=>open(info[0],el('p','',info[1]));
function wipe(){L=null;key='';at=null;close();for(const s of ['.road','.bags','.field'])$(s).replaceChildren();T=['숫자를 잠시 숨겨 두었어요. 로그인을 확인해 주세요.'];say(T[0]);tell()}
let busy=false,timer=0,gone=0;async function look(read){if(busy||document.hidden)return;busy=true;const my=++gone;try{const r=await Promise.race([read(),new Promise((a,b)=>setTimeout(()=>b(Error('늦음')),9000))]);if(my!==gone)return;put(r);at=new Date();mark(clock(at)+' 원장','원장을 방금 읽었어요. 화면이 열려 있는 동안 10초마다 다시 읽어요.','ok')}
 catch(e){if(my!==gone)return;const now=clock(new Date());if(e?.code==='denied'){wipe();mark('숫자 숨김 · '+now,'원장을 볼 권한을 확인하지 못해서 숫자를 모두 숨겼어요. 대표님 계정으로 로그인했는지 봐 주세요.','denied')}else mark(at?clock(at)+' 원장 · 늦어짐':'원장 못 읽음 · '+now,at?now+'에 새로 읽지 못해서 마지막 숫자를 보여 드려요. 10초 뒤에 다시 읽어요.':'아직 원장을 읽지 못했어요. 10초 뒤에 다시 읽어요.','late')}finally{busy=false}}
window.ONI={open,close,el,img,hop,list,by:n=>L&&by(n),B,ready:()=>!!L,sub:f=>subs.push(f),night:Y.classList.contains('night')};
if(typeof window.ONI_SOURCE==='function'){const go=()=>look(window.ONI_SOURCE),on=()=>{clearInterval(timer);if(!document.hidden){go();timer=setInterval(go,10000)}};mark('원장 읽는 중','원장을 처음 읽고 있어요.','wait');say('원장을 읽고 있어요.');document.addEventListener('visibilitychange',on);on()}
else{put(window.ONI_LEDGER);const [,mm,dd]=window.ONI_LEDGER.asOf.split('-'),d=(+mm)+'월 '+(+dd)+'일';mark(d+' 원장 사본',d+'에 원장을 옮겨 적은 숫자예요. 이 화면은 누구나 열 수 있는 곳이라 원장과 자동으로 이어져 있지 않아요.','copy')}
})();
