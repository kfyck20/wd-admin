/* 수술 소식(대표님 "이대로 만들어 TEST에 올리기", 2026-12-31): 한 줄 적으면 가입보험에서 예상 보험금을 찾고 고객님께 보낼 글을 준비한다.
   - 이미 있는 가입보험, 보장분석 기록과 약관 칸(yk.js)만 읽는다. 외부 AI, 새 저장, 자동 발송은 없다
   - 금액은 약관 쪽수를 확인해 둔 상품(YCO)의 기본 수술비만 말한다. 나머지는 비우고 까닭을 적는다
   - 사진은 이 화면에서 보기만 한다. 읽거나 저장하거나 보내지 않는다 */
(window.IEROOM=window.IEROOM||{}).op=({$,esc,C,view,X,get,render,toast,copy})=>{
let keep='';const M=new Map,real=()=>!!window.IELINK,ph=()=>innerWidth<=820,flat=s=>String(s||'').replace(/\s/g,'');
/* [찾는 말, 보이는 이름, 갈래(병, 다침, 고르기), 약관에서 빠지기 쉬운 것] */
const SG=[[/담낭|쓸개|담석/,'담낭(쓸개) 수술','병'],[/맹장|충수/,'맹장(충수) 수술','병'],[/백내장/,'백내장 수술','병',1],[/탈장/,'탈장 수술','병'],[/용종|폴립/,'용종 떼는 수술','병',1],[/자궁근종|근종/,'자궁근종 수술','병'],[/치질|치핵|치루/,'치질 수술','병',1],[/하지\s*정맥류|정맥류/,'하지정맥류 수술','병',1],[/편도/,'편도 수술','병'],[/전립선/,'전립선 수술','병'],[/스텐트|심장|관상동맥/,'심장 수술','병',1],[/제왕절개|출산|분만/,'제왕절개 수술','병',1],[/임플란트|발치|사랑니|치아|잇몸/,'치과 수술','병',1],[/라식|라섹|시력\s*교정|쌍꺼풀|성형/,'시력 교정이나 성형 수술','병',1],
 [/골절|부러/,'골절 수술','다침'],[/십자\s*인대|인대/,'인대 수술',''],[/연골|무릎/,'무릎 수술',''],[/회전근개|어깨/,'어깨 수술',''],[/디스크|척추|허리|목\s*수술/,'척추 수술',''],[/갑상선|갑상샘/,'갑상선 수술',''],[/유방/,'유방 수술',''],[/뇌/,'뇌 수술','']];
const read=t=>{const h=SG.find(x=>x[0].test(t)),op=/수술|시술|절제|제거|떼(어|낸|신|는)/.test(t),adm=/입원/.test(t),ca=/암(?![호석])/.test(t),hurt=/다치|다쳐|사고|넘어|골절|부러/.test(t);
 return {op:op||!adm&&!!h,adm,ok:op||adm||!!h,n:h?.[1]||(ca?'암 수술':''),k:ca?'암':hurt?'다침':h?.[2]||'',soft:!!h?.[3]||/시술|레이저|주사|내시경/.test(t)}};
/* 약관을 확인해 둔 상품: 회사, 상품 이름, 판 번호가 모두 맞을 때만 */
const BOOK=[['s',/삼성화재/,/THEFIT4180.*2610\.1/i],['m',/메리츠/,/통합간편건강보험.*2607/],['k',/KB|케이비/i,/5\.10\.10Young플러스건강보험.*26\.07/i]];
const book=p=>BOOK.find(b=>b[1].test(p.co)&&b[2].test(flat(p.pr)))?.[0];
const won=n=>n>=10000&&n%10000===0?(n/10000).toLocaleString('ko-KR')+'만 원':n.toLocaleString('ko-KR')+'원';
const amt=(a,b)=>Math.round(+a.replace(/,/g,'')*({억원:1e8,억:1e8,천만원:1e7,백만원:1e6,만원:1e4,원:1}[flat(b)]));
/* 보장 글 한 줄에서 이름과 가입금액. 모르는 모양은 금액 없이 이름만 */
const lines=s=>String(s||'').split(/[\n;；]/).map(v=>v.trim()).filter(v=>v&&!/^\[.*\]$/.test(v)).map(v=>{v=v.replace(/^\d+[.)]\s*/,'').replace(/\s*\(\d+쪽\)\s*$/,'');const m=/^(.{2,70}?)\s*[·:：=\s]\s*([\d,]+(?:\.\d+)?)\s*(억\s*원?|천만\s*원|백만\s*원|만\s*원|원)$/.exec(v);return m?{n:m[1].replace(/[·:：=\s]+$/,''),v:amt(m[2],m[3])}:{n:v.slice(0,70),v:null}});
const c7=(co,pr,s,cv)=>({co,pr,s,cv}),ago=m=>{const d=new Date;d.setMonth(d.getMonth()-m);return d.toISOString().slice(0,10)};
/* 연습 화면의 별하님만 쓰는 가상 계약 7건 */
const DEMO=()=>[c7(YCO.s[0],YCO.s[1],ago(2),'질병 입원·통원 수술비Ⅱ · 50만원\n질병 1~8종 수술비 · 100만원'),c7(YCO.k[0],YCO.k[1],ago(2),'질병수술비 · 30만원'),c7(YCO.m[0],YCO.m[1],ago(3),'질병수술비 · 30만원'),c7('가상 A손해보험','가상 실손의료보험','2021-03-02','실손의료비 · 5,000만원'),c7('가상 B생명','가상 종신보험','2019-07-10','일반사망 · 5,000만원'),c7('가상 C손해보험','가상 운전자보험','2024-05-02','교통사고 처리지원금 · 1억원'),c7('가상 D손해보험','가상 치아보험','2025-10-01','임플란트 · 100만원')];
/* 가입보험: 가장 최근 보장분석을 먼저 쓰고, 거기에 없는 등록 계약을 더한다 */
const pol=id=>{const {CUX,hist}=get();if(!real()&&id==='b')return {a:DEMO(),d:''};const h=hist(id)[0],A=(h?.snapshot.contracts||[]).map(c=>({co:c.insurer||c.company||'',pr:c.product||'',s:c.start||'',cv:c.coverage||''})),co=s=>flat(s).replace(/(보험|화재|손해|해상|생명|주식회사|\(주\))/g,'').slice(0,3);
 let out=0;for(const i of CUX.g(id).ins){const at=A.findIndex(a=>co(a.co)===co(i.co)&&(flat(a.pr)===flat(i.pr)||a.s&&String(a.s).slice(0,10)===String(i.s||'').slice(0,10)));if(/실효|해지|만기/.test((i.st||'')+(i.os||''))){out++;if(at>=0)A.splice(at,1);continue}if(at>=0)continue;A.push({co:i.co||'',pr:i.pr||'',s:i.s||'',cv:i.sum||''})}
 return {a:A,d:h?.d||'',out}};
