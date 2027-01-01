/* 이음온 자료와 허브 원본 화면의 저장 칸을 맞추는 다리.
   1. 이음온 자료를 원본 모양으로 바꾼 것(shape)을 지난번에 맞춘 것(snap)과 견주어, 바뀐 칸만 원본에 적는다.
   2. 원본 줄도 지난번 줄(last)과 견주어, 바뀐 칸만 이음온에 적는다.
   그래서 한쪽에만 있는 내용(원본의 상태 이름, 등록일, 자동차 견적 등)이 오가는 동안 지워지지 않는다.
   모든 연결은 이름이 아니라 고유번호로 한다. */
const BRIDGE=({cos,S,C,G,view,db})=>{
const UID=window.IELINK?.who?.uid||'WD23000',ID={b:901,s:902},idOf=k=>ID[k]??=ro?EID.next():1000+(+k.slice(1)||0),kOf=n=>Object.keys(ID).find(k=>ID[k]==n),eid=EID;
const TB={c:'wd_partners_customers',i:'wd_partners_contracts',l:'wd_partners_communications',q:'wd_partners_claim_records',r:'wd_partners_design_requests'};
const js=v=>JSON.stringify(v??null),cp=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),rows=t=>db[TB[t]||t]??=[],T=()=>new Date(Date.now()+324e5).toISOString().slice(0,10);
/* 금액: 적지 않음(null)과 0원은 다르다 */
const pid=PID;
const amt=v=>v==null||String(v).trim()===''?null:num(v),man=n=>n==null||n===''?'':Number(n).toLocaleString('ko-KR'),num=s=>+String(s??'').replace(/\D/g,'')||0,md=s=>{const d=String(s||T()).slice(0,10);return `${+d.slice(5,7)}.${+d.slice(8,10)}`};
const day=t=>{const m=/^(\d+)\.(\d+)$/.exec(t||'');if(!m)return T();const n=new Date(),y=n.getFullYear()-(+m[1]>n.getMonth()+1?1:0);return `${y}-${m[1].padStart(2,'0')}-${m[2].padStart(2,'0')}`};
const PUR={보장성보험:'health',저축성보험:'savings',실손보험:'indemnity'},RUP={health:'보장성보험',savings:'저축성보험',indemnity:'실손보험'},NOCO='보험사 미입력',WT=['영업관리','단순문의','자료전달','자동차보험','청구문의','기타'],ST=['진행 중','고객 확인 대기','보험사 확인 대기','보류','완료'],QS={'접수 전':'접수전','접수 완료':'접수완료','지급 완료':'지급완료','진행 중':'진행중'},SQ=Object.fromEntries(Object.entries(QS).map(([a,b])=>[b,a]));
const coOf=i=>i.co||(/^(실손|종합|운전자|어린이|자동차|건강|암|정기|종신|연금)/.test(i.pr||'')||!cos().some(c=>(i.pr||'').startsWith(c))?NOCO:cos().find(c=>i.pr.startsWith(c)));
const sameCo=n=>{const a=cos(),z=s=>String(s||'').replace(/\s|보험|주식회사/g,'').replace(/손해$/,'손').replace(/해상화재$|화재해상$/,'해상');return a.find(x=>x===n)||a.find(x=>z(x)===z(n))||n};
/* 빈칸은 빈칸으로 오간다. 화면에는 이 말로 보인다 */
const NOJ='적은 내용 없음',jobOut=q=>q.job===NOJ?'':q.job,jobIn=v=>String(v||'').trim().slice(0,40)||NOJ,both=c=>[c.reply,c.proposal].filter(Boolean).join('\n');
/* 상태를 되돌려도 의뢰는 남는다. 보냄을 거두면 작성 중, 회신을 지우면 다시 회신 대기 */
const stat=(q,sent)=>{if(!sent)q.st=0;else if(!q.st)q.st=q.rp?2:1};
let snap={},last={},back=0;const PC=9020001;
/* 업무기록 글머리 세 줄(다음 진행 목표, 업무 제목, 처리 상태)을 원본과 같은 순서로 풀고 다시 붙인다. 이음온에서 고치지 않은 것은 원본 그대로 둔다 */
const MK=[['gl',/^\[다음\s*진행\s*목표\s*:\s*([^\]]+)\]\s*\n*/],['t',/^\[업무\s*제목\s*:\s*([^\]]+)\]\s*\n*/],['st',/^\[처리\s*상태\s*:\s*([^\]]+)\]\s*\n*/]];
const recIn=c=>{const o={gl:'',t:'',st:''};let b=String(c||'');for(const [k,re] of MK){const m=re.exec(b);if(m){o[k]=m[1].trim();b=b.slice(m[0].length)}}o.b=b.trim();return o};
const recOut=(l,wd)=>{const m=l[4]||{},o=m.o||{},st=wd?'완료':o.st&&m.st===o.sv?o.st:m.st||'진행 중',h=(m.gl?`[다음 진행 목표: ${m.gl}]\n`:'')+(m.o&&!o.t&&l[1]===o.tv?'':`[업무 제목: ${l[1]}]\n`)+(m.o&&!o.st&&st===o.sv?'':`[처리 상태: ${st}]\n`),b=o.nb&&l[3]===o.bv?'':l[3];return h?h+'\n'+b:b};
/* 다음 연락을 마쳤는지는 원본 customerNextTask와 같은 규칙으로 본다. 업무를 마친 것(처리 상태)과 다음 연락을 지킨 것은 따로다 */
const nextDone=(r,d)=>!!d.nextDoneAt||(d.contactDone===true||r.contact_done===true)&&recIn(r.content??d.content).st!=='완료';
/* 새 의뢰서는 연습 드라이브에 개정판으로 쌓인다. 번호(날~의뢰)마다 가장 새 판을 읽는다 */
const drv=()=>{const m=new Map();for(const f of db.__gd||db.__gdx||[])if(f.appProperties?.wdDesignSnapshot==='59'&&!f.trashed&&f.bytes)try{const r=JSON.parse(new TextDecoder().decode(f.bytes));if(!(m.get(r.month)?.revision>=r.revision))m.set(r.month,r)}catch{}return m};
const dkey=q=>q.dk||`${day(q.at)}~ie${q.id}`,said=q=>q.rs||(q.rp?[q.rp.fee&&'월 보험료 '+q.rp.fee+'원',q.rp.can&&'암 진단비 '+q.rp.can,q.rp.say].filter(Boolean).join('\n'):'');
/* 이음온의 의뢰 가운데 드라이브에 없거나 달라진 것 */
function reqs(){const m=drv(),o=[];for(const q of S().rq){if(!C[q.who])continue;const key=dkey(q),was=m.get(key)?.plan.record,c=was?.companies.find(c=>sameCo(c.name)===q.co),me=/~ie/.test(key),v={key,who:String(idOf(q.who)),name:C[q.who].n,co:q.co,job:me||!was||q.ed?jobOut(q):null,sent:q.st>0,reply:said(q)};
  if(was&&c&&!!c.sent===v.sent&&both(c)===v.reply&&(v.job===null||was.cover===v.job)&&was.names?.[v.who]===undefined&&m.get(key).plan.clients.find(p=>String(p.id)===v.who)?.name===v.name)continue;q.dk=key;q.ed=0;if(v.reply)q.rs=v.reply;o.push(v)}
 for(const x of S().rx||[]){const r=m.get(x.key)?.plan.record,c=r?.companies.find(c=>sameCo(c.name)===x.co);if(!c)continue;if(r.companies.length>1)o.push({key:x.key,who:x.who,co:x.co,del:1});else for(const f of db.__gd||[])if(f.appProperties?.wdDesignSnapshot==='59'&&f.appProperties.month===x.key){f.trashed=true;window.IEHUB?.wr?.file(f)}}return o}
