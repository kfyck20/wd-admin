/* 어느 회사 보장분석이든 읽기(대표님 "회사의 양식이 중요한게 아니잖아", 2026-12-31).
   글자 자리를 외우지 않고 "담보명", "가입금액" 같은 제목의 뜻으로 칸을 찾는다. PDF, 엑셀(xlsx), CSV를 같은 길로 읽는다.
   읽은 것은 저장하지 않는다. 표로 보여 드리고 사람이 확인한 것만 원래 등록 창(eng.js의 보장분석 일괄등록)에 넘긴다.
   모르는 줄은 짐작하지 않고 표시한다. 유료 AI와 바깥 연결은 쓰지 않는다. 읽기는 모두 이 기기 안에서 한다 */
window.IEANY=(()=>{'use strict';
const nk=s=>String(s??'').normalize('NFKC'),flat=s=>nk(s).replace(/\s+/g,''),tidy=s=>nk(s).replace(/\s+/g,' ').trim();
/* ---- 제목 말 ---- 같은 뜻의 말을 한 칸으로 모은다. x는 읽지 않고 자리만 차지하는 칸 */
const W={
 insurer:'보험사 보험사명 보험회사 보험회사명 회사 회사명 가입회사 가입보험사 원수사 인수회사 판매회사',
 product:'상품 상품명 보험상품 보험상품명 보험명 보험이름 보험종목 가입상품 가입상품명 계약명 상품명칭 보험종류및상품명',
 start:'계약일 계약일자 가입일 가입일자 가입시기 보험시기 보험시작일 보장개시일 보장시작일 계약체결일 체결일 개시일 청약일',
 end:'만기 만기일 만기일자 보험종기 보험종료일 보장종료일 종료일',
 term:'보험기간 보장기간 보험만기 만기나이 보장만기',
 pay:'납입기간 납기 납입년수 납입만기 납입기간년',
 pt:'납입/만기 납입/보험기간 납기/만기 납입기간/보험기간 납입기간/만기 납기/보기 납입/보장기간 보험기간/납입기간 만기/납기',
 cycle:'납입주기 납입방법 납입방식 납방 납입주기방법',
 fee:'보험료 월보험료 월납보험료 납입보험료 월납입보험료 월납입액 현재보험료 합계보험료 계약보험료 1회보험료 실납입보험료 매월보험료',
 paid:'납입상태 납입여부 납입현황',
 renew:'갱신 갱신여부 갱신구분 갱신유형 갱신/비갱신',
 cov:'담보 담보명 담보명칭 보장 보장명 보장내용 보장항목 보장내역 보장명칭 특약 특약명 특약명칭 담보내용 급부명 급부명칭 보장급부 가입담보 가입담보명 담보(특약)명 담보특약명 가입특약 보장담보 주계약및특약 주계약/특약',
 amt:'가입금액 보장금액 보험가입금액 담보가입금액 보험금 보험금액 지급금액 가입한도 보장한도 보상한도 담보금액 특약가입금액',
 kind:'보상구분 정액/실손 실손/정액 정액실손 정액실손구분 보장구분 지급형태 보상방식 지급구분 담보유형',
 who:'피보험자 피보험자명 주피보험자 피보험자(주) 주피 보험대상자 보험대상자명',
 name:'고객명 고객 고객이름 고객성명 성명 성함 이름',
 issued:'작성일 작성일자 발행일 발행일자 조회일 조회일자 조회기준일 분석일 분석일자 기준일 기준일자 출력일 출력일자 산출일 생성일',
 no:'증권번호 계약번호 증권 보험증권번호 증권no 증권no. 계약no 계약no.',
 st:'상태 계약상태 유지상태 유지여부 계약현황 상태구분',
 x:'번호 no no. 순번 연번 # 계약자 계약자명 구분 비고 메모 담보코드 상품구분 보험구분 보험종류 대분류 중분류 소분류 분류 보장분류 담보분류 담보보험료 특약보험료 관계 담보기간 담보만기 수익자 총보험료 월보험료합계 합계 전체 생년월일 성별 나이 연령 보험나이 설계사 모집인 담당자 연락처 지급사유 보장설명 상세내용 세부내용 권장금액 권장 부족금액 부족 충족률'},
 D=new Map(Object.entries(W).flatMap(([k,s])=>s.split(' ').map(w=>[w.toLowerCase(),k]))),
 UNIT=/[(\[](?:단위[:：]?)?(원|천원|만원|백만원|억원|만|억)[)\]]/,MUL={원:1,천원:1e3,만원:1e4,만:1e4,백만원:1e6,억원:1e8,억:1e8};
const label=s=>{const t=flat(s).toLowerCase().replace(/[:：]$/,'').replace(/^[■●▶·*\-•]+/,'');return !t||t.length>16?'':D.get(t)||D.get(t.replace(UNIT,''))||''},unit=s=>UNIT.exec(flat(s))?.[1]||'';
/* ---- 값 ---- */
const real=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const day=s=>{const t=nk(s);let m=/(19\d\d|20\d\d|21[0-4]\d)\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/.exec(t)||/(?:^|\D)(19\d\d|20\d\d)(\d\d)(\d\d)(?!\d)/.exec(t);if(m){const d=[m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-');return real(d)?{v:d}:null}
 m=/(?:^|\D)(\d\d)\s*[-./]\s*(\d{1,2})\s*[-./]\s*(\d{1,2})(?!\d)/.exec(t);if(m){const d=(+m[1]>60?'19':'20')+m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');return real(d)?{v:d,q:'연도가 두 자리예요'}:null}
 return null};
/* 금액: "3,000만원", "1억 5천만원", "30,000,000", 제목의 단위(만원)를 읽는다. 단위를 모르는 작은 수는 짐작하지 않는다 */
const money=(s,u='')=>{const t=flat(s).replace(/^(?:월|₩|\\|최대|한도|각)/,'').replace(/\/?(?:월|일당|1일당|일)$/,'').replace(/,/g,'');if(!t)return null;
 if(/^\d+(?:\.\d+)?$/.test(t)){const n=+t;if(u)return {n:Math.round(n*MUL[u])};return n>=1e4||n===0?{n,q:n&&n<1e5?'금액의 단위가 적혀 있지 않아요':''}:{q:'금액의 단위가 적혀 있지 않아요'}}
 let r=t.replace(/원$/,''),n=0,last=Infinity;if(!/^(?:\d+(?:\.\d+)?(?:억|천만|백만|십만|만|천|백)?)+$/.test(r))return null;
 const M={억:1e8,천만:1e7,백만:1e6,십만:1e5,만:1e4,천:1e3,백:100,'':1};for(const m of r.matchAll(/(\d+(?:\.\d+)?)(억|천만|백만|십만|만|천|백)?/g)){const k=M[m[2]||''];if(k>=last)return null;last=k;n+=+m[1]*k}
 if(!/원$|억|만|천$/.test(t))return null;return {n:Math.round(n)}};
const won=n=>{const e=Math.floor(n/1e8),m=Math.floor(n%1e8/1e4),w=n%1e4;return [e?e+'억':'',m?m.toLocaleString('ko-KR')+'만':'',w?w.toLocaleString('ko-KR'):''].filter(Boolean).join(' ')+'원'};
const payOf=s=>{const t=flat(s),m=/(\d{1,2})년(?:납|간)/.exec(t);return m?m[1]+'년':/전기납|전기간납/.test(t)?'전기납':/일시납/.test(t)?'일시납':/종신납/.test(t)?'종신납':(/(\d{1,3})세납/.exec(t)||[])[0]||''},payOnly=s=>payOf(s)||(/^(\d{1,2})년?$/.exec(flat(s))?RegExp.$1+'년':'');
const termOf=s=>{const t=flat(s),m=/(\d{2,3})세(?!납)/.exec(t);return m?m[1]+'세':/종신(?!납)/.test(t)?'종신':(/(\d{1,2})년(?:만기|갱신)/.exec(t)||/^(\d{1,2})년$/.exec(t)||[])[1]?RegExp.$1+'년':''};
const renewOf=s=>{const t=flat(s);return /비갱신/.test(t)?'비갱신형':/갱신/.test(t)?'갱신형':''},paidOf=s=>/납입완료|완납|납입종료/.test(flat(s)),kindOf=s=>{const t=flat(s);return /^(?:정액|정액형|정액보상)$/.test(t)?'정액':/^(?:실손|비례|실손보상|비례보상|실손형)$/.test(t)?'실손':''};
const CO=/(손해보험|손보|생명보험|생명|화재해상|화재|해상|라이프|라이나|공제|우체국)/,ALIAS={KB손보:'KB손해보험',DB손보:'DB손해보험',현대해상화재:'현대해상'},comp=s=>{const t=tidy(s).replace(/^\(주\)|\(주\)$|주식회사/g,'').trim();return ALIAS[flat(t)]||t},ck=s=>flat(comp(s)).replace(/(화재해상보험|손해보험|생명보험|화재보험|손보|보험|\(주\))$/,''),pk=s=>flat(s).replace(/\(\d+\/\d+\)$/,''),near=(a,b)=>{a=pk(a);b=pk(b);return !!a&&!!b&&(a===b||Math.min(a.length,b.length)>=6&&(a.startsWith(b)||b.startsWith(a))&&!/^\d/.test(a.length>b.length?a.slice(b.length):b.slice(a.length)))};
/* 여러 쪽에 똑같이 되풀이되는 머리글과 꼬리글은 자료가 아니다. 첫 번째 것만 남긴다 */
const quiet=L=>{const N=Math.max(...L.map(l=>l.p)),k=l=>tidy(l.c.map(c=>c.s).join(' ')).replace(/\s*-?\s*\d+\s*(?:\/\s*\d+)?\s*-?$/,m=>/\/|-/.test(m)?'':m),E=new Map;if(N<3)return L;for(let p=1;p<=N;p++){const P=L.filter(l=>l.p===p);for(const l of new Set([...P.slice(0,3),...P.slice(-2)])){const t=k(l);if(t)(E.get(t)||E.set(t,new Set).get(t)).add(p)}}const no=new Set([...E].filter(([,v])=>v.size>=3&&v.size>=N*.5).map(([t])=>t)),sn=new Set;return L.filter(l=>{const t=k(l);if(!no.has(t)||l.c.filter(c=>label(c.s)).length>1||/(?:현황|리스트|상세|요약|분석표|진단)$/.test(flat(t)))return true;const f=!sn.has(t);sn.add(t);if(!/[:：]|일자|작성|기준|님/.test(t))return false;return f})};
/* 보험을 가리지 않고 담보를 모은 표의 제목 */
const SUM=/(?:전체|담보별|종합|통합)(?:가입)?(?:보장|담보)?(?:가입)?현황|보장진단|보장(?:현황|요약|분석표)$|부족(?:한)?보장/;
const base=n=>flat(n).replace(/\((?:비)?갱신형\)$/,''),even=t=>(t.match(/[(（\[]/g)||[]).length===(t.match(/[)）\]]/g)||[]).length;
/* ---- 글자를 줄과 칸으로 ---- 자료마다 같은 모양 [{p:쪽, y, c:[{x0,x1,s}]}]로 만든다 */
const page=(pg,tc)=>{const v=pg.getViewport({scale:1}).transform;return tc.items.filter(t=>t.str?.trim()).map(t=>{const m=t.transform,x=v[0]*m[4]+v[2]*m[5]+v[4],y=v[1]*m[4]+v[3]*m[5]+v[5],h=Math.hypot(m[2],m[3])||9;return [x,y,t.str.normalize('NFC'),t.width||t.str.length*h*.6,h]})};
const linesOf=pages=>pages.flatMap((it,i)=>{const L=[];for(const t of [...it].sort((a,b)=>a[1]-b[1]||a[0]-b[0])){const l=L.at(-1);if(l&&Math.abs(l.y-t[1])<=Math.max(2,Math.min(l.h,t[4])*.35))l.t.push(t);else L.push({y:t[1],h:t[4],t:[t]})}
 return L.map(l=>{const c=[];for(const [x,,s,w,h] of l.t.sort((a,b)=>a[0]-b[0])){const q=c.at(-1),g=q?x-q.x1:0;if(q&&g<h*.8){q.s+=(g>h*.18?' ':'')+s.trim();q.x1=Math.max(q.x1,x+w)}else c.push({x0:x,x1:x+w,s:s.trim()})}return {p:i+1,y:l.y,h:l.h,c}})});
const gridLines=sheets=>sheets.flatMap((g,i)=>g.map((r,y)=>({p:i+1,y:y*10,h:9,g:1,c:r.map((s,x)=>({x0:x,x1:x+.9,s:tidy(s)})).filter(c=>c.s)})).filter(l=>l.c.length));
/* ---- 제목 줄 ---- 제목 말이 나란히 있으면 표의 머리, 제목과 값이 번갈아 있으면 한 건의 정보 */
const headOf=(l,know)=>{const k=l.c.map(c=>label(c.s)),f=new Set(k.filter(x=>x&&x!=='x')),n=k.filter(Boolean).length;if(f.size>=2&&n/l.c.length>.6&&(f.has('product')||f.has('cov'))){const c=l.c.map((c,i)=>({x0:c.x0,x1:c.x1,f:k[i]||'x',u:unit(c.s),s:c.s}));return c}
 /* 담보가 줄, 보험이 칸인 표: 첫 칸은 담보, 나머지는 보험사나 상품 이름 */
 if(l.c.length>=2&&(k[0]==='cov'||/^(?:구분|담보|보장)$/.test(flat(l.c[0].s)))){const r=l.c.slice(1).map(c=>label(c.s)||/^(?:합계|계|총계|소계)$/.test(flat(c.s))?null:know(c.s)),ok=r.filter(Boolean).length;if(ok&&ok/r.filter((x,i)=>!label(l.c[i+1].s)).length>.5)return Object.assign(l.c.map((c,i)=>({x0:c.x0,x1:c.x1,f:i?(r[i-1]?'m':'x'):'cov',c:r[i-1]||null,u:unit(c.s),s:c.s})),{m:1})}
 return null};
const place=(H,l)=>{const o=H.map(()=>'');for(const c of l.c){let b=-1,v=-1;H.forEach((h,i)=>{const a=i?(H[i-1].x1+h.x0)/2:-1e9,z=i<H.length-1?(h.x1+H[i+1].x0)/2:1e9,w=Math.min(c.x1,z)-Math.max(c.x0,a);if(w>v){v=w;b=i}});o[b]+=(o[b]?' ':'')+c.s}return o};
/* ---- 읽기 ---- */
const blank=o=>({insurer:'',product:'',start:'',end:'',term:'',pay:'',cycle:'',fee:null,paid:false,renew:'',who:'',no:'',st:'',rows:[],q:{},pg:0,...o});
/* 계약번호는 서로 다른 계약을 가르는 데만 쓰고 저장하지 않는다. 가려진 글자(*)는 견주지 않는다. 1 같음, -1 다름, 0 모름 */
const numOf=s=>{const t=flat(s).toUpperCase().replace(/[^0-9A-Z*]/g,'');return t.replace(/\*/g,'').length>3?t:''},noCmp=(a,b)=>!a||!b?0:a===b?1:a.length===b.length&&/\*/.test(a+b)?([...a].some((c,i)=>c!=='*'&&b[i]!=='*'&&c!==b[i])?-1:0):-1;
const stateOf=s=>{const t=flat(s);return /실효/.test(t)?'실효':/해지|해약|철회|취소|무효/.test(t)?'해지':/만기|종료|소멸/.test(t)&&!/납입/.test(t)?'만기':/유지|정상|보장중|완납|납입완료|납입면제/.test(t)?'유지':''},stCmp=(a,b)=>!!a&&!!b&&(a==='유지')!==(b==='유지');
function set(c,f,s,u,p){if(!c.pg)c.pg=p;c.last=p;s=tidy(s);if(!s||/^[-–—]+$/.test(s))return;const Q=(k,t)=>{if(t)c.q[k]=t};
 if(f==='no'){c.no||=numOf(s);return}if(f==='st'){c.st||=stateOf(s);c.paid||=paidOf(s);return}
 if(f==='insurer')c.insurer||=comp(s);else if(f==='product')c.product||=s.replace(/\s*\(\d+\/\d+\)$/,'');
 else if(f==='start'){const d=day(s);if(d){c.start||=d.v;Q('start',d.q)}else if(!c.start)Q('start','날짜로 읽지 못했어요: '+s)}
 else if(f==='end'){const d=day(s);if(d)c.end||=d.v;else c.term||=termOf(s)}
 else if(f==='term'){const a=s.split(/~|∼|부터/).map(day).filter(Boolean);if(a.length>1){c.start||=a[0].v;c.end||=a[1].v}else if(a.length)c.end||=a[0].v;c.term||=termOf(s.replace(/\d{4}\D\d{1,2}\D\d{1,2}/g,''));if(!c.term&&!a.length)Q('term','읽지 못했어요: '+s)}
 else if(f==='pay'){c.pay||=payOnly(s);c.paid||=paidOf(s);if(!c.pay&&!c.paid)Q('pay','읽지 못했어요: '+s)}
 else if(f==='pt'){c.pay||=payOf(s)||payOnly(s.split(/[\/·]/)[0]);c.term||=termOf(s)||termOf(s.split(/[\/·]/)[1])}
 else if(f==='cycle'){c.cycle||=/일시/.test(s)?'일시납':/월/.test(s)?'월납':/년|연/.test(s)?'연납':/분기|3개월/.test(s)?'3개월납':/6개월|반기/.test(s)?'6개월납':'';c.pay||=payOf(s);c.term||=/세/.test(s)?termOf(s):''}
 else if(f==='fee'){c.paid||=paidOf(s);const b=s.replace(/\(?(?:납입완료|완납)\)?/g,''),m=money(b,u||(/^[\d,]{4,}$/.test(flat(b))?'원':''));if(m&&m.n!=null){if(c.fee==null)c.fee=m.n;else if(c.fee!==m.n)Q('fee','자료 안에서 보험료가 서로 달라요: '+won(c.fee)+', '+won(m.n));if(m.q)Q('fee',m.q)}else if(c.fee==null&&!c.paid)Q('fee',m?.q||'읽지 못했어요: '+s)}
 else if(f==='paid')c.paid||=paidOf(s);else if(f==='renew')c.renew||=renewOf(s);else if(f==='who')c.who||=flat(s).replace(/\(.*$/,'').replace(/님$/,'')}
const cover=(c,o,p)=>{const r={name:tidy(o.name),amount:'',kind:kindOf(o.kind)||(/실손|의료비/.test(o.name)?'실손':''),type:'',page:p,q:'',raw:tidy(o.amt)};
 if(/^[-–—]*$/.test(r.raw))r.q='금액이 비어 있어요';else if(!o.u&&/^[\d,]+(?:\.\d+)?$/.test(flat(r.raw))&&+flat(r.raw).replace(/,/g,'')){r.bare=+flat(r.raw).replace(/,/g,'');r.q='금액의 단위가 적혀 있지 않아요: '+r.raw}else{const m=money(r.raw,o.u);if(m&&m.n>0){r.amount=won(m.n);r.q=m.q||''}else r.q=m?.q||(m?'금액이 0이에요':'금액으로 읽지 못했어요: '+r.raw)}
 if(renewOf(o.renew||'')&&!/갱신/.test(r.name))r.name+=' ('+renewOf(o.renew)+')';c.rows.push(r);c.pg||=p;c.last=p;return r};
function read(L){const A=[],info={name:'',issued:'',count:null,total:null},left=[];let H=null,cur=null,T=null,row=null,uh='',prev='',sec='',sum=0,cons=[];
 const make=(o,p)=>{const c=blank(o);c.sum=sum;c.sc=sec;c.pg=p;A.push(c);return c},find=s=>{const f=pk(s);if(f.length<2)return null;const a=A.filter(c=>c.product&&(near(c.product,s)||f.length>8&&f.includes(pk(c.product))&&pk(c.product).length>4));if(a.length===1)return a[0];/* 목록과 요약에 같은 보험이 되풀이된 것 */if(a.length>1&&a.every(c=>pk(c.product)===pk(a[0].product)&&(!c.start||!a[0].start||c.start===a[0].start)&&(!c.insurer||!a[0].insurer||ck(c.insurer)===ck(a[0].insurer)))&&!a.some(c=>noCmp(c.no,a[0].no)<0||stCmp(c.st,a[0].st))&&new Set(a.map(c=>c.pg)).size===a.length)return a.at(-1);const b=a.length?[]:A.filter(c=>c.insurer&&ck(c.insurer)===ck(s));return b.length===1?b[0]:null};
 const know=s=>find(s)||(CO.test(s)&&flat(s).length<40&&!/보험료|보험금/.test(s)?{fresh:s}:null);
 const pair=(f,v,p,u)=>{if(f==='x')return;if(f==='name'){info.name||=flat(v).replace(/\(.*$/,'').replace(/(?:고객)?님$/,'');return}if(f==='issued'){const d=day(v);if(d)info.issued||=d.v;return}
  const n=blank({});set(n,f,v,u,p);
  /* 이름이 같아도 계약번호가 다르면 다른 계약이다 */if(f==='no'&&n.no&&cur&&!cur.table&&noCmp(cur.no,n.no)<0){cur=make({insurer:cur.insurer,product:cur.product,start:cur.start,no:n.no},p);cur.sec=1;cur.prov=1;return}
  if(cur?.prov&&!cur.rows.length&&['insurer','product','start'].includes(f)&&n[f]){if(f!=='start'&&!(f==='insurer'?ck(cur.insurer)===ck(n.insurer):near(cur.product,n.product)))cur.start='';cur[f]=n[f];return}
  if(['insurer','product','start'].includes(f)&&n[f]){const same=!cur?.[f]||(f==='insurer'?ck(cur.insurer)===ck(n.insurer):f==='product'?near(cur.product,n.product):cur.start===n.start);
    if(!cur||!same||cur.table){const k={insurer:'',product:'',start:'',...(cur&&!cur.table&&f==='start'?{insurer:cur.insurer,product:cur.product}:{})};/* 새 상품이 나오면 새 계약. 바로 앞 줄이 보험사뿐이었으면 이어 붙인다 */cur=make(k,p);cur.sec=1}}
  if(f==='who'&&!cur){info.name||=n.who;return}if(cur&&!cur.table)set(cur,f,v,u,p)};
 for(let i=0;i<L.length;i++){const l=L[i],txt=tidy(l.c.map(c=>c.s).join(' ')),ft=flat(txt);const m0=/단위[:：]?(원|천원|만원|백만원|억원)/.exec(ft);if(m0)uh=m0[1];
  const d0=/(?:작성|발행|조회|분석|기준|출력|산출|생성)일(?:자|시)?\s*[:：]?\s*(\S.*)$/.exec(txt);if(d0&&!info.issued){const d=day(d0[1]);if(d)info.issued=d.v}
  if(!info.name){const n=/^([가-힣]{2,5})\s*(?:고객)?님(?:의|\s|$)/.exec(txt);if(n)info.name=n[1]}
  {const n=/(?:계약|가입)(?:건수|수)[^\d]{0,4}(\d{1,3})건?/.exec(ft)||/(?:총|전체)(\d{1,3})건/.exec(ft);if(n&&info.count==null)info.count=+n[1];const t=/(?:월|총|합계)?(?:납입)?보험료(?:합계|총액|총계)[:：]?([\d,]+)원?/.exec(ft)||/(?:총|합계)(?:월)?(?:납입)?보험료[:：]?([\d,]+)원?/.exec(ft);if(t&&info.total==null)info.total=+t[1].replace(/,/g,'')}
  /* 쪽 맨 위의 제목: 담보를 모아 놓은 쪽이면 앞 보험에 붙이지 않는다 */
  if(!l.g&&l.c.length<4&&L.filter(q=>q.p===l.p).indexOf(l)<4&&!/\d{2}/.test(ft)&&/(?:현황|리스트|상세|요약|분석표|진단)$/.test(ft)&&!headOf(l,know)){const s=/상품별|보험별|계약별/.test(ft)?0:SUM.test(ft)?1:0;if(s){H=null;cur=null}sec=ft;sum=s;row=null;prev='';continue}
  const h=headOf(l,know);if(h){/* 보험 한 줄이 적힌 표 바로 아래의 담보 표는 그 보험의 것이다 */const above=T==='con'&&H?cons.filter(c=>c.pg===l.p):null;cons=[];H=h;T=h.some(c=>c.f==='cov')?'cov':'con';row=null;for(const c of h)if(!c.u&&(c.f==='amt'||c.f==='m'||c.f==='fee'))c.u=c.f==='fee'?(uh==='원'||uh==='천원'?uh:''):uh;
   if(h.m)for(const c of h)if(c.c?.fresh){const s=c.c.fresh;c.c=make({insurer:comp(s),table:1},l.p);c.c.q.product='표에 보험사 이름만 있어요'}
   /* 표 바로 위 제목 줄에 상품 이름이 있으면 그 보험의 담보다 */
   if(T==='cov'&&!h.m&&!h.some(c=>c.f==='product')&&above?.length===1&&!(prev&&find(prev)))cur=above[0];
   else if(T==='cov'&&!h.m&&!h.some(c=>c.f==='product')&&prev){const f=find(prev);if(f)cur=f;else if(CO.test(prev)&&/보험/.test(prev.replace(CO,''))&&(!cur||cur.table||cur.rows.length)){const t=prev.split(/\s+/),k=t.findIndex(s=>CO.test(s)),d=day(prev);cur=make({insurer:comp(t[k].replace(/[\[\]()]/g,'')),product:tidy(t.slice(k+1).join(' ').replace(/\(?\s*(?:계약일|가입일)?\s*[:：]?\s*(?:19|20)\d\d\D\d{1,2}\D\d{1,2}.*$/,'')),start:d?.v||''},l.p);cur.sec=1;cur.q.product='표 위 제목 줄에서 찾은 이름이에요'}}
   prev='';uh='';continue}
  /* 제목 : 값 */
  const K=l.c.map(c=>label(c.s)),one=l.c.map(c=>{const m=/^(.{1,14}?)\s*[:：]\s*(\S.*)$/.exec(nk(c.s));return m&&label(m[1])?[label(m[1]),m[2],unit(m[1])]:null});
  if(one.some(Boolean)||K.some((k,j)=>k&&!K[j+1]&&l.c[j+1])&&(!H||K[0]&&K[0]!=='x'||K.filter(Boolean).length>1)){H=null;row=null;for(let j=0;j<l.c.length;j++){if(one[j])pair(one[j][0],one[j][1],l.p,one[j][2]);else if(K[j]&&l.c[j+1]&&!K[j+1]&&!one[j+1]){pair(K[j],l.c[j+1].s,l.p,unit(l.c[j].s));j++}}prev='';continue}
  if(H&&/^(?:합계|소계|총계|계|총합계|합계보험료)/.test(ft)){row=null;continue}
  /* 제목 말이 있는데 아는 표가 아니면 다른 표가 시작된 것 */
  if(H&&T==='con'&&!l.g&&l.c.length>1&&K.some(k=>k&&k!=='renew')&&!/\d/.test(ft)&&!l.c.some(c=>money(c.s))){H=null;row=null;prev='';continue}
  if(H){const v=place(H,l),g=f=>v[H.findIndex(c=>c.f===f)]||'',U=f=>H.find(c=>c.f===f)?.u||'';
   if(T==='con'){const core=['insurer','start','fee','end','term','pay','pt'].filter(f=>g(f)).length;
    if(g('product')&&core||core>1){row=make({table:1,list:1},l.p);cons.push(row);row.y=l.y;row.lp=l.p;row.h=l.h;H.forEach((c,j)=>{if(c.f!=='x'&&c.f!=='cov'&&c.f!=='amt')set(row,c.f,v[j],c.u,l.p)});row.lh=l.h;prev='';continue}
    if(g('product')&&!core&&l.c.length===1){/* 두 줄로 나뉜 상품 이름: 가까운 줄에 붙인다 */const nx=L[i+1],up=row&&row.lp===l.p?l.y-row.y:1e9,dn=nx&&nx.p===l.p?nx.y-l.y:1e9;if(!l.g&&up<=l.h*2&&up<=dn){row.product=tidy(row.product+' '+g('product'));row.q.product='두 줄로 적힌 이름을 이었어요';row.y=l.y;continue}if(!l.g&&dn<=l.h*2&&nx.c.length>1&&!headOf(nx,know)){nx.pre=g('product');const c=H.find(c=>c.f==='product'),e=nx.c.find(q=>q.x0<c.x1+20&&q.x1>c.x0-20&&!day(q.s)&&!money(q.s));if(e)e.s=nx.pre+' '+e.s;else nx.c.push({x0:l.c[0].x0,x1:l.c[0].x1,s:nx.pre});nx.c.sort((a,b)=>a.x0-b.x0);continue}}
   }else if(H.m){const n=g('cov');if(n&&l.c.length>1){H.forEach((c,j)=>{if(c.f==='m'&&v[j]&&!/^(?:[-–—0]|0원|미가입|없음|x)$/i.test(flat(v[j])))cover(c.c,{name:n,amt:v[j],u:c.u},l.p)});prev='';continue}
   }else{const n=g('cov'),a=g('amt');let c=cur;
    if(H.some(c=>c.f==='product')){const pr=g('product'),ins=g('insurer'),st=day(g('start'))?.v||'',no=numOf(g('no')),sx=stateOf(g('st'));if(pr||ins||no){c=A.find(x=>x.flat&&(!pr||near(x.product,pr))&&(!ins||ck(x.insurer)===ck(ins))&&(!st||!x.start||x.start===st)&&noCmp(x.no,no)>=0&&!stCmp(x.st,sx)&&!(no&&!x.no&&x.rows.length));if(!c||!pr&&!st&&!no){c=make({flat:1},l.p)}cur=c}if(cur?.flat)H.forEach((k,j)=>{if(!['x','cov','amt','kind','renew'].includes(k.f))set(cur,k.f,v[j],k.u,l.p)});c=cur}
    if(n&&(a||l.c.length>1)){if(!c){c=cur=make({},l.p);c.sec=1;c.q.product='어느 보험의 담보인지 적혀 있지 않아요'}if(c.table&&!c.flat&&!c.list)c=cur;row=cover(c,{name:n,amt:a,u:U('amt'),kind:g('kind'),renew:g('renew')},l.p);row.sc=sec;row.sum=sum;row.y=l.y;row.lp=l.p;prev='';continue}
    if(n&&l.c.length===1){const nx=L[i+1],up=row&&row.lp===l.p&&row.name?l.y-row.y:1e9,dn=nx&&nx.p===l.p?nx.y-l.y:1e9;if(!l.g&&up<=l.h*1.6&&up<dn-1&&!find(n)){const m=/^(.*?)( \((?:비)?갱신형\))$/.exec(row.name),was=m?m[1]:row.name;const cut=!even(was),nw=tidy(was+(cut?'':' ')+n);row.name=nw+(m&&!/갱신/.test(nw)?m[2]:'');if(!(cut&&even(nw)))row.q||='두 줄로 적힌 이름을 이었어요';row.y=l.y;continue}prev=txt;if(find(n))cur=find(n);continue}
    if(a&&money(a,U('amt'))){left.push({p:l.p,s:txt,c:cur});continue}}
  }
  /* 표 밖의 줄: 상품 이름이면 기억하고, 금액이 있는데 어디 것인지 모르면 남겨 둔다 */
  prev=txt;const f=l.c.length<4&&!H&&find(txt);if(f)cur=f;else if(!H&&l.c.length>1&&/[가-힣]{3}/.test(txt)&&/\d[\d,]*\s*(?:만|억|천)?\s*원$|\d(?:만|억)$/.test(txt)&&/진단|수술|입원|사망|장해|의료비|일당|골절|치료|간병|치매/.test(txt))left.push({p:l.p,s:txt,c:cur})}
 return {A,info,left}}
/* 목록과 상세에 나뉘어 적힌 같은 보험을 하나로. 하나로 정할 수 없으면 따로 두고 표시한다 */
function join(A){const B=A.filter(c=>c.product||c.insurer&&(c.rows.length||c.start)||c.rows.length),o=[];
 const fit=(c,x)=>!(c.kb&&x.kb)&&(noCmp(c.no,x.no)===1||noCmp(c.no,x.no)>=0&&!stCmp(c.st,x.st)&&(!c.insurer||!x.insurer||ck(c.insurer)===ck(x.insurer))&&(c.product&&x.product?near(c.product,x.product):!!c.insurer&&!!x.insurer)&&(!c.start||!x.start||c.start===x.start));
 for(const c of [...B.filter(c=>c.list),...B.filter(c=>!c.list)]){/* 한 표 안의 두 줄은 두 건, 다른 쪽에 다시 적힌 것은 같은 한 건 */let m=o.filter(x=>fit(c,x)&&(noCmp(c.no,x.no)===1||!(c.list&&x.lp?.has(c.pg))));{const e=m.filter(x=>noCmp(c.no,x.no)===1);if(e.length)m=e}
  if(m.length!==1){if(m.length>1)c.q.product='같은 이름의 보험이 여러 건이라 어느 것인지 확인이 필요해요';if(c.list)c.lp=new Set([c.pg]);o.push(c);continue}
  const x=m[0];if(c.list)(x.lp??=new Set).add(c.pg);if(c.product&&x.product&&pk(c.product).length>pk(x.product).length)x.product=c.product;for(const k of ['insurer','product','start','end','term','pay','cycle','renew','who','no','st'])x[k]||=c[k];
  if(x.fee==null)x.fee=c.fee;else if(c.fee!=null&&c.fee!==x.fee)x.q.fee=x.pg+'쪽은 '+won(x.fee)+', '+c.pg+'쪽은 '+won(c.fee)+'이에요. 맞는 것으로 적어 주세요';x.paid||=c.paid;
  for(const k in c.q)if(k==='product'?!x.product:!x.q[k]&&(k==='fee'?x.fee==null:!x[k]))x.q[k]=c.q[k];
  /* 같은 담보가 다른 제목의 쪽에 다시 적힌 것은 한 번만. 자세한 쪽을 남긴다 */
  for(const r of c.rows){const t=x.rows.find(q=>!q.took&&q.sc!==r.sc&&base(q.name)===base(r.name)&&q.amount===r.amount);if(t){t.took=t.ok=1;if(/상세/.test(r.sc))t.sc=r.sc;if(/갱신형\)$/.test(r.name)&&!/갱신형\)$/.test(t.name))t.name=r.name;t.kind||=r.kind;x.same=(x.same||0)+1}else{if(r.sum&&x.rows.some(q=>!q.sum)){r.off=true;r.q='담보를 모아 놓은 '+r.page+'쪽 표에만 있어요. 맞으면 넣어 주세요'}x.rows.push(r)}}for(const r of x.rows)delete r.took;
  x.last=Math.max(x.last||0,c.last||0);x.pg=Math.min(x.pg||c.pg,c.pg||x.pg)}
 /* 목록과 상세의 이름이 조금 달라 붙지 못한 것: 보험사와 가입한 날이 같고 보험료가 어긋나지 않으며 양쪽에 하나씩만 남았을 때만 잇고, 이었다고 알린다 */
 const free=o.filter(c=>c.insurer&&c.start),twin=(c,l)=>l.filter(x=>ck(x.insurer)===ck(c.insurer)&&x.start===c.start&&(x.fee==null||c.fee==null||x.fee===c.fee)&&noCmp(x.no,c.no)>=0&&!stCmp(x.st,c.st)),E0=free.filter(c=>c.list&&!c.rows.length),E1=free.filter(c=>!c.list&&c.rows.length);
 for(const c of E0){const a=twin(c,E1);if(a.length!==1||twin(a[0],E0).length!==1)continue;const x=a[0];for(const k of ['end','term','pay','cycle','renew','who','no','st'])c[k]||=x[k];if(c.fee==null)c.fee=x.fee;c.paid||=x.paid;c.rows=x.rows;c.q.product=x.pg+'쪽에는 ‘'+x.product+'’로 적혀 있어요. 같은 보험인지 봐 주세요';c.last=Math.max(c.last||0,x.last||0);c.fx=true;x.gone=1}
 for(let i=o.length;i--;)if(o[i].gone)o.splice(i,1);
 /* 상세 쪽이 따로 있는데 간단한 쪽에만 다른 금액으로 적힌 담보: 두 번 더하지 않게 빼 두고 알린다 */
 for(const c of o)if(c.rows.some(r=>/상세/.test(r.sc)))for(const r of c.rows)if(!r.ok&&!r.off&&!/상세/.test(r.sc)){r.off=true;r.q=r.page+'쪽에만 이렇게 적혀 있어요. 맞으면 넣어 주세요'}
 for(const c of o){for(const k of ['start','term','pay'])if(c[k]&&/읽지 못/.test(c.q[k]||''))delete c.q[k];if(c.fee!=null&&/^읽지 못/.test(c.q.fee||''))delete c.q.fee;/* 같은 표가 두 번 나온 자료 */const s=new Set;c.rows=c.rows.filter(r=>{const k=[flat(r.name),r.amount,r.page].join('|');if(!s.has(k)){s.add(k);return true}r.q||='같은 이름과 금액이 두 번 적혀 있어요';return true})}
 return o}
/* KB 보장분석 서식: 자리는 그대로 알고 있으므로 자리로 읽되, 모르는 줄에서 멈추지 않고 표시한다 */
function kb(P){const f=(p,x,X,y)=>p.filter(([a,b])=>a>=x&&a<X&&Math.abs(b-y)<=3).sort((a,b)=>a[0]-b[0]).map(t=>t[2]).join('').trim(),T=p=>flat(f(p,0,410,41)),l=P.find(p=>T(p).includes('전체계약리스트'));if(!l)return null;
 const A=[],info={name:flat(f(l,0,70,41)),issued:day(f(l,450,595,33))?.v||'',count:+f(l,200,310,120)||null,total:/\d/.test(f(l,400,595,120))?+f(l,400,595,120).replace(/\D/g,''):null},left=[];let c=null;
 P.forEach((p,i)=>{if(!T(p).includes('상품별가입담보상세'))return;const g=i+1,full=f(p,20,595,114),pt=/\s*\((\d+)\/(\d+)\)$/.exec(full),pr=full.replace(/\s*\(\d+\/\d+\)$/,'').trim(),ins=f(p,20,400,90),st=day(f(p,400,595,90))?.v||'';
  if(!(c&&+pt?.[1]>1&&c.product===pr&&c.start===st)){c=blank({insurer:comp(ins),product:pr,start:st,kb:1});A.push(c);c.pg=g;const [cy,pa,te]=flat(f(p,355,595,150)).split('/');c.cycle=cy||'';c.pay=/^0년/.test(pa||'')?'':payOnly(pa||'');c.term=/9999|^0세/.test(te||'')?'':termOf(te||'');c.end=day(f(p,100,390,172).split('~')[1]||'')?.v||'';const m=f(p,395,595,172);if(!/미제공/.test(m))set(c,'fee',m,'',g);c.who=flat(f(p,100,350,150).split('/')[1]||'')}
  c.last=g;const ys=[...new Set(p.filter(t=>t[1]>199&&t[1]<800&&t[0]>=20).map(t=>t[1]))].sort((a,b)=>a-b).filter((y,j,a)=>!j||y-a[j-1]>3);
  for(const y of ys){const n=f(p,90,360,y),a=f(p,500,595,y),k=f(p,58,90,y);if(!n||!/\d/.test(f(p,0,58,y))&&!a){const s=[k,n,f(p,360,500,y),a].join(' ').trim();if(/\d|[가-힣]{3}/.test(s)&&s.length>2&&!/^(?:번호|담보|구분)/.test(s))left.push({p:g,s,c});continue}const r=cover(c,{name:n,amt:/[억만천]$/.test(a)?a+'원':a,kind:k},g);r.type=f(p,360,500,y)}});
 return {A,info,left}}
/* 읽은 것 전체: 한 고객님의 계약들 */
function parse(src){let r=src.pages&&kb(src.pages),L;if(!r?.A.length){L=src.grid?gridLines(src.grid):quiet(linesOf(src.raw));if(!L.length)throw Error('글자가 없는 스캔이에요. 사진으로 된 자료는 아직 이 창에서 읽지 못합니다. 가입보험 등록에서 직접 적어 주세요.');r=read(L)}
 const C=join(r.A);if(!C.length)throw Error('보험이나 담보를 적은 표를 찾지 못했어요. 가입보험 등록에서 직접 적어 주세요.');
 const m={info:r.info,C,left:r.left.map(x=>({...x,c:C.indexOf(x.c)})),grid:!!src.grid};for(const c of C)c.on=true;const det=C.some(c=>c.product&&c.rows.length);for(const c of C)if(det&&!c.product&&c.rows.length&&c.rows.every(r=>r.sum)){c.on=false;c.all=1}/* 단위 없는 수: 백만이 넘는 수가 함께 있으면 원으로 적은 자료다. 아니면 사람이 고른다 */const U=C.flatMap(c=>c.rows).filter(r=>r.bare);if(U.some(r=>r.bare>=1e6))units(m,'원');return m}
function units(m,u){m.unit=u;for(const c of m.C)for(const r of c.rows)if(r.bare){r.amount=u?won(Math.round(r.bare*MUL[u])):'';r.q=u?'':'금액의 단위가 적혀 있지 않아요: '+r.raw}}
/* ---- 엑셀과 CSV ---- 엑셀은 압축을 이 기기에서 풀어 글과 날짜만 꺼낸다 */
const DEC=(b,e)=>new TextDecoder(e,{fatal:true}).decode(b);
const csv=t=>{const c=[',','\t',';'].sort((a,b)=>t.slice(0,2000).split(b).length-t.slice(0,2000).split(a).length)[0],R=[];let r=[],s='',q=0;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){s+='"';i++}else q=0}else s+=x}else if(x==='"'&&!s)q=1;else if(x===c){r.push(s);s=''}else if(x==='\n'||x==='\r'){if(x==='\r'&&t[i+1]==='\n')i++;r.push(s);R.push(r);r=[];s=''}else s+=x}if(s||r.length){r.push(s);R.push(r)}return R};
const html=t=>[...new DOMParser().parseFromString(t,'text/html').querySelectorAll('table')].filter(x=>!x.querySelector('table')).map(x=>[...x.rows].map(r=>[...r.cells].flatMap(c=>[c.textContent,...Array(Math.min(50,c.colSpan||1)-1).fill('')])));
async function unzip(u){const v=new DataView(u.buffer,u.byteOffset,u.byteLength);let e=u.length-22;for(;e>=0&&v.getUint32(e,true)!==0x06054b50;e--);if(e<0)throw Error('엑셀 파일을 열지 못했어요.');const n=v.getUint16(e+10,true),F=new Map;let o=v.getUint32(e+16,true);for(let i=0;i<n;i++){const a=v.getUint16(o+28,true),name=new TextDecoder().decode(u.subarray(o+46,o+46+a));F.set(name,{m:v.getUint16(o+10,true),z:v.getUint32(o+20,true),w:v.getUint32(o+24,true),at:v.getUint32(o+42,true)});o+=46+a+v.getUint16(o+30,true)+v.getUint16(o+32,true)}
 return async k=>{const f=F.get(k);if(!f)return '';if(f.w>6e7)throw Error('엑셀 파일이 너무 커요.');const s=f.at+30+v.getUint16(f.at+26,true)+v.getUint16(f.at+28,true),b=u.subarray(s,s+f.z);if(!f.m)return new TextDecoder().decode(b);return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}}
async function xlsx(u){const get=await unzip(u),X=async k=>{const t=await get(k);return t?new DOMParser().parseFromString(t,'application/xml'):null},all=(d,n)=>d?[...d.getElementsByTagNameNS('*',n)]:[],txt=e=>all(e,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('');
 const wb=await X('xl/workbook.xml');if(!wb)throw Error('엑셀 파일을 열지 못했어요.');const rel=new Map(all(await X('xl/_rels/workbook.xml.rels'),'Relationship').map(r=>[r.getAttribute('Id'),r.getAttribute('Target')])),ss=all(await X('xl/sharedStrings.xml'),'si').map(txt),st=await X('xl/styles.xml'),nf=new Map(all(st,'numFmt').map(n=>[n.getAttribute('numFmtId'),n.getAttribute('formatCode')||''])),xf=all(all(st,'cellXfs')[0],'xf').map(x=>{const i=x.getAttribute('numFmtId')||'0';return +i>=14&&+i<=22||/y|m.*d|년/i.test((nf.get(i)||'').replace(/"[^"]*"|\[[^\]]*\]/g,s=>/년/.test(s)?'년':''))});
 const base=all(wb,'workbookPr')[0]?.getAttribute('date1904')==='1'?24107:25569,out=[];
 for(const s of all(wb,'sheet').slice(0,60)){if(/hidden/i.test(s.getAttribute('state')||''))continue;const t=rel.get(s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||s.getAttribute('r:id'))||'',d=await X(t[0]==='/'?t.slice(1):'xl/'+t.replace(/^\.\//,'')),R=[];
  for(const r of all(d,'row')){const y=(+r.getAttribute('r')||R.length+1)-1;if(y>20000)break;const o=R[y]=[];for(const c of all(r,'c')){const a=/^([A-Z]+)/.exec(c.getAttribute('r')||'')?.[1],x=a?[...a].reduce((n,l)=>n*26+l.charCodeAt(0)-64,0)-1:o.length;if(x>400)continue;const k=c.getAttribute('t'),v=all(c,'v')[0]?.textContent??'';o[x]=k==='s'?ss[+v]||'':k==='inlineStr'?txt(c):k==='e'?'':v!==''&&k!=='str'&&k!=='b'&&xf[+c.getAttribute('s')||0]&&+v>1?new Date(Math.round((+v-base)*864e5)).toISOString().slice(0,10):v}for(let x=0;x<o.length;x++)o[x]??=''}
  for(let y=0;y<R.length;y++)R[y]??=[];if(R.some(r=>r.some(Boolean)))out.push(R)}
 return out}
const sheet=/\.(xlsx|xlsm|csv|tsv|txt|xls|html?)$/i;
async function grid(name,buf){const u=new Uint8Array(buf);let g;if(u[0]===0x50&&u[1]===0x4b)g=await xlsx(u);else if(u[0]===0xd0&&u[1]===0xcf)throw Error('옛 엑셀(xls)이거나 암호가 걸린 엑셀이에요. 엑셀에서 열어 xlsx로 다시 저장해 주세요.');else{let t;if(u[0]===255&&u[1]===254)t=new TextDecoder('utf-16le').decode(u);else try{t=DEC(u,'utf-8')}catch{try{t=DEC(u,'euc-kr')}catch{throw Error('글자를 읽지 못했어요. 다른 형식으로 저장해 주세요.')}}t=t.replace(/^\ufeff/,'');g=/<table/i.test(t)?html(t):[csv(t)]}if(!g.some(s=>s.some(r=>r.some(x=>String(x).trim()))))throw Error('내용이 비어 있어요.');return g}
/* ---- 등록 창과 잇기 ---- */
const M=new Map,PASS=/다른 서식|확인 필요 · 원문|페이지 비율|불일치 · 목록|합계가 다릅니다|읽지 못했습니다|건수를 확인|누락됐습니다|PDF 작성일이 없거나|글자가 없는/;
/* 원래 읽기가 되면 그대로 쓴다. 서식이 달라 멈춘 것만 여기서 읽는다. 다른 고객님, 동명이인, 나이와 성별이 다른 것은 원래대로 멈춘다 */
function pick({hash,pages,raw,grid,people,day,kb:orig}){const o=M.get(hash);if(o?.done){const c=people.find(p=>String(p.id)===o.cid);if(c)return {c,r:o.done};o.done=null}
 if(!o&&pages)try{return orig(pages,people,day)}catch(e){if(e.join81||!PASS.test(e.message))throw e}
 const m=o||parse({pages,raw,grid});M.set(hash,m);const n=flat(m.info.name),same=n?people.filter(p=>flat(p.name)===n):[];if(!o)m.cid=same.length===1?String(same[0].id):'';
 if(!o&&n&&!same.length&&!/[*○●]/.test(n))throw Object.assign(Error('아직 등록되지 않은 고객입니다.'),{join81:{name:n,age:null,sex:'',issued:m.info.issued}});
 throw Object.assign(Error('읽은 내용을 확인해 주세요'),{any81:m})}
const need=c=>['insurer','product'].filter(k=>!c[k].trim()).concat(real(c.start)?[]:['start']),bad=r=>!r.off&&!(r.name.trim()&&money(r.amount)?.n>0),other=(c,n)=>{const w=flat(c.who);return !!w&&!!n&&(/[*○●]/.test(w)?w.length!==n.length||[...w].some((x,i)=>!/[*○●]/.test(x)&&x!==n[i]):w!==n)},open=(m,n)=>m.C.reduce((t,c)=>t+(c.on?need(c).length+c.rows.filter(bad).length+(other(c,n)&&!c.mine?1:0):0),0);
const gone=c=>/실효|해지|만기/.test(c.st),same3=c=>[ck(c.insurer),pk(c.product),c.start].join('|'),twice=m=>{const on=m.C.filter(c=>c.on&&c.product&&c.start&&!gone(c));return on.filter(c=>on.filter(x=>same3(x)===same3(c)).length>1)};
const G=[['사망',/사망/],['후유장해',/후유장해|장해/],['골절·화상',/골절|화상/],['수술',/수술/],['입원',/입원/],['진단',/진단/],['치료',/치료/]];
function done(m,today){const I=m.issued,out=m.C.filter(c=>c.on).map(c=>{const fee=c.paid?0:c.fee,p=flat(c.product),purpose=/실손의료|실손보험|실비보험/.test(p)?'indemnity':/저축보험|연금보험|연금저축|저축성보험/.test(p)?'savings':/치아|어린이|통합보험|진단비|건강|케어프리|암보험|상해보험|운전자|종합보험|간병|치매|유병자|간편|질병보험|수술보험|입원보험/.test(p)?'health':'';
  const rows=c.rows.filter(r=>!r.off).map((r,i)=>({n:String(i+1),kind:r.kind,name:tidy(r.name),type:r.type||'',amount:tidy(r.amount).replace(/원?$/,'원'),page:r.page})),g=new Map;
  for(const r of rows){const k=r.kind==='실손'?'실손의료비':(G.find(x=>x[1].test(r.name))||['기타'])[0];g.has(k)||g.set(k,[]);g.get(k).push(r.n+'. '+r.name+' · '+r.amount+' ('+r.page+'쪽'+(r.kind?'':'·종류 확인')+')')}
  const off=c.rows.filter(r=>r.off).length,first=c.pg||1,last=Math.max(first,c.last||first);
  return {insurer:comp(c.insurer),product:tidy(c.product),start:c.start,end:c.end||'',state:gone(c)?c.st:'',paid:!!c.paid,cycle:c.cycle||'',originalFee:c.fee,fee,pay:c.pay||'',period:c.term||'',renewal:c.renew||'',first,last,rows,purpose,subtype:purpose==='savings'?(/연금/.test(p)?'annuity':'saving'):'',coverage:[...g].map(([k,l])=>'['+k+']\n'+l.join('\n')).join('\n\n'),
   memo:[gone(c)?'자료에 적힌 계약 상태: '+c.st:'','보장분석 작성 '+I+' · 조회 '+today+' · '+(first===last?first:first+'~'+last)+'쪽 · 제목으로 읽고 사람이 확인',c.end?'보험기간 '+c.start+' ~ '+c.end+(c.end<today?' · 종료일 경과':' · 유지 여부 별도 확인'):'만기일 확인 필요',c.paid?'납입완료 · 현재 월 납입액 0원':fee==null?'보험료 미제공':'',!c.pay?'납입기간 확인 필요':'',!c.term?'만기 표기 확인 필요':'',c.renew?'갱신 구분: '+c.renew:'계약 갱신 구분 확인',off?'등록하며 뺀 담보 '+off+'줄':''].filter(Boolean).join('\n')}});
 /* 사람이 둘 다 두기로 한 이름이 같은 계약: 하나로 합치지 않고 따로 등록한다 */const K=v=>[ck(v.insurer),pk(v.product),v.start].join('|');for(const v of out){const l=out.filter(x=>K(x)===K(v));if(l.length>1){v.dup=l.indexOf(v)+1;v.memo+='\n같은 날 같은 상품으로 가입한 서로 다른 계약 '+l.length+'건 가운데 '+v.dup+'번째'}}
 return {issued:I,total:out.reduce((s,v)=>s+(v.fee??0),0),contracts:out.sort((a,b)=>b.start.localeCompare(a.start))}}
/* ---- 확인하는 표 ---- 등록 창 안의 파일 줄에 펼친다. 고치면 그 자리에서 다시 센다 */
const CSS='.ay{color:#25203d;line-height:1.55}.ay *{box-sizing:border-box}.ay p{margin:8px 0}.ay .top{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.ay label{display:grid;gap:4px;font-size:14px;color:#55516b;min-width:0}.ay input:not([type=checkbox]),.ay select{width:100%;min-height:44px;padding:8px 10px;border:1px solid #cfd3df;border-radius:10px;font:inherit;font-size:16px;color:#1f2430;background:#fff}.ay .q input,.ay .q select,.ay tr.q input{border-color:#d9a21b;background:#ffeec2;color:#6b4700}.ay em{font-style:normal;color:#8a5b00;font-size:13px}.ay .say{background:#fff1c9;color:#6b4700;border-left:4px solid #d9a21b;border-radius:8px;padding:10px 12px}.ay .say.ok{background:#eefaf3;color:#1c6b42;border-color:#2c9a62}.ay .con{border:1px solid #dfe2ea;border-radius:14px;margin:12px 0;background:#fff;overflow:hidden}.ay .con.off{opacity:.6}.ay .con>header{display:flex;gap:10px;align-items:center;padding:12px 14px;background:#f5f6f9}.ay .con>header input{width:22px;height:22px;flex:none;accent-color:#4b2f86}.ay .con>header b{display:block;font-size:17px;overflow-wrap:anywhere}.ay .con>header span{color:#55516b;font-size:14px}.ay .con>header i{margin-left:auto;font-style:normal;font-size:14px;font-weight:700;white-space:nowrap;padding:4px 10px;border-radius:99px;background:#e6f6ec;color:#1c6b42}.ay .con>header i.w{background:#ffeec2;color:#7a5200}.ay .con .in{padding:12px 14px}.ay .f{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ay table{width:100%;border-collapse:collapse;margin-top:12px}.ay th{text-align:left;font-size:13px;color:#55516b;padding:6px 4px;border-bottom:1px solid #dfe2ea}.ay td{padding:4px;border-bottom:1px solid #eef0f4;vertical-align:top;font-size:15px;overflow-wrap:anywhere}.ay td:nth-child(2){width:150px;text-align:right}.ay td:nth-child(2) input{text-align:right}.ay td:nth-child(3){width:64px;text-align:right}.ay td.t{padding:9px 4px}.ay tr.off td{text-decoration:line-through;color:#8b8fa0}.ay button{min-height:42px;border:0;border-radius:10px;padding:8px 14px;font:inherit;font-weight:650;background:#eef0f5;color:#2f3550;cursor:pointer}.ay td button{padding:6px 10px;font-size:14px}.ay .go{background:linear-gradient(100deg,#3b2f86,#7b3191);color:#fff;width:100%;min-height:50px;font-size:17px;margin-top:6px}.ay .go:disabled{background:#c9ccd8;color:#fff;cursor:default}.ay details>summary{cursor:pointer;padding:10px 0;color:#3f3470;font-weight:650}.ay td button{white-space:nowrap}.ay .fx>summary{padding:4px 0 10px}.ay .con.done .in{padding:4px 14px 6px}@media(max-width:600px){.ay table,.ay tbody{display:block}.ay thead{display:none}.ay tbody tr{display:grid;grid-template-columns:1fr auto auto;gap:4px 8px;align-items:center;padding:6px 0;border-bottom:1px solid #eef0f4}.ay tbody td{border:0;padding:0!important;width:auto!important}.ay tr.e{grid-template-columns:1fr auto}.ay tr.e td:first-child{grid-column:1/-1}.ay .top,.ay .f{grid-template-columns:1fr 1fr}.ay .f .w{grid-column:1/-1}.ay .top label:first-child{grid-column:1/-1}.ay .top label{grid-column:1/-1}.ay td:nth-child(2){width:112px}.ay td:nth-child(3){width:62px}.ay .con>header i{font-size:13px}}';
function show(box,m,{people,day:today,again,busy}){const d=box.ownerDocument,el=(p,t,s,k)=>{const e=d.createElement(t);if(s!=null)e.textContent=s;if(k)e.className=k;p.append(e);return e};if(!d.getElementById('ay-css')){const s=el(d.head,'style',CSS);s.id='ay-css'}
 box.open=true;const R=el(box,'div',null,'ay'),top=el(R,'p',null,'say'),A=el(R,'div',null,'top');top.setAttribute('role','status');m.issued??=m.info.issued;
 const who=el(A,'label','어느 고객님의 자료인가요?'),sel=el(who,'select');for(const [v,t] of [['','고객님 고르기'],...people.map(p=>[String(p.id),p.name+(p.birth?' ('+String(p.birth).slice(0,4)+'년생)':'')])]){const o=el(sel,'option',t);o.value=v}sel.value=m.cid||'';sel.onchange=()=>{m.cid=sel.value;draw()};
 const dl=el(A,'label','자료를 만든 날'),di=el(dl,'input');di.type='date';di.max=today;di.value=m.issued||'';di.onchange=()=>{m.issued=di.value;tell()};
 if(!m.unit&&m.C.some(c=>c.rows.some(r=>r.bare))||m.asked){m.asked=1;const a=el(A,'label','금액 단위가 적혀 있지 않아요. 원본은?',m.unit?'':'q'),s=el(a,'select');for(const [v,t] of [['','단위 고르기'],['만원','만원 (3,000이면 3천만원)'],['원','원'],['천원','천원']]){const o=el(s,'option',t);o.value=v}s.value=m.unit||'';s.onchange=()=>{units(m,s.value);a.className=s.value?'':'q';draw()}}
 const list=el(R,'div'),end=el(R,'div'),go=el(R,'button','확인했어요. 이어서 보기','go');go.type='button';
 const me=()=>people.find(p=>String(p.id)===m.cid),nm=()=>flat(me()?.name),dup=()=>people.filter(p=>flat(p.name)===nm()).length>1;
 function tell(){const n=open(m,nm()),on=m.C.filter(c=>c.on),w=[];who.className=m.cid?'':'q';const okd=real(m.issued||'')&&m.issued<=today;dl.className=okd?'':'q';
  if(!m.cid)w.push('고객님을 골라 주세요.');else if(dup())w.push('이름이 같은 고객님이 계셔서 여기서는 등록할 수 없어요. 가입보험 등록에서 직접 적어 주세요.');if(!okd)w.push('자료를 만든 날을 적어 주세요.');if(n)w.push('노란 칸 '+n+'곳을 고치거나 빼 주세요.');if(!on.length)w.push('등록할 보험을 하나 이상 골라 주세요.');
  const s=['보험 '+m.C.filter(c=>!c.all).length+'건, 담보 '+m.C.reduce((t,c)=>t+(c.all?0:c.rows.filter(r=>!r.off).length),0)+'줄을 읽었어요. 아직 저장하지 않았습니다.'+(w.length?'':' 맞으면 맨 아래 단추를 눌러 주세요.')],c=m.info.count,t=m.info.total,f=m.C.reduce((a,c)=>a+(c.paid||gone(c)?0:c.fee||0),0),x=[],e=on.filter(c=>!c.rows.some(r=>!r.off)),tw=twice(m);if(tw.length)x.push('회사, 상품, 가입한 날이 같은 보험이 '+tw.length+'건 있어요. 서로 다른 계약이면 그대로 두시고, 같은 계약이면 하나만 남기고 체크를 풀어 주세요.');if(e.length)x.push('담보가 없는 보험 '+e.length+'건: '+e.map(c=>(c.insurer+' '+c.product).trim()).join(', ')+'. 이대로 등록하면 보장내역이 비어 있어요. 담보가 적힌 상세 쪽까지 있는 자료를 넣거나, 아래에서 담보를 적어 주세요.');if(c!=null&&c!==m.C.filter(c=>!c.all).length)x.push('자료에는 '+c+'건이라고 적혀 있어요. 빠진 보험이 있는지 원본과 맞춰 봐 주세요.');if(t&&t!==f)x.push('자료의 보험료 합계는 '+won(t)+', 읽은 합계는 '+won(f)+'이에요.');
  top.className='say'+(w.length||x.length?'':' ok');top.replaceChildren();for(const l of [...s,...x,...w])el(top,'div',l);go.disabled=!!w.length;go.textContent=w.length?'노란 칸을 채우면 이어집니다':'확인했어요. 이어서 보기'}
 function draw(){list.replaceChildren();m.C.forEach((c,i)=>card(c,i));end.replaceChildren();const L=m.left.filter(x=>!x.used);if(L.length){const b=el(end,'details');b.open=true;el(b,'summary','어느 보험인지 모르는 줄 '+L.length+'개');for(const x of L){const r=el(b,'label',x.p+(m.grid?'번째 시트':'쪽')+': '+x.s,'q'),s=el(r,'select'),o=el(s,'option','넣을 보험 고르기 (안 고르면 등록하지 않아요)');o.value='';m.C.forEach((c,i)=>{const o=el(s,'option',(c.insurer+' '+c.product).trim()||'이름 없는 보험 '+(i+1));o.value=i});s.onchange=()=>{if(s.value==='')return;const g=/^(.*?)\s*([\d,.]+\s*(?:억|만|천)?\s*[\d,.만천]*\s*원?)$/.exec(x.s),c=m.C[+s.value];x.used=1;cover(c,{name:(g?g[1]:x.s).replace(/^\d+[.)]?\s+/,''),amt:g?g[2]:''},x.p);draw()}}}tell()}
 function card(c,i){const b=el(list,'section',null,'con'),h=el(b,'header'),cb=el(h,'input'),t=el(h,'div'),b1=el(t,'b'),s1=el(t,'span'),st=el(h,'i'),inn=el(b,'div',null,'in');cb.type='checkbox';cb.checked=c.on;cb.setAttribute('aria-label','이 보험 등록하기');cb.onchange=()=>{c.on=cb.checked;mark();tell()};
  const X=el(inn,'details',null,'fx');el(X,'summary','보험 정보 고치기');X.open=c.fx??(c.on&&need(c).length>0||Object.values(c.q).some(Boolean));X.ontoggle=()=>{c.fx=X.open};const F=el(X,'div',null,'f'),in1=(k,l,wide,o={})=>{const a=el(F,'label',l,wide?'w':''),e=el(a,'input');if(o.type)e.type=o.type;e.value=o.get?o.get():c[k]||'';if(o.ph)e.placeholder=o.ph;const n=el(a,'em',c.q[k]||'');e.oninput=()=>{delete c.q[k];n.textContent='';o.set?o.set(e):c[k]=e.value.trim();mark();tell()};a.k=k;return a},
  fs=[in1('insurer','보험사'),in1('product','상품 이름',1),in1('start','가입한 날',0,{type:'date'}),in1('fee','월 보험료',0,{ph:'모르면 비워 두기',get:()=>c.paid?'0원':c.fee==null?'':c.fee.toLocaleString('ko-KR')+'원',set:e=>{const v=e.value.trim(),n=money(v,'원');c.fee=v?n?.n??null:null;c.paid=!!c.paid&&c.fee===0;if(v&&c.fee==null)c.q.fee='숫자로 적어 주세요'}}),in1('pay','내는 기간',0,{ph:'예: 20년'}),in1('term','보장 기간',0,{ph:'예: 90세'})];
  if(other(c,nm())){const p=el(inn,'p','이 보험의 피보험자는 '+c.who+'(으)로 적혀 있어요. ','say'),k=el(p,'button',c.mine?'다시 확인하기':'고른 고객님 보험이 맞아요');k.type='button';k.onclick=()=>{c.mine=!c.mine;draw()}}
  if(gone(c))el(inn,'p','자료에 ‘'+c.st+'’로 적혀 있어요. 등록하면 지난 보험에 남고, 합계에는 넣지 않아요.','say');
  const D=el(inn,'details'),sm=el(D,'summary');D.open=c.opened??(c.on&&c.rows.some(r=>bad(r)||r.q));D.ontoggle=()=>{c.opened=D.open};const T=el(D,'table'),hr=el(el(T,'thead'),'tr');['담보','가입금액',''].forEach(x=>el(hr,'th',x));const B=el(T,'tbody');
  c.rows.forEach(r=>{const tr=el(B,'tr'),a=el(tr,'td'),v=el(tr,'td'),z=el(tr,'td'),edit=r.edit||bad(r)||!!r.q;if(edit&&!r.off){const n=el(a,'input');n.value=r.name;n.setAttribute('aria-label','담보 이름');n.oninput=()=>{r.name=n.value;st2()};el(a,'em',[r.q,r.page+(m.grid?'번째 시트':'쪽')].filter(Boolean).join(' · '));const w=el(v,'input');w.value=r.amount;w.placeholder='금액';w.setAttribute('aria-label',r.name+' 가입금액');w.oninput=()=>{r.amount=w.value;st2()};w.onchange=()=>{const k=money(w.value);if(k?.n){r.amount=w.value=won(k.n)}st2()}}else{a.className=v.className='t';a.textContent=r.name;if(r.off&&r.q){const e=el(a,'em',' '+r.q);e.style.display='inline-block'}v.textContent=r.amount||r.raw}
   const st2=()=>{tr.className=(r.off?'off':bad(r)?'q':'')+(edit&&!r.off?' e':'');mark();tell()},k=el(z,'button',r.off?'넣기':'빼기');k.type='button';k.setAttribute('aria-label',r.name+(r.off?' 다시 넣기':' 빼기'));k.onclick=()=>{r.off=!r.off;c.opened=true;draw()};tr.className=(r.off?'off':bad(r)?'q':'')+(edit&&!r.off?' e':'')});
  const add=el(D,'button','담보 한 줄 더하기');add.type='button';add.style.marginTop='10px';add.onclick=()=>{c.rows.push({name:'',amount:'',kind:'',type:'',page:c.pg||1,q:'직접 적는 줄',raw:'',edit:1});c.opened=true;draw()};
  function mark(){const n=need(c),q=n.length+c.rows.filter(bad).length+(other(c,nm())&&!c.mine?1:0);for(const a of fs)a.className=(a.k==='product'?'w ':'')+(n.includes(a.k)||c.q[a.k]?'q':'');b1.textContent=c.all?'전체를 모아 놓은 담보 표':c.product||'상품 이름을 적어 주세요';s1.textContent=[c.insurer,c.start&&c.start.replace(/-0?/g,'.')+' 가입',gone(c)?c.st+'된 보험':'',c.no&&twice(m).includes(c)?'계약번호 끝 '+c.no.slice(-4):'',c.paid?'다 냈음':c.fee==null?'보험료 모름':(/연납|일시납/.test(c.cycle||'')?c.cycle+' ':'월 ')+c.fee.toLocaleString('ko-KR')+'원',c.pay&&(/^\d+년$/.test(c.pay)?c.pay+' 동안 냄':c.pay),c.term&&(/^\d+[세년]$/.test(c.term)?c.term+(/년/.test(c.term)?' 보장':'까지 보장'):c.term),c.renew].filter(Boolean).join(' · ');b.className='con'+(c.on?'':' off');if(c.all&&!c.on)s1.textContent='보험별로 적힌 담보와 겹쳐서 넣지 않았어요';st.textContent=!c.on?'등록 안 함':q?'확인 '+q+'곳':'잘 읽음';st.className=c.on&&q?'w':'';const k=c.rows.filter(r=>!r.off).length;sm.textContent=k?'담보 '+k+'개 보기':'담보가 없어요. 눌러서 적기';if(c.on&&!q&&!k){st.textContent='담보 없음';st.className='w'}}mark()}
 go.onclick=()=>{if(busy()||go.disabled||open(m,nm())||!m.cid||dup())return;m.done=done(m,today);again()};draw();return R}
const count=m=>open(m,'');
/* 글꼴이 들어 있지 않은 한글 PDF: 글자표(room/cmap.js)는 필요할 때 한 번만 부른다 */
let cm;const table=()=>cm??=new Promise((y,n)=>{const e=document.createElement('script');e.src='room/cmap.js?v=1';e.onload=()=>y(window.IECMAP);e.onerror=()=>{cm=null;e.remove();n(Error('한글 글자표를 불러오지 못했어요. 다시 넣어 주세요.'))};document.head.append(e)});
const cmap1=async n=>{const b=(await table())[n];if(!b)throw Error('글자표 없음 '+n);return Uint8Array.from(atob(b),c=>c.charCodeAt(0))};
class CMap{async fetch(q){if(q.kind){if(q.kind!=='cMapUrl')throw Error('없는 자료');return cmap1(q.filename.replace(/\.bcmap$/,''))}return {cMapData:await cmap1(q.name),isCompressed:true,compressionType:1}}}
return {page,pick,CMap,grid,sheet,show,count,parse,done,money,day,read:h=>!!M.get(h)?.done,back:h=>{const m=M.get(h);if(m)m.done=null},forget:()=>M.clear()}})();
