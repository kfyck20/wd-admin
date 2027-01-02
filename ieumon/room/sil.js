/* 실손 예상 보험금(대표님, 2027-01-01 "완전히 떼어내고 발전시키고"). 공식 자료만 보고 새로 만든 계산기다.
   - 기준: 금융위원회 2009-06-22(표준화), 2012-12-24(표준형), 2016-12-20(3세대), 2020-12-09(4세대), 2026-05-06(5세대) 발표와 3세대 표준약관. 2세대 시기별 차이는 공개 설명 자료로 함께 확인했다
   - 세대마다 다른 숫자는 아래 표(P)에만 있다. 바뀌면 그 줄만 고친다
   - 적은 금액은 저장하지 않는다. 예상일 뿐 지급을 약속하지 않는다 */
(()=>{'use strict';
const HOSP={clinic:'의원',hospital:'병원',general:'종합병원',tertiary:'상급종합병원'},MAN=1e4;
/* 2·3세대 통원 공제는 병원 크기 세 단계, 4·5세대는 두 단계 */
const F3={clinic:MAN,hospital:1.5*MAN,general:1.5*MAN,tertiary:2*MAN},F2={clinic:MAN,hospital:MAN,general:2*MAN,tertiary:2*MAN},RX=8000,YEAR=200*MAN;
/* id, 세대, 부르는 말, 판매 시작과 끝, 입원 내 몫[급여, 비급여], 통원 내 몫(없으면 정한 금액만 뺀다) */
const P=[
 {id:'1n',g:1,n:'손해보험 상품',a:'',b:'2009-09-30',i:[0,0],lo:5000,hi:MAN},
 {id:'1l',g:1,n:'생명보험 상품',a:'',b:'2009-09-30',i:[.2,.2],lo:5000,hi:MAN},
 {id:'2s',g:2,n:'선택형',a:'2009-10-01',b:'2015-08-31',i:[.1,.1]},
 {id:'2p',g:2,n:'표준형',a:'2013-01-01',b:'2017-03-31',i:[.2,.2],o:[.2,.2]},
 {id:'2t',g:2,n:'선택형',a:'2015-09-01',b:'2017-03-31',i:[.1,.2],o:[.1,.2]},
 {id:'3p',g:3,n:'표준형',a:'2017-04-01',b:'2021-06-30',i:[.2,.2],o:[.2,.2]},
 {id:'3s',g:3,n:'선택형',a:'2017-04-01',b:'2021-06-30',i:[.1,.2],o:[.1,.2]},
 {id:'4',g:4,n:'4세대',a:'2021-07-01',b:'2026-05-05'},
 {id:'5',g:5,n:'5세대',a:'2026-05-06',b:'9999-12-31'}];
const day=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!Number.isNaN(Date.parse(s));
const plansFor=s=>day(s)?P.filter(p=>p.a<=s&&s<=p.b).map(p=>p.id):[];
const top=(...a)=>Math.max(...a);
/* 낸 돈에서 내 몫을 빼고, 한 번 한도가 있으면 거기서 멈춘다 */
const part=(t,used,self,lim)=>{self=Math.min(used,Math.round(self));const r=used-self,pay=lim?Math.min(r,lim):r;return {t,used,self,pay,cut:r-pay}};
function one(p,x){
 const out=x.type==='out',cov=x.cov||0,sp=x.three||0,unc=x.unc||0,rx=x.drug||0,L=x.limit||0,R=[],N=[];
 if(p.g===1){
  if(out){const t=cov+unc+sp+rx;if(t){const a=part('통원과 약값',t,p.i[0]?top(p.hi,t*p.i[0]):p.hi,L),b=part('통원과 약값',t,p.i[0]?top(p.lo,t*p.i[0]):p.lo,L);R.push({...a,hi:b.pay})}N.push('1세대는 회사와 상품마다 빼는 금액과 한도가 달라요. 통원은 5천원에서 1만원을 빼는 것으로 봤어요.')}
  else{const t=cov+unc+sp;if(t)R.push(part('입원',t,t*p.i[0],L));N.push('1세대는 상품마다 보상 비율과 한도가 달라요. 증권을 꼭 확인해 주세요.')}
 }else if(p.g<4){
  const split=p.g===3?0:sp,u=unc+split,lim=L||(out?30*MAN:0);
  if(out){
   const t=cov+u,fix=F3[x.hosp]||MAN;let left=lim;
   if(t){const a=part('병원 진료',t,p.o?top(fix,cov*p.o[0]+u*p.o[1]):fix,left);R.push(a);left-=a.pay}
   if(rx){if(left>0)R.push(part('약값',rx,p.o?top(RX,rx*p.o[0]):RX,left));else N.push('진료비로 한 번 한도를 다 써서 약값은 더하지 않았어요.')}
  }else{const t=cov+u;if(t){const s=cov*p.i[0]+u*p.i[1];R.push(part('입원',t,top(0,Math.min(s,YEAR)),L));if(s>YEAR)N.push('입원 내 몫은 1년에 200만원까지만 내는 것으로 봤어요.')}}
  if(p.g===3&&sp){R.push(part('도수·주사·MRI 특약',sp,top(2*MAN,sp*.3),0));N.push('도수치료, 비급여 주사, MRI는 특약에 가입했을 때만 받아요. 한 해 한도와 횟수가 따로 있어요.')}
 }else{
  const five=p.g===5,fix=F2[x.hosp]||MAN,sev=x.severe===true;
  if(out){
   const t=cov+rx;let r=.2;if(five){const all=cov+(x.nhis||0);if(x.nhis>0&&cov)r=top(.2,cov/all);else if(cov)N.push('5세대 통원 급여는 건강보험에서 내가 내는 비율만큼 빼요. 공단부담금을 적으면 더 가까워져요.')}
   if(t)R.push(part('급여(진료와 약)',t,top(fix,t*r),L||20*MAN));
   const u=five?unc:unc+sp;if(u)R.push(five&&!sev?part('비급여',u,top(5*MAN,u*.5),20*MAN):part(five?'중증 비급여':'비급여',u,top(3*MAN,u*.3),20*MAN));
  }else{
   if(cov)R.push(part('급여',cov,cov*.2,0));
   const u=five?unc:unc+sp,big=x.hosp==='general'||x.hosp==='tertiary';
   if(u)R.push(!five?part('비급여',u,u*.3,0):sev?part('중증 비급여',u,big?Math.min(u*.3,500*MAN):u*.3,0):part('비급여',u,u*.5,big?0:300*MAN));
   if(five&&sev&&big&&u*.3>500*MAN)N.push('중증으로 큰 병원에 입원하면 비급여 내 몫은 1년에 500만원까지예요.')
  }
  if(five&&sp){if(sev)N.push('도수치료와 비급여 주사는 중증이라도 보험사 확인이 필요해 더하지 않았어요.');else N.push('5세대는 도수치료, 체외충격파, 비급여 주사를 보장하지 않아 더하지 않았어요. MRI만 받으셨다면 비급여 칸에 적어 주세요.')}
 }
 const lo=R.reduce((n,r)=>n+r.pay,0),hi=R.reduce((n,r)=>n+(r.hi??r.pay),0),cut=R.reduce((n,r)=>n+r.cut,0);
 if(cut)N.push('한 번에 받는 한도를 넘은 '+won(cut)+'은 빠졌어요.');
 return {id:p.id,gen:p.g,name:p.n,pay:lo,hi,rows:R,notes:N}}
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const calc=x=>P.map(p=>one(p,x));
const SIL=(window.IEROOM=window.IEROOM||{}).silc=Object.freeze({HOSP:Object.freeze(HOSP),plansFor,calc,won});

/* ---- 화면 ---- */
window.IEROOM.sil=({$,esc,C,view,X,copy,toast,get})=>{
 const WH=[['2009-09-30','2009년 9월까지','1세대'],['2013-01-01','2009년 10월 ~ 2017년 3월','2세대'],['2017-04-01','2017년 4월 ~ 2021년 6월','3세대'],['2021-07-01','2021년 7월 ~ 2026년 5월 5일','4세대'],['2026-05-06','2026년 5월 6일부터','5세대']];
 const ID2=['2s','2p','2t'];let S=null,last='';
 const fresh=id=>({id:id||'',d:'',g:'',t:'out',h:'clinic',sev:0,v:{}});
 /* 고른 고객님의 살아 있는 실손 가운데 가입한 날이 적힌 것 */
 const mine=id=>{if(!id||!C[id])return [];return (get().CUX.g(id).ins||[]).filter(i=>(i.k==='실손보험'||/실손|실비/.test(i.pr||''))&&!/해지|실효|만기/.test((i.st||'')+(i.os||''))&&day(String(i.s||'').slice(0,10)))};
 const ids=()=>S.d?plansFor(S.d):S.g?S.g==='2'?ID2:P.filter(p=>String(p.g)===S.g).map(p=>p.id):[];
 const num=k=>{const s=String(S.v[k]||'').replace(/[\s,원]/g,'');if(!s)return 0;const m=/^(\d+(?:\.\d+)?)만(?:(\d)천)?$/.exec(s);if(m)return Math.round(m[1]*1e4)+(+m[2]||0)*1e3;if(!/^\d{1,9}$/.test(s))throw Error('금액은 50,000이나 5만처럼 적어 주세요.');return +s};
 const chips=(k,a,on)=>`<div class="slc" role="group" data-k="${k}">${a.map(([v,t,s])=>`<button type="button" data-a="${k}:${v}" aria-pressed="${on===v}">${t}${s?`<small>${s}</small>`:''}</button>`).join('')}</div>`;
 const box=(k,t,s)=>`<label class="slf"><span>${t}${s?`<small>${s}</small>`:''}</span><i><input id="sl_${k}" data-sl="${k}" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="0" value="${esc(S.v[k]||'')}">원</i></label>`;
 const gen=()=>{const a=ids();return a.length?+a[0][0]:0};
 const read=()=>({type:S.t,hosp:S.h,cov:num('cov'),unc:num('unc'),three:num('three'),drug:S.t==='out'?num('drug'):0,nhis:num('nhis'),limit:num('limit'),severe:!!S.sev});
 const result=()=>{last='';let x;try{x=read()}catch(e){return `<p class="er" role="alert">${esc(e.message)}</p>`}
  const a=ids();if(!a.length)return S.d?'<p class="slw">가입한 날을 다시 봐 주세요.</p>':'<p class="slw">언제 가입하셨는지 먼저 골라 주세요.</p>';
  if(!(x.cov+x.unc+x.three+x.drug))return '<p class="slw">영수증 금액을 적으면 여기에 바로 나와요.</p>';
  const r=calc(x).filter(v=>a.includes(v.id)),lo=Math.min(...r.map(v=>v.pay)),hi=Math.max(...r.map(v=>v.hi)),paid=x.cov+x.unc+x.three+x.drug,nt=[...new Set(r.flatMap(v=>v.notes))];last={lo,hi,paid,g:gen(),ok:1};
  return `<div class="slr"><small>받으실 것 같은 금액</small><b>${lo===hi?'약 '+won(lo):won(lo)+' ~ '+won(hi)}</b><div class="slb" aria-hidden="true"><i style="width:${paid?Math.round(hi/paid*100):0}%"></i></div><p>내신 돈 ${won(paid)} 가운데 ${lo===hi?won(paid-lo):won(paid-hi)+' ~ '+won(paid-lo)}은 고객님 몫이에요.</p></div>
  ${r.map(v=>`<div class="sld">${r.length>1?`<h4>${v.gen}세대 ${v.name}이면 <b>${v.pay===v.hi?won(v.pay):won(v.pay)+' ~ '+won(v.hi)}</b></h4>`:''}<table><tr><th>나눈 것</th><th>낸 돈</th><th>내 몫</th><th>받는 돈</th></tr>${v.rows.map(w=>`<tr><td>${w.t}</td><td>${won(w.used)}</td><td>${w.hi!=null&&w.hi!==w.pay?won(w.used-w.hi)+' ~ ':''}${won(w.used-w.pay)}</td><td>${won(w.pay)}${w.hi!=null&&w.hi!==w.pay?' ~ '+won(w.hi):''}</td></tr>`).join('')}</table></div>`).join('')}
  ${r.length>1&&a[0][0]!=='1'?'<p class="sln">증권에 표준형인지 선택형인지 적혀 있어요. 확인하면 한 금액으로 좁혀져요.</p>':''}${nt.map(n=>`<p class="sln">${esc(n)}</p>`).join('')}
  <p class="sln">면책, 이미 쓴 한도, 다른 실손과 나누는 것은 넣지 않은 예상이에요. 실제 금액은 약관과 보험사 심사로 정해져요.</p>
  <div class="ac"><button class="go" data-a="silm">고객님께 보낼 글 복사</button></div>`};
 /* 휴대폰에서는 결과가 아래에 있어, 적는 동안 바닥에 금액을 붙여 보여 준다. 누르면 결과로 간다 */
 const mini=()=>last&&last.ok?`<span>받으실 것 같은 금액</span><b>${last.lo===last.hi?'약 '+won(last.lo):won(last.lo)+' ~ '+won(last.hi)}</b>`:'';
 const body=()=>{const m=mine(S.id),n=S.id&&C[S.id]?C[S.id].n:'',g=gen();
  return `<div class="sl"><section><h3>실손을 언제 가입하셨나요?</h3>${m.length?`<p class="slw">${esc(n)}님 기록에서 찾았어요.</p>${chips('silq',m.map(i=>{const d=String(i.s).slice(0,10),k=plansFor(d)[0];return [d,esc(i.co||'보험사 확인'),d.replaceAll('-','.')+(k?' · '+k[0]+'세대':'')]}),S.d)}`:''}<div class="sl5">${chips('silg',WH.map((w,i)=>[String(i+1),w[2],w[1]]),S.d?String(g):S.g)}</div><label class="slf dt"><span>가입한 날을 알면 더 정확해요</span><input type="date" id="sl_d" data-sl="d" value="${esc(S.d)}"></label></section>
  <section><h3>영수증을 보고 적어 주세요</h3>${chips('silt',[['out','통원'],['in','입원']],S.t)}${S.t==='out'||g>=5?chips('silh',Object.entries(HOSP),S.h):''}
  ${box('cov','급여 본인부담금')}${box('unc','비급여')}${box('three','도수치료·비급여 주사·MRI','있을 때만, 비급여에서 빼고')}${S.t==='out'?box('drug','약국에서 낸 돈'):''}${g===5&&S.t==='out'?box('nhis','공단부담금','영수증에 적힌 금액'):''}${S.t==='out'?box('limit','통원 한 번 한도','증권에 있으면'):''}
  ${g===5?`<label class="slk"><input type="checkbox" data-sl="sev"${S.sev?' checked':''}> 암, 뇌, 심장 같은 산정특례 대상이에요</label>`:''}</section>
  <section id="slo" aria-live="polite">${result()}</section><button type="button" class="slm" data-a="silv"${mini()?'':' hidden'}>${mini()}</button></div>`};
 const draw=()=>{const p=document.querySelector('#win .sl,#sheet .sl');if(!p)return show();const sc=p.closest('.nbb,#win,#sheet'),y=sc?.scrollTop||0,o=document.createElement('div');o.innerHTML=body();p.replaceWith(o.firstElementChild);if(sc)sc.scrollTop=y};
 const show=()=>HUB.t.win('실손 계산기',S.id&&C[S.id]?esc(C[S.id].n)+'님':'1세대부터 5세대까지',body());
 const fill=()=>{const o=document.querySelector('#slo'),b=document.querySelector('.slm');if(o)o.innerHTML=result();if(b){b.innerHTML=mini();b.hidden=!b.innerHTML}};
 Object.assign(X,{hcalc(id){const on=typeof id==='string'&&C[id]?id:view.dr&&view.who&&C[view.who]?view.who:'';S=fresh(on);const m=mine(on);if(m.length)S.d=String(m[0].s).slice(0,10);show()},
  silq(d){S.d=d;S.g='';draw()},silg(g){S.g=g;S.d='';draw()},silt(t){S.t=t;draw()},silh(h){S.h=h;draw()},
  silv(){document.querySelector('#slo')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
  silm(){if(!last||!S)return;const a=last,t=a.lo===a.hi?'약 '+won(a.lo):won(a.lo)+'에서 '+won(a.hi)+' 사이';copy(`${S.id&&C[S.id]?C[S.id].n+' 고객님, ':''}병원비로 내신 ${won(a.paid)} 가운데 실손보험에서 ${t}쯤 받으실 것으로 보여요.\n가입하신 약관과 보험사 심사에 따라 달라질 수 있어요. 영수증과 진료비 세부내역서를 챙겨 주시면 청구를 도와드릴게요.`)}});
 document.addEventListener('input',e=>{const k=e.target.dataset?.sl;if(!k||!S)return;if(k==='sev'){S.sev=e.target.checked?1:0;return fill()}if(k==='d'){if(!e.target.value||day(e.target.value)){S.d=e.target.value;if(S.d)S.g=''}if(day(e.target.value)&&+e.target.value.slice(0,4)>1989){draw();document.querySelector('#sl_d')?.focus()}return}S.v[k]=e.target.value;fill()});
 /* 예전에 보장분석 안의 계산기를 열던 길도 모두 여기로 온다 */
 const e0=X.eng;X.eng=function(a,...r){if(/^(anal\/claimCalc|claim\/실손 계산기)$/.test(String(a)))return X.hcalc();return e0.call(this,a,...r)};
 /* 업무 화면(pack/E)의 실손 계산기 단추가 부르는 곳 */
 window.IEROOM.silo=()=>X.hcalc();
 /* 고객수첩의 영수증 사진 읽기(pack/E)가 쓰는 글자 읽기 부품. 같은 주소의 f06-ocr(tesseract, Apache-2.0)에서 받는다. 사진은 기기 밖으로 나가지 않는다 */
 window.IEROOM.ocr33=async()=>{const no=()=>Error('글자 읽는 부품을 받지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'),f=document.createElement('iframe');/* 받는 일은 같은 주소만 부를 수 있는 칸(room.html)이 한다. 화면의 보안 규칙은 바꾸지 않는다 */f.hidden=true;f.src='f06-ocr/room.html?v=1-d35';try{await new Promise((y,n)=>{f.onload=y;f.onerror=()=>n(no());setTimeout(()=>n(no()),3e4);document.body.append(f)});const get=async n=>{let r;try{r=await f.contentWindow.fetch(n)}catch{throw no()}if(!r.ok)throw no();return r},[w,c,l]=await Promise.all(['worker.min.js','tesseract-core-lstm.wasm.js','kor.traineddata.gz'].map(get)),b=new Uint8Array(await l.arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return {worker:await w.text(),core:await c.text(),lang:btoa(s)}}finally{f.remove()}};
 window.IEROOM.silv={clear(){S=null;last=''}}};
})();