/* 의뢰마다 드라이브에 있는 가장 새 판 번호 */
const heads=()=>[...drv()].map(([k,r])=>[k,r.revision]);
const seen=()=>{const d=S().dq??={};S().rx=[];for(const [k,r] of drv())d[k]=js(r.plan.record)};
function takeReq(){const s=S(),d=s.dq??={},V=drv();let n=0;for(const k of Object.keys(d))if(!V.has(k)){delete d[k];const b=s.rq.length;s.rq=s.rq.filter(q=>q.dk!==k);n+=b-s.rq.length}
 for(const [key,row] of drv()){const r=row.plan.record,sig=js(r);if(d[key]===sig)continue;const old=d[key]?JSON.parse(d[key]):null;d[key]=sig;const live=new Set;
  for(const id of [r.customerId,...(r.otherCustomers||[])]){const k=kOf(id);if(!k||!C[k])continue;
   for(const c of r.companies){const co=sameCo(c.name);if((s.rx||[]).some(x=>x.key===key&&x.who===k&&x.co===co))continue;live.add(k+co);let q=s.rq.find(q=>q.dk===key&&q.co===co&&q.who===k);if(!q){q={id:200+s.nextId++,co,who:k,job:'',at:md(row.plan.day),st:0,to:s.off[co]?'sub':'main',rp:null,dk:key};s.rq.push(q)}
    {const j=jobIn(r.cover||r.direction);if(ro&&q.oq&&old&&j!==q.job)q.ed=1;q.job=j}stat(q,c.sent);const say=both(c),w0=old?.companies.find(c=>sameCo(c.name)===co);/* 이력에서 지운 회신만 지운다. 협업실에 방금 적어 아직 이력에 없는 회신은 그대로 둔다 */if(!say&&q.rs&&w0&&both(w0)){q.rs='';q.rp=null;if(q.st>1)q.st=1}if(say&&say!==q.rs&&!(q.rp&&w0&&both(w0)===say)){q.rs=say;q.rp={file:c.proposal?'회신에 적힌 제안서':'',fee:'',can:'',ren:'',gap:'',uw:{},say:c.reply||'',via:'회신함',...(q.rp||{}),say};q.st=2}n++}}
  s.rq=s.rq.filter(q=>q.dk!==key||live.has(q.who+q.co)||!C[q.who])}return n}
