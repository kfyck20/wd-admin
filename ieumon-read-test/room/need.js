/* 보장 현황: 그분께 필요한 만큼과 견주기(대표님, 2027-01-02 "바라기보다 더 좋게 고도화해서 빼서").
   - 모두에게 같은 금액표를 쓰지 않는다. 한 달 생활비, 쉬는 기간, 간병 기간을 적으면 필요한 만큼을 셈한다
   - 처음 값은 지어내지 않는다. 적지 않으면 있는지 없는지만 보이고, 대표님이 정하신 값만 다른 고객님의 처음 값이 된다
   - 자료가 없어 모르는 것(확인 필요)과 자료를 다 봤는데 없는 것(없음)을 나눈다
   - 이름이 분명한 담보만 더한다. 범위가 좁은 담보는 따로 보이고 더하지 않는다. 저장된 계약은 고치지 않는다
   - 적은 값은 그 고객님의 이음온 기록 칸(nd)에, 처음 값은 대표님 기록(need)에 남는다. 0도 남기려고 글자로 적는다 */
(()=>{'use strict';
const SRC={m:{v:294,t:'전국 평균 294만 원',n:'국가데이터처 가계동향조사, 2025년 한 가구가 한 달에 쓴 돈 293만 9천 원',u:'https://mods.go.kr/board.es?mid=a10301040400&bid=214&act=view&list_no=443727'},c:{v:370,t:'약 370만 원',n:'한 사람이 돌보는 간병, 2026년 12월 9일 보도에 나온 한 달 금액',u:'https://news.mtn.co.kr/article/2026120917312569514'}};
/* 세는 네 가지. [이름, 쉬는 기간을 부르는 말, 더 적는 칸] */
const Q={암:['일을 쉬는 기간','x'],뇌:['일을 쉬는 기간','c'],심장:['일을 쉬는 기간',''],사망:['가족이 지낼 기간','']};
/* 세지 않고 있는지만 보는 것. 연금과 저축은 보장이 아니라 넣지 않는다 */
const HAVE=['실손','치매·간병','수술','입원','후유장해','골절·화상','치아','운전·배상'],ALL=['암','뇌','심장','사망',...HAVE],BIGN={'치매·간병':'오래 간병받을 때',사망:'가족에게 남길 것',뇌:'뇌 질환',심장:'심장 질환',실손:'병원비',수술:'수술할 때',입원:'입원할 때',후유장해:'장해가 남을 때','골절·화상':'골절과 화상',치아:'치아 치료','운전·배상':'운전과 배상'};
const flat=s=>String(s||'').replace(/\s/g,''),bare=n=>flat(n).replace(/\([^()]*제외[^()]*\)|\[[^\]]*제외[^\]]*\]/g,''),NARROW=/특정|유사|소액|갑상선|기타피부|제자리|상피내|경계성|고액|전이|재발|재진단|두번째|2차|이차|남성|여성|초기|3대|4대|5대|[Ⅰ-Ⅴ]|\bI/;
/* 넓게 나오는 진단비만 더한다 */
const wide={암:n=>/암/.test(n)&&/진단/.test(n)&&!NARROW.test(n)&&!/수술|입원|통원|치료|방사선|항암/.test(n),뇌:n=>/뇌혈관질환/.test(n)&&/진단/.test(n)&&!NARROW.test(n)&&!/수술|입원|치료/.test(n),심장:n=>/허혈성?심장질환/.test(n)&&/진단/.test(n)&&!NARROW.test(n)&&!/수술|입원|치료/.test(n),사망:n=>/사망/.test(n)&&!/상해|재해|교통|사고|대중|벌금|배상/.test(n)};
const num=v=>v===undefined||v===null||v===''?null:+v;
/* 셈: p={m 생활비, c 간병비(한 달), t{기간}, k{간병 달}, x{치료에 따로 쓸 돈}, a{바로 정한 금액}}. 모두 만 원과 달. 모자란 값이 있으면 셈하지 않는다 */
const need=(k,p)=>{const a=num(p.a?.[k]);if(a!==null)return {v:a,how:[]};const m=num(p.m),t=num(p.t?.[k]);if(m===null||t===null)return null;const how=[[`생활비 ${m.toLocaleString()}만 원 × ${t}달`,m*t]];
 if(Q[k]?.[1]==='c'&&num(p.k?.[k])){const c=num(p.c);if(c===null)return null;how.push([`간병비 ${c.toLocaleString()}만 원 × ${num(p.k[k])}달`,c*num(p.k[k])])}
 if(Q[k]?.[1]==='x'&&num(p.x?.[k]))how.push(['치료에 따로 쓸 돈',num(p.x[k])]);
 return {v:how.reduce((s,h)=>s+h[1],0),how}};
