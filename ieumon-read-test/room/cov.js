/* 가입보험 보장내역(대표님 "가입보험 보장내역은 어디가서 보니?", 2026-12-31): 보험 이름을 누르면 담보와 가입금액이 먼저 나온다.
   이미 저장된 것(계약의 주요 보장, 날짜별 보장분석 이력)을 읽기만 한다. 더하거나 짐작하지 않고, 없으면 없다고 한다 */
window.IECOVV=({esc,C,g,X,view,win,render,hist,alive,kd})=>{
const flat=s=>String(s||'').replace(/\s/g,''),co=s=>flat(s).replace(/(보험|화재|손해|해상|생명|주식회사|\(주\))/g,'').slice(0,3);
/* 글 한 줄을 담보와 금액으로. 모양이 다르면 적힌 글 그대로 둔다 */
const rows=t=>{let h='';const o=[];for(let l of String(t||'').split(/[\n;；]/)){l=l.trim();if(!l)continue;const m=/^\[(.+)\]$/.exec(l);if(m){h=m[1];continue}let p='';l=l.replace(/^\d+[.)]\s*/,'').replace(/\s*\((\d+)쪽\)\s*$/,(_,n)=>{p=n;return ''});const a=/^(.{2,90}?)\s*[·:：=]?\s*((?:[\d,]+(?:\.\d+)?\s*(?:억|천만|백만|만|천)?\s*)+원)$/.exec(l);o.push(a?{h,n:a[1].replace(/[·:：=\s]+$/,''),v:a[2].replace(/\s+/g,' '),p}:{h,n:l,v:'',p})}return o};
/* 같은 계약의 가장 최근 보장분석. 회사가 같고 상품 이름이나 계약일이 맞을 때만, 둘 이상 맞으면 쓰지 않는다 */
const from=(id,x)=>{for(const h of hist(id)){const L=h.snapshot.contracts.filter(c=>String(c.coverage||'').trim()&&co(c.insurer||c.company)&&co(c.insurer||c.company)===co(x.co)),n=L.filter(c=>x.pr&&flat(c.product)===flat(x.pr)),s=L.filter(c=>x.s&&String(c.start||'').slice(0,10)===String(x.s).slice(0,10)),b=n.filter(c=>s.includes(c)),a=b.length?b:n.length?n:s;if(a.length===1)return {r:rows(a[0].coverage),d:h.d}}
 return String(x.sum||'').trim()?{r:rows(x.sum),d:''}:{r:[],d:''}};
const src=q=>q.d?`${kd(q.d)} 보장분석 자료에서 읽었어요.`:'계약에 적어 둔 내용이에요. 자료 날짜는 적혀 있지 않아요.';
const li=(r,s='')=>`<li><span>${esc(r.n)}${s?`<small>${esc(s)}</small>`:''}</span><b${r.v?'':' class="q"'}>${r.v?esc(r.v):'금액 없음'}</b></li>`;
const group=(a,k)=>{const m=new Map;for(const r of a){const h=k(r);m.has(h)||m.set(h,[]);m.get(h).push(r)}return [...m]};
/* 여러 보험을 한 번에: 무엇을 위한 보장인지로 묶는다. 조건이 서로 달라 금액을 더하지 않는다 */
const KD=[['암',/암|종양|항암/],['뇌',/뇌/],['심장',/심장|심근|심혈|허혈/],['치매·간병',/치매|간병|요양/],['수술',/수술/],['입원·통원',/입원|통원|일당/],['실손 병원비',/실손|실비|의료비/],['골절·화상·다침',/골절|화상|상해|재해|깁스/],['사망',/사망/],['후유장해',/장해/],['치아',/치아|임플란트|크라운|보철/],['운전·배상',/운전|교통|벌금|배상|합의|대물|대인|자동차/]],kind=r=>(KD.find(k=>k[1].test(r.n))||KD.find(k=>k[1].test(r.h))||['그 밖의 보장'])[0];
const all=id=>{const a=g(id).ins.map((x,i)=>({x,i})).filter(q=>alive(q.x)),y=[],no=[],D=new Set;for(const {x,i} of a){const q=from(id,x);if(!q.r.length){no.push([x,i]);continue}D.add(q.d);for(const r of q.r)y.push({...r,s:[x.co,x.pr||x.k].filter(Boolean).join(' ')})}
 const G=group(y,kind).sort((p,q)=>{const n=k=>{const i=KD.findIndex(z=>z[0]===k);return i<0?99:i};return n(p[0])-n(q[0])}),ds=[...D].filter(Boolean).sort();
 return `<div class="kvb">${y.length?`<p class="mt">${ds.length?ds.map(kd).join(', ')+' 보장분석 자료':''}${ds.length&&D.has('')?'와 ':''}${D.has('')?'계약에 적어 둔 내용':''}이에요. 보험마다 조건이 달라 금액은 더하지 않았어요.</p>${G.map(([k,v])=>`<section><h3>${esc(k)} <small>${v.length}개</small></h3><ul>${v.map(r=>li(r,r.s)).join('')}</ul></section>`).join('')}`:'<p class="z0">저장된 보장내역이 아직 없습니다.</p>'}${no.length?`<section class="kvn"><h3>보장내역이 없는 보험 <small>${no.length}건</small></h3><p>${no.map(([x])=>esc([x.co,x.pr||x.k].filter(Boolean).join(' '))).join('<br>')}</p><button data-a="eng:bulk.${id}">보장분석 PDF 넣기</button></section>`:''}</div>`};
