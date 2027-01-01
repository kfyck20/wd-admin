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
 return {w,k:me||!w?3:b.length||!f.length?0:CALL.test(f.join(' '))&&nd?2:1,nx:fx.join(', '),nd,ask:!KEEP.test(t0)&&(ASK.test(t)||t.length<30&&!PAST.test(t)&&!/(기로|해야|하기\s*$|예정|보내)/.test(t)&&HUB.wk?.is(t0)||t.length<26&&OPEN.test(t)&&!day(t))}};
/* 앞으로 할 일을 말한 대목에서만 시간을 읽는다. 지난 일의 시간은 약속이 아니다 */
const tmA=t=>{for(const s of cutUp(bare(t))){if(PAST.test(s)&&!TODO.test(s))continue;const x=HUB.rule?.tmOf(s);if(x)return x}return ''};
const ph=()=>innerWidth<=820;let on=0,pn='oni',SELF=null,tuck=0,txt='',tw='총무님',tt='',P={},touch={},saved=null,busy=0,warn=0,all=0;
const logs=id=>S().logs[id]??=[],open=id=>logs(id).filter(l=>l[4]?.nx&&!l[4].ok).slice(0,3),name=id=>esc(C[id].n)+'님',today=()=>{const d=at(0);return `${d.getMonth()+1}/${d.getDate()}`};
const box=document.createElement('div');box.id='side';document.body.append(box);
const calc=()=>{const a=read(txt,who());P={...a,...touch};if(P.w&&!C[P.w])P.w=null;if(!P.w)P.k=3;if(P.k===3)P.on=null;if(P.on&&!open(P.w).includes(P.on))P.on=null;if(P.k===1||P.k===2)P.nx=a.nx||bare(txt);if(P.k===0&&!a.nx&&!touch.nd)P.nx='';return P};
const chips=(a,k,cur)=>a.map(([v,t])=>`<button data-s="${k}:${v}" aria-pressed="${String(v)===String(cur)}">${t}</button>`).join('');
/* 남기기 전에 어디에, 누구 것으로, 무엇이 들어가는지 그대로 보여 준다 */
/* 이미 있는 기록과 의뢰에서만 읽는다: 지난 일과 약속, 오늘 마감, 확인하실 회신, 기다리는 회신, 진행 중 */
const pop=()=>{if(!document.body.classList.contains('engo'))return false;try{const d=[...document.querySelectorAll('iframe')].find(f=>f.offsetParent)?.contentDocument;return !!d?.querySelector('dialog[open],.modal-overlay.open,.modal.open')}catch{return false}};
const LV=()=>window.IELINK?HUB.live0:null,FU=()=>!!window.IELINK?.save?.row;
const care=()=>{if(LV())return LV().care();const td=iso(at(0)),a=[];for(const k of Object.keys(C))for(const l of S().logs[k]||[]){const m=l[4];if(!m?.nx||m.ok)continue;const c=CALL.test(m.nx),r=m.nd&&(m.nd<td||c&&m.nd===td)?0:m.nd===td?1:4;a.push([r,m.nd||'9',r===0?(m.nd<td?'지남':'오늘 약속'):r===1?'오늘':m.nd?kd(m.nd):'날짜 미정',m.nx,`cufo:${k}`,k])}
 for(const q of S().rq)if(C[q.who]&&q.st===2)a.push([2,'8','확인하실 회신',`${q.co} ${q.job}`,`cust:${q.who}:설계`,q.who]);
 for(const [t,s,w,tab] of jobs())a.push([/^오늘/.test(s)?0:4,'8',/^오늘/.test(s)?s:'하실 일',t,`cust:${w}:${tab}`]);for(const t of waits())a.push([3,'8','회신 대기',t,'mvrq:']);
 return a.sort((x,y)=>x[0]-y[0]||x[1].localeCompare(y[1]))};