/* 청구에 이은 보험: 고유번호가 먼저다. 옛 기록이라 이름만 있으면, 같은 이름이 하나뿐일 때만 잇는다 */
const nxo=m=>m.nx?m.nx+(m.nt?', '+m.nt:''):'';
const linked=(x,q)=>q.ii?q.ii.map(e=>x.ins.find(i=>String(eid(i))===String(e))).filter(Boolean):(q.in||[]).map(n=>x.ins.filter(i=>(i.pr||i.k)===n)).filter(a=>a.length===1).map(a=>a[0]);
const rep=k=>{for(const q of Object.keys(C))if(q!==k){const f=G(q).fam.find(f=>f.k===k);if(f)return {famRepId:String(idOf(q)),famRel:f.r,famCohabitation:/같이/.test(f.l)?'together':'apart'}}return {famRepId:''}};
const payer=(k,x)=>{if(!x.mgr)return '';if(/\(본인\)$/.test(x.mgr))return String(idOf(k));const f=x.fam.find(f=>f.k&&x.mgr===`${f.n} (${f.r})`);return f?String(idOf(f.k)):''};
/* 저장소에서 읽은 기록의 번호표는 새로고침한 뒤에도 그대로 이어 쓴다 */
const see=NOFULL.reader('bridge');
/* 이음온 자료를 원본 모양으로 */
function shape(){const P={},add=(t,id,row)=>P[t+'|'+id]=row&&NOFULL.deep(row);
 for(const k of Object.keys(C)){const x=G(k),id=idOf(k);
  add('c',id,{id,data:{id,name:C[k].n,phone:/\d{3}/.test(C[k].p)?C[k].p:'',birth:x.birth||'',gender:x.sex||'',job:x.job||'',jobDetail:x.jd||'',ctype:x.type,route:x.rt||'',addr1:x.addr||'',special:x.sp||'',regdate:x.reg||(ro?'':T()),telecom:x.tc||'',rrn:x.rr||'',...rep(k),premiumManagerId:payer(k,x),refId:x.ref&&C[x.ref]?String(idOf(x.ref)):'',...(ro?{}:{ieFam:x.fam.filter(f=>!f.k||!C[f.k]).map(f=>f.n+' · '+f.r)}),
   autoInsurance:x.ins.filter(i=>i.k==='자동차보험').map(i=>({id:'a'+eid(i),company:i.co||'',insurer:i.co||'',carNumber:i.car||(ro?'':'가상차량'),line:i.use||'개인용',startDate:i.s||'',expiryDate:i.e||'',contractDate:i.s||'',finalPremium:i.fee==null?'':String(i.fee),...(i.ax||{})})),
   paymentMethods:x.pay.map(p=>({id:pid(p),kind:p.k==='카드'?'card':'account',issuer:p.b,last4:String(p.z).slice(-4)}))}});
  for(const i of x.ins)if(i.k!=='자동차보험'){const n=eid(i),co=coOf(i),st={유지:i.os||'정상유지'}[i.st]||i.st||'정상유지';add('i',n,{id:n,customer_id:id,insurer:co,product:i.pr,status:st,data:{id:n,insurer:co,product:i.pr,insurance_purpose:PUR[i.k]||'health',ins_type:cos('생명보험').includes(co)?'생보':'손보',fee:man(i.fee),contract_date:i.s||'',contract_type:i.nw?'신계약':i.ot||'기존계약',pay_period:i.py||'',ins_period:i.ed||'',renewal_type:i.rn||'',status:st,agent:i.ag||'',debit_date:i.dy?'매월 '+i.dy:'',cov_summary:i.sum||'',memo:i.mm||''}})}
  for(const l of S().logs[k]||[]){const n=eid(l),m=l[4]||{},wd=!!m.ok||m.st==='완료',d=l.day||(l.day=day(l[2])),ty=WT.includes(m.k)?m.k:'기타',body=recOut(l,wd),nd=m.nx?m.nd||'':'',da=m.nx&&m.ok?m.da||'':'';
   add('l',n,{id:n,customer_id:id,type:ty,content:body,date:d,next_date:nd,next_content:nxo(m),no_next_contact:!m.nx,contact_done:wd,data:{id:n,type:ty,content:body,date:d,nextDate:nd,nextContent:nxo(m),nextDoneAt:da,noNextContact:!m.nx,contactDone:wd,relatedLink:m.ln||''}})}
  for(const q of x.cl){const n=eid(q),p=linked(x,q),f=p[0],st=QS[q.st]||'진행중';add('q',n,{id:n,customer_id:id,date:q.d,content:q.t,status:st,ins_company:f?.co||'',data:{id:n,date:q.d,content:q.t,status:st,insCompany:f?.co||'',insuranceProduct:f?.pr||'',insurancePolicies:p.map(i=>({id:eid(i),insCompany:i.co||'',insuranceProduct:i.pr})),paid_total:amt(q.pay),memo:q.mm||''}})}
  /* 솔이님의 연습 청구 1건은 단계(S.claim)로만 들어 있어 청구센터에서 0건으로 보였다(노아 24차 검수). 같은 한 건을 그대로 보여 준다 */
  if(k==='s'){const i=x.ins.find(i=>i.k==='실손보험'),st=S().claim>1?'접수완료':'접수전',d=S().cld??=T();add('q',PC,{id:PC,customer_id:id,date:d,content:'실손 통원 1건',status:st,ins_company:i?.co||'',data:{id:PC,date:d,content:'실손 통원 1건',status:st,insCompany:i?.co||'',insuranceProduct:i?.pr||'',insurancePolicies:i?[{id:eid(i),insCompany:i.co||'',insuranceProduct:i.pr}]:[],paid_total:null,memo:''}})}}
 for(const q of S().rq){if(!C[q.who])continue;if(q.oq){add('r',q.oq.id,null);continue}/* 업무 화면에서 쓴 의뢰서는 의뢰서 기록이 원본이다. 의뢰내역에 한 줄 더 만들지 않는다 */if(ro&&q.dk&&!/~ie/.test(q.dk))continue;const id=ro?EID(q):3e5+q.id,ty=cos('생명보험').includes(q.co);add('r',id,{id,customer_id:idOf(q.who),customer_name:C[q.who].n,ins_type:ty?'생명보험':'손해보험',done:true,date:day(q.at),data:{id,custId:idOf(q.who),custName:C[q.who].n,insType:ty?'생명보험':'손해보험',opinion:jobOut(q),companies:[{id:q.co,name:q.co,type:ty?'생보':'손보',status:q.st?'전달완료':'작성중'}],done:!!q.st,date:day(q.at)}})}
 return P}
