/* 가입보험 보장내역(대표님 "가입보험 보장내역은 어디가서 보니?", 2026-12-31): 보험 이름을 누르면 담보와 가입금액이 먼저 나온다.
   이미 저장된 것(계약의 주요 보장, 날짜별 보장분석 이력)을 읽기만 한다. 더하거나 짐작하지 않고, 없으면 없다고 한다 */
window.IECOVV=({esc,C,g,X,view,win,render,hist,alive,kd})=>{
const flat=s=>String(s||'').replace(/\s/g,''),co=s=>flat(s).replace(/(보험|화재|손해|해상|생명|주식회사|\(주\))/g,'').slice(0,3);
/* 글 한 줄을 담보와 금액으로. 모양이 다르면 적힌 글 그대로 둔다.
   보장분석을 저장하면 줄바꿈 없이 "**1. 묶음** - 담보 · 금액 (정액 1번) - …"로 이어진 글도 있어, 보여 줄 때만 줄을 나눈다. 저장된 글은 고치지 않는다 */
const lines=t=>{t=String(t||'');if(!/\*\*\s*\d+\s*[.)]/.test(t))return t;return t.replace(/\*\*\s*\d+\s*[.)]\s*([^*]+?)\s*\*\*/g,'\n[$1]\n').replace(/\*\*/g,'').replace(/^\s*\[?\s*주요\s*보장\s*내역\s*\]?\s*(가입금액\s*기준)?/,'').replace(/(^|\s)-\s+(?=\S)/g,'\n')};
const WON='((?:[\\d,]+(?:\\.\\d+)?\\s*(?:억|천만|백만|만|천)?\\s*)+원)',LN1=new RegExp('^(.{2,140}?)\\s*[·:：=]?\\s*'+WON+'$');
const rows=t=>{let h='';const o=[];for(let l of lines(t).split(/[\n;；]/)){l=l.trim();if(!l)continue;const m=/^\[(.+)\]$/.exec(l);if(m){h=m[1];continue}const w=l;let p='',k='';l=l.replace(/^\d+[.)]\s*/,'').replace(/\s*\((\d+)쪽\)\s*$/,(_,n)=>{p=n;return ''}).replace(/\s*\(((?:정액|실손|비례|표준)[^()]*번)\)\s*$/,(_,n)=>{k=n;return ''});const a=LN1.exec(l),n=a?a[1].replace(/[·:：=\s]+$/,''):l;o.push({h,n,v:a?a[2].replace(/\s+/g,' '):'',p,k,w,s:brief(n)})}
 /* 짧은 이름이 겹치면 서로 다른 담보일 수 있어 원래 이름을 그대로 보인다 */
 const c={};for(const r of o)(c[r.s]??=new Set).add(r.n);for(const r of o)if(c[r.s].size>1)r.s=r.n;return o};
