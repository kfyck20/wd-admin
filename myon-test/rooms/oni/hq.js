// 파송 마당과 나눔의 탁자. 연습 화면이라 실제 온이에게 전달하지 않고, 새로고침하면 처음으로 돌아간다.
(()=>{'use strict';const {open,close,el,img,hop,list,by,B,night}=window.ONI,$=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(night)document.querySelectorAll('.room').forEach(r=>r.classList.add('night'));
const V={learn:'#yard',send:'#send',share:'#share'};function show(){const k=V[location.hash.slice(1)]?location.hash.slice(1):'learn';for(const [n,s] of Object.entries(V))$(s).hidden=n!==k;document.querySelectorAll('.loop a').forEach(a=>a.hash==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));close();scrollTo(0,0)}addEventListener('hashchange',show);
/* 파송: 임무 하나는 원장의 "부족한 것"에서 가져온다 */
const ROAD=[[39.3,91],[36,80],[31,69],[21,60],[11,54],[17,47],[35,43],[39,39]],TO={마이온:[[39.3,91],[45,82],[51,74],[50,66]],이음온:[...ROAD,[50,43]],두레온:[...ROAD,[57.5,43]],깨움온:[...ROAD,[65,43]],그려온:[...ROAD,[72.5,43]]},WHERE={마이온:'마을',이음온:'이음온',두레온:'업무센터',깨움온:'강의센터',그려온:'브랜딩센터'};
const out={},map=$('.map');let busy=false;
const job=n=>{if(!window.ONI.ready())return {gap:'원장을 읽으면 임무가 보여요.'};const l=B.find(b=>b[0]===n)[2].map(by);return l.reduce((a,d)=>d.confirmed/d.total<a.confirmed/a.total?d:a)};
const P=$('.panel');P.append(el('h2','','오늘의 파송'),el('p','','온이마다 임무는 하나예요. 보내기 연습 화면이에요.'));
for(const [n] of B){const d=job(n),b=el('button','go');b.type='button';b.dataset.n=n;const t=el('span');t.append(el('b','',n+' 온이'),el('small','',d.gap));b.append(img('','bag'),t,el('span','st','보내기'));
 b.onclick=()=>{if(busy)return;if(out[n]){delete out[n];map.querySelector('.at[data-n="'+n+'"]')?.remove();b.classList.remove('out');b.querySelector('.st').textContent='보내기';return}send(n,b)};P.append(b)}
function land(n,b){out[n]=1;const [x,y]=TO[n].at(-1),a=el('div','at');a.dataset.n=n;a.style.cssText=`left:${x}%;top:${y}%`;a.append(img('','bag'),el('span','',n));map.append(a);b.classList.add('out');b.querySelector('.st').textContent='돌아오기'}
function send(n,b){if(calm)return land(n,b);busy=true;b.querySelector('.st').textContent='가는 중';if(innerWidth<721)map.scrollIntoView({behavior:'smooth',block:'center'});const w=el('div','walk go1');w.append(img('','oni-smile'),img('b','bag'));map.append(w);const R=TO[n],L=R.slice(1).map((p,i)=>Math.hypot(p[0]-R[i][0],p[1]-R[i][1])),T=L.reduce((a,x)=>a+x,0);let s=0;const F=R.map(([x,y],i)=>{if(i)s+=L[i-1];return {left:x+'%',top:y+'%',offset:Math.min(1,s/T)}});w.animate(F,{duration:900+T*22,easing:'linear',fill:'both'}).onfinish=()=>{w.remove();busy=false;land(n,b)}}
/* 노아2 화면: 파견 버전과 기능 56개 대조 */
window.ONI.sub(()=>P.querySelectorAll('.go').forEach(b=>{b.querySelector('small').textContent=job(b.dataset.n).gap}));
const n2=el('a','n2link','파견 버전과 기능 56개 (검수용) ›');n2.href='learning-n2.html';P.append(n2);
/* 나누기: 문제는 원장에 적힌 사실, 대화와 규칙은 예시 */
const C=[['이음온','예상 질문 200문항과 화법 132권을 한 목록에 모았어요.','확인할 항목 수가 문서마다 139와 134로 달라요.','두레온','원본을 다시 셀 때까지 어느 쪽도 확정하지 않으면 좋겠어요.','숫자가 엇갈리면 확정하지 않고 원본부터 본다.'],
['깨움온','강의 자료 두 개가 있는 자리를 찾았어요.','차시와 실습이 몇 개인지는 세지 못했어요.','그려온','찾은 것과 읽은 것을 따로 적으면 헷갈리지 않아요.','자리만 찾은 자료와 읽은 자료를 나눠 적는다.'],
['마이온','건강 메뉴 30개는 건강 지식의 수가 아니에요.','공식 건강 자료의 출처가 비어 있어요.','이음온','공공기관 자료부터 찾고 확인한 날짜를 남겨요.','건강 이야기는 공식 출처와 확인한 날짜를 함께 적는다.']];
let i=0,mem=[],later=[];const talk=$('.talk'),say=t=>{$('.say2').textContent=t},book=$('.book');const count=()=>{book.textContent='함께 기억 '+mem.length};book.onclick=()=>{const u=el('ul','mem');mem.forEach(m=>u.append(el('li','',m)));open('함께 기억하는 것',mem.length?u:el('p','','대표님이 고르신 것이 여기에 모여요.'),el('p','note','예시로 연습한 것이라 저장되지 않아요.'))};
function draw(){count();if(i>=C.length)return done();const [who,a,b,by2,m,r]=C[i],h=el('h2'),two=el('div','two'),q=(t,x)=>{const d=el('div');d.append(el('small','',t),el('p','',x));return d},mind=el('p','mind'),pick=el('div','pick');h.append(img('','bag'),who+' 온이가 돌아왔어요');two.append(q('배운 것',a),q('막힌 것',b));mind.append(el('b','',by2+' 온이 의견 '),m);
 for(const [t,l,s] of [['모두 기억하기',mem,'다섯 온이가 함께 기억할게요.'],['더 알아보기',later,'답을 더 찾아서 다시 올릴게요.']]){const x=el('button','',t);x.type='button';x.onclick=()=>{l.push(r);i++;say(s);draw();talk.querySelector('button')?.focus({preventScroll:true})};pick.append(x)}
 talk.replaceChildren(el('span','eg','예시 소식 '+(i+1)+' / '+C.length),h,two,mind,el('p','rule','“'+r+'”'),pick)}
function done(){const h=el('h2','',mem.length?'다섯 온이가 함께 강해졌어요':'조금 더 알아보고 다시 만나요'),p=el('div','pick'),a=el('button','','배움의 뜰로'),z=el('button','','다시 보기');a.type=z.type='button';a.onclick=()=>{location.hash='learn'};z.onclick=()=>{i=0;mem=[];later=[];say('소식을 하나씩 보여 드릴게요.');draw()};p.append(a,z);const L=[el('span','eg','예시'),h];if(mem.length){const f=el('div','five'),u=el('ul','mem');for(const [n] of B){const s=el('span');s.append(img('','bag'),n);f.append(s)}mem.forEach(m=>u.append(el('li','',m)));L.push(f,u)}if(later.length)L.push(el('p','','더 알아볼 것 '+later.length+'가지는 다음 파송 임무가 돼요.'));talk.replaceChildren(...L,p)}
say('대표님은 고르기만 하시면 돼요.');draw();show()})();