const SEED={r:()=>({feeMin:'',feeMax:'',renewal:'',health:'',healthCustom:'',covs:[],rrnInclude:false,agent:'',content:''})};
/* 바뀐 칸만 적는다. 번호가 있는 목록은 번호로 맞춰 원본에만 있는 칸을 지킨다 */
const lay=(to,now,was)=>{let n=0;for(const k of Object.keys(now)){if(k==='id'||k==='data'||js(now[k])===js(was?.[k]))continue;const a=now[k],b=to[k];to[k]=Array.isArray(a)&&a.some(v=>v?.id!=null)?a.map(v=>{const o=(Array.isArray(b)?b:[]).find(z=>String(z.id??z.name)===String(v.id)),w=(was?.[k]||[]).find(z=>String(z.id)===String(v.id));if(!o)return cp(v);const r={...o};lay(r,v,w);return r}):cp(a);n++}return n};
const note=()=>{snap=shape();last={};for(const t in TB)for(const r of rows(t))last[t+'|'+r.id]=cp(r)};
/* 이음온에서 마친 다음 연락에는 마친 때를 적고, 다시 열린 연락에서는 지운다 */
const stampNext=()=>{const t=new Date().toISOString();for(const k of Object.keys(C))for(const l of S().logs[k]||[]){const m=l[4];if(m&&m.nx){if(!m.ok)m.da='';else if(!m.da)m.da=t}}};
/* 이음온에서 원본으로 */
function give(){stampNext();const P=shape(),now=new Date().toISOString();
 for(const key of Object.keys(snap)){if(key in P)continue;const [t,id]=key.split('|');db[TB[t]]=rows(t).filter(r=>String(r.id)!==id);if(t==='c')for(const n of Object.keys(db))if(Array.isArray(db[n]))db[n]=db[n].filter(r=>String(r?.customer_id??'')!==id)}
 for(const [key,p] of Object.entries(P)){if(!p)continue;const [t,id]=key.split('|'),r=rows(t).find(r=>String(r.id)===id);
  if(!r){rows(t).push({uid:UID,...cp(p),created_at:now,updated_at:now,data:{...(SEED[t]?.()||{}),...cp(p.data),created:now,...(t==='c'?{updated:now}:{})}});continue}
  if(lay(r,p,snap[key])+lay(r.data??={},p.data,snap[key]?.data)){if(t==='l'&&p.data.nextDoneAt&&!r.data.nextDoneAt)r.data.nextDoneAt=p.data.nextDoneAt;r.updated_at=now;r.data.updated=now}}
 /* 원본에서 온 의뢰(한 줄에 보험사 여럿)는 그 보험사의 상태와 내용만 맞춘다 */
 for(const r of rows('r')){const d=r.data;if(!d?.companies)continue;for(const x of S().rx||[])if(String(x.oq)===String(r.id))d.companies=d.companies.filter(c=>sameCo(c.name)!==x.co);for(const q of S().rq)if(String(q.oq?.id)===String(r.id)){const c=d.companies.find(c=>sameCo(c.name)===q.co),st=q.st?'전달완료':'작성중';if(c&&(c.status==='전달완료')!==!!q.st){c.status=st;r.updated_at=now}if(q.ed){d.opinion=jobOut(q);q.ed=0;r.updated_at=now}}}
 for(const x of S().rx||[])if(x.oq)db[TB.r]=rows('r').filter(r=>String(r.id)!==String(x.oq)||r.data?.companies?.length);
 if(!rows('wd_partners_managers').length)for(const [i,co,type,name] of [[1,'KB손해보험','손해보험','가상 매니저 가'],[2,'메리츠화재','손해보험','가상 매니저 나'],[3,'삼성화재','손해보험','가상 매니저 다'],[4,'삼성생명','생명보험','가상 매니저 라']])rows('wd_partners_managers').push({uid:UID,id:'m'+i,type,insurer:co,data:{id:'m'+i,type:type==='생명보험'?'생보':'손보',insurer:co,people:[{name,role:'설계매니저',phone:'010-0000-300'+i},{name:'가상 총무 '+'가나다라'[i-1],role:'총무',phone:'010-0000-400'+i}],customerCenterPhone:'02-0000-500'+i}});
 note()}
