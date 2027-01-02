/* 이달의 소식과 보험료 비교(대표님, 2027-01-02 "이 모양으로 만들기"). 자료실 게시판에서 연다. room/lib.js가 부르면 글을 내주고, 누르는 일은 여기서 받는다.
   이 저장소는 공개라 보험사 소식지와 메가 자료의 내용은 여기 넣지 않는다. 파일로 넣으면 로그인한 분의 기록 칸(KEEP news)에만 남는다.
   대표님이 "맞아요"를 누르신 것만 설계사 화면에 보인다. 고객과 함께 보기에서는 열리지 않는다(tog.js의 목록에 없음) */
(()=>{'use strict';
const I='img/pi/',K='news',HEAD='month-news',SX=6e5;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const G={new:['새로 나왔어요','20'],chg:['조건이 바뀌었어요','22'],end:['','07'],nxt:['','05']};
const CD=[['age','나이'],['sex','성별'],['cv','보장'],['amt','금액'],['pay','납입'],['rn','갱신']];
const fc=()=>document.body.classList.contains('role-fc'),demo=()=>!window.IELINK||!!window.IELINK.qa,keep=()=>HUB.t.KEEP;
const day=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date()),now=()=>day().slice(0,7),mo=m=>+m.slice(5),name=m=>`${+m.slice(0,4)}년 ${mo(m)}월`,last=m=>new Date(Date.UTC(+m.slice(0,4),mo(m),0)).getUTCDate(),nx=m=>mo(m)%12+1,past=m=>m<now();
/* 연습 화면의 보기. 보험사도 내용도 모두 지어낸 것이다 */
const DEMO=()=>({[now()]:{n:[['new','가상생명','무지개 종신보험','사망보험금이 해마다 커짐'],['new','가상손보','운전자보험에 변호사 지원','변호사를 직접 연결'],['chg','가상손보','간병인 쓰면 하루','15만','20만'],['chg','보기화재','수술비 3종','300만','100만'],['end','보기생명','어깨·무릎·디스크 보험','판매 끝'],['nxt','보기화재','간편 실손','보험료 오름']].map(([g,co,t,r,w],i)=>({id:'v'+i,g,co,t,r,...(w?{w}:{}),ref:'가상 예시',ok:i%2?0:1})),
 c:[{id:'c0',t:'종신보험',c:{age:'40세',sex:'남자',cv:'보장이 그대로',amt:'1억',pay:'20년 납입',rn:'갱신 없음'},rows:[{co:'가상생명',p:251000,x:'20년 뒤 101%'},{co:'보기생명',p:268000,x:'20년 뒤 99%'}],ref:'가상 예시',ok:1},{id:'c1',t:'종신보험',c:{age:'40세',sex:'남자',amt:'1억',pay:'10년 납입',rn:'갱신 없음'},rows:[{co:'가상생명',p:731000,c:{cv:'보장이 그대로'}},{co:'가상생명',p:986000,c:{cv:'보장이 점점 커짐'}}],ref:'가상 예시',ok:1}]}});
const all=()=>{const v=keep().get(K);return v&&!Array.isArray(v)&&v.m&&Object.keys(v.m).length?v.m:demo()?DEMO():{}};
const put=(m,k)=>{const a=k??keep().get(K)?.ask,v={m,...(a?{ask:a}:{})};keep().set(K,v);const r=keep().get(K);if(!r?.m||Object.keys(r.m).length!==Object.keys(m).length||JSON.stringify(r.m)!==JSON.stringify(NOFULL.deep(m)))return false;window.IEHUB?.push?.();return true};
/* 온이의 부탁(대표님, 2027-01-02 "매달 1일 ~5일 온이가 보내달라고 해줘"): 메가넷 자료는 대표님만 받으실 수 있어 온이가 부탁만 한다.
   대표님 로그인에서 매달 1일~5일에만. 그달 자료를 넣었거나 "드라이브에 넣었어요"를 누르시면 멈춘다 */
const mine=()=>!fc()&&!demo()&&!!window.IEMYON?.mine?.()&&+day().slice(8)<6&&!all()[now()];
const need=()=>mine()&&keep().get(K)?.ask!==now()?{m:mo(now()),t:`${mo(now())}월 메가넷 자료를 드라이브에 넣어 주세요`,s:'지난달과 달라진 것만 골라 드릴게요'}:null;
const ask=()=>{const q=need();if(!q)return mine()?`<div class="mn-q ok"><p>${mo(now())}월 자료를 드라이브에 넣으셨다고 적어 두었어요.</p><button data-mn="w">아직 안 넣었어요</button></div>`:'';
 return `<div class="mn-q"><p><b>${q.t}</b>메가넷에서 내려받아 드라이브의 이음온 폴더에 넣으시면 돼요.</p><a href="https://drive.google.com/" target="_blank" rel="noopener">드라이브 열기</a><button class="go" data-mn="k">넣었어요</button></div>`};
/* 여섯 조건이 모두 적혀 있고 모두 같을 때만 견준다. 하나라도 다르거나 비어 있으면 순서도 막대도 그리지 않는다 */
const cond=g=>{const R=g.rows.map(r=>({...g.c,...r.c})),dif=[],no=[];for(const [k,n] of CD){const s=new Set(R.map(r=>r[k]||''));if(s.has(''))no.push(n);else if(s.size>1)dif.push(n)}return {R,dif,no,same:!dif.length&&!no.length&&g.rows.length>1}};
/* 파일 살펴보기: 정해 둔 칸만 받고 나머지는 버린다. 주민번호, 전화번호 모양이 있으면 통째로 넣지 않는다 */
const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const take=(x)=>{if(x?.ieumon!==HEAD||!/^20\d\d-(0[1-9]|1[0-2])$/.test(x.m||'')||!Array.isArray(x.n))return null;if(/\d{6}\s*-\s*[1-4]\d{6}|01[016789][- ]?\d{3,4}[- ]?\d{4}/.test(JSON.stringify(x)))return {bad:1};
 const n=x.n.slice(0,120).map(r=>({g:G[r?.g]?r.g:'',co:str(r?.co,20),t:str(r?.t,60),r:str(r?.r,40),w:str(r?.w,20),ref:str(r?.ref,90)})).filter(r=>r.g&&r.co&&r.t&&r.r).map((r,i)=>{if(!r.w)delete r.w;return {id:'n'+i,...r,ok:0}});
 const cc=c=>{const o={};for(const [k] of CD){const v=str(c?.[k],24);if(v)o[k]=v}return o};
 const c=(Array.isArray(x.c)?x.c:[]).slice(0,30).map((g,i)=>({id:'c'+i,t:str(g?.t,40),c:cc(g?.c),rows:(Array.isArray(g?.rows)?g.rows:[]).slice(0,20).map(r=>({co:str(r?.co,20),p:Number.isInteger(r?.p)&&r.p>0&&r.p<1e8?r.p:0,x:str(r?.x,24),...(r?.c?{c:cc(r.c)}:{})})).filter(r=>r.co&&r.p),ref:str(g?.ref,90),ok:0})).filter(g=>g.t&&g.rows.length);
 return n.length||c.length?{m:x.m,n,c}:null};
/* 같은 달을 다시 넣으면, 글이 그대로인 것만 "맞아요"를 이어 둔다 */
const sig=x=>{const {id,ok,...r}=x;return JSON.stringify(r)};
const join=r=>{const v=keep().get(K),m=v&&!Array.isArray(v)&&v.m?{...v.m}:{},o=m[r.m];if(o){const S=new Map([...o.n,...o.c].map(x=>[sig(x),x.ok]));for(const x of [...r.n,...r.c])x.ok=S.get(sig(x))||0}m[r.m]={n:r.n,c:r.c};const k=Object.keys(m).sort().slice(-12);return put(Object.fromEntries(k.map(q=>[q,m[q]])))};
let M='',tab='n',op='',msg='';
const see=l=>fc()?l.filter(x=>x.ok):l,title=(g,m)=>g==='end'?(past(m)?`${mo(m)}월 ${last(m)}일까지였어요`:`${mo(m)}월 ${last(m)}일까지예요`):g==='nxt'?`${nx(m)}월부터 바뀐대요`:G[g][0];
const okB=(x,n='이 내용')=>fc()?'':x.ok?`<button data-mn="u:${x.id}">확인 취소</button>`:`<button class="go" data-mn="y:${x.id}">${n} 맞아요</button>`;
const row=(x,all)=>{const o=op===x.id;return `<li><button class="mn-r" data-mn="o:${x.id}" aria-expanded="${o}"><b>${esc(x.co)}</b><span>${esc(x.t)}${fc()||x.ok||all?'':'<em>확인 전</em>'}</span><strong>${x.w?`<s>${esc(x.w)}</s> → `:''}${esc(x.r)}</strong></button>${o?`<div class="mn-o"><p>자료: ${esc(x.ref||'적혀 있지 않아요')}</p>${okB(x)}</div>`:''}</li>`};
const card=(g,d)=>{const l=see(d.n).filter(x=>x.g===g);if(!l.length)return '';const w=l.filter(x=>!x.ok).length;return `<section class="mn-c ${g}"><h3><img src="${I}${G[g][1]}.webp" width="48" height="48" alt="">${title(g,M)}<small>${l.length}가지${w===l.length?' · 확인 전':''}</small></h3><ul>${l.map(x=>row(x,w===l.length)).join('')}</ul>${!fc()&&w>1?`<button class="mn-a" data-mn="g:${g}">이 칸 ${w}가지 모두 맞아요</button>`:''}</section>`};
const won=n=>n.toLocaleString('ko-KR')+'원';
const comp=g=>{const {R,dif,no,same}=cond(g),mx=Math.max(...g.rows.map(r=>r.p)),rows=same?[...g.rows].sort((a,b)=>a.p-b.p):g.rows;
 const chips=CD.map(([k,n])=>{const s=new Set(R.map(r=>r[k]||''));return s.has('')?`<i class="mn-x">${n} 모름</i>`:s.size>1?`<i class="mn-x">${n} 다름</i>`:`<i>${esc([...s][0])}</i>`}).join(''),df=r=>CD.filter(([,n])=>dif.includes(n)).map(([k])=>({...g.c,...r.c})[k]).join(', ');
 return `<section class="mn-c ${same?'new':'end'}"><h3><img src="${I}${same?'20':'14'}.webp" width="48" height="48" alt="">${same?'조건이 같아요':'조건이 달라요'}<small>${esc(g.t)}${fc()||g.ok?'':' · 확인 전'}</small></h3><div class="mn-k">${chips}</div>${same?'':'<p class="mn-h">나란히 견주면 안 돼요. 금액만 보고 고르지 않아요.</p>'}<ul>${rows.map(r=>`<li class="mn-b"><b>${esc(r.co)}</b>${same?`<u style="--w:${Math.round(r.p/mx*100)}%"></u>`:`<span>${esc(df(r))}</span>`}<strong>${won(r.p)}</strong>${r.x?`<small>${esc(r.x)}</small>`:''}</li>`).join('')}</ul><div class="mn-o"><p>자료: ${esc(g.ref||'적혀 있지 않아요')}</p>${okB(g,'이 표')}</div></section>`};
const page=()=>{const A=all(),k=Object.keys(A).sort().reverse();if(!A[M])M=k[0]||'';const d=A[M],L=d?[...see(d.n)]:[],C=d?see(d.c||[]):[],w=d&&!fc()?[...d.n,...(d.c||[])].filter(x=>!x.ok).length:0;
 const head=`<div class="mn-t"><button data-a="mnq">‹ 자료실</button><img src="img/of_oni.webp" width="74" height="104" alt=""><div><h2>이달의 소식${M?` · ${name(M)}`:''}</h2><p>${d?'지난달과 달라진 것만 골랐어요':'달마다 달라진 것만 모아 드려요'}</p><p class="mn-p">${d&&demo()?'<i>가상 예시</i>':''}${w?`<i class="mn-w">확인 전 ${w}가지</i>`:''}${M&&past(M)?'<i>지난 소식</i>':''}<i class="mn-l">설계사만 봐요</i></p></div></div>`;
 const pick=k.length>1?`<div class="mn-m" role="group" aria-label="달 고르기">${k.map(m=>`<button data-mn="m:${m}" aria-pressed="${m===M}">${name(m)}</button>`).join('')}</div>`:'';
 const tabs=d?`<div class="mn-m" role="group" aria-label="보기 고르기"><button data-mn="t:n" aria-pressed="${tab==='n'}">달라진 것</button><button data-mn="t:c" aria-pressed="${tab==='c'}">보험료 비교</button></div>`:'';
 const body=!d?`<section class="mn-c"><p class="mn-h">${fc()?'지점장님이 확인하신 소식이 아직 없어요.':'아직 넣은 자료가 없어요. 아래에서 이달 자료를 넣어 주세요.'}</p></section>`
  :tab==='n'?(L.length?`<div class="mn-g">${Object.keys(G).map(g=>card(g,d)).join('')}</div>${past(M)?`<p class="mn-h">${name(M)} 자료에 적힌 내용이에요. 그 뒤에 어떻게 됐는지는 새 자료로 확인해 주세요.</p>`:''}`:'<section class="mn-c"><p class="mn-h">지점장님이 확인하신 소식이 아직 없어요.</p></section>')
  :`${C.length?`<div class="mn-g">${C.map(comp).join('')}</div><p class="mn-h">참고용이에요. 실제 보험료는 가입설계서로 확인해 주세요.</p>`:'<section class="mn-c"><p class="mn-h">이달에는 견줄 표가 없어요.</p></section>'}<button class="mn-a" data-a="hcm:fee">고객님이 받으신 견적 비교하기 ›</button>`;
 return `<div class="mnl">${head}${ask()}${tabs}${pick}${body}<p class="mn-s" role="status">${esc(msg)}</p><div class="mn-f">${fc()?'':'<button data-mn="f">이달 자료 넣기</button>'}<button data-a="eng:news">월별 소식지 원본 보기</button></div></div>`};
const box=()=>document.querySelector('#mnr'),draw=()=>{const r=box();if(r)r.innerHTML=page()};
const mark=(f,ok)=>{const A=JSON.parse(JSON.stringify(all())),d=A[M];if(!d)return;for(const x of [...d.n,...(d.c||[])])if(f(x))x.ok=ok;msg=put(A)?'':'저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.'};
const load=()=>{const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{const b=f.files[0];if(!b)return;let r=null;try{if(b.size<SX)r=take(JSON.parse(await b.text()))}catch{}
 if(!r)msg='이달의 소식 파일이 아니에요. 받으신 파일을 다시 골라 주세요.';else if(r.bad)msg='주민번호나 전화번호가 들어 있어 넣지 않았어요.';else if(join(r)){M=r.m;tab='n';op='';msg=`${name(r.m)} 자료를 넣었어요. 읽어 보시고 맞으면 "맞아요"를 눌러 주세요.`}else msg='저장하지 못했어요. 기기에 자리가 부족할 수 있어요.';draw()};f.click()};
const act=a=>{const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=i<0?'':a.slice(i+1);if(k==='f'){if(!fc())load();return}msg='';
 if(k==='k'||k==='w'){const m=keep().get(K)?.m||{};msg=put(m,k==='k'?now():'')?(k==='k'?'고맙습니다. 이제 이달에는 다시 부탁드리지 않을게요.':''):'저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.'}else if(k==='m'){M=v;op=''}else if(k==='t')tab=v==='c'?'c':'n';else if(k==='o')op=op===v?'':v;else if(fc())return;else if(k==='y'||k==='u')mark(x=>x.id===v,k==='y'?1:0);else if(k==='g')mark(x=>x.g===v,1);
 draw();const q=box()?.querySelector(`[data-mn="${CSS.escape(k==='y'?'u:'+v:k==='u'?'y:'+v:a)}"]`);q?.focus({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest?.('#mnr [data-mn]');if(b){e.preventDefault();e.stopPropagation();act(b.dataset.mn)}},true);
window.IENEWS=Object.freeze({page,need,open(t){M='';op='';msg='';tab=t==='c'?'c':'n'},has:()=>{const A=all();return Object.keys(A).some(m=>see([...A[m].n,...(A[m].c||[])]).length)},take,cond})})();