/* 이름을 짧게: 가입 방식(간편가입, 유병자, 갱신형)과 같은 이름을 두 번 적은 것만 덜어 낸다. 뜻이 달라지는 괄호는 남긴다 */
function brief(n){let s=String(n),q;if(q=/^기본계약\s*\(/.exec(s)){let d=1,i=q[0].length;for(;i<s.length&&d;i++)d+=s[i]==='('?1:s[i]===')'?-1:0;if(!d)s=s.slice(q[0].length,i-1)+' '+s.slice(i)}
 do{q=s;s=s.replace(/\s*[([]\s*[^()[\]]*(?:간편|유병자|갱신|고지|무해지|저해지|건강체|표준체)[^()[\]]*[)\]]/g,'')}while(q!==s);
 s=s.replace(/(^|\s)(?:비?갱신형|무배당)\s*/g,'$1').replace(/\s+/g,' ').trim();const w=s.split(' ');for(let i=1;i<w.length;i++){const a=flat(w.slice(0,i).join('')),b=flat(w.slice(i).join('')),x=a.replace(/\(.*?\)/g,''),y=b.replace(/\(.*?\)/g,'');if(y.length>2&&x.includes(y)&&!/\(/.test(b)){s=w.slice(0,i).join(' ');break}if(x.length>2&&y===x&&!/\(/.test(a)){s=w.slice(i).join(' ');break}}
 return s.length>1&&(s.match(/\(/g)||[]).length===(s.match(/\)/g)||[]).length?s:String(n)}
/* 같은 계약의 가장 최근 보장분석. 회사가 같고 상품 이름이나 계약일이 맞을 때만, 둘 이상 맞으면 쓰지 않는다 */
const from=(id,x)=>{for(const h of hist(id)){const L=h.snapshot.contracts.filter(c=>String(c.coverage||'').trim()&&co(c.insurer||c.company)&&co(c.insurer||c.company)===co(x.co)),n=L.filter(c=>x.pr&&flat(c.product)===flat(x.pr)),s=L.filter(c=>x.s&&String(c.start||'').slice(0,10)===String(x.s).slice(0,10)),b=n.filter(c=>s.includes(c)),a=b.length?b:n.length?n:s;if(a.length===1)return {r:rows(a[0].coverage),d:h.d,c:a[0]}}
 return String(x.sum||'').trim()?{r:rows(x.sum),d:''}:{r:[],d:''}};
const src=q=>q.d?`${kd(q.d)} 보장분석 자료에서 읽었어요.`:'계약에 적어 둔 내용이에요. 자료 날짜는 적혀 있지 않아요.';
const li=(r,s='')=>{const more=[r.s!==r.n?'원래 이름: '+r.n:'',r.k,r.p?r.p+'쪽':''].filter(Boolean),b=`<span>${esc(r.s)}${s?`<small>${esc(s)}</small>`:''}</span><b${r.v?'':' class="q"'}>${r.v?esc(r.v):'금액 없음'}</b>`;return r.s!==r.n||r.k?`<li class="kd" data-k="${esc(kind(r))}"><details><summary>${b}</summary><p>${more.map(esc).join('<br>')}</p></details></li>`:`<li data-k="${esc(kind(r))}">${b}</li>`};
/* 큰 칸 여섯: 가장 큰 금액의 담보 하나를 대표로. 더하지 않는다 */
const amt=v=>{let n=0,m;const u={억:1e8,천만:1e7,백만:1e6,만:1e4,천:1e3},r=/([\d,]+(?:\.\d+)?)\s*(억|천만|백만|만|천)?/g;while((m=r.exec(v||'')))n+=+m[1].replace(/,/g,'')*(u[m[2]]||1);return n};
const BIG=[['암','암'],['뇌','뇌'],['심장','심장'],['사망','사망'],['수술','수술'],['입원·통원','입원']],big=r=>{const T=BIG.map(([k,n])=>[n,r.filter(x=>kind(x)===k&&(n!=='입원'||!/통원/.test(x.n))).sort((a,b)=>amt(b.v)-amt(a.v))]);return `<div class="kvt" role="group" aria-label="큰 보장">${T.map(([n,a])=>a.length?`<button data-a="cvj:${n}"><small>${n}</small><b>${esc(a[0].v||'금액 없음')}</b><span>${esc(a[0].s)}${a.length>1?` 외 ${a.length-1}개`:''}</span></button>`:`<div class="z"><small>${n}</small><b>없음</b></div>`).join('')}</div>`};
const PART=[['진단',/진단/],['수술',/수술/],['입원·통원',/입원|통원|일당|간병/],['사망·후유장해',/사망|장해/]],part=r=>(PART.find(k=>k[1].test(r.n))||PART.find(k=>k[1].test(r.h))||[r.h||'그 밖의 보장'])[0],pord=k=>{const i=PART.findIndex(p=>p[0]===k);return i<0?9:i};
const folds=(r,open)=>group(r,part).sort((a,b)=>pord(a[0])-pord(b[0])).map(([h,v])=>`<details class="kvf"${open?' open':''}><summary>${esc(h)} <small>${v.length}개</small></summary><ul>${v.map(x=>li(x)).join('')}</ul></details>`).join('');
const group=(a,k)=>{const m=new Map;for(const r of a){const h=k(r);m.has(h)||m.set(h,[]);m.get(h).push(r)}return [...m]};
/* 여러 보험을 한 번에: 무엇을 위한 보장인지로 묶는다. 조건이 서로 달라 금액을 더하지 않는다 */
const KD=[['암',/암|종양|항암/],['뇌',/뇌/],['심장',/심장|심근|심혈|허혈/],['치매·간병',/치매|간병|요양/],['수술',/수술/],['입원·통원',/입원|통원|일당/],['실손 병원비',/실손|실비|의료비/],['골절·화상',/골절|화상|깁스/],['사망',/사망/],['후유장해',/장해/],['치아',/치아|임플란트|크라운|보철/],['운전·배상',/운전|교통|벌금|배상|합의|대물|대인|자동차/],['다침',/상해|재해/]],kind=r=>(KD.find(k=>k[1].test(r.n))||KD.find(k=>k[1].test(r.h))||['그 밖의 보장'])[0];
const all=id=>{const a=g(id).ins.map((x,i)=>({x,i})).filter(q=>alive(q.x)),y=[],no=[],D=new Set;for(const {x,i} of a){const q=from(id,x);if(!q.r.length){no.push([x,i]);continue}D.add(q.d);for(const r of q.r)y.push({...r,s:[x.co,x.pr||x.k].filter(Boolean).join(' ')})}
 const G=group(y,kind).sort((p,q)=>{const n=k=>{const i=KD.findIndex(z=>z[0]===k);return i<0?99:i};return n(p[0])-n(q[0])}),ds=[...D].filter(Boolean).sort();
 return `<div class="kvb">${y.length?`<p class="mt">${ds.length?ds.map(kd).join(', ')+' 보장분석 자료':''}${ds.length&&D.has('')?'와 ':''}${D.has('')?'계약에 적어 둔 내용':''}이에요. 보험마다 조건이 달라 금액은 더하지 않았어요.</p>${G.map(([k,v])=>`<section><h3>${esc(k)} <small>${v.length}개</small></h3><ul>${v.map(r=>li(r,r.s)).join('')}</ul></section>`).join('')}`:'<p class="z0">저장된 보장내역이 아직 없습니다.</p>'}${no.length?`<section class="kvn"><h3>보장내역이 없는 보험 <small>${no.length}건</small></h3><p>${no.map(([x])=>esc([x.co,x.pr||x.k].filter(Boolean).join(' '))).join('<br>')}</p><button data-a="eng:bulk.${id}">보장분석 PDF 넣기</button></section>`:''}</div>`};
/* 목록 한 줄 아래에 보이는 짧은 말 */
const line=(id,x)=>{const r=from(id,x).r,v=r.filter(q=>q.v);return r.length?`${esc((v[0]||r[0]).s)}${v[0]?' '+esc(v[0].v):''}${r.length>1?` 외 ${r.length-1}개`:''}`:'저장된 보장내역 없음'};
const won=n=>Number(n).toLocaleString('ko-KR')+'원';
/* 한 창에 가입 정보와 보장을 함께: 왼쪽은 무슨 보험인지, 오른쪽은 무엇을 받는지. 휴대폰은 보장이 먼저 */
Object.assign(X,{cvd(a){const [id,i]=a.split('.'),x=g(id).ins[+i];if(!x)return;const q=from(id,x),fee=+x.fee>0?(x.k==='자동차보험'?'연 ':'월 ')+won(x.fee):'',py=String(x.py||'').trim(),pc=String(q.c?.pay||'').trim(),yr=/^\d+$/.test(py)?new RegExp('^'+py+'\\s*년').test(pc)?py+'년':py+' (단위 확인 필요)':py,I=[['보험사',x.co],['보험 종류',x.k],['가입한 날',x.s&&kd(x.s)],['납입 기간',yr],['보장 끝나는 날',x.ed&&kd(x.ed)],['지금 상태',x.st]],on=I.filter(r=>r[1]),no=I.filter(r=>!r[1]);if(!fee)no.push(['보험료']);
 win(x.pr||x.k,`${C[id].n}님 가입보험`,`<div class="kvw"><p class="kvu"><b>${esc(x.co||'')}</b>${fee?`<strong>${fee}</strong>`:''}</p><section class="kvb">${q.r.length?`${big(q.r)}<p class="mt">${src(q)} 금액은 더하지 않았어요.</p>${folds(q.r,q.r.length<=8)}`:'<p class="aw">저장된 보장내역이 아직 없습니다.</p><p class="mt">보장분석 PDF를 넣으시면 담보와 가입금액이 여기에 나옵니다.</p>'}</section><details class="kvf kvc"${q.r.length?'':' open'}><summary>계약 정보</summary><dl>${on.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl><div class="kvn2">${no.length?`<button data-a="cuin:${id}.${i}">아직 적지 않은 칸 ${no.length}개 적기</button>`:''}<button data-a="cuid:${id}.${i}">약관, 메모, 고치기 ›</button></div></details></div><div class="ac"><button data-a="claimfrom:${id}.${i}">이 계약으로 청구</button>${q.r.length?'<button class="go" data-a="shut">닫기</button>':`<button class="go" data-a="eng:bulk.${id}">보장분석 PDF 넣기</button>`}</div>`)},
 /* 큰 칸을 누르면 그 담보가 든 묶음을 펴고 거기로 간다 */
 cvj(n){const w=document.querySelector('#sheet .kvb');if(!w)return;const k=BIG.find(b=>b[1]===n)[0];let f=null;for(const e of w.querySelectorAll('.kvf li')){const hit=e.dataset.k===k;e.classList.toggle('hi',hit);if(hit){e.closest('details.kvf').open=true;f??=e}}f?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
 cva(id){view.cva=id;X.dro(id+'.보험')},kvl(){view.cva=null;render()}});
/* 저장된 보장내역이 하나라도 있는지 */const has=id=>g(id).ins.some(x=>from(id,x).r.length);
return {all,line,has,n:id=>(hist(id)||[]).length}};