/* 저장을 켠 연결판: 이음온에서 바뀐 것을 원본 줄마다 하나씩 돌려준다. 저장소는 고치지 않는다. 저장되면 ack로 그 줄만 맞춘 것으로 적는다 */
const COLS={c:d=>({name:d.name||'',phone:d.phone||'',ctype:d.ctype||''})};
function diff(){stampNext();const P=shape(),now=new Date().toISOString(),o=[];
 for(const key of Object.keys(snap))if(!(key in P))o.push({del:1,key});
 for(const [key,p] of Object.entries(P)){if(!p)continue;const [t,id]=key.split('|'),r=rows(t).find(r=>String(r.id)===id),q=t==='r'?S().rq.find(q=>!q.oq&&String(q.eid)===id):null;
  if(!r){const d={...(SEED[t]?.()||{}),...cp(p.data),created:now,updated:now};o.push({key,p,q,t:TB[t],base:null,mine:{uid:UID,...cp(p),...(COLS[t]?.(d)||{}),data:d,created_at:now,updated_at:now}});continue}
  if(js(p)===js(snap[key]))continue;const m=cp(r);if(!(lay(m,p,snap[key])+lay(m.data??={},p.data,snap[key]?.data)))continue;if(t==='l'&&p.data.nextDoneAt&&!m.data.nextDoneAt)m.data.nextDoneAt=p.data.nextDoneAt;m.data.updated=now;Object.assign(m,COLS[t]?.(m.data)||{});o.push({key,p,t:TB[t],base:cp(r),mine:m})}
 for(const r of rows('r')){if(!r.data?.companies)continue;const m=cp(r);let n=0;/* 의뢰 하나에 보험사가 여럿이면 지운 보험사만 뺀다 */for(const x of S().rx||[])if(String(x.oq)===String(r.id)){const c=m.data.companies.filter(c=>sameCo(c.name)!==x.co);if(c.length&&c.length<m.data.companies.length){m.data.companies=c;n=1}}for(const q of S().rq)if(String(q.oq?.id)===String(r.id)){const c=m.data.companies.find(c=>sameCo(c.name)===q.co),st=q.st?'전달완료':'작성중';if(c&&(c.status==='전달완료')!==!!q.st){c.status=st;n=1}if(q.ed&&m.data.opinion!==jobOut(q)){m.data.opinion=jobOut(q);n=1}}if(n){m.data.updated=now;o.push({key:'r|'+r.id,t:TB.r,base:cp(r),mine:m})}}
 return o}