const calc=(id,o)=>{const {a,d,out}=pol(id),yes=[],no=[];let rest=0,blank=0;const y1=ago(12);
 for(const p of a){const L=lines(p.cv),nm=p.co||'보험사 확인 필요',sil=/실손|실비/.test(p.pr+p.cv);let hit=0;const N=(t,w)=>{hit=1;no.push([nm,t,w,p.pr])};
  if(sil)N('실손 병원비','영수증이 나오면 계산해요');
  for(const c of L){const n=flat(c.n).replace(/\((비?갱신형?|갱신)\)/g,''),v=c.v?'가입금액 '+won(c.v)+'. ':'';if(/실손|실비/.test(n))continue;
   const S=/수술/.test(n),kind=/암|종양/.test(n)?'암':/상해|재해|골절|화상|교통/.test(n)?'다침':/질병|질환/.test(n)?'병':'';
   if(S&&o.op){if(kind==='암'&&!/암제외/.test(n)?o.k!=='암':kind==='다침'?o.k!=='다침':kind==='병'&&o.k==='다침')continue;
    const b=/^(질병|상해)(입원·통원|입원통원)?수술비?(Ⅱ|II)?$/.test(n)&&book(p),e=b&&YK[6][b].t.find(t=>flat(t[0]).startsWith(b==='s'?(o.k==='다침'?'상해입원':'질병입원'):(o.k==='다침'?'상해수술비':'질병수술비'))),day=/^\d{4}-\d\d-\d\d/.test(p.s);
    if(/제외/.test(n)){N(c.n,v+'빠지는 병이 있어 약관을 봐야 해요');continue}
    if(/\d종|종수술/.test(n)){N(c.n,'몇 종인지 수술 이름을 보고 정해요');continue}
    if(e&&c.v&&!o.soft&&!(b==='m'&&o.k!=='다침'&&!day)){const half=b==='m'&&o.k!=='다침'&&p.s.slice(0,10)>y1;hit=1;yes.push({co:nm,t:c.n,v:half?c.v/2:c.v,w:half?`가입한 지 1년이 안 되어 ${won(c.v)}의 절반`:`수술 한 번에 ${won(c.v)}`,b,e,pr:p.pr})}
    else N(c.n,v+(o.soft?'이 수술이 약관에서 빠지는지 봐야 해요':'약관을 확인하면 말할 수 있어요'))}
   else if(!S&&/입원/.test(n)&&/일당|입원비|입원급여/.test(n)&&(kind!=='다침'||o.k==='다침')&&(kind!=='병'||o.k!=='다침')&&(kind!=='암'||o.k==='암'))N(c.n,v+'며칠 입원하는지 알면 계산해요');
   else if(!S&&/진단/.test(n)&&(o.k==='암'&&kind==='암'||o.n==='골절 수술'&&/골절/.test(n)))N(c.n,v+'이미 받으셨는지 확인해야 해요')}
  if(!hit){if(!L.length&&!/자동차|화재보험|여행|운전자/.test(p.pr)){blank++;no.push([nm,p.pr||'상품명 확인 필요','보장 내용이 아직 없어요. 보장분석을 넣으면 찾아요',p.pr])}else rest++}}
 return {yes,no,rest,blank,n:a.length,d,out,sum:yes.reduce((s,x)=>s+x.v,0)}};
