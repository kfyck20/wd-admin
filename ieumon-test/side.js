/* 곁에 있는 온이: 어느 화면에서든 한 줄 적으면 기록·할 일·다음 연락·메모 가운데 맞는 자리를 먼저 제안하고, 한 번 눌러 남긴다.
   새 저장소는 없다. 고객 것은 상담기록(S.logs)에, 고객이 없는 것은 지점장실 메모(S.memo)에 들어간다. */
let BASE=null;const SIDE=({$,esc,S,C,who,toast,refresh,X,EG,hide,two,jobs,waits})=>{
const KD=['상담기록','할 일','다음 연락','메모'],pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,at=n=>{const d=BASE?new Date(BASE):new Date;d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d},WD='일월화수목금토',kd=s=>{const d=new Date(s+'T12:00');return `${d.getMonth()+1}월 ${d.getDate()}일(${WD[d.getDay()]})`};
/* 날짜 말. 찾은 말과 날짜를 함께 돌려준다 */
const DATE=[
 [/(\d{4})[-.](\d{1,2})[-.](\d{1,2})/,m=>new Date(+m[1],m[2]-1,+m[3],12)],
 [/(다다음|다음|이번)\s*주\s*([월화수목금토일])요일/,m=>{const n=at(0),w=(n.getDay()+6)%7,t='월화수목금토일'.indexOf(m[2]);return at(t-w+{이번:0,다음:7,다다음:14}[m[1]])}],
 [/다음\s*달\s*(\d{1,2})일/,m=>{const n=at(0);return new Date(n.getFullYear(),n.getMonth()+1,+m[1],12)}],
 [/(\d{1,2})월\s*(\d{1,2})일/,(m,past)=>{const n=at(0),d=new Date(n.getFullYear(),m[1]-1,+m[2],12);if(d<n&&!past&&n-d>864e5*30)d.setFullYear(d.getFullYear()+1);return d}],
 [/(\d{1,3})일\s*(뒤|후)/,m=>at(+m[1])],[/(\d)주일?\s*(뒤|후)/,m=>at(7*m[1])],[/(일주일|한\s*주)\s*(뒤|후)/,()=>at(7)],[/(한\s*달)\s*(뒤|후)/,()=>{const d=at(0);d.setMonth(d.getMonth()+1);return d}],
 [/다음\s*주/,()=>at(7)],[/글피/,()=>at(3)],[/모레/,()=>at(2)],[/내일/,()=>at(1)],[/오늘/,()=>at(0)],
 [/([월화수목금토일])요일/,m=>at((WD.indexOf(m[1])-at(0).getDay()+7)%7||7)],
 [/(?<![\d월]\s?)(\d{1,2})일(?!\s*(뒤|후|전|간|동안|치|분|째|차))/,(m,past,todo)=>{if(!todo)return NaN;const n=at(0),d=new Date(n.getFullYear(),n.getMonth(),+m[1],12);if(d<n)d.setMonth(d.getMonth()+1);return d}]];
const PAST=/(했|였|었|았|셨|렸|왔|갔|됐|냈|함|됨|드림|보냄|받음|심|완료)(고|음|다|어요|습니다|지만|는데|으며|네요|답니다)?\s*$/,TODO=/(해야|기로\s|기로$|하기\s*$|할\s*것|할\s*일|예정|드릴\s*것|보낼\s*것|드리기|보내기|챙기기|잊지|까지\s)/,CALL=/(연락|전화|통화|문자|카톡|안부|방문|만나|미팅|약속|뵙)/;
const ASK=/(\?|？)\s*$|(열어|찾아|보여|알려)\s*(줘|주세요|줄래)?\s*$|(어디(야|지|에)?|있(어|나|지)|뭐야|얼마야|인가요|나요)\s*$/,OPEN=/(작성|쓰|열|만들|해)\s*(하)?자\s*$|(열기|보기)\s*$/,KEEP=/[,.\s]*(이\s*내용\s*|이거\s*|이렇게\s*|라고\s*)?((상담)?(기록|일지|메모|수첩)에?\s*)?(저장|기록|메모)해(\s*(줘|주세요|둬|놔))?\s*[.!]?$|[,\s]*(이라고|라고)?\s*(적어|남겨)\s*(줘|주세요|둬|놔|두세요)\s*[.!]?$/,ILL=/(진단|수술|입원|투약|복용|병력|고혈압|당뇨|종양|치료\s*(중|받))/;
const day=t=>{const past=PAST.test(t)&&!TODO.test(t);for(const [r,f] of DATE){const m=r.exec(t);if(!m)continue;const d=f(m,past,TODO.test(t));if(!isNaN(d))return [iso(d),m[0]]}return null};
/* 한 말을 지난 일과 앞으로 할 일로 나눈다. 두 번 적지 않게 한 기록에 함께 담는다 */
const cutUp=t=>t.split(/\n+|(?<=[가-힣)])[.!]\s+|(?<=(?:했|였|었|았|셨|렸|왔|갔|됐)(?:고|으며|는데|지만|음|습니다|어요))[,\s]+|(?<=(?:함|됨|완료|드림|보냄|받음)),\s*/).map(s=>s.trim().replace(/[.,]$/,'')).filter(Boolean);
/* ‘저장해’는 시키신 말이라 기록에서 뺀다. 남는 말이 없으면 그대로 둔다 */
const bare=t=>{t=t.trim();const b=t.replace(KEEP,'').trim();return b.length>3?b:t};
const read=(t0,cur)=>{const t=bare(t0);const P=cutUp(t),td=iso(at(0)),f=[],b=[];let nd='';
 for(const s of P){const d=day(s),past=PAST.test(s)&&!TODO.test(s);if(d&&d[0]>td||TODO.test(s)||d&&d[0]===td&&!past){f.push(d?s.replace(d[1],'').replace(/^\s*(에는|에|까지|쯤|날)(?=\s)/,'').replace(/\s{2,}/g,' ').trim()||s:s);if(d&&d[0]>=td&&!nd)nd=d[0]}else b.push(s)}
 const nm=Object.keys(C).filter(k=>C[k].n&&t.includes(C[k].n)).sort((a,b)=>C[b].n.length-C[a].n.length)[0],w=nm||cur||null,me=/^메모/.test(t);
 const fx=f.map(s=>{if(nm)s=s.replace(new RegExp(C[nm].n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*(고객)?님?(께|에게|한테)?\\s*'),'')||s;return s.replace(/기로\s*(함|했음|했어요|했습니다|했다|하심|하셨음|하셨어요)$/,'기')});
 return {w,k:me||!w?3:b.length||!f.length?0:CALL.test(f.join(' '))&&nd?2:1,nx:fx.join(', '),nd,ask:!KEEP.test(t0)&&(ASK.test(t)||t.length<26&&OPEN.test(t)&&!day(t))}};
/* 앞으로 할 일을 말한 대목에서만 시간을 읽는다. 지난 일의 시간은 약속이 아니다 */
const tmA=t=>{for(const s of cutUp(bare(t))){if(PAST.test(s)&&!TODO.test(s))continue;const x=HUB.rule?.tmOf(s);if(x)return x}return ''};
const ph=()=>innerWidth<=820;let on=0,tuck=0,txt='',P={},touch={},saved=null,busy=0,warn=0,all=0;
const logs=id=>S().logs[id]??=[],open=id=>logs(id).filter(l=>l[4]?.nx&&!l[4].ok).slice(0,3),name=id=>esc(C[id].n)+'님',today=()=>{const d=at(0);return `${d.getMonth()+1}/${d.getDate()}`};
const box=document.createElement('div');box.id='side';document.body.append(box);
const calc=()=>{const a=read(txt,who());P={...a,...touch};if(P.w&&!C[P.w])P.w=null;if(!P.w)P.k=3;if(P.k===3)P.on=null;if(P.on&&!open(P.w).includes(P.on))P.on=null;if(P.k===1||P.k===2)P.nx=a.nx||bare(txt);if(P.k===0&&!a.nx&&!touch.nd)P.nx='';return P};
const chips=(a,k,cur)=>a.map(([v,t])=>`<button data-s="${k}:${v}" aria-pressed="${String(v)===String(cur)}">${t}</button>`).join('');
/* 남기기 전에 어디에, 누구 것으로, 무엇이 들어가는지 그대로 보여 준다 */
/* 이미 있는 기록과 의뢰에서만 읽는다: 지난 일과 약속, 오늘 마감, 확인하실 회신, 기다리는 회신, 진행 중 */
const pop=()=>{if(!document.body.classList.contains('engo'))return false;try{const d=[...document.querySelectorAll('iframe')].find(f=>f.offsetParent)?.contentDocument;return !!d?.querySelector('dialog[open],.modal-overlay.open,.modal.open')}catch{return false}};
const care=()=>{const td=iso(at(0)),a=[];for(const k of Object.keys(C))for(const l of S().logs[k]||[]){const m=l[4];if(!m?.nx||m.ok)continue;const c=CALL.test(m.nx),r=m.nd&&(m.nd<td||c&&m.nd===td)?0:m.nd===td?1:4;a.push([r,m.nd||'9',r===0?(m.nd<td?'지남':'오늘 약속'):r===1?'오늘':m.nd?kd(m.nd):'날짜 미정',m.nx,`cufo:${k}`,k])}
 for(const q of S().rq)if(C[q.who]&&q.st===2)a.push([2,'8','확인하실 회신',`${q.co} ${q.job}`,`cust:${q.who}:설계`,q.who]);
 for(const [t,s,w,tab] of jobs())a.push([/^오늘/.test(s)?0:4,'8',/^오늘/.test(s)?s:'하실 일',t,`cust:${w}:${tab}`]);for(const t of waits())a.push([3,'8','회신 대기',t,'mvrq:']);
 return a.sort((x,y)=>x[0]-y[0]||x[1].localeCompare(y[1]))};
const list=()=>{const a=care();if(!a.length)return '<p class="sm">지금 챙기실 일이 없습니다.</p>';const n=all?a.length:3;return `<div class="sl"><small>챙기실 일 ${a.length}건</small>${a.slice(0,n).map(x=>`<button data-s="go:${x[4]}"><i class="${x[0]<2?'h':''}">${x[2]}</i><span>${x[5]?name(x[5])+' ':''}${esc(x[3])}</span></button>`).join('')}${a.length>n?`<button class="tx" data-s="all:">모두 보기</button>`:''}</div>`};
const long=()=>txt.length>600||(txt.match(/(^|\n)[^\n]{0,20}\d{1,2}:\d{2}/g)||[]).length>2;
const plan=()=>{const p=calc();if(!txt.trim())return `${list()}<p class="sm">${who()?`지금 보시는 <b>${name(who())}</b> 것으로 준비해 둡니다.`:'고객 이름을 함께 적으시면 그 고객 것으로 남깁니다.'} 휴대폰에서는 자판의 마이크로 말씀하셔도 됩니다.</p><div class="sa"><button data-s="call:">통화 글 넣기 <small>플라우드, 클로바노트</small></button></div>`;
 if(long())return `<p class="sm">통화 글처럼 긴 글입니다. 말한 사람과 약속을 나누어 정리해 드립니다.</p><div class="sa"><button class="go" data-s="call:">통화 글로 정리하기</button></div>`;
 if(p.ask&&touch.k==null)return `<p class="sm">찾으시는 말씀 같습니다.</p><div class="sa"><button data-s="k:${who()?0:3}">적어 두기</button><button class="go" data-s="ask:">온이에게 묻기</button></div>`;
 const ks=Object.keys(C),few=ks.length<=4?ks:[...new Set([p.w,who()].filter(Boolean))],o=p.w&&p.k<3?open(p.w):[],need=p.k===2&&!p.nd;
 return `<div class="sr"><span>누구</span><div class="scx">${chips([...few.map(k=>[k,name(k)]),['','고객 없음']],'w',p.w||'')}${ks.length>4?`<select data-sel aria-label="다른 고객 고르기"><option value="">다른 고객</option>${ks.filter(k=>!few.includes(k)).map(k=>`<option value="${k}">${name(k)}</option>`).join('')}</select>`:''}</div></div>
 <div class="sr"><span>어디에</span><div class="scx">${chips(KD.map((t,i)=>[i,t]).filter(([i])=>p.w||i===3),'k',p.k)}</div></div>
 ${o.length?`<div class="sr"><span>이어서</span><div class="scx">${chips([['','새 기록'],...o.map((l,i)=>[i,esc(l[4].nx.length>16?l[4].nx.slice(0,16)+'…':l[4].nx)])],'on',p.on?o.indexOf(p.on):'')}</div></div>`:''}
 ${p.k<3&&(p.nx||p.k)?`<div class="sr"><span>날짜</span><div class="scx">${chips([[iso(at(0)),'오늘'],[iso(at(1)),'내일'],[iso(at(7)),'일주일 뒤']],'nd',p.nd)}<input type="date" data-nd value="${p.nd||''}" aria-label="예정일"></div></div>`:''}
 <div class="sp"><small>이렇게 남깁니다</small>${p.k===3?`<b>지점장실 메모</b><p>${esc(NOFULL.clean(bare(txt)))}</p>`:`<b>${name(p.w)} ${p.on?`‘${esc(p.on[4].nx)}’ 일에 이어서`:KD[p.k]}</b><p>${esc(NOFULL.clean(bare(txt)))}</p>${p.nx?`<p>다음 할 일: ${esc(p.nx)}${p.nd?`, ${kd(p.nd)}${tmA(txt)&&!p.on?' '+tmA(txt):''}`:', 날짜 미정'}</p>`:''}`}</div>
 ${p.k<3&&ILL.test(txt)?`<p class="sm">병력은 동의를 받은 뒤 <button class="tx" data-s="ill:">건강 이력</button>에 따로 적습니다.</p>`:''}
 <p class="se" role="alert">${need?'언제 연락하실지 날짜를 골라 주세요.':warn?'오늘 같은 내용이 이미 있습니다. 한 번 더 누르시면 새로 남깁니다.':''}</p>
 <div class="sa"><button data-s="ask:">이 말로 찾기</button><button class="go" data-s="save:"${need?' disabled':''}>남기기</button></div>`};
const face='<img src="img/oni.webp" alt="">',pen='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1zM14 7l3 3"/></svg>';
/* 온이가 이미 그려진 화면에서는 얼굴을 또 내지 않는다 */
const mark=()=>document.body.classList.contains('engo')||!two()?face:pen;
const draw=()=>{if(!on){box.className=(ph()?'ph1':tuck?'tk':'')+($('#sheet').hidden&&!pop()?'':' up');box.innerHTML=tuck&&!ph()?`<button class="sop" data-s="tuck:" aria-label="온이 다시 꺼내기">온이</button>`:ph()?`<button class="sop" data-s="open:" aria-expanded="false" aria-label="온이에게 적기. 위아래로 옮길 수 있습니다">${mark()}</button>`:`<button class="sop" data-s="open:" aria-expanded="false">${mark()}<span>${mark()===face?'적기':'온이'}</span></button><button class="sfo" data-s="tuck:" aria-label="온이를 옆으로 접어 두기">›</button>`;return}
 box.className='on'+($('#sheet').hidden&&!pop()?'':' up');box.innerHTML=`<section role="dialog" aria-label="온이에게 적어 두기"><header>${face}<b>온이가 받아 적습니다</b><button data-s="fold:" aria-label="접기">접기</button></header>${saved?`<div class="sok"><p><b>${saved.t}</b></p><p>${saved.p}</p><div class="sa"><button data-s="undo:">되돌리기</button><button data-s="fix:">고치기</button><button data-s="see:">남긴 곳 보기</button><button class="go" data-s="more:">${saved.l?'여기에 이어 적기':'더 적기'}</button></div></div>`:`<textarea id="sidt" rows="3" placeholder="예: 오늘 통화했고 다음 주 화요일에 다시 전화하기로 했음" aria-label="온이에게 적어 둘 말">${esc(txt)}</textarea><div id="sidp">${plan()}</div>`}</section>`};
/* 휴대폰에서는 단추를 가리지 않게 오른쪽 끝에 작게 붙이고, 위아래로 끌어 옮긴다 */
let dy=0,g0=null,moved=0;const set=()=>box.style.setProperty('--dy',dy+'px');
box.addEventListener('pointerdown',e=>{if(on||!ph()||!e.target.closest('.sop'))return;g0=[e.clientY,dy];moved=0;e.target.closest('.sop').setPointerCapture?.(e.pointerId)});
box.addEventListener('pointermove',e=>{if(!g0)return;const d=e.clientY-g0[0];if(Math.abs(d)>6)moved=1;if(moved){dy=Math.max(0,Math.min(innerHeight-220,g0[1]-d));set()}});
for(const t of ['pointerup','pointercancel'])box.addEventListener(t,()=>{g0=null});
addEventListener('resize',()=>{if(!on)draw()});
const re=()=>{const e=$('#sidp');if(e)e.innerHTML=plan();else draw()};
/* 원본 화면이 열려 있으면 그쪽에서 적은 것을 먼저 받아 온 뒤에 보태고, 다시 건네준다 */
const put=f=>{const o=document.body.classList.contains('engo');if(o)EG.take();const r=f();if(o)EG.fresh();else refresh();return r};
function save(){if(busy)return;const p=calc(),t=NOFULL.clean(bare(txt));if(!t)return;if(p.k===2&&!p.nd)return;
 if(p.k<3&&!p.on&&!warn&&logs(p.w).some(l=>l[3]===t&&l[2]===today())){warn=1;return re()}
 busy=1;let ok=0,undo,l=null,nx=p.k<3?NOFULL.clean(p.nx||''):'';
 try{put(()=>{const s=S();
  if(p.k===3){const was=s.memo||'',v=(was?was.replace(/\n+$/,'')+'\n':'')+`${today()} ${t.replace(/^메모\s*[:：]?\s*/,'')}`;s.memo=v;undo=()=>{if(s.memo===v)s.memo=was;else return 0;return 1};ok=S().memo===v}
  else if(p.on){l=p.on;const m=l[4],was=[l[3],m.nx,m.nd,m.st],old=m.nx,ch=nx&&nx!==old;l[3]=`${l[3]?l[3]+'\n':''}${today()} ${t}${ch?`\n(다음 할 일을 바꿈. 전에는: ${old})`:''}`;if(ch)m.nx=nx;if(p.nd&&nx)m.nd=p.nd;const v=l[3];undo=()=>{if(l[3]!==v)return 0;[l[3],m.nx,m.nd,m.st]=was;return 1};ok=logs(p.w).includes(l)&&l[3].includes(t)}
  else{const k=/청구|보험금/.test(t)?'청구문의':/자동차/.test(t)?'자동차보험':/(자료|안내서|요약).*(보|드|전달)/.test(t)?'자료전달':'기타';l=['고객님',k,today(),t,{k,st:nx?'진행 중':'완료',nx,nd:nx?p.nd:'',nt:nx&&p.nd?tmA(t):''}];logs(p.w).unshift(l);undo=()=>{const a=logs(p.w),i=a.indexOf(l);if(i<0)return 0;a.splice(i,1);return 1};ok=logs(p.w)[0]===l}})}
 catch{ok=0}finally{busy=0}
 if(!ok){const e=box.querySelector('.se');if(e)e.textContent='남기지 못했습니다. 적으신 말은 그대로 두었습니다. 다시 눌러 주세요.';return}
 saved={t:p.k===3?'지점장실 메모에 남겼습니다.':`${name(p.w)} ${p.on?'하던 일에 이어 남겼습니다.':'상담기록에 남겼습니다.'}`,p:nx?`후속관리에도 들어갔습니다: ${esc(l[4].nx)}, ${l[4].nd?kd(l[4].nd):'날짜 미정'}`:p.k===3?esc(t):'같은 고객의 다른 화면에서도 보입니다.',w:p.w,k:p.k,l,undo};saved.was=[txt,{w:p.w,k:p.k,...(p.on?{on:p.on}:{}),...(touch.nd?{nd:touch.nd}:{})}];txt='';touch={};warn=0;draw();box.querySelector('.go')?.focus({preventScroll:true})}
const A={open(){on=1;tuck=0;draw();$('#sidt')?.focus({preventScroll:true})},fold(){on=0;all=0;saved=null;draw();box.querySelector(".sop")?.focus({preventScroll:true})},tuck(){tuck=!tuck;on=0;draw()},
 w(v){touch.w=v||null;delete touch.on;if(v&&touch.k===3)delete touch.k;warn=0;re()},k(v){touch.k=+v;if(+v===3)delete touch.on;warn=0;re()},nd(v){touch.nd=v;re()},on(v){touch.on=v===''?null:open(P.w)[+v];if(touch.on&&P.k===3)delete touch.k;re()},
 ask(){const q=txt.trim();txt='';touch={};on=0;draw();HUB.say?.(q)||X.hask(q)},ill(){const w=P.w;on=0;draw();leave();X.cuhe(w)},save,
 undo(){const r=saved&&put(saved.undo);if(!r)return toast('그 뒤에 내용이 바뀌어 되돌리지 못했습니다.');saved=null;draw();toast('되돌렸습니다.')},
 fix(){const v=saved;if(!put(v.undo))return toast('그 뒤에 내용이 바뀌었습니다. 남긴 곳에서 고쳐 주세요.');saved=null;[txt,touch]=v.was;draw();$('#sidt')?.focus({preventScroll:true})},
 call(){const t=txt,w=who();txt='';touch={};on=0;draw();leave();X.htx(w);const e=$('#tx');if(e&&t.trim()){e.value=t;X.htg()}},
 go(a){on=0;all=0;draw();leave();const i=a.indexOf(':');X[a.slice(0,i)](a.slice(i+1))},all(){all=1;re()},
 see(){const v=saved;saved=null;on=0;draw();leave();if(v.k===3)X.memo();else if(v.l?.[4]?.nx)X.cufo(v.w);else X.cust(v.w+':기록')},
 more(){const v=saved;saved=null;if(v.l)touch={w:v.w,...(v.l[4]?.nx?{on:v.l,k:0}:{})};draw();$('#sidt')?.focus({preventScroll:true})}};
const leave=()=>{if(document.body.classList.contains('engo'))EG.X.engx()};
box.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;if(moved){moved=0;return}e.stopPropagation();const i=b.dataset.s.indexOf(':');A[b.dataset.s.slice(0,i)]?.(b.dataset.s.slice(i+1))});
box.addEventListener('input',e=>{const t=e.target;if(t.id==='sidt'){txt=t.value;warn=0;if(!txt.trim())touch={};re()}});
box.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-sel]')&&t.value)A.w(t.value);if(t.matches('[data-nd]'))A.nd(t.value)});
/* Enter는 바로 남기지 않는다. Ctrl+Enter로만 남긴다 */
addEventListener('keydown',e=>{if(!on)return;if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();A.fold()}else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&e.target.id==='sidt'&&!e.isComposing)save()},true);
/* 휴대폰 자판이 올라오면 그만큼 위로 */
const vv=window.visualViewport;vv?.addEventListener('resize',()=>box.style.setProperty('--kb',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px'));
/* 원본 화면 안에서 창이 열려도 비킨다 */
setInterval(()=>{if(!on&&!box.hidden&&document.body.classList.contains('engo'))box.classList.toggle('up',pop())},600);
const seen=()=>{const h=hide();if(box.hidden!==h){box.hidden=h;if(h){on=0;saved=null;draw()}}box.classList.toggle('up',!$('#sheet').hidden||pop());if(!on&&!tuck&&!h){const f=mark()===face?1:0;if(box.dataset.f!==String(f)){box.dataset.f=f;draw()}}};
new MutationObserver(seen).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(seen).observe($('#app'),{childList:true});new MutationObserver(seen).observe($('#sheet'),{attributes:true,attributeFilter:['hidden']});
draw();seen();
return {read,put,care,when(t,b){BASE=b;try{return day(t)}finally{BASE=null}},draft:()=>txt.trim()?txt:'',dest(){const p=calc();return p.k===3?'지점장실 메모로':C[p.w].n+'님 상담기록으로'},open(){A.open()},
 /* 퇴근할 때 한 번에 저장: 날짜를 아직 안 고르신 다음 연락은 할 일로 남긴다 */
 keep(){const p=calc();if(p.k===2&&!p.nd)touch.k=1;warn=1;save();const ok=!!saved&&!txt.trim();if(ok){saved=null;on=0;draw()}return ok},reset(){txt='';touch={};saved=null;on=0;warn=0;draw();seen()}}};
