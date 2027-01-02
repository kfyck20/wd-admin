/* 나이별 보장(대표님, 2027-01-02 "바라기보다 더 좋게 고도화해서 빼서"). 막대그림 대신 손잡이로 나이를 밀어 본다.
   - 세 가지: 나이 들면(그 나이에 남는 보장과 내는 돈), 바뀌는 때(차례대로), 이 병이면(지금 진단받으면 받는 돈)
   - 끝나는 때와 내는 기간은 적힌 것만 쓴다. 모르면 짐작하지 않고 따로 보인다. 갱신되는 보험은 끝난다고 하지 않는다
   - 병과 담보의 짝은 질병분류표의 범위를 따른다: 뇌혈관질환 I60~I69, 뇌졸중은 뇌출혈과 뇌경색, 뇌출혈 I60~I62, 허혈성심장질환 I20~I25, 급성심근경색 I21~I23, 협심증 I20
   - 읽기만 한다. 저장하는 것은 없다 */
(()=>{'use strict';
const flat=s=>String(s||'').replace(/\s/g,''),day=v=>/^\d{4}-\d\d-\d\d/.test(v||''),full=(b,d)=>+d.slice(0,4)-+b.slice(0,4)-(d.slice(5,10)<b.slice(5,10)?1:0);
const dx=n=>/진단/.test(n)&&!/수술|입원|통원|치료비|치료자금|방사선/.test(n),part=/특정|[Ⅰ-Ⅴ]|\bI|재진단|두번째|2차|이차|고액|남성|여성|전이|재발|초기|중증/;
const SICK={암:['ca',['암']],뇌출혈:['br',['뇌혈관','뇌졸중','뇌출혈']],뇌경색:['br',['뇌혈관','뇌졸중','뇌경색']],심근경색:['ht',['허혈','심근']],협심증:['ht',['허혈','협심증']]};
const HIT={암:n=>window.IENEEDQ.wide.암(n),뇌혈관:n=>/뇌혈관질환/.test(n),뇌졸중:n=>/뇌졸중/.test(n),뇌출혈:n=>/뇌출혈/.test(n),뇌경색:n=>/뇌경색/.test(n),허혈:n=>/허혈성?심장질환/.test(n),심근:n=>/급성심근경색/.test(n),협심증:n=>/협심증/.test(n)},NEAR={암:/암/,뇌출혈:/뇌/,뇌경색:/뇌/,심근경색:/심장|심근|심혈|허혈|협심/,협심증:/심장|심근|심혈|허혈|협심/};
window.IEAGEQ={full,hit:(k,n)=>{n=window.IENEEDQ.bare(n);return dx(n)&&!part.test(n)&&SICK[k][1].some(h=>HIT[h](n))},near:(k,n)=>dx(window.IENEEDQ.bare(n))&&NEAR[k].test(n)};
window.IEAGE=({esc,C,g,X,win,need,cov})=>{
const {read,one,pay,due,pic,amt,G8,g8,I,mode}=cov,{man}=need,Q=window.IEAGEQ,KS=['암','뇌','심장','실손','수술','입원','치매·간병','사망','후유장해','골절·화상','치아','운전·배상'],won=n=>n.toLocaleString('ko-KR')+'원',today=()=>new Date(Date.now()+324e5).toISOString().slice(0,10);
const renew=x=>/갱신/.test(x.rn||'')&&!/비갱신/.test(x.rn)||I.tag(x.pr).includes('갱신형');
/* 보험마다 언제까지인지. 적힌 나이(90세), 날짜, 평생만 읽는다. null은 모름, 999는 평생 */
const endOf=(b,x)=>{const e=String(x.ed||x.e||'').trim(),m=/^(\d{2,3})\s*세/.exec(e);if(/^9999|평생|종신/.test(e))return 999;if(m)return +m[1];return day(e)&&b?full(b,e):null};
const load=id=>{const b=String(C[id].birth||g(id).birth||'').slice(0,10),ok=day(b),now=ok?full(b,today()):null,R=read(id),L=one(id).filter(q=>!I.car(q.x)).map(({x,i})=>{const p=pay(id,x),rn=renew(x),sil=/실손/.test(x.k||'')||/실손|실비/.test(x.pr||'');return {x,i,rn:rn||sil,end:rn||sil?null:endOf(b,x),due:due(id,x),pe:p.s==='pay'&&p.e&&ok?full(b,p.e):null,py:p.s,w:p.why||'',n:I.nick(x.pr||x.k)}}),by=new Map(L.map(c=>[c.i,c]));
 const rows=R.y.filter(r=>by.has(r.i)).map(r=>{const c=by.get(r.i),k=g8(r),life=k==='사망'&&/종신/.test(r.x.pr||'')&&c.end===null&&!/상해|재해|교통/.test(r.n);return {r,k,c,end:life?999:c.end,rn:c.rn}}).filter(r=>KS.includes(r.k));
 return {b,ok,now,R,L,rows}};
/* 그 나이에 한 가지 보장이 어떤지. on 있음, off 끝남, unk 끝나는 때를 모름, no 처음부터 없음 */
const wide=window.IENEEDQ.wide,money=(k,l)=>{if(wide[k]){const s=l.filter(q=>wide[k](window.IENEEDQ.bare(q.r.n))&&!/실손/.test(q.r.k||''));if(s.length)return s.reduce((n,q)=>n+amt(q.r.v)/1e4,0)}return 0};
const at=(D,k,a)=>{const l=D.rows.filter(q=>q.k===k);if(!l.length)return {k,s:'no'};const on=l.filter(q=>q.end===null||a<q.end),sure=on.filter(q=>q.end!==null||q.rn),v=money(k,on),top=on.slice().sort((x,y)=>amt(y.r.v)-amt(x.r.v))[0];if(!on.length)return {k,s:'off',e:Math.max(...l.map(q=>q.end))};
 return {k,s:sure.length?'on':a===D.now?'on':'unk',v,rn:sure.length>0&&sure.every(q=>q.rn),t:k==='실손'?'':v?man(v):wide[k]?'좁은 보장만 있어요':top?.r.v||''}};
const fee=(D,a)=>D.L.reduce((n,c)=>n+(c.pe!==null&&a>=c.pe||c.end!==null&&a>=c.end?0:c.due),0);
/* 바뀌는 때. 같은 나이에 일어나는 일은 한 칸에 모은다 */
const turns=D=>{const E={},put=(a,k,h,p)=>{(E[a]??=[]).push({k,h,p})};for(const c of D.L)if(c.pe!==null&&c.pe>=D.now&&c.due&&!(c.end!==null&&c.end<=c.pe))put(c.pe,'g',`${c.n}, 다 내요`,'');
 const ends=[...new Set(D.rows.map(q=>q.end).filter(e=>e!==null&&e<999&&e>D.now))].sort((a,b)=>a-b);for(const e of ends){const off=[],low=[];for(const k of KS){const p=at(D,k,e-1),n=at(D,k,e);if(/on|unk/.test(p.s)&&n.s==='off')off.push(k);else if(wide[k]&&p.v&&n.v<p.v)low.push([k,p.v,n.v])}
  if(off.length)put(e,'r',off.length>1?`${off.length}가지가 끝나요`:`${off[0]} 보장이 끝나요`,off.length>1?off.join(', '):'');for(const [k,p,n] of low)put(e,'o',`${k} 보장이 줄어요`,`${man(p)}에서 ${n?man(n)+'으로':'좁은 보장만 남아요'}`)}
 return Object.keys(E).map(Number).sort((a,b)=>a-b).map(a=>({a,y:+D.b.slice(0,4)+a,l:E[a],f:E[a].some(x=>x.k==='g')||fee(D,a)!==fee(D,a-1)?fee(D,a):null}))};
const unk=D=>D.L.filter(c=>c.end===null&&!c.rn&&D.rows.some(q=>q.c===c&&q.end===null));
const ST={};
const tabs=(id,t)=>`<div class="agt" role="group" aria-label="보는 방법">${[['a','나이 들면'],['t','바뀌는 때'],['s','이 병이면']].map(q=>`<button data-a="ag:${id}.${q[0]}" aria-pressed="${q[0]===t}">${q[1]}</button>`).join('')}</div>`;
const face=(D,a)=>{const L=KS.map(k=>at(D,k,a)).filter(o=>o.s!=='no'),w={on:0,unk:1,off:2},off=L.filter(o=>o.s==='off'),f=fee(D,a),as=D.L.some(c=>c.due&&c.pe===null&&(c.end===null||a<c.end));return `<div class="agg">${L.sort((x,y)=>w[x.s]-w[y.s]).map(o=>`<div class="ag-${o.s}">${pic(G8.find(x=>x[0]===o.k)[1])}<b>${o.k}</b><span>${o.s==='off'?`${o.e}세에 끝나요`:o.s==='unk'?'언제까지인지 몰라요':o.rn?'갱신하며 이어져요':esc(o.t)||'있어요'}</span></div>`).join('')}</div>
 <p class="mt">암, 뇌, 심장, 사망은 넓게 받는 보장만 셌어요. 병마다 받는 돈은 "이 병이면"에 있어요.</p>
 <p class="agf"><span>${a===D.now?'지금':'그때'} 매달 내는 돈</span><b>${won(f)}</b></p>${f&&as&&a>D.now?'<p class="mt">갱신되는 보험과 내는 기간을 모르는 보험은 지금 보험료를 그대로 낸다고 봤어요. 실제로는 바뀔 수 있어요.</p>':''}${off.length>1?`<p class="agw">${a}세에는 ${off.length}가지가 끝나 있어요</p>`:''}`};
const lost=(id,D)=>{const u=unk(D);return u.length?`<section class="ndm"><h3>언제까지인지 모르는 보험 ${u.length}건</h3><p>자료에 적혀 있지 않아 짐작하지 않았어요. 증권을 보고 적으시면 그림에 들어가요.</p><ul>${u.map(c=>`<li><button data-a="cuin:${id}.${c.i}"><span><b>${esc(c.n)}</b><small>${esc(I.co(c.x.co))}</small></span><strong>적기 ›</strong></button></li>`).join('')}</ul></section>`:''};
const knob=(id,D)=>{const a=Math.min(100,Math.max(D.now,ST.a||D.now));return `<div class="agh"><p><b id="agn">${a}세</b> <span id="agl">${a===D.now?'지금이에요':'가 되면'}</span></p><input type="range" id="agr" data-ag="${id}" min="${D.now}" max="100" value="${a}" aria-label="나이 고르기" aria-valuetext="${a}세"><div><span>지금 ${D.now}</span><span>100</span></div></div><div id="agb">${face(D,a)}</div>`};
const body=(id,t,D)=>{if(!D.rows.length)return '<section class="ndm"><h3>보장내역을 먼저 넣어 주세요</h3><p>보장분석 PDF를 넣으시면 나이별로 보여 드려요.</p></section>';
 if(t==='s'){const k=SICK[ST.s]?ST.s:'암',l=D.rows.filter(q=>Q.hit(k,q.r.n)&&!/실손/.test(q.r.k||'')&&amt(q.r.v)),no=D.rows.filter(q=>!l.includes(q)&&Q.near(k,q.r.n)),s=l.reduce((n,q)=>n+amt(q.r.v)/1e4,0),it=q=>`<li><button data-a="cvd:${id}.${q.r.i}"><span><b>${esc(q.r.s)}</b><small>${esc(q.c.n)}</small></span><strong>${esc(q.r.v||'금액 모름')}</strong></button></li>`;
  return `<div class="ags" role="group" aria-label="어떤 병인지">${Object.keys(SICK).map(x=>`<button data-a="ags:${id}.${x}" aria-pressed="${x===k}">${x}</button>`).join('')}</div><div class="agm">${pic(SICK[k][0])}<p>지금 ${k} 진단을 받으시면</p><b>${s?man(s):'자료에서 찾지 못했어요'}</b></div>${l.length?`<section class="ndm"><h3>여기서 나와요</h3><ul>${l.map(it).join('')}</ul></section>`:''}${D.rows.some(q=>q.k==='실손')?'<p class="agf"><span>병원비</span><b>실손에서 따로</b></p>':''}${no.length?`<section class="ndm"><h3>더하지 않은 것</h3><p>나오는 병이 좁거나 이름만으로 알 수 없어 약관에서 확인해요.</p><ul>${no.map(it).join('')}</ul></section>`:''}<p class="mt">이름이 분명한 진단비만 더했어요. 처음 진단인지, 기다리는 기간이 지났는지, 줄여서 주는 기간인지는 약관에서 확인해요.</p>`}
 if(!D.ok)return `<section class="ndm"><h3>생년월일을 적어 주세요</h3><p>나이를 알아야 언제 바뀌는지 셀 수 있어요.</p><div class="ac"><button class="go" data-a="cue:${id}">생년월일 적기</button></div></section>`;
 if(t==='t'){const T=turns(D),keep=KS.filter(k=>D.rows.some(q=>q.k===k&&(q.end===999||q.end>=100||q.rn)));return `<p class="agn">지금 매달 <b>${won(fee(D,D.now))}</b></p>${T.length||keep.length?`<ol class="age">${T.map(e=>`<li><time>${e.a}세<small>${e.y}년</small></time><div>${e.l.map(x=>`<p class="ag-k${x.k}"><b>${esc(x.h)}</b>${x.p?`<span>${esc(x.p)}</span>`:''}</p>`).join('')}${e.f!==null?`<p><span>그 뒤로 매달 ${won(e.f)}</span></p>`:''}</div></li>`).join('')}${keep.length?`<li><time>그 뒤<small>오래</small></time><div><p class="ag-kp"><b>오래 남는 것</b><span>${keep.join(', ')}</span></p></div></li>`:''}</ol>`:'<p class="aw">끝나는 때가 적힌 보험이 아직 없어요.</p>'}${lost(id,D)}<p class="mt">나이는 만 나이예요. 보험의 끝나는 날은 계약한 날에 따라 몇 달 다를 수 있어요.</p>`}
 return knob(id,D)+lost(id,D)};
const open=(id,t='a')=>{const D=load(id);win(`${C[id].n}님 나이별 보장`,'',`<div class="ndw agw0">${tabs(id,t)}${body(id,t,D)}<div class="ac">${mode.on()?'<button class="go" data-a="shut">닫기</button>':`<button data-a="nd:${id}">보장 현황</button><button class="go" data-a="agg:${id}.${t}">고객과 함께 보기</button>`}</div></div>`)};
document.addEventListener('input',e=>{const id=e.target.dataset?.ag;if(!id||!C[id])return;const D=load(id),a=+e.target.value;ST.a=a;document.querySelector('#agn').textContent=a+'세';document.querySelector('#agl').textContent=a===D.now?'지금이에요':'가 되면';e.target.setAttribute('aria-valuetext',a+'세');document.querySelector('#agb').innerHTML=face(D,a)});
let last='';
Object.assign(X,{ag(a){const [id,t]=a.split('.');if(last!==id){last=id;ST.a=0;ST.s=''}open(id,t||'a')},ags(a){const i=a.indexOf('.');ST.s=a.slice(i+1);open(a.slice(0,i),'s')},agg(a){const q=a.split('.')[0];X.shut();mode.go(q);setTimeout(()=>X.ag(a),0)}});
/* A4 한 장에 넣을 줄 */
const lines=id=>{const D=load(id);return D.ok?turns(D).slice(0,5).map(e=>`<li><b>${e.a}세</b> ${e.l.map(x=>esc(x.h+(x.p?` (${x.p})`:''))).join(', ')}${e.f!==null?`, 매달 ${won(e.f)}`:''}</li>`).join(''):''};
/* 넘겨 보는 상담(room/talk2.js)이 쓰는 조각 */
const slide=id=>{const D=load(id);if(last!==id){last=id;ST.a=0}return knob(id,D)},sick=id=>{const D=load(id);return Object.keys(SICK).map(k=>({k,p:SICK[k][0],v:D.rows.filter(q=>Q.hit(k,q.r.n)&&!/실손/.test(q.r.k||'')).reduce((n,q)=>n+amt(q.r.v)/1e4,0)}))};
const book=id=>{const D=load(id);if(!D.ok||!D.rows.length)return null;return {now:D.now,fee:fee(D,D.now),L:turns(D).map(e=>({a:e.a,y:e.y,f:e.f,l:e.l.map(x=>[x.h,x.p,x.k])})),keep:KS.filter(k=>D.rows.some(q=>q.k===k&&(q.end===999||q.end>=100||q.rn))),lost:unk(D).length}};
return {book,lines,load,turns,at,fee,slide,sick}};
})();