/* 보낼 글. 보험수첩으로 사진을 받는 일은 아직 연습 화면에서만 되므로, 로그인 화면에서는 카톡으로 받는다고 적는다 */
const payP=r=>r.sum?`지금 확인된 예상 보험금은 ${won(r.sum)}이에요.${r.no.length?' 나머지는 서류를 보고 알려 드릴게요.':''} 실제 금액은 보험사 심사로 정해집니다.`:'';
const text=(id,o)=>[`${C[id].n}님, ${o.op?'수술':'입원'} 소식 듣고 걱정되셨지요. 보험은 제가 챙겨 드릴게요.`,
 '■ 병원에서 물어봐 주세요\n'+[o.op?'수술 이름이 정확히 무엇인가요?':'',"병명 코드가 무엇인가요?",'며칠 입원하나요?'].filter(Boolean).map(x=>'· '+x).join('\n'),
 '■ 퇴원하실 때 떼어 오세요\n'+['진단서 (병명 코드가 적힌 것)',o.op?'수술확인서':'','입퇴원확인서','진료비 영수증과 세부내역서',o.k==='다침'?'초진기록지 (다친 내용이 적힌 것)':''].filter(Boolean).map(x=>'· '+x).join('\n'),
 '■ 청구는 이렇게 하세요\n'+(real()?'서류 사진을 저에게 카톡으로 보내 주세요. 빠진 것이 없는지 보고 청구를 도와드릴게요.':'보험수첩을 열고 “보험금 청구”에 서류 사진을 올려 주세요.')].join('\n\n');
