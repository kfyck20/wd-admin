// 배움의 뜰. 원장을 읽어 보여 주기만 한다. 원장에 쓰지 않고, 빈칸은 0으로 세지 않는다.
(()=>{'use strict';const L=window.ONI_LEDGER,$=s=>document.querySelector(s),Y=$('#yard'),card=$('.card'),veil=$('.veil');
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},img=(c,f)=>{const n=el('img',c);n.alt='';n.src='learn/'+f+'.webp';return n};
const h=+new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',hour:'numeric',hourCycle:'h23'}).format(new Date());Y.classList.toggle('night',h>=18||h<7);
const [,mm,dd]=L.asOf.split('-');$('.asof').textContent=(+mm)+'월 '+(+dd)+'일 원장 기준';
const S=L.summary,by=n=>L.domains.find(d=>d.name===n);let first=null; // 고른 화분은 이 화면에서만 기억한다
const say=t=>{$('.say').textContent=t};
let back;const close=()=>{card.hidden=veil.hidden=true;back?.focus({preventScroll:true})};veil.onclick=close;addEventListener('keydown',e=>{if(card.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){const b=[...card.querySelectorAll('button')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
function open(title,...body){back=document.activeElement;const x=el('button','x','×');x.type='button';x.setAttribute('aria-label','닫기');x.onclick=close;card.replaceChildren(x,el('h3','',title),...body);card.hidden=veil.hidden=false;x.focus({preventScroll:true})}
const list=o=>{const d=el('dl');for(const [k,v] of o)if(v)d.append(el('dt','',k),el('dd','',v));return d},hop=b=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')};
/* 배움의 길 */
const steps=[
 {t:'모으기',n:S.confirmed,d:S.total,u:'묶음',x:'자료 '+S.total+'묶음 가운데 '+S.confirmed+'묶음은 원본을 확인했어요. '+(S.total-S.confirmed)+'묶음은 자리만 알거나 비어 있어요.',y:'양을 세지 못한 자료가 '+S.collectionUnknown+'묶음이에요.'},
 {t:'검수',n:S.reviewKnown,d:S.total,u:'묶음',now:1,x:'검수한 양이 적힌 자료는 '+S.reviewKnown+'묶음뿐이에요. 보험 실전 문제 50문항의 글 검수예요.',y:'나머지 '+S.reviewUnknown+'묶음은 0이 아니라 적힌 기록이 없는 거예요. 온이의 집 기능 56개도 실제로 눌러 통과한 것은 0개로 적혀 있어요.'},
 {t:'시험',n:L.test.pass,d:L.test.target,u:L.test.unit,x:'보험 실전 문제 '+L.test.target+'문항을 만들어 두었고, 통과한 것은 '+L.test.pass+'문항이에요.',y:'다른 분야는 시험 문제 수가 원장에 없어요.'},
 {t:'파송',x:'온이에게 실제로 들려 보낸 지식은 원장에 기록이 없어요.',y:'검수와 시험을 지난 것 가운데 대표님이 고르신 것만 보내는 길이에요.'}];
$('.road').append(el('h2','','배움의 길'),...steps.map(s=>{const b=el('button','step'+(s.now?' now':''));b.type='button';const bar=el('span','bar'),n=el('span','n'+(s.d?'':' none'));if(s.d){const i=el('i');i.style.width=s.n/s.d*100+'%';bar.append(i);n.append(el('strong','',s.n),' / '+s.d+' '+s.u)}else n.textContent='기록 없음';b.append(el('b','',s.t),bar,n);b.onclick=()=>open(s.t,el('p','',s.x),el('p','note',s.y));return b}));
/* 지식 화분: 새싹 크기는 원본을 확인한 비율, 꽃은 검수 기록이 있을 때만 */
const low=Math.min(...L.domains.map(d=>d.confirmed/d.total)),P=[[2,55],[12.2,55],[22.4,55],[2,76],[12.2,76],[22.4,76],[68.4,55],[78.6,55],[88.8,55],[68.4,76],[78.6,76],[88.8,76]];
L.domains.forEach((d,i)=>{const r=d.confirmed/d.total,b=el('button','pot'+(r===low?' dry':''));b.type='button';b.dataset.n=d.name;b.style.cssText=`left:${P[i][0]}%;top:${P[i][1]}%;--w:9.2%;--s:${.42+.58*r};--d:${-i*.7}s`;const p=el('span','plant');p.append(img('p','pot'),el('i','soil'));if(r)p.append(img('s','sprout'));if(d.reviewKnown)p.append(img('f','bloom'));
 const n=el('span','name',d.name);n.append(el('em','',d.confirmed+'/'+d.total));b.append(p,n);b.setAttribute('aria-label',d.name+', '+d.total+'묶음 가운데 '+d.confirmed+'묶음 확인');
 b.onclick=()=>{hop(b);const go=el('button','btn',first===d.name?'먼저 채우기 거두기':'여기부터 채우기');go.type='button';go.onclick=()=>{first=first===d.name?null:d.name;document.querySelectorAll('.pot').forEach(x=>x.classList.toggle('first',x.dataset.n===first));close();say(first?first+' 화분부터 채울게요.':'다시 골고루 채울게요.')};
  const nx=el('p','next');nx.append(el('b','','부족한 것 '),d.gap);const nt=el('p','note','고르신 표시는 이 화면에만 보여요.');open(d.name,list([['모은 자료',d.total+'묶음 중 '+d.confirmed+'묶음 확인'],['주요 자료',d.top],['검수',d.reviewKnown?d.reviewKnown+'묶음 기록 있음':'기록 없음'],['맡은 이',d.owner]]),nx,go,nt)};$('.field').append(b)});
/* 온이들의 가방: 원장에 온이별 칸이 없어 분야를 이어서 센다 */
const B=[['마이온','생활',['생활·가족·관계','건강','신앙']],['이음온','보험',['보험 전문']],['두레온','업무',['업무 수행','경영·사업']],['깨움온','교육',['교육']],['그려온','브랜딩',['창의·브랜딩']]],sum=(l,k)=>l.reduce((a,n)=>a+by(n)[k],0),used=B.flatMap(b=>b[2]),share=L.domains.filter(d=>!used.includes(d.name)).map(d=>d.name);
const row=el('div','row');for(const [n,r,l] of B){const b=el('button','bag');b.type='button';b.append(img('','bag'),el('b','',n),el('small','',r),el('small','',sum(l,'confirmed')+'/'+sum(l,'total')));b.onclick=()=>{hop(b);const k=sum(l,'reviewKnown');open(n+' 온이의 가방',list([['맡은 배움',l.join(', ')],['모은 자료',sum(l,'total')+'묶음 중 '+sum(l,'confirmed')+'묶음 확인'],['검수',k?k+'묶음 기록 있음':'기록 없음'],['가져간 지식','기록 없음'],['가져온 소식','기록 없음']]),el('p','next','다녀오면 배운 것 하나, 막힌 것 하나를 담아 와서 나눔의 탁자에 올려요.'),el('p','note','원장에 온이별 칸이 없어 분야 숫자를 이어서 셌어요.'))};row.append(b)}
$('.bags').append(el('h2','','온이들의 가방'),row,el('p','foot','다섯이 함께 쓰는 배움 '+sum(share,'confirmed')+'/'+sum(share,'total')));
/* 온이 */
const dry=L.domains.filter(d=>d.confirmed/d.total===low).map(d=>d.name).join(', ');const T=['모은 것보다 검수가 급해요. '+S.total+'묶음 중 '+S.reviewKnown+'묶음만 검수 기록이 있어요.','제일 목마른 화분은 '+dry+'이에요.','새싹이 클수록 원본을 많이 확인한 거예요. 꽃은 검수한 화분에만 피어요.'];window.ONI={open,close,el,img,hop,list,by,B,night:Y.classList.contains('night')};let t=0;say(T[0]);$('.oni button').onclick=()=>say(T[++t%T.length]);
})();