/* 가진 돈으로 몇 달을 지낼 수 있는지. 치료에 쓸 돈을 먼저 빼고, 간병받는 달은 간병비도 함께 나간다 */
const months=(k,p,have)=>{const m=num(p.m);if(!m||num(p.a?.[k])!==null)return null;let h=have-(Q[k][1]==='x'?num(p.x?.[k])||0:0),n=0;if(h<=0)return 0;const c=Q[k][1]==='c'?num(p.k?.[k])||0:0,cm=m+(num(p.c)||0);if(c){if(h<cm*c)return Math.floor(h/cm);h-=cm*c;n=c}return n+Math.floor(h/m)};
window.IENEEDQ={need,months,wide,bare};
window.IENEED=({esc,C,g,X,win,render,toast,KEEP,cov})=>{
const {read,face,pic,amt,G8,g8,I,kd,mode}=cov,G=k=>G8.find(x=>x[0]===k),base=()=>{const v=KEEP.get('need');return v&&!Array.isArray(v)?v:{}},own=id=>g(id).nd||{};
const pick=id=>{const b=base(),o=own(id),r={m:o.m??b.m,c:o.c??b.c};for(const f of ['t','k','x','a'])r[f]={...b[f],...o[f]};return r};
const man=n=>{const e=Math.floor(n/1e4),m=Math.round(n%1e4);return (n<0?'':[e?e+'억':'',m||!e?m.toLocaleString()+'만':''].filter(Boolean).join(' '))+' 원'};
const age=(id,x)=>{const b=String(C[id].birth||g(id).birth||''),e=String(x.ed||x.e||'');if(/^9999|평생|종신/.test(e))return 999;const m=/^(\d{2,3})세/.exec(e);if(m)return +m[1];if(/^\d{4}-\d\d-\d\d/.test(e)&&/^\d{4}-\d\d-\d\d/.test(b))return +e.slice(0,4)-+b.slice(0,4)-(e.slice(5,10)<b.slice(5,10)?1:0);return null};
/* 한 가지 보장의 모습 */
const look=(id,k,R=read(id),p=pick(id))=>{const l=R.y.filter(r=>g8(r)===k),f=face(id,G(k),R),o={k,l,f,sum:[],side:[],have:0,need:null,st:'',skip:!!own(id).z?.[k]};
 if(Q[k]){for(const r of l){const n=bare(r.n);if(wide[k](n)&&amt(r.v)&&!/실손/.test(r.k||''))o.sum.push(r);else o.side.push(r)}o.have=o.sum.reduce((s,r)=>s+amt(r.v)/1e4,0);o.need=need(k,p);o.dup=o.sum.some(r=>R.ask.has(r.i));
  /* 이름만으로 넓은지 좁은지 모르는 것(암 3천만원처럼 손으로 적은 것)은 좁다고도 없다고도 하지 않는다 */
  o.dim=o.side.filter(r=>!/진단|수술|입원|통원|치료|사망/.test(flat(r.n))&&amt(r.v)||r.v===''&&wide[k](bare(r.n)))}
 const no=R.no.filter(([x])=>!I.car(x)||k==='운전·배상').length;if(o.skip)o.st='skip';else if(f.z&&!l.length)o.st=no||!R.y.length?'ask':'gap';else if(!Q[k])o.st='ok';else if(o.need&&o.have>=o.need.v)o.st='ok';else if(!o.have&&(o.dim.length||no))o.st='ask';else if(!o.have)o.st='thin';else o.st=o.need?'low':'have';
 if(o.need)o.more=Math.max(0,o.need.v-o.have);if(Q[k]&&!o.skip&&o.st!=='ask')o.mon=months(k,p,o.have);
 if(o.sum.length){const e=o.sum.map(r=>({a:age(id,r.x),v:amt(r.v)/1e4}));o.un=e.filter(x=>x.a===null).length;const A=[...new Set(e.map(x=>x.a).filter(a=>a!==null&&a<100))].sort((a,b)=>a-b);if(!o.un&&A.length)o.fall=A.map(a=>[a,e.filter(x=>x.a>a).reduce((s,x)=>s+x.v,0)])}
 return o};
const every=id=>{const R=read(id),p=pick(id);return {R,p,L:ALL.map(k=>look(id,k,R,p))}};
const W0={gap:'없음',thin:'부족',low:'부족',ok:'충분',have:'있음',ask:'확인 필요',skip:'필요 없음'},N0={gap:0,thin:1,low:2,ask:3,have:4,ok:5,skip:6},CL={gap:'nd-no',thin:'nd-lo',low:'nd-lo',ok:'nd-ok',have:'nd-hv',ask:'nd-qq',skip:'nd-qq'};
const say=o=>{const t=o.side.filter(r=>r.v)[0];return o.st==='gap'?['없음','가진 보험을 모두 찾아봤어요']:o.st==='ask'?['확인 필요',o.dim?.length&&!o.have?'적힌 이름만으로는 어떤 보장인지 몰라요':'보장내역이 없는 보험이 있어요']:o.st==='thin'?[o.k==='사망'?'병일 때 없음':'좁은 것만 있음',t?`${o.k==='사망'?'사고일 때만':t.s} ${t.v}`:'']:o.st==='low'?[man(o.more)+' 더',`지금 ${man(o.have)}, 필요한 만큼 ${man(o.need.v)}`]:o.st==='have'?[man(o.have),'필요한 만큼을 정하면 견줘 드려요']:['','']};
const bar=o=>o.st==='low'?`<i class="ndb"><i style="width:${Math.max(4,Math.min(100,o.have/o.need.v*100))}%"></i></i>`:o.st==='gap'||o.st==='thin'?'<i class="ndb z"></i>':'';
const line=(id,o)=>{const s=say(o);return `<button class="ndr ${CL[o.st]}" data-a="nd1:${id}.${o.k}">${pic(G(o.k)[1])}<b>${o.k}</b><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span>${bar(o)}</button>`};
const count=L=>({gap:L.filter(o=>o.st==='gap').length,low:L.filter(o=>/low|thin/.test(o.st)).length,ok:L.filter(o=>/ok|have/.test(o.st)).length,ask:L.filter(o=>o.st==='ask').length});
const head=id=>{const {R,p,L}=every(id);if(!R.y.length)return '';const n=count(L),m=num(p.m)===null;return `<div class="ndh"><p><b class="nd-no">없음 ${n.gap}</b><b class="nd-lo">부족 ${n.low}</b><b class="nd-ok">있음 ${n.ok}</b>${n.ask?`<b class="nd-qq">확인 필요 ${n.ask}</b>`:''}</p><button class="go" data-a="nd:${id}">${m?'필요한 만큼 정하고 견주기':'필요한 만큼과 견줘 보기'}</button></div>`};
const open=id=>{const {R,p,L}=every(id),n=count(L),S=[...L].sort((a,b)=>N0[a.st]-N0[b.st]),hot=S.filter(o=>N0[o.st]<3),mid=S.filter(o=>/ask|have/.test(o.st)),ok=S.filter(o=>o.st==='ok'),sk=S.filter(o=>o.st==='skip'),ds=[...R.D].filter(Boolean).sort(),no=num(p.m)===null;
 win(`${C[id].n}님 보장`,`보험 ${new Set([...R.y.map(r=>r.i),...R.no.map(x=>x[1])]).size}건${ds.length?` · ${kd(ds.at(-1))} 자료`:''}`,`<div class="ndw">${no?`<section class="ndm"><h3>한 달 생활비부터 정해 볼까요?</h3><p>적으시면 암, 뇌, 심장, 사망이 얼마나 모자라는지 바로 나와요.</p>${inp(id,'m','','한 달 생활비')}</section>`:''}
 <div class="ndk"><p class="nd-no"><b>${n.gap}</b>없음</p><p class="nd-lo"><b>${n.low}</b>부족</p><p class="nd-ok"><b>${n.ok}</b>있음</p></div>
 ${hot.length?`<h3>먼저 챙길 것</h3>${hot.map(o=>line(id,o)).join('')}`:''}${mid.length?`<h3>${mid.some(o=>o.st==='ask')?'확인할 것':'견줄 기준을 정할 것'}</h3>${mid.map(o=>line(id,o)).join('')}`:''}${ok.length?`<h3>가지고 있는 것</h3><div class="ndo">${ok.map(o=>`<button data-a="nd1:${id}.${o.k}">${o.k}${o.k==='실손'&&o.f.v?' '+esc(o.f.v):Q[o.k]?' 충분':''}</button>`).join('')}</div>`:''}${sk.length?`<p class="mt">이분께는 필요 없다고 하신 것: ${sk.map(o=>`<button class="tx" data-a="nd1:${id}.${o.k}">${o.k}</button>`).join(' ')}</p>`:''}
 ${R.no.length?`<p class="mt">보장내역이 없는 보험 ${R.no.length}건은 세지 못했어요.</p>`:''}<p class="mt">상담을 돕는 셈이에요. 실제 보험금은 증권과 약관, 보험사 심사에 따라 달라요.</p><div class="ac"><button data-a="shut">닫기</button><button class="go" data-a="ndt:${id}">고객과 함께 보기</button></div></div>`)};
/* 적는 칸. 가운데에 바로 적거나 단추로 올리고 내린다. 어디서 온 값인지 아래에 적는다 */
const U={m:['만 원',10],c:['만 원',10],t:['달',1],k:['달',1],x:['만 원',100],a:['만 원',100]},inp=(id,f,k,t)=>{const o=own(id),b=base(),v=f==='m'||f==='c'?o[f]??b[f]:o[f]?.[k]??b[f]?.[k],mine=(f==='m'||f==='c'?o[f]:o[f]?.[k])!=null,s=SRC[f];return `<div class="ndi"><label for="nd_${f}${k}">${t}</label><span><button data-a="nds:${id}.${f}.${k}.-1" aria-label="${t} 줄이기">−</button><input id="nd_${f}${k}" data-nd="${id}.${f}.${k}" inputmode="numeric" maxlength="6" value="${v??''}" placeholder="적기"><i>${U[f][0]}</i><button data-a="nds:${id}.${f}.${k}.1" aria-label="${t} 늘리기">＋</button></span>${v==null&&s?`<button class="tx" data-a="ndq:${id}.${f}">${s.t}으로 넣기</button>`:v!=null&&!mine?'<small>대표님이 정해 두신 처음 값</small>':''}</div>`};
const one=(id,k)=>{const p=pick(id),o=look(id,k),s=say(o),q=Q[k],n=o.need,a=num(p.a?.[k])!==null,it=(r,w)=>`<li><button data-a="cvd:${id}.${r.i}"><span><b>${esc(I.nick(r.x.pr||r.x.k))}</b><small>${esc(r.s)}${(z=>z===null?'':z===999?' · 평생':` · ${z}세까지`)(age(id,r.x))}</small></span><strong>${esc(r.v||'금액 모름')}</strong></button></li>`;
 win(k+' 보장',C[id].n+'님',`<div class="ndw"><div class="ndt ${CL[o.st]}">${pic(G(k)[1])}<p><b>${o.st==='ok'?q?'필요한 만큼 있어요':'가입되어 있어요':o.st==='skip'?'필요 없다고 하셨어요':o.st==='low'?man(o.more)+' 더 필요해요':esc(s[0])}</b>${s[1]&&o.st!=='low'?`<span>${esc(s[1])}</span>`:''}</p></div>
 ${q?`<section class="ndm"><h3>${esc(C[id].n)}님께 필요한 만큼</h3>${a?inp(id,'a',k,'바로 정한 금액'):`${inp(id,'m','','한 달 생활비')}${inp(id,'t',k,q[0])}${q[1]==='c'?inp(id,'k',k,'간병을 받는 기간')+(num(p.k?.[k])?inp(id,'c','','한 달 간병비'):''):q[1]==='x'?inp(id,'x',k,'치료에 따로 쓸 돈'):''}`}<div class="nde"><b>${a?'필요한 만큼':'모두 더하면'}</b><strong>${n?man(n.v):'적으시면 나와요'}</strong></div>${n&&n.how.length?`<p class="mt">${n.how.map(h=>`${h[0]} = ${man(h[1])}`).join('<br>')}</p>`:''}
 <details class="ndf"><summary>어디서 나온 숫자인가요</summary><p>${[['m','한 달 생활비'],...(q[1]==='c'?[['c','한 달 간병비']]:[])].map(([f,t])=>`<b>${t}</b> ${SRC[f].n}. <a href="${SRC[f].u}" target="_blank" rel="noopener">자료 보기</a>`).join('<br>')}<br>쉬는 기간은 정해진 답이 없어 대표님이 고객님과 이야기하며 정하시는 값이에요.</p></details>
 <button class="tx" data-a="nda:${id}.${k}">${a?'생활비와 기간으로 셈하기':'금액으로 바로 정하기'}</button></section>`:''}
 <section class="ndm"><h3>지금 가진 것${q&&o.have?' '+man(o.have):''}</h3>${q?o.sum.length?`<ul>${o.sum.map(r=>it(r)).join('')}</ul>`:'<p>넓게 보장하는 것은 찾지 못했어요.</p>':o.l.length?`<ul>${o.l.map(r=>it(r)).join('')}</ul>`:`<p>${o.st==='ok'?esc([o.f.v,o.f.n].filter(Boolean).join(' · ')):'자료에서 찾지 못했어요.'}</p>`}${o.dup?'<p class="warn">같은 계약인지 확인하기 전이라 두 번 들어갔을 수 있어요.</p>':''}${o.fall?o.fall.map(([y,v])=>`<p class="warn">${y}세가 지나면 ${v?man(v)+'만 남아요':'남는 것이 없어요'}.</p>`).slice(0,3).join(''):''}${o.un?`<p class="mt">${o.un}건은 언제까지인지 자료에 없어요.</p>`:''}</section>
 ${q&&o.side.length?`<section class="ndm"><h3>더하지 않은 것</h3><p>${k==='사망'?'사고일 때만 나오는 것이에요.':'나오는 병이 좁거나 쓰임이 달라요.'}</p><ul>${o.side.map(r=>it(r)).join('')}</ul></section>`:''}
 <p><button class="tx" data-a="ndz:${id}.${k}">${o.skip?'다시 챙기기':'이분께는 필요 없어요'}</button>${q&&n&&Object.keys(own(id)).some(f=>f!=='z')?` <button class="tx" data-a="ndd:${id}.${k}">이 값을 모든 고객님의 처음 값으로</button>`:''}</p><div class="ac"><button class="go" data-a="nd:${id}">전체로 돌아가기</button></div></div>`)};
/* 함께 보는 화면. 한 가지에 한 줄, 큰 글씨로. 겁주는 말과 권하는 말은 넣지 않는다 */
const MO=['','한','두','석','넉','다섯','여섯','일곱','여덟','아홉','열','열한','열두'],mo=n=>n<13?MO[n]+' 달쯤':n<24?n+'달쯤':Math.floor(n/12)+'년쯤',tell=o=>o.st==='gap'?'아직 준비가 없어요':o.st==='thin'?o.k==='사망'?'사고일 때만 있어요':'일부 병에만 있어요':o.mon===0?'조금 준비되어 있어요':o.mon?o.k==='사망'?`가족이 ${mo(o.mon)} 지낼 돈이 있어요`:`${mo(o.mon)} 지낼 돈이 있어요`:`${man(o.have)}이 있어요`;
const show=id=>{const {L}=every(id),h=[...L].sort((a,b)=>N0[a.st]-N0[b.st]).filter(o=>N0[o.st]<3).slice(0,4),ok=L.filter(o=>o.st==='ok'||o.st==='have'),ask=L.filter(o=>o.st==='ask');return `<div class="ndg"><h2>${esc(C[id].n)}님,<br>${h.length?`${['','한','두','세','네'][h.length]} 가지만 같이 볼까요?`:'지금 보장을 같이 볼까요?'}</h2>${h.map(o=>`<section class="${CL[o.st]}">${pic(G(o.k)[1])}<h3>${BIGN[o.k]||o.k}</h3><p>${tell(o)}</p></section>`).join('')}${ok.length?`<section class="nd-ok ndal"><h3>가지고 계신 것 ${ok.length}가지</h3><p>${ok.map(o=>o.k).join(', ')}</p></section>`:''}${ask.length?`<section class="nd-qq ndal"><h3>더 확인할 것</h3><p>${ask.map(o=>o.k).join(', ')}</p></section>`:''}<p class="mt">상담을 돕는 참고 화면이에요. 실제 보험금은 증권과 약관, 보험사 심사에 따라 달라요.</p></div>`};
const put=(id,f,k,v)=>{const x=g(id),o=JSON.parse(JSON.stringify(x.nd||{}));v=v===null?null:String(Math.max(0,Math.min(999999,Math.round(v))));if(f==='m'||f==='c'){if(v===null)delete o[f];else o[f]=v}else{o[f]??={};if(v===null)delete o[f][k];else o[f][k]=v;if(!Object.keys(o[f]).length)delete o[f]}if(Object.keys(o).length)x.nd=o;else delete x.nd};
let at=null;const again=id=>{const s=document.querySelector('#sheet .nb'),y=s?.scrollTop||0,y2=document.querySelector('#sheet')?.scrollTop||0;render();at?one(id,at):open(id);const t=document.querySelector('#sheet .nb');if(t)t.scrollTop=y;const u=document.querySelector('#sheet');if(u)u.scrollTop=y2},cutA=a=>a.split('.');
document.addEventListener('change',e=>{const d=e.target.dataset?.nd;if(!d)return;const [id,f,k]=cutA(d),t=e.target.value.replace(/\D/g,'');put(id,f,k,t===''?null:+t);setTimeout(()=>again(id),0)});
Object.assign(X,{nd(id){at=null;open(id)},nd1(a){const [id,k]=cutA(a);at=k;one(id,k)},
 nds(a){const [id,f,k,s]=cutA(a),p=pick(id),v=num(f==='m'||f==='c'?p[f]:p[f]?.[k])??0,u=U[f][1];put(id,f,k,Math.max(0,(s>0?Math.floor(v/u)+1:Math.ceil(v/u)-1)*u));again(id);document.querySelector(`#sheet [data-a="nds:${a}"]`)?.focus({preventScroll:true})},
 ndq(a){const [id,f]=cutA(a);put(id,f,'',SRC[f].v);again(id)},
 nda(a){const [id,k]=cutA(a),p=pick(id),x=g(id);if(num(p.a?.[k])!==null){put(id,'a',k,null);if(base().a?.[k]!=null){const b=base();delete b.a[k];KEEP.set('need',b)}}else put(id,'a',k,need(k,p)?.v||0);again(id)},
 ndz(a){const [id,k]=cutA(a),x=g(id),o=JSON.parse(JSON.stringify(x.nd||{})),z={...o.z};z[k]?delete z[k]:z[k]=1;if(Object.keys(z).length)o.z=z;else delete o.z;if(Object.keys(o).length)x.nd=o;else delete x.nd;again(id)},
 /* 이 보장에 쓴 값만 처음 값으로. 다른 고객님께 따로 적은 값은 그대로 둔다. 생활비는 사람마다 달라 넣지 않는다 */
 ndd(a){const [id,k]=cutA(a),p=pick(id),b=JSON.parse(JSON.stringify(base()));for(const f of ['t','k','x','a']){const v=p[f]?.[k];b[f]??={};if(v==null)delete b[f][k];else b[f][k]=String(v)}if(Q[k][1]==='c'&&num(p.c)!==null)b.c=String(p.c);KEEP.set('need',b);toast(`${k}의 기간을 처음 값으로 두었습니다. 생활비는 고객님마다 따로 적어요.`);again(id)},
 ndt(id){if(mode.on()){win('함께 보는 보장','',show(id)+'<div class="ac"><button class="go" data-a="shut">닫기</button></div>');return}X.shut();mode.go();setTimeout(()=>X.ndt(id),0)}});
return {head,every,look,pick}};
})();