const S=id=>{if(!M.has(id))M.set(id,{t:'',st:1,pic:[],k:null,pay:1,m:null,ed:0});return M.get(id)};
const what=s=>{const o=read(s.t);if(s.k)o.k=s.k;return o};
const msg=(id,s,o,r)=>{if(s.m===null)s.m=text(id,o);const p=payP(r);return s.m+(s.pay&&p?'\n\n'+p:'')};
const oni='<img src="img/oni.webp" alt="">',back=(a,t)=>`<button class="opb" data-a="${a}">‹ ${t}</button>`;
const ask=(id,s)=>`<div class="op op1">${back('opx','고객 화면')}<div class="opo">${window.IEROOM.oday?.act?.("listen")||oni}<h3>무슨 일이 있으세요?</h3><p>수술이나 입원 소식을 한 줄만 적어 주세요.</p></div>
 <textarea id="opt" rows="3" maxlength="300" aria-label="${esc(C[id].n)}님 소식" placeholder="예) 담낭 수술하신대요">${esc(s.t)}</textarea>
 <label class="opf"><input type="file" id="opfile" accept="image/*" multiple><span>자료 사진 ${s.pic.length?s.pic.length+'장':'붙이기'}</span><small>${s.pic.length?'더 넣기':'선택'}</small></label>
 ${s.pic.length?`<div class="opp">${s.pic.map((u,i)=>`<figure><img src="${u}" alt="붙인 사진 ${i+1}"><button data-a="opd:${i}" aria-label="사진 ${i+1} 빼기">×</button></figure>`).join('')}</div>`:''}<p class="opn">사진은 보시면서 적으시라고 띄워만 둡니다. 온이가 읽거나 저장하지 않아요.</p>
 <div class="opg"><button class="go" data-a="opr">온이에게 맡기기</button></div></div>`;
const KS=[['병','병으로'],['다침','다쳐서'],['암','암으로']];
const res=(id,s)=>{const o=what(s),r=calc(id,o),pick=`<div class="opk" role="group" aria-label="무엇 때문인가요">${KS.map(([k,t])=>`<button data-a="opk:${k}" aria-pressed="${o.k===k}">${t}</button>`).join('')}</div>`,nm=o.op?o.n||'수술':'입원';
 const head=`<div class="opt">${back(s.st===3&&ph()?'ops:2':'ops:1',s.st===3&&ph()?'예상 보험금':'다시 적기')}<p class="opm">${esc(s.t)}${s.pic.length?`<span>사진 ${s.pic.length}장</span>`:''}</p></div>`;
 if(!o.k)return `<div class="op">${head}<section class="zs"><div class="zw">${oni}<div><b>한 가지만 골라 주세요</b><p>${esc(nm)}, 무엇 때문에 하시나요? 받을 수 있는 보험이 달라져요.</p></div></div>${pick}</section></div>`;
 const lost=!!window.IEHUB?.lost?.('wd_partners_contracts')||!!window.IEHUB?.lost?.('wd_partners_coverage_history'),say=lost?['가입보험을 다 읽지 못했어요','새로고침한 뒤 다시 확인해 주세요. 지금 보이는 금액은 빠진 것이 있을 수 있어요.']:!r.n?['등록된 가입보험이 없어요','보장분석 PDF를 넣으면 찾아 드릴게요. 보낼 글은 먼저 쓰실 수 있어요.']:['준비했어요. 글을 보시고 보내 주세요',`${esc(nm)}, 가입보험 ${r.n}건을 찾아봤어요.${r.d?` ${+r.d.slice(5,7)}월 ${+r.d.slice(8)}일 보장분석 기준이에요.`:''}`];
 const pay=`<section class="zc opa"><h3>예상 보험금</h3><p class="opsm"><b>${r.sum?won(r.sum):'아직 말할 수 없어요'}</b><span>${r.sum?`지금 약관으로 확인된 ${r.yes.length}건`:r.n?'약관이나 서류를 확인한 뒤에 말씀드릴 수 있어요':''}</span></p>
 ${r.yes.map((x,i)=>`<div class="opr"><div><b>${esc(x.co)}</b> <em>${esc(x.t)}</em><p>${x.w}</p></div><div class="opv"><b>${won(x.v)}</b><button data-a="opy:${i}" aria-label="${esc(x.co)} 약관 ${x.e[2]}쪽 보기">약관 ${x.e[2]}쪽 ›</button></div></div>`).join('')}
 ${r.no.length?`<h4>아직 금액을 말할 수 없는 ${r.no.length}가지</h4>${r.no.map(x=>`<div class="opr n"><div><b>${esc(x[0])}</b> <em>${esc(x[1])}</em><p>${esc(x[2])}</p></div></div>`).join('')}`:''}
 <p class="opz">${r.n?`${r.rest?`나머지 ${r.rest}건에서는 이번 일과 맞는 보장을 찾지 못했어요. `:''}${r.out?`유지 중이 아닌 ${r.out}건은 뺐어요. `:''}`:''}<button data-a="dro:${id}.보험">가입보험 보기 ›</button>${r.blank||!r.n?`<button data-a="${real()?'eng:bulk.'+id:'pcnav:anal'}">보장분석 넣기 ›</button>`:''}</p><div class="opg opx"><button class="go" data-a="ops:3">고객님께 보낼 글 보기</button></div></section>`;
 const T=msg(id,s,o,r),show=esc(T).replace(/^■ (.*)$/gm,'<b>$1</b>'),p=payP(r);
 const kt=`<section class="zc opl"><h3>고객님께 보낼 글 <button data-a="ope">${s.ed?'다 고쳤어요':'고치기'}</button></h3>${s.ed?`<textarea id="opmsg" rows="16" maxlength="3000" aria-label="보낼 글">${esc(s.m)}</textarea>`:`<div class="opq">${show}</div>`}
 ${p?`<label class="opc"><input type="checkbox" id="oppay"${s.pay?' checked':''}><span>예상 보험금도 함께 넣기</span></label>`:''}
 <p class="opn c">보내는 것은 직접 하세요. <button data-a="${/^[bs]$/.test(id)?'eng:claim':'eng:claim.'+id}">보험금 청구 열기 ›</button></p><div class="opg"><button class="go" data-a="opc">${ph()&&navigator.share?'글 복사하고 카톡 고르기':'카톡에 붙일 글 복사하기'}</button></div></section>`;
 return `<div class="op opw" data-s="${s.st}">${head}<section class="zs"><div class="zw">${oni}<div><b>${say[0]}</b><p>${say[1]}</p></div>${pick}</div></section><div class="op2">${pay}${kt}</div></div>`};