/* 지운 줄을 화면에서도 뺀다. keys: ['c|번호', ...]. 아직 저장하지 않은 다른 변경은 건드리지 않는다 */
const cut=keys=>{const old=snap;take();const now=snap;snap={...old};for(const k of Object.keys(snap))if(!(k in now)&&(keys.has(k)||!(k in last)))delete snap[k];for(const k of keys)delete snap[k]};
/* 저장된 줄 하나를 놓는다. 그 줄만 맞춘 것으로 적으므로, 저장하는 사이에 적으신 다른 것은 그대로 남아 다음에 저장된다 */
const ack=(j,row)=>{const [t,id]=j.key.split('|'),a=rows(t),i=a.findIndex(r=>String(r.id)===id);if(i<0)a.push(row);else a[i]=row;see(row);last[j.key]=cp(row);if(j.p)snap[j.key]=j.p;if(j.q){j.q.oq={id:row.id};delete snap[j.key]}for(const q of S().rq)if(t==='r'&&String(q.oq?.id)===id)q.ed=0;if(t==='r'&&S().rx)S().rx=S().rx.filter(x=>String(x.oq)!==id)};
/* 서버에서 새로 읽은 줄 하나를 놓고 이음온에 옮긴다. 아직 저장하지 않은 다른 변경은 건드리지 않는다 */
const take1=(t,id)=>{const k=Object.keys(TB).find(k=>TB[k]===t);if(!k)return;const old=snap,key=k+'|'+id;take();const now=snap;snap={...old};if(key in now)snap[key]=now[key];else delete snap[key]};
/* 원본에서 이음온으로 */
const drop1=k=>{const s=S();s.rq=s.rq.filter(r=>r.who!==k);delete C[k];delete s.logs[k];delete s.cu[k];for(const q of Object.keys(C))for(const f of G(q).fam)if(f.k===k)f.k='';if(view.who===k)view.who=null};
function take(){let n=0;const s=S(),live=t=>new Set(rows(t).map(r=>String(r.id))),gone=t=>{const a=live(t);return new Set(Object.keys(last).filter(k=>k.startsWith(t+'|')).map(k=>k.slice(2)).filter(id=>!a.has(id)))};
 const kept=new Set;back=0;for(const id of gone('c')){const k=kOf(id);if(!k||!C[k])continue;if(/^n/.test(k)){drop1(k);n++}else{kept.add(k);back=1}}
 const each=(t,f)=>{for(const r of [...rows(t)]){const o=last[t+'|'+r.id];if(js(r)===js(o))continue;see(r);const d=r.data||{},ch=(a,b)=>b&&js(r[b])!==js(o?.[b])?r[b]??'':js(d[a])!==js(o?.data?.[a])?d[a]??'':undefined;f(r,d,o,ch)}};
 each('c',(r,d,o,ch)=>{let k=kOf(r.id);if(!k||!C[k]){s.cn=(s.cn||0)+1;k='n'+s.cn;ID[k]=r.id;C[k]={n:d.name,p:d.phone||'연락처 없음',job:'새로 등록',k:0,at:()=>0,now:()=>X._now(k),info:[],ins:[]};s.logs[k]=[];G(k).ins=[];G(k).fam=[];n++}
  const x=G(k);let v;if((v=ch('name')))C[k].n=v;if((v=ch('phone'))!==undefined)C[k].p=v||'연락처 없음';
  for(const [a,b] of [['birth','birth'],['sex','gender'],['job','job'],['type','ctype'],['rt','route'],['sp','special'],['reg','regdate'],['jd','jobDetail'],['tc','telecom'],['rr','rrn']])if((v=ch(b))!==undefined)x[a]=v;
  if(ch('addr1')!==undefined||ch('addr2')!==undefined)x.addr=[d.addr1,d.addr2].filter(Boolean).join(' ');
  if(Array.isArray(v=ch('paymentMethods')))x.pay=v.map(p=>{const q=x.pay.find(z=>pid(z)===String(p.id)),w={k:p.kind==='card'?'카드':'계좌',b:p.issuer||'',z:String(p.last4||'').slice(-4)};if(q)return Object.assign(q,w);if(typeof p.id==='string'&&/[a-z]/i.test(p.id)){EID(w);w.eid=p.id}else p.id=pid(w);return w});
  if(Array.isArray(v=ch('autoInsurance'))){const ids=new Set(v.map(a=>String(a.id)));x.ins=x.ins.filter(i=>i.k!=='자동차보험'||ids.has('a'+eid(i)));for(const a of v){const co=a.company||a.insurer||'',q=x.ins.find(i=>'a'+eid(i)===String(a.id)),w={k:'자동차보험',co,pr:q?.pr||`${co} 자동차보험`.trim(),car:a.carNumber||'',use:a.line||'',s:a.startDate||'',e:a.expiryDate||'',fee:amt(a.finalPremium??a.annualPremium)},ax=Object.fromEntries(['enrollmentChannel','enrollmentOther','sourceContractId','product','expiryEstimated'].filter(n=>a[n]!==undefined).map(n=>[n,a[n]]));if(Object.keys(ax).length)w.ax=ax;if(a.product&&!q?.pr)w.pr=a.product;if(q)Object.assign(q,w);else{const z={st:'유지',h:[],...w};x.ins.push(z);const m=ro&&/^a(\d{1,16})$/.exec(a.id);if(m)Object.defineProperty(z,'eid',{value:+m[1],writable:true});else a.id='a'+eid(z);n++}}}});
 /* 가족, 보험료를 챙기는 분, 소개하신 분은 고객이 모두 들어온 뒤에 잇는다 */
 each('c',(r,d,o,ch)=>{const k=kOf(r.id);if(!k||!C[k])return;
  if(['famRepId','famRel','famCohabitation'].some(a=>ch(a)!==undefined)){const q=d.famRepId?kOf(d.famRepId):null;for(const z of Object.keys(C))if(z!==k&&z!==q&&o?.data?.famRepId&&String(idOf(z))===String(o.data.famRepId))G(z).fam=G(z).fam.filter(f=>f.k!==k);
   if(q&&C[q]&&q!==k){const v={k,n:C[k].n,r:d.famRel||'가족',l:d.famCohabitation==='together'?'같이 거주':'따로 거주'},f=G(q).fam.find(f=>f.k===k)||G(q).fam.find(f=>!f.k&&f.n===C[k].n);if(f)Object.assign(f,v);else{G(q).fam.push(v);n++}}}
  let v;if((v=ch('refId'))!==undefined)G(k).ref=(v&&kOf(v))||'';
  if((v=ch('premiumManagerId'))!==undefined){const m=v&&kOf(v),f=m&&G(k).fam.find(f=>f.k===m);G(k).mgr=!m?'':m===k?C[k].n+' (본인)':f?`${f.n} (${f.r})`:C[m].n+' (연결 고객)'}
  for(const z of Object.keys(C))for(const f of G(z).fam)if(f.k===k)f.n=C[k].n});
 /* 원본에서 지운 보험, 기록, 청구 */
 const gi=gone('i'),gl=gone('l'),gq=gone('q'),gr=gone('r');for(const k of Object.keys(C)){if(kept.has(k))continue;const x=G(k),cut=(a,g)=>{const b=a.filter(v=>!g.has(String(v.eid)));n+=a.length-b.length;return b};x.ins=cut(x.ins,gi);s.logs[k]=cut(s.logs[k]||[],gl);x.cl=cut(x.cl,gq);if(x.ba)x.ba.off=x.ba.off.filter(e=>!gi.has(String(e)))}
 const at=(t,list,r)=>{for(const k of Object.keys(C)){const a=list(k),i=a.findIndex(v=>String(v.eid)===String(r.id));if(i>=0)return [k,a,i]}return []};
 each('i',(r,d,o,ch)=>{const k=kOf(r.customer_id);if(!k||!C[k])return;const [k0,a0,i0]=at('i',k=>G(k).ins,r);let i=i0>=0?a0[i0]:null,v;if(!i){i={k:'보장성보험',co:'',pr:'',fee:0,s:'',st:'유지',tm:'',h:[]};i.eid=r.id;G(k).ins.push(i);n++}else if(k0!==k){a0.splice(i0,1);G(k).ins.push(i)}
  if((v=ch('insurance_purpose')))i.k=RUP[v]||i.k;if((v=ch('insurer'))!==undefined)i.co=v===NOCO?'':v;if((v=ch('product'))!==undefined)i.pr=v;if((v=ch('fee'))!==undefined)i.fee=amt(v);
  for(const [a,b] of [['s','contract_date'],['py','pay_period'],['ed','ins_period'],['rn','renewal_type'],['ag','agent'],['sum','cov_summary'],['mm','memo']])if((v=ch(b))!==undefined)i[a]=v;
  if((v=ch('debit_date'))!==undefined)i.dy=/(\d+)/.test(v)?RegExp.$1+(/일/.test(v)?'일':''):v;if((v=ch('status'))!==undefined){i.st=/실효|해지|만기/.exec(v)?.[0]||'유지';i.os=i.st==='유지'?v:''}
  i.ot=d.contract_type||'';i.pc=d.paid_complete===true?1:0;i.nw=i.ot==='신계약'&&['계약완료','정상','정상유지','정상 유지'].includes(d.status)?1:0});
 each('l',(r,d,o,ch)=>{const k=kOf(r.customer_id);if(!k||!C[k])return;let [,a,i]=at('l',k=>s.logs[k]||[],r),l=a?a[i]:null,v;const isNew=!l;if(!l){l=['고객님','기록','','',{k:'기타',st:'진행 중',nx:'',nd:'',ok:false}];Object.defineProperty(l,'eid',{value:r.id,writable:true});s.logs[k].unshift(l);n++}
  if((v=ch('content','content'))!==undefined){const p=recIn(v),tv=p.t||r.type||'기록',sv=ST.includes(p.st)?p.st:'진행 중',m=l[4]??={};if(p.t)l[1]=p.t;else if(isNew||m.o&&l[1]===m.o.tv)l[1]=tv;const bv=p.b||(isNew||m.o?.nb?l[1]:'');l[3]=bv;m.gl=p.gl;if(p.st||isNew)m.st=sv;m.o={t:p.t,tv:l[1],st:p.st,sv:m.st,nb:!p.b,bv}}
  if((v=ch('type','type'))!==undefined&&v)(l[4]??={}).k=v;if((v=ch('date','date'))!==undefined){l.day=String(v||T()).slice(0,10);l[2]=md(l.day)}
  if(['nextContent','nextDate','nextDoneAt','noNextContact','contactDone','content'].some(a=>ch(a)!==undefined)||['next_content','next_date','no_next_contact','contact_done'].some(b=>ch('',b)!==undefined)){const m=l[4]??={},pick=(a,b)=>(v=ch(a,b))!==undefined?String(v||''):null,no=d.noNextContact===true||r.no_next_contact===true;let t=pick('nextContent','next_content'),e=pick('nextDate','next_date');
   /* 원본에는 시간 칸이 없어 할 일 뒤에 붙여 건넨다. 돌아올 때 그대로면 떼어 낸다 */if(t!==null){const q=m.nt&&', '+m.nt;if(q&&t.endsWith(q))t=t.slice(0,-q.length);else m.nt='';m.nx=t}if(e!==null)m.nd=e.slice(0,10);if(no)m.nx=m.nd='';else if(!m.nx&&m.nd)m.nx='다음 연락';if(ro&&m.nx){const p=plain(m.nx);m.nx=p.t;if(p.h)m.nt=p.h;/* 허브 첫 화면은 연락을 마친 기록을 빼고 보여 준다 */m.hd=(r.contact_done??d.contactDone)===true}
   m.ok=m.nx?nextDone(r,d):d.contactDone===true||r.contact_done===true;m.da=m.nx&&m.ok?d.nextDoneAt||d.updated||d.created||'':''}
  if((v=ch('relatedLink'))!==undefined)(l[4]??={}).ln=/^https:\/\//.test(v)?v:''});
 each('q',(r,d,o,ch)=>{if(r.id===PC){if(ch('status','status')&&!/접수\s*전/.test(d.status||r.status)&&S().claim<2){S().claim=2;n++}return}const k=kOf(r.customer_id);if(!k||!C[k])return;const x=G(k);let q=x.cl.find(c=>String(c.eid)===String(r.id)),v;if(!q){q={d:T(),st:'진행 중',t:'청구',pay:null,mm:'',fx:'',in:[],ii:[],dc:[]};q.eid=r.id;x.cl.push(q);n++}
  if((v=ch('date','date'))!==undefined)q.d=v||q.d;if((v=ch('status','status'))!==undefined)q.st=SQ[String(v).replace(/\s/g,'')]||'진행 중';if((v=ch('content','content'))!==undefined)q.t=v||'청구';if((v=ch('paid_total'))!==undefined)q.pay=amt(v);if((v=ch('memo'))!==undefined)q.mm=v;
  if((v=ch('insurancePolicies'))!==undefined||!o){const il=(Array.isArray(d.insurancePolicies)?d.insurancePolicies:[]).map(z=>x.ins.find(i=>String(eid(i))===String(z.id??z.contractId))).filter(Boolean);q.ii=il.map(eid);q.in=il.length?il.map(i=>i.pr||i.k):[d.insuranceProduct||d.insCompany].filter(Boolean)}
  if(Array.isArray(v=ch('attachments')))q.dc=v.map(a=>a.file_category||a.fileName).filter(Boolean)});
 /* 설계의뢰: 원본 한 줄에 보험사가 여럿일 수 있다 */
 const own=q=>String(q.oq?.id??3e5+q.id);s.rq=s.rq.filter(q=>!gr.has(own(q))||kept.has(q.who));
 each('r',(r,d,o,ch)=>{const k=kOf(r.customer_id);if(!k||!C[k])return;const all=new Map((d.companies||[]).map(c=>[sameCo(c.name),c.status==='전달완료'])),cs=[...all.keys()],mine=()=>s.rq.filter(q=>own(q)===String(r.id));let v;
  if(ch('companies')!==undefined){s.rq=s.rq.filter(q=>own(q)!==String(r.id)||cs.includes(q.co));for(const q of mine())stat(q,all.get(q.co))}
  const job=mine()[0]?.job||String(d.opinion||'').slice(0,40)||(d.insType||'보험')+' 설계';for(const co of cs)if(!mine().some(q=>q.co===co)){const at=md(d.date);s.rq.push({id:200+s.nextId++,co,who:k,job,at,st:all.get(co)?1:0,to:s.off[co]?'sub':'main',rp:null,oq:{id:r.id}});n++}
  if(o&&(v=ch('opinion'))!==undefined&&!String(r.id).startsWith('x'))for(const q of mine())q.job=jobIn(v);for(const q of mine())q.who=k});
 n+=takeReq();note();for(const k of kept){const id=String(idOf(k));for(const key of Object.keys(snap))if(key==='c|'+id||String(snap[key]?.customer_id)===id)delete snap[key]}
 return n}
let X={};
let sw,ss;/* 지난 모습은 한 번만 글로 바꿔 둔다 */
/* 원본이 저장용으로 붙이는 [다음 상담일] [상담 방식] 같은 글을 읽기 쉬운 한 줄로 바꾼다. 자료는 그대로 두고 화면에만 쓴다 */
const plain=t=>{const s=String(t||'').replace(/\[([^\]:]+):\s*([^\]]+)\]/g,'$2 ').replace(/\s+/g,' ').trim();if(!/\[[^\]]{1,24}\]/.test(s))return {t:s,h:''};let mode='',topic=[],etc=[s.slice(0,s.indexOf('[')).trim()],h='';
 for(const [,k,v0] of s.matchAll(/\[([^\]]{1,24})\]\s*([^\[]*)/g)){const v=v0.trim();if(!v)continue;if(/(상담일|약속일|예정일|연락일)/.test(k)){const m=/(\d{1,2}):(\d{2})/.exec(v);if(m)h=`${+m[1]<12?'오전':'오후'} ${+m[1]%12||12}시${+m[2]?' '+ +m[2]+'분':''}`;if(!/\d{4}-\d/.test(v))etc.push(v)}else if(/방식/.test(k))mode=/상담|통화|방문/.test(v)?v:v+' 상담';else if(/준비|확인/.test(k))topic.push(/(준비|확인|하기)$/.test(v)?v:v+' 준비');else etc.push(v)}
 return {t:[mode,...topic,...etc].filter(Boolean).join(', ')||'다음 연락',h}};
let ro=0;
return {takeReq,diff,ack,take1,cut,TB,note,plain,recIn,live(){ro=1;delete ID.b;delete ID.s},same:()=>{if(sw!==snap){sw=snap;ss=js(snap)}return js(shape())===ss},give,take,reqs,seen,heads,idOf,kOf,bind:x=>X=x,back:()=>{const b=back;back=0;return b},reset(){snap={};last={};back=0;for(const k in ID)if(!['b','s'].includes(k))delete ID[k]}}};