/* 목록 한 줄 아래에 보이는 짧은 말 */
const line=(id,x)=>{const r=from(id,x).r,v=r.filter(q=>q.v);return r.length?`${esc((v[0]||r[0]).n)}${v[0]?' '+esc(v[0].v):''}${r.length>1?` 외 ${r.length-1}개`:''}`:'저장된 보장내역 없음'};
const won=n=>Number(n).toLocaleString('ko-KR')+'원';
/* 한 창에 가입 정보와 보장을 함께: 왼쪽은 무슨 보험인지, 오른쪽은 무엇을 받는지. 휴대폰은 보장이 먼저 */
Object.assign(X,{cvd(a){const [id,i]=a.split('.'),x=g(id).ins[+i];if(!x)return;const q=from(id,x),I=[['보험사',x.co],['보험 종류',x.k],['가입한 날',x.s&&kd(x.s)],['보험료',+x.fee>0?(x.k==='자동차보험'?'연 ':'월 ')+won(x.fee):''],['납입 기간',x.py],['보장 끝나는 날',x.ed&&kd(x.ed)],['지금 상태',x.st]];
 win(x.pr||x.k,`${C[id].n}님 가입보험`,`<div class="kv2"><section class="kvi"><h3>가입 정보</h3><dl>${I.map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1]||'적지 않음')}</dd>`).join('')}</dl><button data-a="cuid:${id}.${i}">약관, 메모, 고치기 ›</button></section><section class="kvb"><h3>보장내역${q.r.length?` <small>${q.r.length}개</small>`:''}</h3>${q.r.length?`<p class="mt">${src(q)}</p>${group(q.r,r=>r.h).map(([h,v])=>`${h?`<h4>${esc(h)}</h4>`:''}<ul>${v.map(r=>li(r)).join('')}</ul>`).join('')}`:'<p class="aw">저장된 보장내역이 아직 없습니다.</p><p class="mt">보장분석 PDF를 넣으시면 담보와 가입금액이 여기에 나옵니다.</p>'}</section></div><div class="ac"><button data-a="claimfrom:${id}.${i}">이 계약으로 청구</button>${q.r.length?'<button class="go" data-a="shut">닫기</button>':`<button class="go" data-a="eng:bulk.${id}">보장분석 PDF 넣기</button>`}</div>`)},
 cva(id){view.cva=id;X.dro(id+'.보험')},kvl(){view.cva=null;render()}});
/* 저장된 보장내역이 하나라도 있는지 */const has=id=>g(id).ins.some(x=>from(id,x).r.length);
return {all,line,has,n:id=>(hist(id)||[]).length}};
