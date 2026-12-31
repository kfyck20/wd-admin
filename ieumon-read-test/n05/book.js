/* 보험수첩(1권)과 증권 책자 앞장(2권)을 A4로 짠다. 계산은 더하기뿐이고, 없는 값은 만들지 않는다.
   한 줄이라도 빠지거나 넘치면 verify가 알려 주고 화면은 출력을 막는다 */
(root=>{'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STD=root.N05DATA.STD,HOLD='확인 필요',LIVE='유지 중',COL=['#1f4e8c','#c94f35','#1c7a6f','#a86f08','#7a4e9c','#3d6b7d','#5a6b1f','#ab3f66','#4a55a0','#6b5a4b'];
const won=n=>n===null||n===undefined?HOLD:n.toLocaleString('ko-KR')+'원';
/* 12,340만원 → 1억 2,340 만원. 만원으로 떨어지지 않으면 원 그대로 */
const parts=n=>{if(n===null)return null;if(n===0)return ['0','원'];if(n%10000)return [n.toLocaleString('ko-KR'),'원'];const e=Math.floor(n/1e8),m=n%1e8/1e4;return e&&m?[e.toLocaleString('ko-KR')+'억 '+m.toLocaleString('ko-KR'),'만원']:e?[e.toLocaleString('ko-KR'),'억원']:[m.toLocaleString('ko-KR'),'만원']};
const amt=(n,u)=>{const p=parts(n);return p?p.join('')+(u?'/'+u:''):HOLD};
const big=(n,u)=>{const p=parts(n);return p?`${p[0]}<em>${p[1]}${u?'/'+u:''}</em>`:`<span class="hold">${HOLD}</span>`};
/* 보장은 유지 중인 것만 더한다. 보험료는 멈춘 것이 확인된 계약만 빼서 보장분석 합계와 맞춘다 */
const live=p=>p.state===LIVE,stop=p=>/실효|만기|해지/.test(p.state);
const CERT={attached:'첨부',advisor_available:'담당자 출력 가능',customer_request:'본인 발급 요청',unknown:'확인 필요'};
const THEMES={bold:'직관형',nature:'자연풍경형',table:'표 중심형',picture:'큰 그림형'};
/* 고객에게 맞춰 고르는 표지(노아 그림). 속지 디자인과 따로 고른다. 위 네 디자인의 표지도 그대로 고를 수 있다 */
const COVERS={family:'가족',baby:'어린이·태아',senior:'부모님',young:'청년·1인 가구',vip:'대표님·VIP',oni:'온이'};
/* 수술 종류, 치료 종류처럼 조건이 서로 다른 담보는 더하면 틀린 금액이 된다. 가장 큰 한 줄만 “최대”로 적는다 */
const ONE=new Set(['cancertx','surg','isurg','dementia','disab','fract','tooth']),isMax=x=>x.kind==='실손'||ONE.has(x.key);
const ITEMS=[['cover','겉표지'],['guide','활용법과 차례'],['premium','한 달 보험료'],['period','내는 기간과 보장 기간'],['topics','이럴 때 이만큼'],['policy','보험별 상세'],['standard','전체 보장금액'],['matrix','보험별 비교표'],['diag','한눈에 보는 그래프'],['change','전후 비교'],['pay','보험료 내는 방법'],['claim','보험금 청구 방법'],['certs','증권 보유 상태'],['notify','꼭 알려 주실 것'],['memo','메모'],['notice','자료 기준과 유의사항'],['back','뒷표지']];
const EASY=['cover','premium','period','topics','standard','claim','certs','notify','notice','back'];
const ITEMS2=[['cover2','겉표지'],['letter2','첨부 안내장'],['how2','증권 받는 방법'],['toc2','차례']];

function check(c){const e=[],w=[],P=c?.policies||[];if(!c)return {e:['고객을 골라 주세요.'],w};
 const LV=root.N05LIVE===true;if(LV?c.live!==true||c.synthetic===true:c.synthetic!==true||!/^가상\s?고객/.test(c.name))e.push(LV?'고객 자료를 확인하지 못했어요. 다시 골라 주세요.':'이 연습 화면은 가상 고객만 출력해요.');
 if(!P.length)e.push('가입한 보험이 없어요.');
 if(c.count!==P.length)e.push(`계약이 ${c.count}건이어야 하는데 ${P.length}건이에요.`);
 if(new Set(P.map(p=>p.id)).size!==P.length)e.push('같은 계약이 두 번 들어 있어요.');
 for(const p of P){if(p.owner!==c.id)e.push(`${p.insurer} 계약이 다른 고객의 것이에요.`);if(p.covCount!==p.cov.length)e.push(`${p.insurer} 담보가 ${p.covCount}줄이어야 하는데 ${p.cov.length}줄이에요.`);
  if(!p.insurer||!p.product)e.push('보험사나 상품 이름이 비어 있는 계약이 있어요.');
  if([p.premium,...p.cov.map(x=>x.amount)].some(n=>n!==null&&(!Number.isSafeInteger(n)||n<0)))e.push(`${p.insurer} 금액을 읽을 수 없어요.`)}
 const A=P.filter(p=>!stop(p)),known=A.every(p=>p.premium!==null),sum=known?A.reduce((a,p)=>a+p.premium,0):null;
 if(known&&c.premium!==sum)e.push(`보험료 합계가 달라요. 자료 합계 ${won(c.premium)}, 계약을 더하면 ${won(sum)}.`);
 if(!known)w.push('보험료를 확인하지 못한 계약이 있어 합계를 적지 않아요.');
 const n=P.flatMap(p=>p.cov).filter(x=>x.amount===null).length;if(n)w.push(`금액을 확인하지 못한 담보 ${n}줄은 “${HOLD}”로 나와요.`);
 const off=P.filter(stop),q=P.filter(p=>!live(p)&&!stop(p));if(off.length)w.push(`멈춘 계약 ${off.length}건은 합계에서 뺐어요.`);if(q.length)w.push(`상태를 확인하지 못한 계약 ${q.length}건은 보험료에만 넣고 보장 합계에서는 뺐어요.`);
 if(P.some(p=>p.partial))w.push('담보 원본을 다 확인하지 못한 계약이 있어요.');w.push(...(c.notes||[]));
 return {e,w}}

/* 기준담보별 합계. 정액은 더하고, 실손은 한도라서 더하지 않고 가장 큰 한도만 적는다. 단위가 다르면 따로 센다 */
function totals(c){const m=new Map;c.policies.forEach((p,i)=>{for(const x of p.cov){const k=x.key||'~'+x.name,g=k+'|'+x.kind+'|'+x.unit;if(!m.has(g))m.set(g,{key:x.key,max:false,rows:0,label:STD[x.key]?.[0]||x.name,kind:x.kind,unit:x.unit,sum:0,n:0,hold:0,by:c.policies.map(()=>null),off:0});const t=m.get(g);
  t.rows++;t.max=isMax(x)&&(x.kind==='실손'||t.rows>1);const b=t.by[i]||(t.by[i]={v:0,hold:0,n:0});b.n++;if(x.amount===null)b.hold++;else b.v=isMax(x)?Math.max(b.v,x.amount):b.v+x.amount;
  if(!live(p)){t.off++;continue}t.n++;if(x.amount===null)t.hold++;else t.sum=isMax(x)?Math.max(t.sum,x.amount):t.sum+x.amount}});
 const o=Object.keys(STD),r=t=>t.key?o.indexOf(t.key):99;return [...m.values()].sort((a,b)=>r(a)-r(b))}
const total=(t)=>t.n&&t.n===t.hold?HOLD:!t.n?'멈춘 보험에만 있음':(t.max?'최대 ':'')+amt(t.sum,t.unit)+(t.hold?' + '+HOLD:'');

const SV={cancer:'<path d="M24 6c-7 0-9 6-6 12l14 24M24 6c7 0 9 6 6 12L16 42"/>',brain:'<path d="M23 9c-5-5-13-1-12 5-6 2-7 10-2 13-2 7 5 12 10 9 1 3 4 3 4 0zM25 9c5-5 13-1 12 5 6 2 7 10 2 13 2 7-5 12-10 9-1 3-4 3-4 0zM11 20c4-1 6 1 6 5M37 20c-4-1-6 1-6 5"/>',heart:'<path d="M24 41S6 30 6 18C6 8 19 6 24 15 29 6 42 8 42 18c0 12-18 23-18 23z"/><path d="M8 24h9l3-6 5 12 3-6h12"/>',hospital:'<path d="M7 42V14h34v28zM17 14V7h14v7M20 42v-9h8v9M24 18v10M19 23h10"/>',cut:'<path d="M8 40 30 18l5 5-14 12H12zM30 18l8-10 4 4-7 11"/>',people:'<circle cx="16" cy="15" r="7"/><circle cx="34" cy="18" r="5"/><path d="M4 41c0-9 5-14 12-14s12 5 12 14M31 28c7 0 12 4 12 12"/>',umbrella:'<path d="M24 6C12 6 5 15 5 25h38C43 15 36 6 24 6zM24 6v32c0 5-8 5-8 0"/>'};
const LINE={cancer:'cancer',minor:'cancer',cancertx:'cancer',brain:'brain',dementia:'brain',heart:'heart',hin:'hospital',hout:'hospital',day:'hospital',care:'people',sdeath:'umbrella',surg:'cut',isurg:'cut',liab:'people',driver:'umbrella',auto:'umbrella',disab:'umbrella',fract:'umbrella',tooth:'umbrella',death:'umbrella'};
const pic=k=>`<img class="pic" src="img/${k}.webp" alt="">`;
const topIcon=(t,th)=>th==='bold'||th==='table'?`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${SV[LINE[t.key]||'umbrella']}</svg>`:pic(STD[t.key]?.[1]||'check');

/* 종이 짜기: 내용이 한 장을 넘으면 다음 장으로 넘기고 제목과 표 머리를 다시 적는다 */
function layout(stage,c,o){const pages=[],TH=o.theme,who=`${c.name} 고객님의 ${o.vol===2?'보험증권 책자':'보험수첩'}`;
 let tight='';const raw=(key,cls,html)=>{const s=document.createElement('section');s.className='pg t-'+TH+' '+cls+tight;s.dataset.k=key;s.innerHTML=html;stage.append(s);pages.push(s);return s};
 const open=(key,t,cont)=>{const s=raw(key,t.cls||'',(t.head?t.head(cont):`<div class="hd">${pic(t.icon)}<h2>${t.title}${cont?'<small>이어서</small>':''}</h2></div>${t.lead&&!cont?`<p class="ld">${t.lead}</p>`:''}`)+`<div class="fl"></div><footer><span>${esc(who)} · 가입금액 기준이며 실제 지급은 증권과 약관을 따릅니다</span><b></b></footer>`);return s.querySelector('.fl')};
 const over=f=>f.scrollHeight>f.clientHeight+1;
 const run=(key,t,blocks)=>{let f=open(key,t,false);const next=()=>f=open(key,t,true);
  for(const b of blocks.filter(Boolean)){if(typeof b==='string'){const d=document.createElement('div');d.innerHTML=b;const els=[...d.children];f.append(...els);if(over(f)&&f.children.length>els.length){els.forEach(e=>e.remove());next();f.append(...els)}continue}
   let box,list;const start=cont=>{const d=document.createElement('div');d.innerHTML=b.wrap(cont);box=[...d.children];f.append(...box);list=box.map(e=>e.matches('[data-list]')?e:e.querySelector('[data-list]')).find(Boolean)};start(false);
   for(const it of b.items){const n=list.children.length;list.insertAdjacentHTML('beforeend',it);if(!over(f))continue;const li=list.lastElementChild;li.remove();
    if(!n)box.forEach(e=>e.remove());if(n||f.children.length){next();start(n>0)}else f.append(...box);list.append(li)}}};
 /* 마지막 장에 몇 줄만 넘어가면 줄 사이를 조금 줄여 앞 장에 담아 본다 */
 const flow=(key,t,blocks)=>{const at=pages.length,go=k=>{tight=k;run(key,t,blocks);tight='';return pages.splice(at)};let best=go('');const last=best.at(-1).querySelector('.fl'),end=last.lastElementChild;
  if(best.length>1&&end&&end.offsetTop+end.offsetHeight<last.clientHeight*.35)for(const k of [' d1',' d2']){const a=go(k);if(a.length<best.length){best.forEach(p=>p.remove());best=a;break}a.forEach(p=>p.remove())}
  pages.push(...best)};
 return {pages,raw,flow}}

const list=(cls,h)=>cont=>`${h?`<h3>${h}${cont?' (이어서)':''}</h3>`:''}<ul class="${cls}" data-list></ul>`;
const table=(cls,heads,h)=>cont=>`${h?`<h3>${h}${cont?' (이어서)':''}</h3>`:''}<table class="${cls}"><thead><tr>${heads.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody data-list></tbody></table>`;
const ym=s=>/^\d{4}-\d{2}$/.test(s)?s.replace('-','.'):s||HOLD;
const yr=s=>/^\d{4}-\d{2}$/.test(s)?+s.slice(0,4)+(+s.slice(5)-1)/12:null;
const adv=(c,o)=>({name:o.advisor?.name||c.advisor.name,phone:o.advisor?.phone||c.advisor.phone});
const tag=p=>live(p)?'':`<u class="off">${esc(p.state)}</u>`;

function cover(L,c,o,key,title,sub){const a=adv(c,o),k=o.cover,back=key==='back';
 L.raw(key,'cover '+(COVERS[k]?'c-art ':'')+'c-'+k+(back?' back':''),`<div class="c1"><b>이음온</b><span>${esc(c.date)}</span></div><div class="ct"><p class="cs">${esc(back?'필요할 때 언제든 불러 주세요':c.name+' 고객님의')}</p><h1>${title}</h1><p class="c3">${sub}</p></div>`+
 (COVERS[k]?`<img class="art" src="img/cover-${k}.webp" alt="">`:k==='bold'?`<div class="ar"></div><div class="flr"></div><div class="pd"></div><img class="on" src="img/oni-${back?'b':'a'}.webp" alt="온이">`:k==='nature'?'<img class="art" src="img/cover-art.webp" alt="">':k==='picture'?`<div class="six">${['ins-cancer','ins-brain','ins-heart','ins-surgery','ins-tooth','ins-family'].map(pic).join('')}</div>`:`<div class="bl"><p><b>${c.policies.filter(live).length}</b>건<span>유지 중인 보험</span></p><p><b>${esc(c.date.slice(0,7))}</b><span>자료 기준</span></p></div>`)+
 `<div class="c2"><span>담당 설계사</span><b>${esc(a.name)}</b><em>${esc(a.phone)}</em></div>`)}

function build(stage,c,o){stage.textContent='';const L=layout(stage,c,o),P=c.policies,A=P.filter(live),T=totals(c),TH=o.theme,on=k=>o.items.has(k),a=adv(c,o),C=i=>COL[i%COL.length],certs=o.certs||{},cert=p=>certs[p.id]||p.cert;
 const pill=(p,i)=>`<i style="--c:${C(i)}">${esc(p.insurer.replace(/^가상 /,''))}</i>`;
 if(o.vol===2){
  if(on('cover2'))cover(L,c,{...o},'cover2','보험증권','보험사가 발급한 원본을<br>한곳에 모았습니다.');
  if(on('letter2'))L.flow('letter2',{title:'보험증권을 이렇게 모았어요',icon:'folder',lead:'번호는 보험수첩의 보험 번호와 같습니다.'},[{wrap:list('az'),items:P.map((p,i)=>`<li style="--c:${C(i)}"><i>${i+1}</i><div><b>${esc(p.product)}</b><span>${esc(p.insurer)}${live(p)?'':' · '+esc(p.state)}</span></div><em class="ce ${cert(p)}">${CERT[cert(p)]}</em></li>`)},
   P.every(p=>cert(p)==='attached')?'<p class="nt">모든 보험의 원본을 넣었습니다. 내용이 보험수첩과 다르면 증권과 약관이 기준입니다.</p>':`<div class="tip"><b>증권이 없는 보험이 있어요</b><p>“본인 발급 요청”은 보험사 앱이나 고객센터에서 고객님이 직접 받으셔야 해요. 받으시면 담당자가 이 책에 넣어 드립니다. 원본이 없는 보험은 빈자리로 두고, 대신 만들어 넣지 않습니다.</p></div>`]);
  const H=root.N05HOW,need=P.map((p,i)=>({p,i,r:H?.find(p.insurer)})).filter(x=>x.r&&cert(x.p)!=='attached'),co=[...new Set(need.map(x=>x.r))];
  if(on('how2')&&co.length)L.flow('how2',{title:'증권은 이렇게 받으세요',icon:'phone',lead:'아직 받지 못한 증권입니다. 본인 확인은 고객님이 직접 하셔야 합니다.'},[{wrap:list('hw'),items:co.map(r=>{const n=need.filter(x=>x.r===r).map(x=>x.i+1);return `<li><h3><u>${n.join(', ')}</u>${esc(r.name)}<em>${esc(r.tel)}</em></h3>${r.ways.length?`<dl>${r.ways.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`:'<p>고객센터에 전화해 “보험증권 재발급”을 신청해 주세요.</p>'}${r.hours?`<p>상담 ${esc(r.hours)}</p>`:''}${r.notes.map(x=>`<p>${esc(x)}</p>`).join('')}${r.sure<2?'<p>일부만 확인했으니 먼저 전화로 확인해 주세요.</p>':''}</li>`})},
   `<div class="tip"><b>인증번호와 비밀번호는 알려 주지 마세요</b><p>담당자를 포함해 누구에게도 알려 주지 마시고, 받으신 증권 PDF만 보내 주세요.</p></div>`,`<p class="nt">${H.SEEN}에 공개된 자료로 조사한 내용입니다. 화면과 시간은 바뀔 수 있으니 다르면 고객센터에 물어봐 주세요.</p>`]);
  if(on('toc2'))L.flow('toc2',{title:'차례',icon:'book',lead:'보험사가 발급한 원본을 번호 순서로 넣었습니다.'},[{wrap:table('tb',['번호','보험','쪽']),items:P.map((p,i)=>`<tr><td>${i+1}</td><td><b>${esc(p.product)}</b><small>${esc(p.insurer)}</small></td><td class="r" data-cert="${esc(p.id)}">-</td></tr>`)},'<p class="nt">쪽 번호가 없는 보험은 아직 원본을 받지 못했습니다. 내용이 보험수첩과 다르면 증권과 약관이 기준입니다.</p>']);
  return number(L.pages)}
 if(on('cover'))cover(L,c,o,'cover','보험수첩',`내 보험 ${A.length}건을<br>한 권에 담았습니다.`);
 if(on('guide'))L.flow('guide',{title:'이 수첩은 이렇게 보세요',icon:'book'},[`<ul class="how"><li>${pic('card')}<b>돈이 궁금할 때</b><span>한 달 보험료와 언제까지 내는지 봅니다.</span></li><li>${pic('hospital')}<b>아프거나 다쳤을 때</b><span>“이럴 때 이만큼”에서 큰 금액을 먼저 봅니다.</span></li><li>${pic('mobile')}<b>보험금을 청구할 때</b><span>청구 네 단계와 필요한 서류를 봅니다.</span></li></ul>`,'<h3>차례</h3><ul class="toc" data-toc></ul>']);
 if(on('premium')){const Y=P.filter(p=>!stop(p)),q=Y.filter(p=>!live(p)).length,s=Y.every(p=>p.premium!==null)?c.premium:null;L.flow('premium',{title:'한 달에 얼마 내나요?',icon:'card'},[`<div class="big">${s===null?`<span class="hold">${HOLD}</span>`:s.toLocaleString('ko-KR')+'<em>원</em>'}</div><p class="bs">지금 보험료를 내는 보험과 다 낸 보험 ${Y.length}건${s===null?'의 보험료를 모두 확인하면 적겠습니다.':'을 모두 더한 금액입니다.'}</p>`,s?`<div class="seg">${P.map((p,i)=>!stop(p)&&p.premium?`<i style="width:${p.premium/s*100}%;background:${C(i)}"></i>`:'').join('')}</div>`:'',
  {wrap:list('ls'),items:P.map((p,i)=>`<li style="--c:${C(i)}"><i>${i+1}</i><div><b>${esc(p.product)}</b><span>${esc(p.insurer)} · ${esc(p.role)}</span></div><strong>${stop(p)?tag(p):p.paidUp&&!p.premium?'다 냈어요':won(p.premium)}</strong></li>`)},P.some(stop)?'<p class="nt">멈춘 보험의 보험료는 합계에 넣지 않았습니다. 실효된 보험을 다시 살릴 수 있는지는 보험사에 확인합니다.</p>':'',q?`<p class="nt">계약 상태를 아직 확인하지 못한 보험 ${q}건이 들어 있습니다. 보험사에 확인합니다.</p>`:''])}
 if(on('period')){const now=+c.date.slice(0,4)+(+c.date.slice(5,7)-1)/12,ends=P.map(p=>yr(p.end)).filter(x=>x),max=Math.max(now+10,...ends),span=max-now,x=v=>Math.max(0,Math.min(100,(v-now)/span*100)),step=span>45?20:span>20?10:5,tick=[];for(let y=Math.ceil(now/step)*step;y<=max;y+=step)if(x(y)>12&&x(y)<96)tick.push(y);
  const grid=tick.map(y=>`<u style="left:${x(y)}%"></u>`).join('');
  L.flow('period',{title:'언제까지 내고 언제까지 받나요?',icon:'calendar',lead:'진한 색은 보험료를 내는 기간, 연한 색은 다 내고 보장만 받는 기간입니다.'},[{wrap:()=>`<div class="tl"><div class="ax"><span style="left:0">지금</span>${tick.map(y=>`<span style="left:${x(y)}%">${y}년</span>`).join('')}</div><div data-list></div></div>`,items:P.map((p,i)=>{const e=p.end==='종신'?max:yr(p.end),q=p.paidUp?now:yr(p.payEnd);return `<div class="tr" style="--c:${C(i)}"><p><b>${i+1}. ${esc(p.product)}</b><span>${live(p)?(e?`${p.end==='종신'?'평생':ym(p.end)+'까지'} 보장 · ${p.paidUp?'다 냈어요':q?ym(p.payEnd)+'까지 납입':'납입 끝 '+HOLD}`:'보장 기간 '+HOLD)+' · '+esc(p.renewal):esc(p.state)+(stop(p)?'라서 지금은 보장을 받지 못할 수 있어요':'')}</span></p><div class="tk">${grid}${!live(p)||!e?`<i class="no">${live(p)?HOLD:esc(p.state)}</i>`:`<i class="w" style="width:${x(e)}%"></i>${q?`<i class="d" style="width:${Math.min(x(q),x(e))}%"></i>`:''}`}</div></div>`})},
  '<div class="tip"><b>갱신형은 꼭 같이 확인해요</b><p>갱신형 보험은 갱신할 때 보험료가 달라질 수 있습니다. 납입이 끝나는 달과 보장이 끝나는 달은 증권으로 한 번 더 확인하겠습니다.</p></div>'])}
 if(on('topics')){const by=k=>P.map((p,i)=>live(p)&&p.cov.some(x=>x.key===k)?pill(p,i):'').join('');const U=[...new Set(T.filter(t=>t.key&&t.n).map(t=>t.key))].map(k=>({key:k,rows:T.filter(t=>t.key===k&&t.n)}));
  L.flow('topics',{title:'이럴 때, 이만큼 받아요',icon:'ins-idea',lead:'같은 조건으로 받는 금액만 더했습니다. 조건이 서로 다르면 가장 큰 금액만 “최대”로 적었습니다.'},[{wrap:list('qq'),items:U.map(u=>`<li>${`<s>${topIcon(u,TH)}</s>`}<div><b>${esc(STD[u.key][2])}</b><span>${esc([...new Set(u.rows.flatMap(t=>P.filter(live).flatMap(p=>p.cov.filter(x=>x.key===u.key&&x.kind===t.kind&&x.unit===t.unit).map(x=>x.sub))))].filter(s=>s&&s.length<16).slice(0,2).join(', ')||STD[u.key][0])}</span><p>${by(u.key)}</p></div><strong>${u.rows.map(t=>`<span class="am">${t.max&&t.n>t.hold?'<small>최대</small>':''}${t.n===t.hold?big(null):big(t.sum,t.unit)+(t.hold?`<small class="plus">일부 ${HOLD}</small>`:'')}</span>`).join('')}</strong></li>`)},'<p class="nt">받을 수 있는지와 금액은 약관과 보험사 심사로 정해집니다. 가입 초기에는 보장이 줄거나 없을 수 있고, 조건이 다른 담보는 한꺼번에 받지 못할 수 있습니다.</p>'])}
 if(on('policy'))P.forEach((p,i)=>{const top=[...p.cov].filter(x=>x.amount&&x.key).sort((m,n)=>n.amount-m.amount).filter((x,j,z)=>z.findIndex(y=>y.key===x.key)===j).slice(0,3);
  L.flow('policy',{cls:'po',head:cont=>`<div class="ph" style="--c:${C(i)}"><i>${i+1}</i><div><span>${esc(p.insurer)} ${tag(p)}</span><h2>${esc(p.product)}${cont?'<small>이어서</small>':''}</h2>${cont?'':`<p>${esc(p.role)}</p>`}</div><strong>${cont?'':(stop(p)&&!p.premium?'':p.paidUp&&!p.premium?'<b>다 냈어요</b>':p.premium===null?'월 '+HOLD:`월 <b>${p.premium.toLocaleString('ko-KR')}</b>원`)}</strong></div>`},
  [top.length?`<div class="ky" style="--c:${C(i)}">${top.map(x=>`<div>${TH==='picture'?pic(STD[x.key][1]):''}<span>${esc(x.name)}</span><strong>${big(x.amount,x.unit)}</strong><small>${x.kind==='실손'?'최대 한도':esc(x.sub)}</small></div>`).join('')}</div>`:'',
   `<dl class="fx">${[['보장',p.end==='종신'?'평생':ym(p.end)+(p.end?'까지':'')],['납입',p.paidUp?'납입 완료':[p.payTerm,p.payEnd?ym(p.payEnd)+'까지':''].filter(Boolean).join(' · ')||HOLD],['계약',ym(p.start)],['갱신',p.renewal],['증권',CERT[cert(p)]],['고객센터',p.phone||HOLD]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`,
   p.partial&&p.cov.length?`<p class="nt">담보 원본을 다 확인하지 못했습니다. 아래는 확인한 담보만 적은 것입니다.</p>`:'',
   {wrap:list('cv',!p.cov.length?'담보 자료 '+HOLD:p.partial?'확인한 담보 '+p.cov.length+'가지':'모든 보장 '+p.cov.length+'가지'),items:p.cov.map((x,j)=>`<li data-cov="${esc(p.id)}:${j}"><span>${esc(x.name)}${x.sub?`<small>${esc(x.sub)}</small>`:''}</span><b>${amt(x.amount,x.unit)}</b></li>`)}])});
 if(on('standard'))L.flow('standard',{title:'보장금액을 모두 모았어요',icon:'note',lead:'유지 중인 보험만 더했습니다. 여기 없는 보장도 “가입하지 않음”이 확정된 것은 아닙니다.'},[{wrap:table('tb',['보장','구분','금액']),items:T.map(t=>`<tr><td><b>${esc(t.label)}</b></td><td>${t.kind}</td><td class="r">${esc(total(t))}</td></tr>`)}]);
 if(on('matrix')){const n=5,G=[];for(let i=0;i<P.length;i+=n)G.push([i,Math.min(i+n,P.length)]);const M=T.filter(t=>t.key);G.forEach(([s,e],g)=>L.flow('matrix',{title:'어느 보험에 무엇이 있나요?',icon:'chart',lead:G.length>1?`보험 ${s+1}번부터 ${e}번까지입니다.`:'같은 줄에서 보험끼리 비교해 보세요.'},[{wrap:table('tb mx',['보장',...P.slice(s,e).map((p,i)=>`<em style="--c:${C(s+i)}">${s+i+1}</em>${esc(p.insurer.replace(/^가상 /,''))}${live(p)?'':'<br>('+esc(p.state)+')'}`)]),items:M.map(t=>`<tr><td><b>${esc(t.label)}</b></td>${t.by.slice(s,e).map(b=>`<td>${b?(b.n===b.hold?HOLD:amt(b.v,t.unit)+(b.hold?'<small>일부 '+HOLD+'</small>':'')):'-'}</td>`).join('')}</tr>`)},g===G.length-1?'<p class="nt">한 보험에 같은 보장이 여러 줄이면 더하고, 조건이 서로 다르면 가장 큰 금액만 적었습니다. “-”는 그 보험의 자료에 없다는 뜻입니다.</p>':'']))}
 if(on('diag')){const D=T.filter(t=>t.key&&t.kind==='정액'&&!t.unit&&t.sum>0),mx=Math.max(1,...D.map(t=>t.sum)),hold=A.flatMap(p=>p.cov).filter(x=>x.amount===null).length,F=[...P.filter(p=>!live(p)).map(p=>`${p.insurer} 보험: ${p.state}. ${/실효/.test(p.state)?'다시 살릴 수 있는지':'지금 상태가 맞는지'} 보험사에 확인합니다.`),A.some(p=>/^(일부 )?갱신(?! 여부)/.test(p.renewal))&&`갱신이 있는 보험이 ${A.filter(p=>/^(일부 )?갱신(?! 여부)/.test(p.renewal)).length}건입니다. 다음 갱신 시기와 보험료를 확인합니다.`,hold&&`금액을 확인하지 못한 담보가 ${hold}줄 있습니다. 증권에서 확인합니다.`,P.some(p=>cert(p)!=='attached')&&`증권 원본이 없는 보험이 ${P.filter(p=>cert(p)!=='attached').length}건입니다.`].filter(Boolean);
  L.flow('diag',{title:'한눈에 보는 우리 집 보장',icon:'chart',lead:'정해진 금액을 받는 보장을 큰 순서로 그렸습니다. 많고 적음을 판단한 것은 아닙니다.'},[{wrap:list('br'),items:D.sort((m,n)=>n.sum-m.sum).map(t=>`<li><span>${esc(t.label)}</span><div><i style="width:${Math.max(1,t.sum/mx*100)}%"></i></div><b>${t.max?'<small>최대</small> ':''}${amt(t.sum)}</b></li>`)},F.length?{wrap:list('nl','함께 확인할 것'),items:F.map(t=>`<li><i></i><div><b>${esc(t)}</b></div></li>`)}:''])}
 if(on('change')&&c.before){const b=c.before,after=b.rows.every(r=>r.after!==null)?b.rows.reduce((s,r)=>s+r.after,0):null;L.flow('change',{title:'무엇이 달라졌나요?',icon:'check',lead:esc((b.plan?b.plan+' · ':'')+'이전 자료 '+b.date)},[`<div class="ab"><div><span>이전</span><strong>${won(b.premium)}</strong></div><div class="to"><span>${b.pending?'검토 중인 안':'지금'}</span><strong>${won(after)}</strong></div></div>`,{wrap:table('tb',['보험','변경','이전','이후'],'보험료'),items:b.rows.map(r=>`<tr><td><b>${esc(r.label)}</b></td><td>${esc(r.action)}</td><td class="r">${won(r.before)}</td><td class="r">${won(r.after)}</td></tr>`)},b.cov.length?{wrap:table('tb',['보장','이전','이후'],'보장금액'),items:b.cov.map(r=>`<tr><td><b>${esc(r.label)}</b></td><td class="r">${amt(r.before)}</td><td class="r">${amt(r.after)}</td></tr>`)}:'',`<p class="nt">${b.pending?'아직 확정되지 않은 안입니다. 심사와 약관 확인이 끝나야 합니다. ':''}보험을 바꾸거나 해지하면 보장이 비는 기간, 새 면책기간, 해약 손실이 생길 수 있습니다.</p>`])}
 if(on('pay'))L.flow('pay',{title:'보험료는 이렇게 내요',icon:'phone',lead:'계좌나 카드가 바뀌면 먼저 알려 주세요. 보험료가 밀리면 보장이 멈출 수 있습니다.'},[{wrap:table('tb py',['보험','한 달','고객센터','내는 방법']),items:P.map((p,i)=>`<tr><td><b>${i+1}. ${esc(p.insurer)}</b><small>${esc(p.product)}</small></td><td class="r">${stop(p)?esc(p.state):p.paidUp&&!p.premium?'납입 완료':won(p.premium)}</td><td>${esc(p.phone||HOLD)}</td><td>${p.paidUp?'더 내지 않음':HOLD}</td></tr>`)},'<p class="nt">카드 번호, 계좌 번호, 비밀번호는 이 수첩에 적지 않습니다.</p>']);
 if(on('claim'))L.flow('claim',{title:'보험금 청구, 네 단계면 됩니다',icon:'mobile'},['<ol class="st"><li><i>1</i><b>알려 주세요</b><span>언제, 어디가, 어떻게 아팠는지 먼저 말씀해 주세요.</span></li><li><i>2</i><b>서류 받기</b><span>병원을 나오시기 전에 아래 서류를 챙깁니다.</span></li><li><i>3</i><b>접수하기</b><span>보험사 앱, 팩스, 창구로 냅니다. 실손은 실손24로도 됩니다.</span></li><li><i>4</i><b>확인하기</b><span>결과가 이해되지 않으면 저에게 보여 주세요.</span></li></ol>',
  '<h3>병원에서 받을 서류</h3><ul class="dc"><li><b>통원</b><p><span>진료비 영수증</span><span>세부내역서</span><span>처방전</span></p></li><li><b>입원</b><p><span>진료비 영수증</span><span>세부내역서</span><span>입퇴원확인서</span></p></li><li><b>수술</b><p><span>수술확인서 (진단명, 수술명)</span></p></li><li><b>진단</b><p><span>진단서</span><span>조직검사 등 검사 결과지</span></p></li></ul>',
  `<div class="qr"><div><svg viewBox="-2 -2 33 33" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h33v33H-2z"/><path d="${root.N05QR}"/></svg></div><div><b>실손24로 병원비 청구하기</b><p>휴대폰 카메라로 비추면 공식 누리집이 열립니다.<br>www.silson24.or.kr</p></div></div>`,'<p class="nt">보험금은 보통 3년 안에 청구해야 합니다. 보험사와 담보에 따라 서류가 다를 수 있고, 실손24는 연계된 병원에서만 됩니다.</p>']);
 if(on('certs'))L.flow('certs',{title:'보험증권은 이렇게 있어요',icon:'folder',lead:'2권 증권 책자와 같은 번호입니다.'},[{wrap:list('az'),items:P.map((p,i)=>`<li style="--c:${C(i)}"><i>${i+1}</i><div><b>${esc(p.product)}</b><span>${esc(p.insurer)}${live(p)?'':' · '+esc(p.state)}</span></div><em class="ce ${cert(p)}">${CERT[cert(p)]}</em></li>`)},'<div class="tip"><b>내용이 다르면 증권이 기준입니다</b><p>이 수첩은 보기 쉽게 정리한 자료입니다. 정확한 보장과 조건은 증권과 약관에서 확인해 주세요.</p></div>']);
 if(on('notify'))L.flow('notify',{title:'이럴 때는 꼭 알려 주세요',icon:'pin'},[{wrap:list('nl'),items:[['주소나 연락처가 바뀌었을 때','중요한 안내를 놓치지 않게 함께 바꿉니다.'],['하시는 일이 바뀌었을 때','직업이 바뀌면 보험사에 알려야 하는 보험이 있습니다.'],['보험료 계좌나 카드가 바뀌었을 때','보험료가 밀리면 보장이 멈출 수 있습니다.'],['결혼, 출산, 은퇴를 앞두셨을 때','보장도 다시 살펴볼 때입니다.'],['보험을 새로 들거나 해지하고 싶을 때','결정하시기 전에 먼저 이야기해 주세요.']].map(([b,s])=>`<li><i></i><div><b>${b}</b><span>${s}</span></div></li>`)}]);
 if(on('memo'))L.flow('memo',{title:'메모',icon:'pin'},[{wrap:list('me'),items:[...(o.memo||'').split('\n').filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`),...Array(9).fill('<li class="wl">&nbsp;</li>')]}]);
 if(on('notice'))L.flow('notice',{title:'자료 기준과 유의사항',icon:'ins-idea'},[{wrap:list('nw'),items:[`이 수첩은 ${esc(c.date)} 기준 자료로 만들었습니다.${c.source?' ('+esc(c.source)+')':''}`,'보기 쉽게 정리한 참고 자료이며 보험증권과 약관을 대신하지 않습니다.','받을 수 있는지와 금액은 약관과 보험사 심사로 정해집니다.','실손과 배상 담보는 여러 개여도 실제 손해보다 많이 받을 수 없습니다.','면책기간과 감액기간에는 보험금이 없거나 줄어들 수 있습니다.','갱신형 보험은 갱신할 때 보험료가 오를 수 있습니다.',`“${HOLD}”는 원본에서 아직 확인하지 못한 값입니다. 짐작으로 적지 않았습니다.`,...(c.live?[]:['연습용 가상 자료입니다. 실제 보험계약이 아닙니다.'])].map(t=>`<li>${t}</li>`)}]);
 if(on('back'))cover(L,c,o,'back','보험은 가입보다<br>관리가 중요합니다.','');
 return number(L.pages)}
const NAME=Object.fromEntries([...ITEMS,...ITEMS2]);
function number(pages){pages.forEach((p,i)=>{const b=p.querySelector('footer b');if(b)b.textContent=i+1});const t=pages.map(p=>p.querySelector('[data-toc]')).find(Boolean);if(t){const seen=new Set;t.innerHTML=pages.map((p,i)=>seen.has(p.dataset.k)||/cover|guide|back/.test(p.dataset.k)?'':(seen.add(p.dataset.k),`<li><span>${NAME[p.dataset.k]}</span><b>${i+1}쪽</b></li>`)).join('')}return pages}
/* 짠 종이를 다시 세어 본다: 담보 줄 수, 넘침, 가로 잘림 */
function verify(pages,c,o){const e=[];if(o.vol!==2&&o.items.has('policy')){const want=c.policies.flatMap(p=>p.cov.map((_,j)=>p.id+':'+j)),got=pages.flatMap(p=>[...p.querySelectorAll('[data-cov]')].map(x=>x.dataset.cov));if(want.join()!==got.join())e.push(`담보 ${want.length}줄 가운데 ${got.length}줄만 그려졌어요.`)}
 pages.forEach((p,i)=>{const f=p.querySelector('.fl');if(f&&(f.scrollHeight>f.clientHeight+1||f.scrollWidth>f.clientWidth+1))e.push(`${i+1}쪽 내용이 종이 밖으로 나갔어요.`)});return e}
/* 동의서 묶음 이름표(F07). 설계사가 보는 종이라 고객 정보는 가린 이름만 적는다 */
function slip(stage,o){stage.textContent='';const s=document.createElement('section');s.className='pg t-table slip';s.dataset.k='slip';s.innerHTML=`<div class="hd"><h2>동의서 묶음 이름표</h2></div><p class="ld">설계사가 나누어 보는 종이입니다. 고객님께 드리지 않습니다.</p><div class="fl"><div class="sw"><b>${esc(o.who)}</b><span>${o.of}명 중 ${o.n}번째</span></div><h3>들어 있는 동의서</h3><ul class="sl">${o.forms.map(f=>`<li><i></i><span>${esc(f.name.replace(/\.pdf$/i,''))}</span><em>${f.pages}쪽</em></li>`).join('')}</ul><h3>받기 전에 확인</h3><ul class="sl">${['고객님이 내용을 읽고 직접 서명하셨습니다. 대신 쓰지 않았습니다.','서명한 날짜를 고객님이 직접 적으셨습니다.','필수 동의와 선택 동의를 나누어 설명했습니다.','보험사의 최신 양식인지 확인했습니다.'].map(t=>`<li><i></i><span>${t}</span></li>`).join('')}</ul><p class="sd">받은 날짜 <u></u> 확인한 사람 <u></u></p></div><footer><span>연습용 가상 고객입니다. 실제 동의가 아닙니다</span><b></b></footer>`;stage.append(s);const f=s.querySelector('.fl');if(f.scrollHeight>f.clientHeight+1)throw Error('동의서 이름이 너무 길어 이름표에 다 들어가지 않아요.');return s.cloneNode(true)}
root.N05BOOK={slip,esc,won,amt,check,totals,total,build,verify,ITEMS,ITEMS2,EASY,THEMES,COVERS,CERT,LIVE};
})(globalThis);