const draw=top=>{render();if(top){const b=$('.body');if(b)b.scrollTop=0}},cur=()=>view.op&&C[view.op]?S(view.op):null;
/* 여는 길: 고객 화면의 줄, 온이 창. 온이 창에서 오면 적은 말을 그대로 받는다 */
Object.assign(X,{op(a){const i=String(a).indexOf('|'),id=i<0?a:a.slice(0,i),t=i<0?'':a.slice(i+1);if(!C[id])return;if(document.body.classList.contains('engo'))X.engx();X.dro?.(id+'.');const s=S(id);view.op=id;if(t){Object.assign(s,{t:t.slice(0,300),k:null,m:null,ed:0});s.st=read(s.t).ok?2:1}draw(1);if(s.st===1&&!ph())$('#opt')?.focus({preventScroll:true})},
 opw(){keep='';HUB.nav.ask('어느 고객님 소식인가요?','',k=>'opn:'+k)},opn(id){const q=keep;keep='';document.querySelector('#sheet:not([hidden])')&&X.shut();X.op(id+'|'+q)},opx(){view.op=null;draw(1)},ops(n){const s=cur();if(!s)return;s.st=+n;draw(1)},opk(k){const s=cur();if(!s)return;s.k=k;s.m=null;s.ed=0;draw()},
 opr(){const s=cur();if(!s)return;s.t=NOFULL.clean($('#opt')?.value||s.t).trim();if(!s.t){toast('수술이나 입원 소식을 한 줄 적어 주세요.');return $('#opt')?.focus()}if(!read(s.t).ok){toast('어떤 수술인지, 입원인지 함께 적어 주세요.');return $('#opt')?.focus()}s.k=null;s.m=null;s.ed=0;s.st=2;draw(1)},
 opd(i){const s=cur();if(!s)return;s.t=$('#opt')?.value??s.t;URL.revokeObjectURL(s.pic.splice(+i,1)[0]);draw()},ope(){const s=cur();if(!s)return;s.ed=s.ed?0:1;draw();if(s.ed)$('#opmsg')?.focus({preventScroll:true})},
 async opc(){const s=cur();if(!s)return;const id=view.op,o=what(s),t=NOFULL.clean(msg(id,s,o,calc(id,o)));if(ph()&&navigator.share){try{navigator.clipboard?.writeText(t).catch(()=>{});await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}copy(t)},
 opy(i){const s=cur();if(!s)return;const x=calc(view.op,what(s)).yes[+i],y=x&&YK[6][x.b],b=x&&YCO[x.b];if(!x)return;get().sheet(`<h2>${esc(b[0])} 약관 ${x.e[2]}쪽</h2><p>${esc(b[1])}<br><small>${esc(b[2])}, ${esc(b[3])}</small></p><p><b>${esc(x.e[0])}</b> (${esc(x.e[1])})</p>${[['보장 시작과 감액',y.w],['지급 한도',y.h],['빠지는 것',y.x]].filter(z=>z[1]).map(z=>`<p><small>${z[0]}</small><br>${esc(z[1])}</p>`).join('')}<p><small>책자 아래쪽 번호예요. 고객님이 가입하신 약관이 먼저입니다.</small></p><div class="ac"><button class="go" data-a="shut">닫기</button></div>`)}});
document.addEventListener('input',e=>{const s=cur();if(!s||e.isComposing)return;if(e.target.id==='opt')s.t=e.target.value;if(e.target.id==='opmsg')s.m=e.target.value});
document.addEventListener('compositionend',e=>{const s=cur();if(!s)return;if(e.target.id==='opt')s.t=e.target.value;if(e.target.id==='opmsg')s.m=e.target.value});
document.addEventListener('change',e=>{const s=cur();if(!s)return;if(e.target.id==='oppay'){s.pay=e.target.checked?1:0;draw()}if(e.target.id==='opfile'){for(const f of [...e.target.files].slice(0,10-s.pic.length))if(/^image\//.test(f.type))s.pic.push(URL.createObjectURL(f));draw()}});
window.IEROOM.opv={page:id=>{const s=S(id);return s.st===1?ask(id,s):res(id,s)},is:t=>read(t).ok&&/수술|입원/.test(t)&&!/(했|받았|끝났|마쳤)(음|어요|습니다|다|고)?\s*$/.test(String(t).trim()),
 row:id=>`<button class="opi" data-a="${id?'op:'+id:'opw'}">${oni}<span><b>수술이나 입원 소식이 있으세요?</b><small>한 줄만 적으면 예상 보험금과 보낼 글을 준비해요</small></span><em>소식 적기</em></button>`,
 /* 온이에게 하신 말: 묻는 말이나 부탁은 원래 길로 보내고, 소식만 받는다. 같은 이름이 둘이거나 이름이 없으면 고객부터 고른다 */
 hear(q){q=String(q||'').trim();if(!this.is(q)||!/(신대요?|한대요?|다네요?|신다고|한다고|예정|앞두|잡혔|잡으셨|하게\s*되|해야\s*(한|된|하신)|하신다|수술|입원)[가-힣]{0,6}[.!~ ]*$/.test(q)||/(\?|얼마|서류|청구|약관|특약|수술비|입원비|일당|종류|방법|기록|줘|주세요|까요?|나요)/.test(q))return false;
  const A=Object.keys(C).filter(k=>C[k].n&&q.includes(C[k].n)),L=Math.max(0,...A.map(k=>C[k].n.length)),B=A.filter(k=>C[k].n.length===L),on=view.dr&&C[view.who]&&$('.r-cust')?view.who:null,id=B.length===1?B[0]:B.includes(on)||!B.length?on:null;
  if(id){X.op(id+'|'+q);return true}keep=q;HUB.nav.ask('어느 고객님 소식인가요?','',k=>'opn:'+k);return true},
 clear(){keep='';for(const s of M.values())s.pic.forEach(u=>URL.revokeObjectURL(u));M.clear();view.op=null}};
};