const list=()=>{const a=care(),o=LV()?.oldB().replace('data-a="rdt:p"','data-s="go:rdt:p"')||'';const lb=LV()?.lackB()||'';if(!a.length)return `<p class="sm">${LV()?LV().noT():'지금 챙기실 일이 없습니다.'}</p>${lb}${o}`;const n=all?a.length:3;return `<div class="sl"><small>${LV()?'오늘 할 일':'챙기실 일'} ${a.length}건</small>${a.slice(0,n).map(x=>`<button data-s="go:${x[4]}"><i class="${x[0]<2?'h':''}">${x[2]}</i><span>${x[5]?name(x[5])+' ':''}${esc(x[3])}</span></button>`).join('')}${a.length>n?`<button class="tx" data-s="all:">모두 보기</button>`:''}${lb}${o}</div>`};
const QS=()=>who()?['이 고객님 정리해 줘','오늘 누구 챙길까?']:['오늘 누구 챙길까?','회신 안 온 거','다가온 만기','오늘 한 일 정리'];
const long=()=>txt.length>600||(txt.match(/(^|\n)[^\n]{0,20}\d{1,2}:\d{2}/g)||[]).length>2;
const plan=()=>{const p=calc();if(!txt.trim())return `<div class="scx sq">${QS().map(q=>`<button data-s="q:${q}">${q}</button>`).join('')}</div><p class="sm">${who()?`지금 보시는 <b>${name(who())}</b> 것으로 준비해 둡니다.`:'고객 이름을 함께 적으시면 그 고객 것으로 남깁니다.'} 자판의 마이크로 말씀하셔도 됩니다.</p>`;
 if(long())return `<p class="sm">통화 글처럼 긴 글입니다. 말한 사람과 약속을 나누어 정리해 드립니다.</p><div class="sa"><button class="go" data-s="call:">통화 글로 정리하기</button></div>`;
 if(p.ask&&touch.k==null)return `<p class="sm">찾으시는 말씀 같습니다.</p><div class="sa"><button data-s="k:${who()?0:3}">적어 두기</button><button class="go" data-s="ask:">온이에게 묻기</button></div>`;
 const ks=Object.keys(C),few=ks.length<=4?ks:[...new Set([p.w,who()].filter(Boolean))],o=p.w&&p.k<3?open(p.w):[],need=p.k===2&&!p.nd;
 return `${p.w&&window.IEROOM?.opv?.is(txt)?`<div class="sa"><button class="go" data-s="op:">예상 보험금과 보낼 글 준비하기</button></div>`:''}<div class="sr"><span>누구</span><div class="scx">${chips([...few.map(k=>[k,name(k)]),['','고객 없음']],'w',p.w||'')}${ks.length>4?`<select data-sel aria-label="다른 고객 고르기"><option value="">다른 고객</option>${ks.filter(k=>!few.includes(k)).map(k=>`<option value="${k}">${name(k)}</option>`).join('')}</select>`:''}</div></div>
 <div class="sr"><span>어디에</span><div class="scx">${chips(KD.map((t,i)=>[i,t]).filter(([i])=>p.w||i===3),'k',p.k)}</div></div>
 ${o.length?`<div class="sr"><span>이어서</span><div class="scx">${chips([['','새 기록'],...o.map((l,i)=>[i,esc(l[4].nx.length>16?l[4].nx.slice(0,16)+'…':l[4].nx)])],'on',p.on?o.indexOf(p.on):'')}</div></div>`:''}
 ${p.k<3&&(p.nx||p.k)?`<div class="sr"><span>날짜</span><div class="scx">${chips([[iso(at(0)),'오늘'],[iso(at(1)),'내일'],[iso(at(7)),'일주일 뒤']],'nd',p.nd)}<input type="date" data-nd value="${p.nd||''}" aria-label="예정일"></div></div>`:''}
 <div class="sp"><small>이렇게 남깁니다</small>${p.k===3?`<b>지점장실 메모</b><p>${esc(NOFULL.clean(bare(txt)))}</p>`:`<b>${name(p.w)} ${p.on?`‘${esc(p.on[4].nx)}’ 일에 이어서`:KD[p.k]}</b><p>${esc(NOFULL.clean(bare(txt)))}</p>${p.nx?`<p>다음 할 일: ${esc(p.nx)}${p.nd?`, ${kd(p.nd)}${tmA(txt)&&!p.on?' '+tmA(txt):''}`:', 날짜 미정'}</p>`:''}`}</div>
 ${p.k<3&&ILL.test(txt)?`<p class="sm">병력은 동의를 받은 뒤 <button class="tx" data-s="ill:">건강 이력</button>에 따로 적습니다.</p>`:''}
 <p class="se" role="alert">${need?'언제 연락하실지 날짜를 골라 주세요.':warn?'오늘 같은 내용이 이미 있습니다. 한 번 더 누르시면 새로 남깁니다.':''}</p>
 <div class="sa"><button data-s="ask:">이 말로 찾기</button><button class="go" data-s="save:"${need?' disabled':''}>남기기</button></div>`};
const face='<img src="img/oni.webp" alt="">',pen='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1zM14 7l3 3"/></svg>';
/* 온이가 이미 그려진 화면에서는 얼굴을 또 내지 않는다 */
/* 세 단추는 어느 화면에서나 오른쪽 아래 같은 자리에 있다: 메모, 토크, 온이(대표님 2026-12-25, 27차) */
const IC={codes:'<circle cx="11" cy="21" r="5"/><path d="M14.700 17.300L26 6M20.500 11.500l4 4M24 8l2.500 2.500"/>',memo:'<path d="M6 5h20v15l-6 7H6zM20 27v-7h6M11 11h10M11 15h7"/>',talk:'<path d="M5 7h22v15H15l-6 5v-5H5zM11 13h10M11 17h6"/>',diary:'<path d="M8 5h16v22H8zM12 5v22M16 11h5M16 15h5"/>',day:'<path d="M6 8h20v18H6zM6 13h20M11 5v5M21 5v5M12 20l3 3 6-6"/>',rec:'<path d="M7 5h18v22H7zM12 11h8M12 16h8M12 21h5"/>',next:'<path d="M16 6a10 10 0 100 20 10 10 0 000-20M16 11v6l4 2"/>',design:'<path d="M5 26h22M8 22l2-6L21 5l5 5-11 11zM18 8l5 5"/>',claim:'<path d="M9 4h14v24l-3.500-2-3.500 2-3.500-2L9 28zM13 11h6M13 16h6"/>',call:'<path d="M8 5l5 1 1 6-3 2a16 16 0 007 7l2-3 6 1 1 5c-1 3-4 3-6 3C12 25 6 18 5 11c0-3 1-5 3-6"/>',find:'<path d="M14 6a8 8 0 100 16 8 8 0 000-16M20 20l7 7"/>'},ic=k=>`<svg viewBox="0 0 32 32" aria-hidden="true">${IC[k]}</svg>`;
/* 온이에게 맡기는 일. 고객님 자리에서는 그 고객님 것으로 이어진다. 모두 이미 있던 화면을 연다 */
/* 온이 창의 큰 단추 그림. 업무센터 온이 단추처럼 색이 있는 입체 그림 */
const IC3IMG=new Set(['rec','call','design','find','diary','claim']),ic3=k=>IC3IMG.has(k)?`<img class="ic3" src="img/ic3_${k}.webp" alt="" width="52" height="52">`:IC3[k];
const IC3={"diary": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gdiarya\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5b8de0\"/><stop offset=\"1\" stop-color=\"#2c4f9e\"/></linearGradient><linearGradient id=\"gdiaryb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e6ecf8\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><rect x=\"11\" y=\"6\" width=\"25\" height=\"34\" rx=\"4\" fill=\"url(#gdiaryb)\" transform=\"translate(3 1)\"/><rect x=\"9\" y=\"5\" width=\"25\" height=\"34\" rx=\"4\" fill=\"url(#gdiarya)\"/><rect x=\"9\" y=\"5\" width=\"6\" height=\"34\" rx=\"3\" fill=\"#1f3769\" opacity=\".55\"/><rect x=\"18\" y=\"12\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#fff\" opacity=\".9\"/><rect x=\"18\" y=\"18\" width=\"9\" height=\"2.4\" rx=\"1.2\" fill=\"#fff\" opacity=\".7\"/><path d=\"M27 5h5v11l-2.5-2-2.5 2z\" fill=\"#f2c14e\"/><rect x=\"11\" y=\"7\" width=\"22\" height=\"3\" rx=\"1.5\" fill=\"#fff\" opacity=\".25\"/></svg>", "day": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gdaya\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5cc49a\"/><stop offset=\"1\" stop-color=\"#2b8a64\"/></linearGradient><linearGradient id=\"gdayb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e9f6ef\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><rect x=\"8\" y=\"7\" width=\"30\" height=\"34\" rx=\"5\" fill=\"url(#gdaya)\"/><rect x=\"11\" y=\"11\" width=\"24\" height=\"27\" rx=\"3\" fill=\"url(#gdayb)\"/><rect x=\"16\" y=\"4\" width=\"14\" height=\"7\" rx=\"3\" fill=\"#1f3769\"/><path d=\"M14.5 18l2.5 2.5 4-4.5M14.5 27l2.5 2.5 4-4.5\" fill=\"none\" stroke=\"#2b8a64\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"23\" y=\"18\" width=\"9\" height=\"2.6\" rx=\"1.3\" fill=\"#b9dccb\"/><rect x=\"23\" y=\"27\" width=\"9\" height=\"2.6\" rx=\"1.3\" fill=\"#b9dccb\"/></svg>", "rec": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"greca\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e8ecf5\"/></linearGradient><linearGradient id=\"grecb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4f74c9\"/><stop offset=\"1\" stop-color=\"#24438f\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><rect x=\"8\" y=\"6\" width=\"26\" height=\"33\" rx=\"4\" fill=\"url(#greca)\" stroke=\"#d4dbea\"/><rect x=\"13\" y=\"12\" width=\"15\" height=\"2.6\" rx=\"1.3\" fill=\"#9fb0d4\"/><rect x=\"13\" y=\"18\" width=\"12\" height=\"2.6\" rx=\"1.3\" fill=\"#c3cde3\"/><rect x=\"13\" y=\"24\" width=\"14\" height=\"2.6\" rx=\"1.3\" fill=\"#c3cde3\"/><path d=\"M26 25h14a3 3 0 013 3v8a3 3 0 01-3 3h-6l-5 4v-4h-3a3 3 0 01-3-3v-8a3 3 0 013-3z\" fill=\"url(#grecb)\"/><circle cx=\"29\" cy=\"32\" r=\"1.4\" fill=\"#fff\"/><circle cx=\"33\" cy=\"32\" r=\"1.4\" fill=\"#fff\"/><circle cx=\"37\" cy=\"32\" r=\"1.4\" fill=\"#fff\"/></svg>", "next": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gnexta\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a7be0\"/><stop offset=\"1\" stop-color=\"#5a49b8\"/></linearGradient><linearGradient id=\"gnextb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#efedf9\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><rect x=\"7\" y=\"9\" width=\"31\" height=\"30\" rx=\"5\" fill=\"url(#gnextb)\" stroke=\"#dcd8f0\"/><path d=\"M7 14a5 5 0 015-5h21a5 5 0 015 5v3H7z\" fill=\"url(#gnexta)\"/><rect x=\"13\" y=\"5\" width=\"3.4\" height=\"8\" rx=\"1.7\" fill=\"#3d3196\"/><rect x=\"29\" y=\"5\" width=\"3.4\" height=\"8\" rx=\"1.7\" fill=\"#3d3196\"/><circle cx=\"31\" cy=\"32\" r=\"8.5\" fill=\"#f2c14e\"/><circle cx=\"31\" cy=\"32\" r=\"6.4\" fill=\"#fff6dd\"/><path d=\"M31 28.5V32l2.6 1.8\" fill=\"none\" stroke=\"#8a5a12\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"21\" width=\"5\" height=\"4\" rx=\"1.2\" fill=\"#cfc8f0\"/><rect x=\"19\" y=\"21\" width=\"5\" height=\"4\" rx=\"1.2\" fill=\"#cfc8f0\"/><rect x=\"12\" y=\"28\" width=\"5\" height=\"4\" rx=\"1.2\" fill=\"#cfc8f0\"/></svg>", "design": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gdesigna\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#eef1f8\"/></linearGradient><linearGradient id=\"gdesignb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f2c14e\"/><stop offset=\"1\" stop-color=\"#d08a1e\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><rect x=\"8\" y=\"7\" width=\"27\" height=\"33\" rx=\"4\" fill=\"url(#gdesigna)\" stroke=\"#d6dcea\"/><rect x=\"15\" y=\"4\" width=\"13\" height=\"6\" rx=\"3\" fill=\"#1f3769\"/><rect x=\"13\" y=\"15\" width=\"16\" height=\"2.6\" rx=\"1.3\" fill=\"#a9b7d6\"/><rect x=\"13\" y=\"21\" width=\"12\" height=\"2.6\" rx=\"1.3\" fill=\"#c7d0e4\"/><rect x=\"13\" y=\"27\" width=\"10\" height=\"2.6\" rx=\"1.3\" fill=\"#c7d0e4\"/><path d=\"M27 37l2-7 11-11 5 5-11 11z\" fill=\"url(#gdesignb)\"/><path d=\"M38 21l5 5\" stroke=\"#8a5a12\" stroke-width=\"1.6\"/><path d=\"M27 37l2-7 5 5z\" fill=\"#3a2a10\"/></svg>", "claim": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gclaima\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#eef1f8\"/></linearGradient><linearGradient id=\"gclaimb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f5cf5e\"/><stop offset=\"1\" stop-color=\"#d7952a\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><path d=\"M10 5h23v34l-3.8-2.4-3.8 2.4-3.8-2.4-3.8 2.4-3.8-2.4L10 39z\" fill=\"url(#gclaima)\" stroke=\"#d6dcea\"/><rect x=\"15\" y=\"12\" width=\"13\" height=\"2.6\" rx=\"1.3\" fill=\"#a9b7d6\"/><rect x=\"15\" y=\"18\" width=\"10\" height=\"2.6\" rx=\"1.3\" fill=\"#c7d0e4\"/><circle cx=\"33\" cy=\"32\" r=\"9\" fill=\"url(#gclaimb)\"/><circle cx=\"33\" cy=\"32\" r=\"6.6\" fill=\"none\" stroke=\"#fff3c9\" stroke-width=\"1.4\"/><path d=\"M29.5 29l1.6 6 1.9-4.5 1.9 4.5 1.6-6M29 31.6h8\" fill=\"none\" stroke=\"#7a4a12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "call": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gcalla\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4fc3d9\"/><stop offset=\"1\" stop-color=\"#1f8aa3\"/></linearGradient><linearGradient id=\"gcallb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e6f6f9\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><rect x=\"6\" y=\"9\" width=\"27\" height=\"22\" rx=\"6\" fill=\"url(#gcallb)\" stroke=\"#cfe9ef\"/><rect x=\"11\" y=\"15\" width=\"15\" height=\"2.6\" rx=\"1.3\" fill=\"#9fd3de\"/><rect x=\"11\" y=\"21\" width=\"11\" height=\"2.6\" rx=\"1.3\" fill=\"#c5e6ed\"/><path d=\"M27 23c2-1 4 0 5 2l1.6 2.6c.6 1-.2 2.3-1.3 2.4-1 .1-1.5.8-1.2 1.7 1 2.6 3 4.6 5.6 5.6.9.3 1.6-.2 1.7-1.2.1-1.1 1.4-1.9 2.4-1.3L43 37c2 1 3 3 2 5-1.5 2.6-4.6 3.3-7.4 2.2C32 42 28 38 25.8 32.4 24.7 29.6 25 25 27 23z\" fill=\"url(#gcalla)\"/></svg>", "find": "<svg class=\"ic3\" viewBox=\"0 0 48 48\" width=\"52\" height=\"52\" aria-hidden=\"true\"><defs><linearGradient id=\"gfinda\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f7cf63\"/><stop offset=\"1\" stop-color=\"#e2a23a\"/></linearGradient><linearGradient id=\"gfindb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7b6be0\"/><stop offset=\"1\" stop-color=\"#4b3bb0\"/></linearGradient></defs><ellipse cx=\"24\" cy=\"44\" rx=\"14\" ry=\"2.6\" fill=\"#16192322\"/><path d=\"M5 13a4 4 0 014-4h9l4 4h16a4 4 0 014 4v18a4 4 0 01-4 4H9a4 4 0 01-4-4z\" fill=\"url(#gfinda)\"/><path d=\"M5 18h37v17a4 4 0 01-4 4H9a4 4 0 01-4-4z\" fill=\"#fbd979\"/><circle cx=\"29\" cy=\"28\" r=\"7.5\" fill=\"#fff\" stroke=\"url(#gfindb)\" stroke-width=\"3.4\"/><path d=\"M34.5 33.5l6 6\" stroke=\"url(#gfindb)\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M25.5 25.5a4 4 0 013-1.5\" stroke=\"#cfe0ff\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></svg>"};
const DO=()=>{if(LV()&&!FU())return LV().oni();const w=who(),n=w?name(w):'';const L8=[['diary','업무일지','오늘 한 일 적기','eng:diary'],['day','챙길 일',`${HUB.wk?HUB.wk.count():care().length}건`,HUB.wk?'wk:':'@day'],['rec','상담기록',n||'상담할 고객',w?'cuwk:'+w:'@pick:cuwk'],['next','다음 약속',n||'상담할 고객',w?'cufo:'+w:'@pick:cufo'],['design','설계 요청',n||'의뢰서 쓰기','eng:design'+(w?'.'+w:'')],['claim','보험금 청구',n||'새 청구 쓰기','eng:claimnew'+(w?'.'+w:'')],['call','통화 글 정리','플라우드·클로바노트','@call'],['find','메뉴 찾기','이름으로 찾기','@find']];const by=k=>L8.find(x=>x[0]===k);return ['rec','design','claim','call','diary','find'].map(by)};
let sub='',oniQuery='',oniResult='';
const todo=()=>sub==='day'?`<div class="sbk"><button class="tx" data-s="sub:">‹ 처음으로</button></div>${list()}`:sub.startsWith('pick:')?`<div class="sbk"><button class="tx" data-s="sub:">‹ 처음으로</button></div><p class="sm">어느 고객님이세요?</p><div class="scx">${Object.keys(C).map(k=>`<button data-s="go:${sub.slice(5)}:${k}">${name(k)}</button>`).join('')}</div>`:`<div class="sdo">${DO().map(x=>`<button data-s="${x[3][0]==='@'?x[3]==='@call'?'call:':'sub:'+x[3].slice(1):'go:'+x[3]}">${ic3(x[0])||ic(x[0])}<b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>`;
const T1=()=>HUB.mv,talkP=()=>{if(LV())return LV().talk();const a=T1().talk()[tw];return `<div class="scx">${T1().FR.map(f=>`<button data-s="tw:${f}" aria-pressed="${f===tw}">${f}</button>`).join('')}</div><div class="stk" id="stk">${a.map(m=>`<p class="${m[0]==='나'?'me':''}"><span>${esc(m[1])}</span><small>${m[2]}</small></p>`).join('')||'<p class="sm">아직 나눈 이야기가 없습니다.</p>'}</div><div class="sin"><input id="sitk" maxlength="200" value="${esc(tt)}" placeholder="${tw}께 적기" aria-label="${tw}께 적을 말"><button class="go" data-s="say:">적기</button></div><div class="sa"><button data-s="go:mvtalk:${tw}">대화방 크게 보기</button></div><p class="sm">이 화면에서는 보내지 않습니다.</p>`};
const memoP=()=>`<div class="ie6-memo-unified"><h2>업무센터 메모</h2><a class="go ie6-memo-link" href="https://admin.wdwave.kr/wd-work-center.html" target="_blank" rel="noopener noreferrer">업무센터 스티커 메모로 이동 →</a></div>`;
const HD={oni:'온이',talk:'토크',memo:'메모'};
const legacyOniP=()=>saved?`<div class="sok"><p><b>${saved.t}</b></p><p>${saved.p}</p><div class="sa"><button data-s="undo:">되돌리기</button><button data-s="fix:">고치기</button><button data-s="see:">남긴 곳 보기</button><button class="go" data-s="more:">${saved.l?'여기에 이어 적기':'더 적기'}</button></div></div>`:`${sub?'':`<div class="shi"><b>${esc(HUB.more?.call()||'대표님')}, 무엇을 도와드릴까요?</b><span>아래에서 고르시거나, 하고 싶은 일을 말씀해 주세요.</span>${HUB.wk?`<button class="tx shc" data-s="go:wk:">챙길 일 ${HUB.wk.count()}건 보기 ›</button>`:''}</div>`}<div id="sdo"${txt.trim()?' hidden':''}>${todo()}</div>${!sub&&LV()&&!FU()?`<p class="sm">지금은 보기만 됩니다. 적는 일은 ${LV().HUBU}에서 해 주세요.</p>`:''}${sub||LV()&&!FU()?'':`<div class="sbt"><div id="sidp">${plan()}</div><label class="slb" for="sidt">말씀으로 맡기기</label><div class="sbi"><textarea id="sidt" rows="2" placeholder="온이에게 말씀해 주세요" aria-label="온이에게 적어 둘 말">${esc(txt)}</textarea>${txt.trim()?'':'<button class="go" data-s="ask:">보내기</button>'}</div></div>`}`;
const tiles6=()=>{const w=who();return [
 ['design','설계 요청','설계 의뢰서',w?'eng:design.'+w:'eng:design'],
 ['next','할 일 확인','지점장실 오늘 할 일','bossTasks:'],
 ['meet','고객 찾기','고객관리','custlist:'],
 ['find','자료 찾기','자료실','room:lib'],
 ['day','일정 확인','보험 일정','eng:home'],
 ['claim','보험금 청구','청구 목록',w?'eng:claim.'+w:'eng:claim.@all']
 ].filter(x=>!w||!['design','claim'].includes(x[0])).map(tile).join('')};
const tile=([i,n,t,a])=>`<button type="button" data-s="go:${a}"><img src="img/ic3_${i}.webp" width="52" height="52" alt=""><b>${n}</b><small>${t}</small></button>`;
/* 보고 계신 고객님이 있으면 그분 일을 먼저 놓는다(대표님 "여기서 열리는거랑 여기서 열리는거랑 달라야지", 2026-12-31) */
const mine=w=>[['doc','보장내역','든 보험 한눈에','cva:'+w],['find','수술 소식','보험금 준비','op:'+w],['claim','보험금 청구','청구 목록','eng:claim.'+w],['msg','상담 기록','지금 쓰기','cron:'+w],['design','설계 요청','의뢰서 쓰기','eng:design.'+w],['meet','가족','대리청구인까지','onig:'+w]].map(tile).join('');
const custTop=w=>{const l=window.IEROOM?.line?.(w)?.a;return `<div class="shi"><b>${name(w)} 화면을 보고 계시네요</b><span>${l?l[0]:'무엇을 도와드릴까요?'}</span>${l?.[2]?`<button class="onn" data-s="go:${esc(l[2].includes(':')?l[2]:l[2]+':')}">${l[1]}</button>`:''}</div>
 <div class="sdo ie6-oni-grid me">${mine(w)}</div><p class="ono">다른 일</p>`};
const oniP=()=>{
 if(saved||txt.trim()||sub==='day'||sub.startsWith('pick:'))return legacyOniP();
 const w=who();
 return `<div class="ie6-oni-scroll">${oniB(w)}</div>
 <div class="ie6-oni-input"><div><input id="ie6-oni-query" maxlength="80" value="${esc(oniQuery)}" placeholder="온이에게 물어보세요" aria-label="온이에게 물어보세요" autocomplete="off"><button type="button" class="go" data-s="onisearch:">보내기</button></div><small>등록 및 전송은 확인 후 진행</small></div>`};
/* 온이 창의 가운데. 한 창(room/rep.js)의 '일 시키기'에서도 같은 것을 쓴다 */
const oniB=(w,one)=>{
 return `${sub==='guide'?`<div class="ie6-oni-guide"><h2>온이의 안내</h2>${HUB.more?.guide()||''}${list()}${waits().length?`<p class="sm">회신 대기: ${waits().map(esc).join(', ')}</p>`:''}</div>`:sub==='rules'?`<div class="ie6-oni-guide"><h2>온이가 하는 일</h2>${HUB.rule.ruleBody()}</div>`:`${w?custTop(w):one?'':`<div class="shi"><b>${esc(HUB.more?.call()||'대표님')}, 무엇을 도와드릴까요?</b><span>아래에서 업무를 선택하거나 하고 싶은 일을 말씀해 주세요.</span></div>`}
 <div class="sdo ie6-oni-grid${w?' sm4':''}">${tiles6()}</div>
 <div class="ie6-oni-more"><button data-s="onisub:guide">온이의 안내</button><button data-s="onisub:rules">온이가 하는 일 보기</button>${HUB.learn?`<button data-s="go:lrn:">학습함${HUB.learn.count()?' '+HUB.learn.count():''}</button>`:''}${HUB.more?'<button data-s="go:rct:">방금 본 것</button>':''}</div>
 ${oniResult?`<div class="ie6-oni-results" aria-live="polite"><p class="ie6-oni-asked">${esc(oniQuery)}</p>${oniResult}</div>`:''}`}`};
const bt=(k,i,t)=>`<button class="sb3 b-${k}" data-s="tab:${k}" aria-expanded="${!!on&&pn===k}" aria-label="${k==='oni'?'온이 열기':t+' 열기'}">${i}<span>${t}</span></button>`;
/* 어느 방에서나 누르는 줄(대표님 "여기서 언제든지 누르고 들어가게", 2026-12-31): PC는 오른쪽에 작은 그림만 늘 떠 있고 이름은 마우스를 올리면 나온다.
   휴대폰은 온이 하나만 두고, 온이를 누르면 맨 위에 같은 것이 이름과 함께 나온다 */
const quick=()=>String(window.IEQUICK||''),own=()=>bt('talk',ic('talk'),'토크')+bt('memo',ic('memo'),'메모')+bt('codes',ic('codes'),'코드·비번');
const dockT=()=>ph()?`<nav class="ie7-dock" aria-label="바로가기">${quick()}${own()}</nav>`:'';
const dockB=()=>`<div class="s3" role="group" aria-label="바로가기와 온이">${ph()?'':`<div class="ie7-q">${quick()}</div><div class="ie7-q o">${own()}</div>`}${bt('oni',face,'온이')}</div>`;
const draw=()=>{const was=$('#side section')?.scrollTop||0;box.className=(ph()?'ph1 ':'')+(on?'on':'')+(on&&pn==='oni'?' ie6-oni-open':'')+(up()?' up':'')+(up()&&!$('#sheet').hidden?' shq':'');box.innerHTML=(on?`<section role="dialog" aria-label="${HD[pn]}" class="p-${pn}"><header>${pn==='oni'?face:ic(pn)}<div class="ie6-side-title"><b>${HD[pn]}</b>${pn==='oni'?'<small>보험 업무비서</small>':''}</div>${pn==='oni'?'<button data-s="onihome:" aria-label="처음으로">처음으로</button>':''}<button data-s="fold:" aria-label="닫기">×</button></header>${pn==='oni'?dockT()+oniP():pn==='talk'?talkP():memoP()}</section>`:'')+dockB();const k=$('#stk');if(k)k.scrollTop=k.scrollHeight;const c=$('#side section');if(c)c.scrollTop=was};
/* 컴퓨터에서는 창이 떠 있어도 세 단추가 그대로 보인다. 좁은 화면에서는 창 아래쪽 단추를 가리지 않게 잠시 비킨다 */
const up=()=>innerWidth<1180&&(!$('#sheet').hidden||pop());
/* 휴대폰에서는 단추를 가리지 않게 오른쪽 끝에 작게 붙이고, 위아래로 끌어 옮긴다 */
let dy=0,g0=null,moved=0;const set=()=>box.style.setProperty('--dy',dy+'px');
box.addEventListener('pointerdown',e=>{if(on||!ph()||!e.target.closest('.sb3'))return;g0=[e.clientY,dy];moved=0;});
box.addEventListener('pointermove',e=>{if(!g0)return;const d=e.clientY-g0[0];if(Math.abs(d)>6)moved=1;if(moved){dy=Math.max(0,Math.min(innerHeight-330,g0[1]-d));set()}});
for(const t of ['pointerup','pointercancel'])box.addEventListener(t,()=>{g0=null});
addEventListener('resize',()=>{if(!on)draw()});
const re=()=>{const e=$('#sidp');if(e){e.innerHTML=plan();const d=$('#sdo');if(d)d.hidden=!!txt.trim()}else draw()};
/* 원본 화면이 열려 있으면 그쪽에서 적은 것을 먼저 받아 온 뒤에 보태고, 다시 건네준다 */
const put=f=>{const o=document.body.classList.contains('engo');if(o)EG.take();const r=f();if(o)EG.fresh();else refresh();/* 이 창의 단추는 문서까지 올라가지 않아, 여기서 바로 저장을 부른다 */setTimeout(()=>LV()?.flush?.(),0);return r};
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
/* 최종6-3: 업무센터 원본 메모/TALK만 연다. 인증과 읽기/저장/전송은 전부 업무센터가 맡는다.
   현재 보험 메모/토크 데이터는 삭제·이관하지 않는다. 다른 출처에서는 실행하지 않는다. */
const WORK_DOCK=(()=>{
 const base='https://admin.wdwave.kr';
 let host=null,frame=null,owner='',kind='',guard=null,concealed=false;
 const memo=()=>window.IELINK?.workMemo;
 const dispose=()=>{clearInterval(guard);host?.remove();host=frame=null;owner='';kind=''};
 const uid=()=>window.IELINK?.workTalkIdentity?.()||'';
 const current=w=>host&&frame&&kind==='talk'&&w===frame.contentWindow&&!concealed&&uid()===owner?owner:'';
 const closeTalk=()=>{if(!host)return true;try{if(frame?.contentWindow?.WDWorkTalkFrame?.close()===false)return false}catch{}dispose();return true};
  const pending=(doc,panel)=>{
  if(kind!=='talk'||!panel.classList.contains('wd-room-list'))return;
  const list=panel.querySelector('#workspaceTalkRoomList');if(!list)return;
  const names=['형민팀장','육근성','고은희'];
  const existing=Array.from(list.querySelectorAll('.wd-room-row')).map(e=>e.textContent||'');
  const notConnected=names.filter(n=>!existing.some(t=>t.includes(n==='형민팀장'?'형민':n)));
  let area=panel.querySelector('#ie6-pending-talk');
  const key=notConnected.join('|');if(area?.dataset.names===key)return;
  if(!notConnected.length){area?.remove();return}
  if(!area){area=doc.createElement('section');area.id='ie6-pending-talk';area.setAttribute('aria-label','연결 준비 중');list.after(area)}
  area.dataset.names=key;area.innerHTML='<div class="wd-room-section"><h3>연결 준비 중</h3></div>'+notConnected.map(n=>`<div class="wd-room-row" style="cursor:default;opacity:.72;pointer-events:none" aria-disabled="true"><span class="wd-room-avatar" aria-hidden="true">${n[0]}</span><b>${n}</b><small style="margin-left:auto;color:#777">연결 중</small></div>`).join('');
 };

 Object.defineProperty(window,'WDHQTalk',{value:Object.freeze({
  current,
  ready(w,id){if(!id||current(w)!==id)return;w.WDWorkTalkFrame.open();host.classList.add('ready');try{w.WDWorkTalkFrame.prime()}catch{}},
  closed(w,id){if(host&&frame&&w===frame.contentWindow&&id===owner)dispose()},
  badge(w,id){if(current(w)!==id)return},
  incoming(w,id){if(current(w)!==id)return}
 }),configurable:false,writable:false});
 const open=k=>{
  if(hide())return;/* 새 주소에서는 업무센터 대화방을 창 안에 넣을 수 없어 새 창으로 연다. 메모는 그대로 창 안에서 열린다 */if(k==='talk'&&location.origin!==base){window.open(base+'/wd-work-center.html','_blank','noopener');return toast('업무센터를 새 창으로 열었습니다. 대화방은 거기에 있습니다.')}
  if(k==='memo'){
   if(!closeTalk())return;
   if(!window.IELINK?.has?.())return toast('이음온에 로그인해 주세요.');
   if(!memo()?.open())toast('업무센터 메모 연결을 확인해 주세요.');return;
  }
  if(k!=='talk')return;
  if(host){closeTalk();return}
  if(memo()?.close()===false)return;
  owner=uid();if(!owner)return toast('본진 로그인과 이음온 로그인 계정이 같아야 토크를 열 수 있습니다.');
  kind=k;
  host=document.createElement('div');host.id='ie6-work-dock';host.setAttribute('role','dialog');host.setAttribute('aria-label','업무센터 TALK');
  host.innerHTML='<div id="wdhq-talk-panel" style="position:absolute;right:0;top:0;bottom:0;width:min(660px,100vw);background:white;box-shadow:-10px 0 35px #152b4525"><div class="ie6-work-wait"><button type="button" aria-label="닫기">×</button><p role="status">대화방을 불러오는 중…</p></div></div>';
  document.body.append(host);host.querySelector('button').onclick=closeTalk;
  frame=document.createElement('iframe');frame.title='WD TALK 대화방';frame.src='/wd-work-center.html?view=talk&from=wdhq&v=shared1';frame.setAttribute('referrerpolicy','same-origin');host.querySelector('#wdhq-talk-panel').append(frame);
  frame.style.visibility='visible';frame.style.background='white';
  guard=setInterval(()=>{
   if(!host)return;if(uid()!==owner){dispose();return}
   if(concealed)return;
   try{const d=frame.contentDocument,t=d?.getElementById('workspaceTalk');if(t)pending(d,t)}catch{}
  },400);
 };
 return {open,conceal(v){concealed=!!v;if(host)host.hidden=concealed;const d=document.getElementById('wd-shared-sticky-dock');if(d)d.hidden=concealed;if(!window.IELINK?.has?.()){dispose();memo()?.reset()}},active(){return !!host||!!memo()?.isOpen()}};
})();
const FO={oni:'#sidt',talk:'#sitk',memo:'#sidm'};
/* 어느 온이를 누르셔도 같은 창이 열린다(대표님, 2027-01-02). 적다 만 말씀이 있거나 대표님 화면이 아니면 예전 창 그대로 */
const ONE=t=>!txt.trim()&&!saved&&!!window.IEROOM?.repv?.open?.(t);
const A={onihome(){oniQuery=oniResult='';sub='';draw()},onisub(k){sub=k;draw()},onisearch(){const q=NOFULL.clean(String($('#ie6-oni-query')?.value||'').trim()).slice(0,80);if(!q)return $('#ie6-oni-query')?.focus();/* 부탁이면 기존 업무 길(확인 뒤 저장)로, 아니면 책장에서 찾는다 */if(HUB.say?.(q)){on=0;sub='';oniQuery=oniResult='';draw();return}oniQuery=q;sub='';oniResult=HUB.t.askPane(q);draw();/* 답이 단추 아래에 가려지지 않게 */$('#side .ie6-oni-results')?.scrollIntoView({block:'start'})},open(){if(!hide()&&!ONE())A.show('oni')},show(k){if(hide())return;if(k==='memo'||k==='talk'){on=0;all=0;sub='';oniQuery=oniResult='';draw();WORK_DOCK.open(k);return}on=1;pn=k;sub='';draw();if(!ph())$(FO[k])?.focus({preventScroll:true})},tab(k){if(k==='codes'){if(!hide())A.go('eng:codes');return}if(on&&pn===k)return A.fold();saved=null;if(k==='oni'&&!hide()&&ONE())return;A.show(k)},fold(){on=0;all=0;sub='';oniQuery=oniResult='';saved=null;draw();box.querySelector('.sb3.b-'+pn)?.focus({preventScroll:true})},tuck(){tuck=!tuck;on=0;draw()},
 sub(v){if(v==='find'){on=0;draw();return X.hask()}sub=v;all=0;draw()},tw(v){tw=v;tt='';draw();$('#sitk')?.focus({preventScroll:true})},say(){const t=tt.trim();if(!t)return $('#sitk')?.focus();if(!T1().tell(tw,t))return;tt='';draw();$('#sitk')?.focus({preventScroll:true})},
 w(v){touch.w=v||null;delete touch.on;if(v&&touch.k===3)delete touch.k;warn=0;re()},k(v){touch.k=+v;if(+v===3)delete touch.on;warn=0;re()},nd(v){touch.nd=v;re()},on(v){touch.on=v===''?null:open(P.w)[+v];if(touch.on&&P.k===3)delete touch.k;re()},
 q(v){txt=v;A.ask()},ask(){const q=txt.trim();if(q&&!HUB.wk?.is?.(q)&&SELF?.note(q))return;txt='';touch={};on=0;draw();HUB.say?.(q)||X.hask(q)},op(){const w=P.w,t=NOFULL.clean(txt.trim());txt='';touch={};on=0;draw();leave();X.op(w+'|'+t)},ill(){const w=P.w;on=0;draw();leave();X.cuhe(w)},save,
 undo(){const r=saved&&put(saved.undo);if(!r)return toast('그 뒤에 내용이 바뀌어 되돌리지 못했습니다.');saved=null;draw();toast('되돌렸습니다.')},
 fix(){const v=saved;if(!put(v.undo))return toast('그 뒤에 내용이 바뀌었습니다. 남긴 곳에서 고쳐 주세요.');saved=null;[txt,touch]=v.was;draw();$('#sidt')?.focus({preventScroll:true})},
 call(){const t=txt,w=who();txt='';touch={};on=0;draw();leave();X.htx(w);const e=$('#tx');if(e&&t.trim()){e.value=t;X.htg()}},
 go(a){on=0;all=0;sub='';oniQuery=oniResult='';draw();const i=a.indexOf(':');if(!a.startsWith('eng:'))leave();X[a.slice(0,i)](a.slice(i+1))},all(){all=1;draw()},
 see(){const v=saved;saved=null;on=0;draw();leave();if(v.k===3)X.memo();else if(v.l?.[4]?.nx)X.cufo(v.w);else X.cust(v.w+':기록')},
 more(){const v=saved;saved=null;if(v.l)touch={w:v.w,...(v.l[4]?.nx?{on:v.l,k:0}:{})};draw();$('#sidt')?.focus({preventScroll:true})}};
const leave=()=>{if(document.body.classList.contains('engo'))EG.X.engx()};
box.addEventListener('click',e=>{if(e.target.closest('.ie6-oni-results [data-a]')){A.fold();return}const b=e.target.closest('[data-s]');if(!b)return;if(moved){moved=0;return}e.stopPropagation();const i=b.dataset.s.indexOf(':');A[b.dataset.s.slice(0,i)]?.(b.dataset.s.slice(i+1))});
box.addEventListener('input',e=>{const t=e.target;if(t.id==='ie6-oni-query'){oniQuery=t.value;return}if(t.id==='sidt'){txt=t.value;warn=0;if(!txt.trim())touch={};re()}else if(t.id==='sitk')tt=t.value;else if(t.id==='sidm')S().memo=t.value});
box.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-sel]')&&t.value)A.w(t.value);if(t.matches('[data-nd]'))A.nd(t.value)});
/* Enter는 바로 남기지 않는다. Ctrl+Enter로만 남긴다 */
addEventListener('keydown',e=>{if(!on)return;if(e.key==='Enter'&&e.target.id==='ie6-oni-query'&&!e.isComposing){e.preventDefault();e.stopImmediatePropagation();A.onisearch();return}if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();A.fold()}else if(e.key==='Enter'&&e.target.id==='sitk'&&!e.isComposing){e.preventDefault();A.say()}else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&e.target.id==='sidt'&&!e.isComposing)save()},true);
/* 휴대폰 자판이 올라오면 그만큼 위로 */
const vv=window.visualViewport;vv?.addEventListener('resize',()=>box.style.setProperty('--kb',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px'));
/* 원본 화면 안에서 창이 열려도 비킨다 */
setInterval(()=>{if(!on&&!box.hidden&&document.body.classList.contains('engo'))box.classList.toggle('up',up()),box.classList.toggle('shq',up()&&!$('#sheet').hidden)},600);
const seen=()=>{const h=hide();WORK_DOCK.conceal(h);if(box.hidden!==h){box.hidden=h;if(h){on=0;saved=null;oniQuery=oniResult='';draw()}}box.classList.toggle('up',up()),box.classList.toggle('shq',up()&&!$('#sheet').hidden)};
new MutationObserver(seen).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(seen).observe($('#app'),{childList:true});new MutationObserver(seen).observe($('#sheet'),{attributes:true,attributeFilter:['hidden']});
draw();seen();
/* 업무 화면의 "온이에게 묻기"도 같은 한 창을 연다. 적던 글이 있거나 설계사분 화면이면 예전 그대로 */
const HASK=X.hask;X.hask=q=>{if(txt.trim()||saved||!window.IEROOM?.repv?.can?.())return HASK(q);if(document.querySelector('#sheet:not([hidden])')&&!document.querySelector('#sheet .rp.v'))X.shut?.();if(!ONE('do'))return HASK(q);if(q){SELF.look(q,1);window.IEROOM.secv?.paint()}};
X.onipick=k=>{if(hide())return;X.shut?.();if(ONE('do')){sub='pick:'+k;window.IEROOM.secv?.paint();return}on=1;pn='oni';sub='pick:'+k;draw()};
return SELF={/* 한 창에서 쓰는 것: 가운데 그림, 바로가기, 누름, 책장 찾기 */
 pane(){const w=who(),b=sub||oniResult?'<button class="o1bk" data-s="onihome:">‹ 처음으로</button>':'';return oniResult?`${b}<div class="ie6-oni-results" aria-live="polite"><p class="ie6-oni-asked">${esc(oniQuery)}</p>${oniResult}</div>`:sub==='day'||sub.startsWith('pick:')?todo():b+oniB(w,1)},
 at:()=>who()?name(who()):'',links:()=>quick()+own(),home(){sub='';oniQuery=oniResult=''},
 act(v){const i=v.indexOf(':'),k=v.slice(0,i),a=v.slice(i+1);if(k==='onisub'){oniResult='';sub=a;return 1}if(k==='onihome'){SELF.home();return 1}if(k==='sub'&&a!=='find'){sub=a;all=0;return 1}if(k==='all'){all=1;return 1}X.shut?.();A[k]?.(a);return 0},
 look(q,any){const h=HUB.t.askPane(q);if(!any&&/class="an0"/.test(h))return false;sub='';oniQuery=q;oniResult=h;return true},
 /* 첫 화면에서 적으신 말이 남길 기록이면 온이 창으로 옮겨 확인받는다 */note(q){if(/(줘|주세요|\?)\s*$/.test(q)||!FU()&&LV()||!(PAST.test(q)||TODO.test(q))||!Object.keys(C).some(k=>C[k].n&&q.includes(C[k].n)))return false;saved=null;txt=q;touch={};warn=0;A.show('oni');return true},again(){if(on)draw()},read,put,care,when(t,b){BASE=b;try{return day(t)}finally{BASE=null}},draft:()=>txt.trim()?txt:'',dest(){const p=calc();return p.k===3?'지점장실 메모로':C[p.w].n+'님 상담기록으로'},open(){A.open()},memo(){A.show('memo')},show(k){A.show(k)},
 /* 퇴근할 때 한 번에 저장: 날짜를 아직 안 고르신 다음 연락은 할 일로 남긴다 */
 keep(){const p=calc();if(p.k===2&&!p.nd)touch.k=1;warn=1;save();const ok=!!saved&&!txt.trim();if(ok){saved=null;on=0;draw()}return ok},reset(){tt='';sub='';oniQuery=oniResult='';pn='oni';txt='';touch={};saved=null;on=0;warn=0;draw();seen()}}};
