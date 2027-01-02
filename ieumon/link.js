/* 고객 자료를 읽고, 저장을 켠 판(write:1)에서만 저장하는 연결. 이 파일이 가장 먼저 돌고, 바깥으로 나가는 길은 여기 하나뿐이다.
   로그인: TEST에서 직접 Google 인증하거나 유효한 본진 Google 세션을 이어받는다. 둘 다 기존 서버의 대표 권한 검증을 통과해야 한다.
   Google: 허브와 같은 앱 번호로, 읽기 권한 세 가지만 받는다. 쓰기 권한이 섞여 오면 버린다.
   29차(대표님 2026-12-26): 대표님 본인 줄(uid=WD23000)을 설계사허브 운영본과 같은 자리(wd_partners_)에서 읽고, 적고, 고치고, 지운다. 형민님 자료는 다른 서버에 있어 이 연결이 닿지 않는다.
   설계사허브 TEST(wd_test_)에 적어 두신 것과 28차가 이음온 기록 표에 담은 청구·상담 진행(claim:, consult:)은 읽어서 함께 보인다. 같은 기록이 두 자리에 있으면 나중에 고친 것을 보이고, 그것을 고치시면 본 자리에 저장한다. 옛 자리에는 적지도 지우지도 않는다.
   이음온에만 있는 기록은 28차 때 만들어 둔 이음온 기록 표(wd_ieumon_records)에 그대로 이어서 담는다. 설정 표(wd_partners_preferences)는 허브의 세 가지 설정만 받으므로 쓰지 않는다. 이음온 기록 표에는 지우기 권한이 없어, 비울 때는 내용만 비운다.
   막는 것: Google에는 GET만 나간다. 다만 대표님이 온이에게 허락하신 일정 넣기, 할 일 넣기와 고치기는 oniOut의 모양대로만 나간다. 고객 자료 서버에는 정해 둔 표와 모양만 나간다. 지우기는 한 줄씩, 번호와 시각이 맞을 때만 나가고, 지우기 전에 그 줄을 따로 담아 둔다. write:0이면 저장도 지우기도 나가지 않는다. 열쇠는 이 함수 안에만 있고 저장하지 않는다. */
(function(){
'use strict';
/* 설계사 본인 화면(fc-live.html)은 이 자리에서 저마다의 프로젝트와 계정으로만 갈라진다. 한 화면에서 두 계정을 바꿔 가며 쓰지 않는다 */
const W=window,FC=W.IEWHO==='fc';
/* 설계사 한 분의 자리는 who.js에서만 온다. 모양이 틀리거나 대표님 자리를 가리키면 화면을 열지 않는다 */
const FCO=FC?(w=>{const h=/^[0-9a-f]{64}$/;if(!w||!/^WD\d{5}$/.test(w.uid)||w.uid==='WD23000'||!/^https:\/\/[a-z]{20}\.supabase\.co$/.test(w.hub)||w.hub==='https://tiwgzmmizmkbvbyfgmyw.supabase.co'||w.hub==='https://mzftzadtoepcrwhnwdmn.supabase.co'||!w.key||![w.owner,w.mail,w.gmail].every(x=>h.test(x)))throw Error('설계사 계정 설정이 올바르지 않습니다.');return {uid:w.uid,hub:w.hub,key:w.key,owner:w.owner,mail:w.mail,gmail:w.gmail}})(W.IEOWN):null;
const C=Object.freeze({
 hq:'https://mzftzadtoepcrwhnwdmn.supabase.co',hk:'sb_publishable_rp4QHXzXMgnxKmKL0QERAw_cKX0dSgh',gcid:'525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com',
 hub:'https://tiwgzmmizmkbvbyfgmyw.supabase.co',key:'sb_publishable_e0XUtaP9NJH1prrqKvf24Q_a_7bA5qR',uid:'WD23000',
 owner:'b82d2726645221cc086337cc8a02350c72d87fc1fade412e5b7aad0a75848749',mail:'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268',gmail:'a37ec1583d4030b725fefd2fe3a99d8f49886dacde14206475afbae120cd5b22',
 write:1,
 app:'1057195216975-0b3v2qbpafhmeubicepmeaf9o2ieaq9v.apps.googleusercontent.com',
 /* 보험 원본 폴더(대표님 2026-12-25 확정). 공개 저장소라 폴더 번호 대신 지문만 적는다. 폴더를 바꿀 때는 이 한 줄만 바꾼다 */
 root:'5cb550f2d5b98071facde16d1b551915066363953acf03d7fb702850a9af69cf',
 /* 본진, 대표님 전용 창구와 폴더는 비워 두어 문지기가 모두 막는다 */
 ...(FC?{fc:1,hq:'',hk:'',gcid:'',root:'',...FCO}:{})});
/* 온이와 이야기하는 창구. 설계사 한 분은 비용이 따로 세어지는 창구만 쓰고, 그 프로젝트의 다른 곳으로는 나가지 않는다 */
const TALK=FC?'https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/ieumon-oni-talk-fc':C.hub+'/functions/v1/ieumon-oni-talk',ME=FC?'설계사님':'대표님';
/* 함께 쓰는 원수사 연락처 창구(대표님 카드 승인 2027-01-02). 두 분이 저마다의 로그인으로 들어온다. 코드와 비밀번호는 여기로 보내지 않는다 */
const CON='https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/ieumon-contacts',DSK=CON.replace('contacts','desk');
const DEF={
 wd_partners_customers:{'x':'wd_test_customers','key':['id'],'cols':['created_at','ctype','data','id','name','phone','uid','updated_at'],'cut':1},
 wd_partners_contracts:{'x':'wd_test_contracts','key':['id'],'cols':['created_at','customer_id','data','id','insurer','product','status','uid','updated_at'],'cut':1,'kid':1},
 wd_partners_communications:{'x':'wd_test_communications','key':['customer_id','id'],'cols':['contact_done','content','created_at','customer_id','data','date','file_name','id','next_content','next_date','no_next_contact','type','uid','updated_at'],'cut':1,'kid':1},
 wd_partners_design_requests:{'x':'wd_test_design_requests','key':['id'],'cols':['created_at','customer_id','customer_name','data','date','done','id','ins_type','uid','updated_at'],'cut':1,'kid':1},
 wd_partners_todos:{'x':'wd_test_todos','key':['id'],'cols':['created_at','date','done','id','txt','uid','updated_at'],'cut':1},
 wd_partners_quickmemo:{'x':'wd_test_quickmemo','key':[],'cols':['content','date','uid','updated_at']},
 wd_partners_preferences:{'x':'wd_test_preferences','key':['kind'],'cols':['data','kind','uid','updated_at']},
 wd_partners_home_flow:{'x':'wd_test_home_flow','key':['work_date'],'cols':['created_at','state','status','uid','updated_at','work_date']},
 wd_partners_claim_records:{'old':'claim','key':['customer_id','id'],'cols':['claim_type','content','created_at','customer_id','data','date','file_name','id','ins_category','ins_company','status','uid','updated_at'],'cut':1,'kid':1},
 wd_partners_consultations:{'old':'consult','key':['id'],'cols':['communication_saved','communication_saved_at','consultation_completed_at','consultation_data','consultation_number','consultation_started_at','consultation_status','created_at','current_step','customer_id','customer_name','id','next_consultation_at','next_consultation_mode','report_generated_at','signature_bucket','signature_path','signature_signed_at','uid','updated_at'],'cut':1},
 wd_partners_hub_system_accounts:{'key':['company_type','company_name'],'cols':['carrier_code','company_name','company_type','login_id','login_pw','uid','updated_at']},
 /* 설계사허브 운영본도 TEST와 같은 자리를 쓰는 세 가지 */
 wd_partners_coverage_history:{'w':'wd_test_coverage_history','key':['customer_id','digest'],'cols':['created_at','customer_id','digest','issued','snapshot','uid']},
 wd_partners_terms_links:{'w':'wd_test_terms_links','key':['customer_id','contract_id','digest'],'cols':['contract_id','customer_id','digest','linked','uid','updated_at']},
 wd_test_sales_months:{'w':'wd_test_sales_months','key':['month'],'cols':['month','plan','revision','uid'],'ver':'revision'},
 wd_partners_terms_catalog:{'r':'wd_test_terms_catalog','key':['digest']},
 /* 보험사 담당자 표는 여럿이 함께 쓰므로 고치지 않고, 대표님이 고치신 것은 이음온 기록에 담아 얹는다 */
 wd_partners_managers:{'r':'wd_partners_managers','key':['id'],'cols':['branch_name','created_at','data','id','insurer','it_helpdesk','type','uid','updated_at'],'box':'mgr'},
 wd_ieumon_records:{'own':1,'key':['customer_id','kind'],'cols':['uid','customer_id','kind','data','created_at','updated_at']}};
for(const t in DEF){const d=DEF[t];if(!d.r){d.w??=t;d.r=d.w}}
const NEED=['wd_partners_customers','wd_partners_contracts','wd_partners_communications','wd_partners_claim_records'],OWN='wd_ieumon_records',CUS='wd_partners_customers',MORE=Object.keys(DEF).filter(t=>!NEED.includes(t)&&!DEF[t].own),TBL=new Set([OWN,...Object.values(DEF).flatMap(d=>[d.r,d.w,d.x].filter(Boolean))]),PEN=new Set(Object.values(DEF).map(d=>d.w).filter(Boolean)),CUT=new Set(Object.values(DEF).filter(d=>d.cut).map(d=>d.w));
const RO=['https://www.googleapis.com/auth/drive.readonly','https://www.googleapis.com/auth/calendar.readonly','https://www.googleapis.com/auth/tasks.readonly'],ID=['openid','email','https://www.googleapis.com/auth/userinfo.email'];
/* 비서 온이(대표님 카드 승인 2026-12-31): '구글 이어 주기'를 누르셨을 때만 더 여쭙는 권한. 일정 넣기, 할 일 넣기와 고치기, 메일 제목 보기 */
const ON=['https://www.googleapis.com/auth/calendar.events','https://www.googleapis.com/auth/tasks','https://www.googleapis.com/auth/gmail.metadata'],MADE=new Set;
const F=W.fetch.bind(W),LS=W.localStorage,TO=ms=>AbortSignal.timeout(ms);
const sha=async v=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(v||'').trim().toLowerCase())))].map(b=>b.toString(16).padStart(2,'0')).join('');
const no=(m,c)=>Object.assign(Error(m),{code:c||''});
let hub=null,goo=null,busy=0,directHQ=null,directEpoch=0,directBusy=false,life=0;
/* 나가는 요청의 문지기. 여기를 지나지 않는 요청은 없다 */
const OUT={count:{},log:[]};
/* 저장 요청의 모양. 표, 조건, 칸을 하나씩 맞춰 보고 하나라도 다르면 내보내지 않는다 */
const VAL={id:/^[\w-]{1,64}$/,customer_id:/^\d{1,16}$/,contract_id:/^\d{1,16}$/,kind:/^[\w:.-]{1,120}$/,work_date:/^\d{4}-\d\d-\d\d$/,month:/^\d{4}-\d\d$/,digest:/^[0-9a-f]{16,128}$/,company_type:/^[가-힣]{2,10}$/,company_name:/^[^\n]{1,40}$/},FULL=/^(rrnFull|accountNumber|cardNumber|password|pw|passwd|secret|token)$/i;
const deny=v=>v&&typeof v==='object'&&(Array.isArray(v)?v.some(deny):Object.keys(v).some(k=>FULL.test(k)||deny(v[k])));
const pen=(m,u,o)=>{if(C.write!==1)return false;const t=u.pathname.slice(9),d=Object.values(DEF).find(d=>d.w===t),q=u.searchParams,one=k=>q.getAll(k).length===1?q.get(k):'';
 /* 지우기는 대표님 줄 하나만. 번호와 그 줄의 시각까지 맞아야 지워진다 */
 if(m==='DELETE'){const c=one('updated_at');return CUT.has(t)&&o.body===undefined&&one('select')==='*'&&o.headers?.Prefer==='return=representation'&&q.size===d.key.length+3&&one('uid')==='eq.'+C.uid&&d.key.every(k=>one(k).startsWith('eq.')&&VAL[k].test(one(k).slice(3)))&&(c==='is.null'||/^eq\.[\d:.T+Z -]+$/.test(c))}
 let b;try{b=JSON.parse(o.body)}catch{return false}
 if(!PEN.has(t)||!b||typeof b!=='object'||Array.isArray(b)||Object.keys(b).some(k=>!d.cols.includes(k))||one('select')!=='*'||o.headers?.Prefer!=='return=representation')return false;
 if(m==='POST')return q.size===1&&b.uid===C.uid&&d.key.every(k=>VAL[k].test(String(b[k])));
 const v=d.ver||'updated_at',c=one(v);return m==='PATCH'&&q.size===d.key.length+3&&one('uid')==='eq.'+C.uid&&d.key.every(k=>one(k).startsWith('eq.')&&VAL[k].test(one(k).slice(3)))&&(c==='is.null'||/^eq\.[\d:.T+Z -]+$/.test(c))&&!['uid','created_at',...d.key].some(k=>k in b)};
/* F21 private PDF namespace. Existing owner session and storage RLS; no schema/permission change. docs-<id>: 고객님 서류함(room/box.js). 제안서 회차와 섞이지 않게 칸만 나눈 것이고 보관함과 권한은 같다 */
const F21BASE='/storage/v1/object/', F21BUCKET='wd-partners-attachments', F21ROOT=C.uid+'/ieumon-f21/', F21SCOPE=/^(?:test-[AB]|(?:customer|docs)-[1-9]\d{0,15})$/, F21NAME=/^\d{13}-[0-9a-f]{64}\.pdf$/;
const f21Prefix=scope=>{if(!F21SCOPE.test(scope))throw no('제안서 보관 범위를 확인해 주세요.','BLOCKED');return F21ROOT+scope};
const f21Path=(scope,name)=>{if(!F21NAME.test(name))throw no('PDF 버전을 확인해 주세요.','BLOCKED');return f21Prefix(scope)+'/'+name};
function f21Out(m,u,o){
 if(m!=='POST'||u.search||C.write!==1)return false;
 const root=F21BASE+F21BUCKET+'/'+F21ROOT;
 if(u.pathname.startsWith(root)){const [scope,name,...rest]=u.pathname.slice(root.length).split('/');return !rest.length&&F21SCOPE.test(scope)&&F21NAME.test(name)&&o.body instanceof Blob&&o.body.type==='application/pdf'&&o.body.size>10&&o.body.size<=6*1024*1024&&o.headers?.['x-upsert']==='false'}
 if(u.pathname!==F21BASE+'list/'+F21BUCKET)return false;
 try{const b=JSON.parse(o.body);return Object.keys(b).length===4&&typeof b.prefix==='string'&&b.prefix.startsWith(F21ROOT)&&F21SCOPE.test(b.prefix.slice(F21ROOT.length))&&b.limit===100&&Number.isInteger(b.offset)&&b.offset>=0&&b.offset<=10000&&b.sortBy?.column==='name'&&b.sortBy?.order==='desc'}catch{return false}
}
async function f21Storage(scope,action,value){
 if(!same())throw no('대표님 보험 계정 로그인 후 이용해 주세요.','OWNER');
 const prefix=f21Prefix(scope);
 if(action==='list'){const all=[];for(let offset=0;offset<=10000;offset+=100){const r=await ask(C.hub+F21BASE+'list/'+F21BUCKET,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefix,limit:100,offset,sortBy:{column:'name',order:'desc'}})});if(!r.ok)throw no('비공개 PDF 버전 목록 조회 실패 ('+r.status+')','READ');const a=await r.json();if(!Array.isArray(a))throw no('버전 목록 응답 확인 필요','READ');all.push(...a.filter(v=>F21NAME.test(v.name)&&v.id).map(v=>v.name));if(a.length<100)return all}throw no('목록이 너무 많습니다.','READ')}
 if(action==='get')return file(f21Path(scope,value));
 if(action!=='save'||!(value instanceof Blob)||value.type!=='application/pdf'||value.size>6*1024*1024||value.size<10)throw no('PDF 파일만 보관할 수 있습니다.','INPUT');
 const bytes=await value.arrayBuffer();if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')throw no('PDF 형식을 확인해 주세요.','INPUT');
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 const name=Date.now()+'-'+digest+'.pdf',path=f21Path(scope,name);
 const r=await ask(C.hub+F21BASE+F21BUCKET+'/'+path,{method:'POST',headers:{'Content-Type':'application/pdf','x-upsert':'false','Cache-Control':'0'},body:value,ms:60000});
 if(!r.ok)throw no('비공개 PDF 저장 실패 ('+r.status+')','WRITE');
 const reread=await file(path),check=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await reread.arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('');
 if(check!==digest)throw no('저장 후 PDF 재조회 불일치','READ');
 return {name,digest,pdf:reread};
}
/* F24 synthetic claim version store: existing private owner bucket, separate immutable prefix. */
const F24QA=/\/f24-cloud-office-test(\.html)?$/.test(location.pathname)/* 새 주소의 서버는 .html을 떼고 연다 */,F24ROOT=C.uid+'/ieumon-f24/test/',F24SCOPE=/^demo-[ab]$/,F24NAME=/^\d{13}-[0-9a-f]{64}\.json$/,F24LIMIT=256*1024;
const f24prefix=scope=>{if(!F24SCOPE.test(scope))throw no('가상 고객 A·B만 저장할 수 있습니다.','BLOCKED');return F24ROOT+scope};
const f24path=(scope,name)=>{if(!F24NAME.test(name))throw no('검수 버전을 확인하세요.','BLOCKED');return f24prefix(scope)+'/'+name};
const f24digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
function f24Out(m,u,o){
 if(m!=='POST'||u.search||C.write!==1)return false;
 const root=F21BASE+F21BUCKET+'/'+F24ROOT;
 if(u.pathname.startsWith(root)){const [scope,name,...rest]=u.pathname.slice(root.length).split('/');return !rest.length&&F24SCOPE.test(scope)&&F24NAME.test(name)&&o.body instanceof Blob&&o.body.type==='application/json'&&o.body.size>10&&o.body.size<=F24LIMIT&&o.headers?.['x-upsert']==='false'}
 if(u.pathname!==F21BASE+'list/'+F21BUCKET)return false;
 try{const b=JSON.parse(o.body);return Object.keys(b).length===4&&typeof b.prefix==='string'&&b.prefix.startsWith(F24ROOT)&&F24SCOPE.test(b.prefix.slice(F24ROOT.length))&&b.limit===100&&Number.isInteger(b.offset)&&b.offset>=0&&b.offset<=10000&&b.sortBy?.column==='name'&&b.sortBy?.order==='desc'}catch{return false}
}
function f24validate(scope,rows){
 f24prefix(scope);if(!Array.isArray(rows)||rows.length>80)throw no('가상 청구 기록 형식을 확인하세요.','INPUT');
 const allowed=scope==='demo-a'?{'가상 손해보험 A':['DEMO-A-01','실손','수술비'],'가상 생명보험 B':['DEMO-A-02','진단비','입원비','간병비']}:{'가상 손해보험 C':['DEMO-B-01','수술비']};
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, date=/^\d{4}-\d{2}-\d{2}$/, ids=new Set,keys=new Set;
 const states=['준비 중','고객 동의 대기','전송 대기','접수 확인','추가서류','심사 중','지급·부지급 확인'];
 const ref=/^(?:가상|TEST|test)[^\r\n]{0,130}$/;
 const okRef=x=>typeof x==='string'&&ref.test(x)&&!/[0-9]{7,}/.test(x);
 const only=(obj,allowedKeys)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).every(k=>allowedKeys.includes(k));
 for(const c of rows){
  if(!only(c,['id','key','customerId','date','insurer','items','route','status','consent','review','receipt','request','result','history'])||c.customerId!==scope||!uuid.test(c.id)||ids.has(c.id)||keys.has(c.key)||!date.test(c.date)||!Object.hasOwn(allowed,c.insurer)||c.key!==JSON.stringify([scope,c.date,c.insurer.replace(/\s+/g,'')])||!states.includes(c.status)||!['direct','silson','transfer'].includes(c.route)||typeof c.review!=='boolean'||!Array.isArray(c.items)||!c.items.length||!Array.isArray(c.history)||!c.history.length||c.history.length>100)throw no('가상 고객 기록만 저장할 수 있습니다.','INPUT');
  const [contract,...types]=allowed[c.insurer];ids.add(c.id);keys.add(c.key);
  for(const t of c.items){if(!only(t,['contractId','insurer','product','type','coverage','status','term','source'])||t.contractId!==contract||t.insurer!==c.insurer||!types.includes(t.type)||typeof t.product!=='string'||!t.product.startsWith('가상 ')||typeof t.coverage!=='string'||!/^실손의료비 \/ 수술비$|^진단비 \/ 입원일당 \/ 간병비$|^수술비$/.test(t.coverage)||t.status!=='가상 유지 계약'||t.source!=='계약 '+contract||!Array.isArray(t.term)||t.term.some(x=>x!=='가상 약관 A · 지급조건 미검증'))throw no('가상 계약 자료만 허용됩니다.','INPUT')}
  if(c.consent&&(!only(c.consent,['caseId','route','reference','at'])||c.consent.caseId!==c.id||c.consent.route!==c.route||!okRef(c.consent.reference)))throw no('건별 가상 동의를 확인하세요.','INPUT');
  if(c.receipt&&(!only(c.receipt,['reference','at'])||!okRef(c.receipt.reference)))throw no('가상 접수 증빙만 입력하세요.','INPUT');
  if(c.request&&!okRef(c.request))throw no('가상 추가서류 메모만 입력하세요.','INPUT');
  if(c.result&&(!only(c.result,['kind','reference'])||!['지급','부지급'].includes(c.result.kind)||!okRef(c.result.reference)))throw no('가상 결과 확인 메모만 입력하세요.','INPUT');
  for(const h of c.history)if(!only(h,['status','at','reference'])||!states.includes(h.status)||typeof h.at!=='string'||!/^\d{4}-\d\d-\d\dT/.test(h.at)||h.reference&&!okRef(h.reference))throw no('검수 메모는 가상 또는 TEST로 시작하세요.','INPUT');
  if(c.history.at(-1).status!==c.status)throw no('청구 상태 이력이 일치하지 않습니다.','INPUT');
 }
 if(JSON.stringify(rows).length>F24LIMIT/2)throw no('한 번에 저장할 가상 기록량을 초과했습니다.','INPUT');return rows
}
async function f24list(scope){
 const prefix=f24prefix(scope),all=[];for(let offset=0;offset<=10000;offset+=100){const r=await ask(C.hub+F21BASE+'list/'+F21BUCKET,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefix,limit:100,offset,sortBy:{column:'name',order:'desc'}})});if(!r.ok)throw no('가상 청구 버전 조회 실패 ('+r.status+')','READ');const a=await r.json();if(!Array.isArray(a))throw no('목록 응답 확인 필요','READ');all.push(...a.filter(v=>F24NAME.test(v.name)&&v.id).map(v=>v.name));if(a.length<100)return all.sort().reverse()}throw no('검수 기록량을 초과했습니다.','READ')
}
async function f24read(scope,name){
 if(!name)return {revision:null,cases:[]};
 const blob=await file(f24path(scope,name));if(blob.size>F24LIMIT)throw no('저장 크기가 허용 범위를 초과했습니다.','READ');const bytes=await blob.arrayBuffer();
 if(await f24digest(bytes)!==name.slice(14,-5))throw no('가상 청구 기록 해시가 일치하지 않습니다.','READ');
 const obj=JSON.parse(new TextDecoder().decode(bytes));if(obj.schema!=='ieumon-f24-synthetic-v1'||obj.scope!==scope)throw no('고객별 검수 범위가 일치하지 않습니다.','READ');return {revision:name,cases:f24validate(scope,obj.cases)}
}
async function f24Storage(scope,action,value){
 if(!same())throw no('대표님 보험 계정 로그인 후 이용해 주세요.','OWNER');
 f24prefix(scope);
 if(action==='read'){const names=await f24list(scope);return f24read(scope,names[0]||null)}
 if(action!=='save'||!value||!Object.hasOwn(value,'expected'))throw no('검수 저장 요청을 확인하세요.','INPUT');
 const rows=f24validate(scope,value.cases),names=await f24list(scope),prev=names[0]||null;
 if(value.expected!==prev)throw no('다른 화면에서 검수 기록이 변경되었습니다. 서버 재조회를 누르세요.','CONFLICT');
 const str=JSON.stringify({schema:'ieumon-f24-synthetic-v1',scope,previous:prev,cases:rows}),blob=new Blob([str],{type:'application/json'}),digest=await f24digest(await blob.arrayBuffer());
 if(blob.size>F24LIMIT)throw no('기록 크기를 확인하세요.','INPUT');
 const name=Math.max(Date.now(),prev?Number(prev.slice(0,13))+1:0)+'-'+digest+'.json';
 const r=await ask(C.hub+F21BASE+F21BUCKET+'/'+f24path(scope,name),{method:'POST',headers:{'Content-Type':'application/json','x-upsert':'false','Cache-Control':'0'},body:blob,ms:60000});
 if(!r.ok)throw no('가상 청구 서버 저장 실패 ('+r.status+')','WRITE');
 const reread=await f24read(scope,name),latest=(await f24list(scope))[0];if(latest!==name||JSON.stringify(reread.cases)!==JSON.stringify(rows))throw no('저장 버전이 달라졌습니다. 서버 재조회가 필요합니다.','CONFLICT');return reread
}

/* 온이가 구글에 적는 모양은 다섯 가지뿐이다. 초대, 장소, 설명은 보내지 않는다. 지우기는 이 창에서 방금 넣은 것만 된다 */
const DAY=/^\d{4}-\d\d-\d\d$/,only=(b,k)=>b&&typeof b==='object'&&!Array.isArray(b)&&Object.keys(b).every(x=>k.includes(x)),txt=t=>typeof t==='string'&&t.length>0&&t.length<=160&&!/[\r\n]/.test(t);
const ONIV=['marin','cedar','coral','shimmer'];
const talkOK=v=>{let b;try{b=JSON.parse(v)}catch{return false}const t=(x,n)=>typeof x==='string'&&!!x.trim()&&x.length<=n&&!/\d[\d\s.-]{6,}\d/.test(x);if(b&&'say' in b)return only(b,['say','v'])&&t(b.say,700)&&ONIV.includes(b.v);return v.length<=14000&&only(b,['q','h','now'])&&t(b.q,600)&&/^\d{4}-\d\d-\d\d \d\d:\d\d [일월화수목금토]$/.test(b.now)&&Array.isArray(b.h)&&b.h.length<=12&&b.h.every(m=>only(m,['r','t'])&&['u','o'].includes(m.r)&&t(m.t,800))};
/* 연락처에 나가는 모양은 네 가지뿐이다: 읽기, 바꾸기, 되돌리기, 봤어요 */
/* 총무님 창구에는 정해 둔 네 가지만: 살펴보기, 열기(메일), 닫기, 봤음 */
const dskOK=v=>{let b;try{b=JSON.parse(v)}catch{return false}return v.length<=300&&(['state','off'].includes(b?.do)&&only(b,['do'])||b?.do==='seen'&&only(b,['do','id'])&&Number.isSafeInteger(b.id)||b?.do==='on'&&only(b,['do','mail'])&&typeof b.mail==='string'&&/^[\w.+-]{1,64}@[\w-]+(\.[\w-]+)+$/.test(b.mail))};
const conOK=v=>{let b;try{b=JSON.parse(v)}catch{return false}const p=(x,n)=>x===null||only(x,['r','n','t'])&&Object.values(x).every(y=>typeof y==='string'&&y.length<=n);return v.length<=2000&&(b?.do==='list'&&only(b,['do'])||b?.do==='undo'&&only(b,['do','id'])&&Number.isSafeInteger(b.id)||b?.do==='seen'&&only(b,['do','ids'])&&Array.isArray(b.ids)&&b.ids.every(Number.isSafeInteger)||b?.do==='set'&&only(b,['do','mid','item','was','to'])&&Number.isSafeInteger(b.mid)&&/^(new|[pn]:[0-9a-f]{16}|tel:(center|fax|call|it))$/.test(b.item)&&p(b.was,40)&&p(b.to,20))};
const oniOut=(m,u,o)=>{if(C.write!==1||u.search)return false;const p=u.pathname;if(m==='DELETE')return o.body===undefined&&MADE.has(u.href);let b;try{b=JSON.parse(o.body)}catch{return false}
 if(u.origin==='https://www.googleapis.com')return m==='POST'&&p==='/calendar/v3/calendars/primary/events'&&only(b,['summary','start','end'])&&txt(b.summary)&&['start','end'].every(k=>only(b[k],['date'])&&DAY.test(b[k].date||'')||only(b[k],['dateTime','timeZone'])&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:00\+09:00$/.test(b[k].dateTime||'')&&b[k].timeZone==='Asia/Seoul');
 if(u.origin!=='https://tasks.googleapis.com')return false;const due=v=>v===null||/^\d{4}-\d\d-\d\dT00:00:00\.000Z$/.test(v||'');
 return m==='POST'&&p==='/tasks/v1/lists/@default/tasks'&&only(b,['title','due'])&&txt(b.title)&&(!('due' in b)||due(b.due))||m==='PATCH'&&/^\/tasks\/v1\/lists\/[^/]+\/tasks\/[^/]+$/.test(p)&&Object.keys(b).length===1&&(['completed','needsAction'].includes(b.status)||'due' in b&&due(b.due))};
/* 메일은 안 읽은 것의 머리말만, 업무센터는 받은 요청 표의 제목과 답 여부만 읽는다 */
const WCQ='staff_key,record_kind,record_id,title:payload->>title,kind:payload->>kind,only:payload->>deliveryOnly108,result:payload->>result,op:payload->request125->>op';
const oniIn=(m,u)=>{const q=u.searchParams,p=u.pathname;if(m!=='GET')return false;if(u.origin==='https://gmail.googleapis.com')return p==='/gmail/v1/users/me/messages'&&q.getAll('labelIds').join()==='INBOX,UNREAD,CATEGORY_PERSONAL'||/^\/gmail\/v1\/users\/me\/messages\/[\w-]+$/.test(p)&&q.get('format')==='metadata';
 return u.origin===C.hq&&p==='/rest/v1/wd_work_center_features'&&q.getAll('select').join('|')===WCQ&&q.getAll('record_kind').length===1&&['in.(request,request_reply)','eq.task_meta'].includes(q.get('record_kind'))&&(q.get('record_kind')!=='eq.task_meta'||q.get('record_id')==='like.req125:*')};
async function out(url,o={}){const u=new URL(url),m=o.method||'GET',p=u.pathname;
 const ok=m==='POST'&&url===CON&&C.write===1&&!F24QA&&conOK(o.body)||m==='POST'&&url===DSK&&!FC&&C.write===1&&!F24QA&&dskOK(o.body)||FC&&m==='POST'&&url===TALK&&talkOK(o.body)||oniIn(m,u)||oniOut(m,u,o)||(u.origin===C.hq?m==='POST'&&((p==='/auth/v1/token'&&u.search==='?grant_type=id_token')||(p==='/rest/v1/rpc/wdhq_google_login_ready'&&!u.search)||FAR&&p==='/auth/v1/token'&&u.search==='?grant_type=refresh_token'||(p==='/auth/v1/logout'&&['?scope=local','?scope=global'].includes(u.search))):u.origin===C.hub?(f24Out(m,u,o)||f21Out(m,u,o)||m==='GET'&&(p==='/auth/v1/user'||p.startsWith('/rest/v1/')&&TBL.has(p.slice(9))&&u.searchParams.getAll('uid').join()==='eq.'+C.uid)||m==='GET'&&p.startsWith('/storage/v1/object/authenticated/wd-partners-attachments/'+C.uid+'/')&&!u.search||p.startsWith('/rest/v1/')&&pen(m,u,o)||m==='POST'&&((FC?p==='/functions/v1/wd09-google-login'&&!u.search:p==='/functions/v1/wd09-hq-owner-test'||p==='/rest/v1/rpc/ieumon_private_room'&&!u.search||p==='/functions/v1/ieumon-oni-talk'&&!u.search&&talkOK(o.body))||p==='/auth/v1/logout'&&u.search==='?scope=local'))
  :m==='GET'&&(u.origin==='https://www.googleapis.com'&&(/^\/calendar\/v3\/(users\/me\/calendarList|calendars\/[^/]+\/events)$/.test(p)||/^\/drive\/v3\/files(\/[-\w]+)?$/.test(p))||u.origin==='https://tasks.googleapis.com'&&/^\/tasks\/v1\/(users\/@me\/lists|lists\/[^/]+\/tasks)$/.test(p)||url==='https://openidconnect.googleapis.com/v1/userinfo'));
 if(F24QA){const safeAuth=u.origin===C.hq&&m==='POST'&&((p==='/auth/v1/token'&&u.search==='?grant_type=id_token')||(p==='/rest/v1/rpc/wdhq_google_login_ready'&&!u.search)||(p==='/auth/v1/logout'&&u.search==='?scope=local'))||u.origin===C.hub&&((p==='/functions/v1/wd09-hq-owner-test'&&m==='POST')||(p==='/auth/v1/user'&&m==='GET')||(p==='/auth/v1/logout'&&m==='POST'&&u.search==='?scope=local')||f24Out(m,u,o)||m==='GET'&&p.startsWith(F21BASE+'authenticated/'+F21BUCKET+'/'+F24ROOT)&&!u.search);if(!safeAuth)throw no('F24 가상 검수는 고객 원본 조회·수정과 외부 연결을 차단합니다.','BLOCKED')}
 if(!ok)throw no(C.write?'정해 둔 저장이 아니라서 보내지 않았습니다.':'읽기만 하는 연결이라 보내지 않았습니다.','BLOCKED');
 OUT.log.push(m+' '+u.origin+p);
 try{return await F(url,{method:m,headers:o.headers,body:o.body,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'strict-origin',signal:TO(o.ms||20000)})}catch(e){throw no(e?.name==='TimeoutError'?'서버의 답이 늦습니다. 잠시 뒤 다시 눌러 주세요.':'서버에 닿지 못했습니다. 인터넷 연결을 확인해 주세요.','NET')}}
/* 본진 로그인: 읽기만 한다. 고치거나 지우지 않는다 */
/* 새 주소(ieumon.wdwave.kr)의 문: 구글과 로그인 서버가 허락한 자리는 admin 하나다. 그래서 새 주소는 admin의 작은 창(pass.html)에서 로그인한 표를 받아 온다.
   두 주소가 서로 정확히 맞을 때만 주고받고, 표는 주소줄, 저장소, 기록에 적지 않는다. 다른 사이트가 창을 열거나 틀에 넣으면 로그인 단추부터 나오지 않는다 */
const SITE='https://ieumon.wdwave.kr',DESK='https://admin.wdwave.kr',FAR=!FC&&W.location.origin===SITE,rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
/* to에게 묻고 답 하나를 기다린다. 보낸 창, 주소, 번호가 모두 맞는 답만 받는다. to는 [창, 물을 말] 줄의 모음 */
const passTalk=(to,want,gone,ms)=>new Promise((y,n)=>{const id=rid();let tm=0,iv=0;const end=(f,v)=>{W.removeEventListener('message',on);clearTimeout(tm);clearInterval(iv);f(v)},on=e=>{if(e.origin!==DESK||!e.source)return;const q=to.find(x=>x[0]()===e.source);if(!q)return;const d=e.data;if(d?.ie==='ready'){q[2]=1;q[0]().postMessage({...q[1],id},DESK)}else if(d?.ie===want&&d.id===id)end(y,d)};
 W.addEventListener('message',on);if(ms)tm=setTimeout(()=>end(n,no('로그인 서버의 답이 늦습니다. 잠시 뒤 다시 눌러 주세요.','NET')),ms);if(gone)iv=setInterval(()=>{if(gone())end(n,no('로그인 창이 닫혔습니다. 다시 눌러 주세요.','HQ'))},500)});
const passFrame=()=>{const f=document.createElement('iframe');f.hidden=true;f.title='로그인 확인';f.src=DESK+'/ieumon/pass.html';return f};
/* 휴대폰에 앱으로 설치하면 로그인 창이 이 화면과 끊긴 채 열릴 수 있다. 그때는 admin의 숨은 틀이 로그인 창의 표를 대신 건네받아 온다(같은 주소끼리의 말, 저장하지 않음) */
async function farHQ(){const w=W.open(DESK+'/ieumon/pass.html','ieumon-pass','popup,width=460,height=620');if(!w)throw no('로그인 창이 막혔습니다. 주소줄 옆에서 팝업을 허용한 뒤 다시 눌러 주세요.','HQ');
 const f=passFrame(),t0=Date.now(),pw=[()=>w,{ie:'go'}];let back=0;
 /* 인사도 없이 닫혔다고 나오면 끊긴 창일 수 있다. 그때는 이 화면으로 돌아오셨는데 3초 넘게 답이 없을 때만 그만둔다 */
 const gone=()=>{if(!w.closed)return false;if(pw[2])return true;back=document.hasFocus()&&!document.hidden&&Date.now()-t0>3000?back+1:0;return back>6};
 const q=passTalk([pw,[()=>f.contentWindow,{ie:'wait'}]],'hq',gone,0);document.documentElement.append(f);let d;
 try{d=await q;const h=session(d.t,{id:claims(d.t)?.sub});if(!h||!h.oauth||h.x<Date.now()+5000)throw no('Google 인증을 확인하지 못했습니다. 다시 시도해 주세요.','HQ');
 /* 휴대폰 앱 안의 브라우저는 창이 스스로 닫히지 않을 때가 있어, 받았다고 알리고 이쪽에서도 닫는다 */
 for(const x of [w,f.contentWindow])try{x.postMessage({ie:'got',id:d.id},DESK)}catch{}setTimeout(()=>{try{w.close();W.focus()}catch{}},150);if(typeof d.r==='string'&&d.r.length<2048)h.r=d.r;return h}finally{if(d)setTimeout(()=>f.remove(),1500);else f.remove()}}
async function farHub(t){const f=passFrame(),q=passTalk([[()=>f.contentWindow,{ie:'ask',t}]],'hub',null,25000);document.documentElement.append(f);try{const d=await q;return {ok:d.s===200,status:d.s,json:async()=>({access_token:d.t})}}finally{f.remove()}}
/* AMR is a local UX precheck only. The server still verifies token, linked Google identity, owner profile and insurance identity. */
const claims=t=>{if(typeof t!=='string'||t.length>16384||t.split('.').length!==3)return null;try{const v=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(v),ch=>ch.charCodeAt(0))))}catch{return null}};
const session=(t,user)=>{const c=claims(t);return typeof c?.sub==='string'&&c.sub&&typeof c.session_id==='string'&&c.session_id&&Number.isFinite(c.exp)&&(!user?.id||user.id===c.sub)?{t,id:c.sub,s:c.session_id,x:c.exp*1000,oauth:Array.isArray(c.amr)&&c.amr.some(a=>a?.method==='oauth')}:null};
const hq=()=>{if(directHQ||FC)return directHQ;try{const s=JSON.parse(LS.getItem('wd-admin-auth-v1'));return session(s?.access_token,s?.user)}catch{return null}};
const left=()=>{const n=hq();return hub&&n&&n.id===hub.hq&&n.s===hub.hs&&n.oauth?Math.max(0,Math.min(n.x,hub.until)-Date.now()):0};
const same=()=>left()>0;
const readyHQ=()=>{const h=hq();return !!h&&h.oauth&&h.x>=Date.now()+5000};
/* 설계사 본인 로그인: N32-R3에서 시험한 길 그대로. 본인 Google 확인 → 본인 프로젝트의 기존 로그인 창구 → 계정 번호와 메일 지문 대조. 열쇠는 이 함수 안에만 있다 */
const fcAsk=()=>new Promise((y,n)=>{const g=W.google?.accounts?.oauth2;if(!g)return n(no('Google 로그인을 아직 준비하지 못했습니다. 잠시 뒤 다시 눌러 주세요.','NET'));g.initTokenClient({client_id:C.app,scope:'openid email',callback:r=>r?.access_token?y(r.access_token):n(no('로그인을 취소하셨습니다.','GOO')),error_callback:()=>n(no('Google 창이 닫혔습니다. 다시 눌러 주세요.','GOO'))}).requestAccessToken({prompt:'select_account'})});
async function fcLogin(){const epoch=life,g=await fcAsk();
 const w=await out('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+g}}),m=w.ok?await w.json():null;if(!m||m.email_verified!==true||await sha(m.email)!==C.gmail)throw no('이 화면에 등록된 설계사 Google 계정이 아닙니다. 본인 계정을 골라 주세요.','OWNER');
 const r=await out(C.hub+'/functions/v1/wd09-google-login',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({google_access_token:g})});
 if(!r.ok)throw no(r.status===401||r.status===403?'본인 보험 자료와 이어진 Google 계정인지 확인해 주세요.':'로그인 서버가 답하지 않습니다. 잠시 뒤 다시 눌러 주세요.',r.status===401||r.status===403?'OWNER':'NET');
 const {access_token:t}=await r.json().catch(()=>({})),q=claims(t);if(!q||!Number.isFinite(q.exp)||q.exp*1000<=Date.now())throw no('로그인 결과를 확인하지 못했습니다. 다시 눌러 주세요.','NET');
 const v=await out(C.hub+'/auth/v1/user',{headers:{apikey:C.key,Authorization:'Bearer '+t}}),u=v.ok?await v.json():null;
 if(!u||u.is_anonymous||await sha(u.id)!==C.owner||await sha(u.email)!==C.mail)throw no('본인 보험 자료의 계정이 아니라서 멈췄습니다.','OWNER');
 if(epoch!==life)throw no('로그인 화면이 바뀌었습니다. 다시 시도해 주세요.','HQ');
 const s=String(q.session_id||q.exp),x=q.exp*1000;directHQ={t:'',id:'fc',s,x,oauth:true};hub={t,hq:'fc',hs:s,until:x};const mine=hub;setTimeout(()=>{if(hub===mine)W.dispatchEvent(new Event('ielink-out'))},Math.min(2147483647,Math.max(0,x-Date.now())))}
const ownerAsk=t=>out(C.hub+'/functions/v1/wd09-hq-owner-test',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({hq_access_token:t})});
/* 처음 들어올 때는 위 단추가, 시간을 늘리거나 다시 읽을 때는 여기서 본인을 다시 확인한다 */
async function login(more){if(FC){if(same()&&!(more&&left()<6e5))return;return fcLogin()}const epoch=life;let h=hq();if(FAR&&h?.k&&ezy.can()&&h.x<Date.now()+2.1e6){try{const f=await ezy.renew();if(epoch!==life)throw no('로그인 화면이 바뀌었습니다. 다시 시도해 주세요.','HQ');armHQ(h=f)}catch(e){if(h.x<Date.now()+5000)throw e}}if(FAR&&(!h||h.x<Date.now()+5000))throw no('로그인 시간이 지났습니다. 다시 로그인해 주세요.','HQ');if(!h)throw no('본진에 먼저 로그인해 주세요. 로그인한 뒤 이 화면으로 돌아와 다시 누르시면 됩니다.','HQ');if(h.x<Date.now()+5000)throw no('본진 로그인 시간이 지났습니다. 본진 화면을 한 번 새로 연 뒤 다시 눌러 주세요.','HQ');if(!h.oauth)throw no('현재 본진은 Google 인증 세션이 아닙니다. 본진에서 로그아웃한 뒤 대표님 Google 계정으로 다시 로그인하고 이음온으로 돌아와 주세요.','HQ');
 const r=FAR?await farHub(h.t):await ownerAsk(h.t);
 if(!r.ok)throw no(r.status===401?'본진 로그인 시간이 지났습니다. 본진 화면을 한 번 새로 연 뒤 다시 눌러 주세요.':r.status===403?'현재 로그인 정보에 Google 인증 표시가 있지만 서버에서 대표 권한을 승인하지 않았습니다. 같은 로그인을 반복하지 말고 노아에게 오류 403을 알려 주세요.':'로그인 서버가 답하지 않습니다. 잠시 뒤 다시 눌러 주세요.',r.status===403?'OWNER':r.status===401?'HQ':'NET');
 const {access_token:t}=await r.json().catch(()=>({}));if(!t)throw no('로그인 결과를 확인하지 못했습니다. 다시 눌러 주세요.','NET');
 const v=await out(C.hub+'/auth/v1/user',{headers:{apikey:C.key,Authorization:'Bearer '+t}}),u=v.ok?await v.json():null;
 if(!u||u.is_anonymous||await sha(u.id)!==C.owner||await sha(u.email)!==C.mail)throw no('대표님 보험 자료의 계정이 아니라서 멈췄습니다.','OWNER');
 const n=hq();if(!n||n.id!==h.id||n.s!==h.s)throw no('로그인하는 사이 본진 계정이 바뀌어 멈췄습니다.','HQ');
 const exp=claims(t)?.exp;if(epoch!==life||!Number.isFinite(exp)||exp*1000<=Date.now())throw no('인증 시간이 지났습니다. 다시 로그인해 주세요.','HQ');
 hub={t,hq:h.id,hs:h.s,until:Math.min(exp*1000,Date.now()+30*60*1000)}}
/* TEST-only direct Google login. No shared HQ storage writes, no refresh token persistence, no enrollment. */
const hqPost=(path,body,t)=>out(C.hq+path,{method:'POST',headers:{apikey:C.hk,'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:body===undefined?undefined:JSON.stringify(body)});
const revokeDirect=t=>{if(t&&!FC)void hqPost('/auth/v1/logout?scope=local',undefined,t).catch(()=>{})};
async function directExchange(credential,nonce,nonceHash,current){
 const q=claims(credential);if(!q||q.aud!==C.gcid||q.nonce!==nonceHash||q.email_verified!==true||!Number.isFinite(q.exp)||q.exp*1000<=Date.now()||await sha(q.email)!==C.gmail)throw no('등록된 대표님 Google 계정을 선택해 주세요.','OWNER');
 if(!current())throw no('로그인 화면이 바뀌었습니다. 다시 시도해 주세요.','HQ');
 const ready=await hqPost('/rest/v1/rpc/wdhq_google_login_ready',{p_login_id:'kfcyk50'});if(!ready.ok||await ready.json().catch(()=>false)!==true)throw no('기존 Google 연결을 확인하지 못했습니다. 계정 연결이나 권한은 변경하지 않았습니다.','HQ');
 if(!current())throw no('로그인 화면이 바뀌었습니다. 다시 시도해 주세요.','HQ');
 const r=await hqPost('/auth/v1/token?grant_type=id_token',{provider:'google',id_token:credential,nonce});if(!r.ok)throw no('Google 인증을 완료하지 못했습니다. 다시 시도해 주세요.','HQ');
 const z=await r.json().catch(()=>({})),h=session(z.access_token,z.user);if(!h||!h.oauth||h.x<Date.now()+5000||!current()){revokeDirect(z.access_token);throw no('Google 인증 세션을 확인하지 못했습니다. 다시 시도해 주세요.','HQ')}
 directHQ=h; // Only access token in closure; never write HQ localStorage or persist refresh token here.
 if(W.IEPASS===1&&typeof z.refresh_token==='string')h.r=z.refresh_token; // 새 주소의 간편 입장에만 건넨다
 setTimeout(()=>{if(directHQ===h&&h.x<=Date.now()+1000&&hub)W.dispatchEvent(new Event('ielink-out'))},Math.min(2147483647,Math.max(0,h.x-Date.now())));
}
const armHQ=h=>{directHQ=h;setTimeout(()=>{if(directHQ===h&&hub)W.dispatchEvent(new Event('ielink-out'))},Math.min(2147483647,Math.max(0,h.x-Date.now())))};
/* ---- 간편 입장(대표님, 2027-01-02 "지문과 숫자 6자리 둘 다"). 새 주소에서만 ----
   - 기기에는 잠근 로그인 갱신 표만 둔다. 숫자 6자리, 고객 자료, 로그인 표는 적지 않는다
   - 숫자 열쇠는 이 기기에서 꺼낼 수 없는 열쇠로 한 번 더 잠그고, 지문 열쇠는 휴대폰의 지문 장치가 만든다
   - 맞혀 보기 전에 틀린 횟수부터 적고, 5번이면 지운다. 30일 쓰지 않아도 지운다. 서버의 권한 확인은 지금과 같다 */
const EZ={go:null},ezy=(()=>{const MAX=5,KEEPD=30*864e5,te=new TextEncoder(),td=new TextDecoder(),S=crypto.subtle,rnd=n=>crypto.getRandomValues(new Uint8Array(n)),bad=(m,c,x)=>Object.assign(no(m,c),x||{});
 let db=null,dk=null,raw=null,rawT=0;
 const open=()=>db??=new Promise((y,n)=>{const q=indexedDB.open('ie-easy',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>y(q.result);q.onerror=()=>{db=null;n(q.error)}});
 const tx=async(w,f)=>{const d=await open();return new Promise((y,n)=>{const t=d.transaction('k',w?'readwrite':'readonly',{durability:'strict'}),o=t.objectStore('k');let v;f(o,x=>v=x);t.oncomplete=()=>y(v);t.onerror=t.onabort=()=>n(t.error)})};
 const get=k=>tx(0,(o,y)=>{o.get(k).onsuccess=e=>y(e.target.result)}),upd=f=>tx(1,(o,y)=>{o.get('rec').onsuccess=e=>{const v=e.target.result;if(!v)return y(null);f(v);o.put(v,'rec');y(v)}});
 const enc=async(k,b)=>{const iv=rnd(12);return {iv,c:new Uint8Array(await S.encrypt({name:'AES-GCM',iv},k,b))}},dec=async(k,x)=>new Uint8Array(await S.decrypt({name:'AES-GCM',iv:x.iv},k,x.c));
 const aes=(b,u=['encrypt','decrypt'])=>S.importKey('raw',b,'AES-GCM',false,u);
 const pinKey=async(p,salt)=>S.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await S.importKey('raw',te.encode(p),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const bioKey=async b=>S.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:te.encode('ieumon-easy')},await S.importKey('raw',b,'HKDF',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const wrap=async(k,dev,b)=>{const a=await enc(k,b),o=new Uint8Array(12+a.c.length);o.set(a.iv);o.set(a.c,12);return enc(dev,o)},unwrap=async(k,dev,x)=>{const o=await dec(dev,x);return dec(k,{iv:o.slice(0,12),c:o.slice(12)})};
 const hold=b=>{raw=b;clearTimeout(rawT);rawT=setTimeout(()=>{raw?.fill(0);raw=null},180000)},forget=()=>{clearTimeout(rawT);raw?.fill(0);raw=null};
 const easyPin=p=>/^(\d)\1{5}$/.test(p)||'01234567890123456789'.includes(p)||'98765432109876543210'.includes(p)||/^(\d\d)\1\1$/.test(p)||/^(\d\d\d)\1$/.test(p);
 const drop=async()=>{const v=await get('rec').catch(()=>null);forget();dk=null;await tx(1,o=>{o.clear()});if(directHQ)directHQ.k=0;try{if(v?.bio)await W.PublicKeyCredential?.signalUnknownCredential?.({rpId:location.hostname,credentialId:btoa(String.fromCharCode(...v.bio.id)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')})}catch{}};
 const state=async()=>{let v=null;try{v=await get('rec');if(v&&(!(Math.abs(Date.now()-v.at)<KEEPD)||v.tries>=MAX)){await drop();v=null}}catch{}let can=false;try{can=!!await W.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.()}catch{}return {on:!!v,bio:!!v?.bio,left:v?MAX-v.tries:0,can,offer:!!directHQ?.r,in:same()}};
 /* 갱신 표는 한 번 쓰면 새것으로 바뀐다. 늘 기기에 있는 마지막 것을 쓰고, 받은 새것을 먼저 적은 뒤에 들어간다 */
 const fresh=()=>{const f=async()=>{const v=await get('rec');if(!v||!dk)throw bad('간편 입장이 풀려 있습니다. Google 계정으로 로그인해 주세요.','GONE');const o=JSON.parse(td.decode(await dec(dk,v.tok))),r=await hqPost('/auth/v1/token?grant_type=refresh_token',{refresh_token:o.r});
   if(r.status===400||r.status===401||r.status===403){await drop();throw bad('저장해 둔 로그인이 풀렸습니다. Google 계정으로 한 번 로그인해 주세요.','GONE')}if(!r.ok)throw bad('로그인 서버가 답하지 않습니다. 잠시 뒤 다시 해 주세요.','NET');
   const z=await r.json().catch(()=>({})),h=session(z.access_token,z.user);if(typeof z.refresh_token!=='string'||!h||h.id!==o.id||!h.oauth||h.x<Date.now()+5000){await drop();throw bad('저장해 둔 로그인을 확인하지 못했습니다. Google 계정으로 한 번 로그인해 주세요.','GONE')}
   const tok=await enc(dk,te.encode(JSON.stringify({r:z.refresh_token,id:o.id})));await upd(x=>{x.tok=tok;x.at=Date.now();x.tries=0});h.k=1;return h};return navigator.locks?navigator.locks.request('ie-easy',f):f()};
 /* 횟수를 먼저 적고 맞혀 본다 */
 const check=async p=>{if(!/^\d{6}$/.test(p))throw bad('숫자 6자리를 눌러 주세요.','PIN');const v=await upd(x=>{x.tries++});if(!v)throw bad('간편 입장이 지워졌습니다. Google 계정으로 로그인해 주세요.','GONE');
  if(v.tries>MAX){await drop();throw bad('여러 번 틀려 간편 입장을 지웠습니다. Google 계정으로 로그인해 주세요.','GONE')}
  let b;try{b=await unwrap(await pinKey(p,v.salt),await get('dev'),v.pin)}catch{const n=MAX-v.tries;if(n<1){await drop();throw bad('5번 틀려 간편 입장을 지웠습니다. Google 계정으로 로그인해 주세요. 고객님 기록은 그대로입니다.','GONE')}throw bad('숫자가 달라요.','PIN',{left:n})}
  await upd(x=>{x.tries=0});dk=await aes(b);hold(b)};
 const enter=async f=>{if(!EZ.go)throw bad('화면을 준비하고 있습니다. 잠시 뒤 다시 해 주세요.','NET');let er=null;await EZ.go(async()=>{try{await f();return await fresh()}catch(e){er=e;throw e}finally{forget()}}).catch(e=>{throw er||e})};
 const ask=async(v,signal)=>{const c=await navigator.credentials.get({signal,publicKey:{challenge:rnd(32),rpId:location.hostname,allowCredentials:[{type:'public-key',id:v.id,transports:['internal']}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:v.salt}}}}}),b=c?.getClientExtensionResults?.().prf?.results?.first;if(!b)throw bad('이 휴대폰은 지문으로 잠그는 기능을 지원하지 않습니다. 숫자로 들어오시면 됩니다.','NOBIO');return new Uint8Array(b)};
 return {state,forget,drop,
  async set(p,p2){if(!/^\d{6}$/.test(p)||p!==p2)throw bad('두 번 누르신 숫자가 달라요. 처음부터 다시 정해 주세요.','PIN');if(easyPin(p))throw bad('너무 쉬운 숫자예요. 다른 숫자로 정해 주세요.','PIN');const h=directHQ;if(!h?.r||!same())throw bad('Google 계정으로 로그인하신 뒤에 정할 수 있습니다.','GONE');
   const b=rnd(32),dev=await S.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']),salt=rnd(16),k=await aes(b),rec={v:1,tries:0,at:Date.now(),salt,pin:await wrap(await pinKey(p,salt),dev,b),bio:null,tok:await enc(k,te.encode(JSON.stringify({r:h.r,id:h.id})))};
   if(directHQ!==h)throw bad('로그인 시간이 지났습니다. 다시 로그인해 주세요.','GONE');await tx(1,o=>{o.clear();o.put(dev,'dev');o.put(rec,'rec')});dk=k;hold(b);h.k=1;delete h.r;try{void navigator.storage?.persist?.()}catch{}},
  async bio(){if(!raw)throw bad('숫자를 먼저 눌러 주세요.','PIN');const salt=rnd(32),c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{id:location.hostname,name:'이음온'},user:{id:rnd(16),name:'이음온 간편 입장',displayName:'이음온 간편 입장'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
   const v={id:new Uint8Array(c.rawId),salt},f=c.getClientExtensionResults?.().prf?.results?.first,b=f?new Uint8Array(f):await ask(v);if(!raw)throw bad('시간이 지났습니다. 숫자를 다시 눌러 주세요.','PIN');v.w=await wrap(await bioKey(b),await get('dev'),raw);if(!await upd(x=>{x.bio=v}))throw bad('간편 입장이 지워졌습니다.','GONE')},
  async bioOff(){await upd(x=>{x.bio=null})},
  check,pin:p=>enter(()=>check(p)),
  finger:signal=>enter(async()=>{const v=await get('rec');if(!v?.bio)throw bad('지문을 정하지 않으셨습니다. 숫자를 눌러 주세요.','NOBIO');const b=await ask(v.bio,signal);dk=await aes(await unwrap(await bioKey(b),await get('dev'),v.bio.w))}),
  async change(p,p2){if(!raw)throw bad('지금 숫자를 먼저 눌러 주세요.','PIN');if(p!==p2)throw bad('두 번 누르신 숫자가 달라요. 처음부터 다시 정해 주세요.','PIN');if(!/^\d{6}$/.test(p)||easyPin(p))throw bad('너무 쉬운 숫자예요. 다른 숫자로 정해 주세요.','PIN');const salt=rnd(16),w=await wrap(await pinKey(p,salt),await get('dev'),raw);if(!await upd(x=>{x.salt=salt;x.pin=w;x.tries=0}))throw bad('간편 입장이 지워졌습니다.','GONE');forget()},
  /* 휴대폰을 잃어버렸을 때. 본진 로그인 표를 모두 끊는다. 이미 열린 화면은 그 표의 남은 시간(길어도 1시간)이 지나야 닫힌다 */
  async all(){const h=hq();if(!h||!same())throw bad('로그인하신 뒤에 누를 수 있습니다.','GONE');const r=await hqPost('/auth/v1/logout?scope=global',undefined,h.t);if(!r.ok)throw bad('로그아웃하지 못했습니다. 아직 풀리지 않았으니 잠시 뒤 다시 눌러 주세요.','NET');if(FAR)await drop().catch(()=>{})},
  renew:fresh,can:()=>!!dk}})();
async function directButton(slot,success,status){
 if(FC&&/KAKAOTALK/i.test(navigator.userAgent)){/* 카카오톡 안의 창은 Google이 로그인을 막는다. 휴대폰의 인터넷 창으로 옮겨 연다 */const a=document.createElement('a');a.className='fcg';a.style.cssText='display:flex;align-items:center;justify-content:center;text-decoration:none';a.textContent='인터넷 창으로 열기';a.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.origin+location.pathname);slot.replaceChildren(a);status('카카오톡 안에서는 Google 로그인이 안 돼요. 위 단추를 누르면 인터넷 창에서 다시 열려요.');return}
 if(FC){const b=document.createElement('button');b.type='button';b.className='fcg';b.textContent='Google 계정으로 들어가기';b.onclick=async()=>{if(directBusy)return;directBusy=true;b.disabled=true;status('로그인을 처리하고 있습니다.');try{await fcLogin();await success()}catch(e){directHQ=hub=null;status(e.message||'Google 로그인을 다시 시도해 주세요.')}finally{directBusy=false;b.disabled=false}};slot.replaceChildren(b);status('');return}
 const epoch=++directEpoch,current=()=>epoch===directEpoch&&slot.isConnected;
 if(FAR){const b=document.createElement('button');b.type='button';b.className='fcg';b.textContent='Google 계정으로 로그인';const go=async get=>{if(directBusy)return;directBusy=true;b.disabled=true;/* 한 번 실패하면 화면 번호가 바뀐다. 누를 때마다 새로 세어야 다시 누르기가 된다 */const ep=++directEpoch;let h=null;try{h=await get();if(ep!==directEpoch||!slot.isConnected){if(!h.k)revokeDirect(h.t);return}armHQ(h);status('로그인을 처리하고 있습니다.');await success()}catch(e){if(!h?.k)revokeDirect(h?.t);directHQ=hub=null;if(slot.isConnected)status(e.message||'Google 로그인을 다시 시도해 주세요.');throw e}finally{directBusy=false;b.disabled=false}};
  b.onclick=()=>{status('새로 열린 창에서 로그인해 주세요.');go(farHQ).then(()=>W.dispatchEvent(new Event('ie-ez-in'))).catch(()=>{})};EZ.go=go;setTimeout(()=>W.dispatchEvent(new Event('ie-ez-gate')));slot.replaceChildren(b);status('');return}
 if(directBusy){status('로그인을 처리하고 있습니다.');return}
 try{
  status('Google 로그인 준비 중…');
  for(let i=0;i<50&&!W.google?.accounts?.id;i++){await new Promise(r=>setTimeout(r,200));if(!current())return}
  const g=W.google?.accounts?.id;if(!g)throw no('Google 로그인 버튼을 준비하지 못했습니다. 아래 다시 시도를 눌러 주세요.','NET');
  const nonce=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join(''),hash=await sha(nonce);if(!current())return;
  let used=false;g.initialize({client_id:C.gcid,nonce:hash,auto_select:false,button_auto_select:false,use_fedcm_for_button:true,callback:async response=>{
   if(!current()||used||directBusy)return;used=true;directBusy=true;status('대표님 Google 계정을 확인하고 있습니다.');
   try{await directExchange(response?.credential,nonce,hash,current);if(!current()){revokeDirect(directHQ?.t);directHQ=null;return}await success()}
   catch(e){revokeDirect(directHQ?.t);directHQ=null;if(slot.isConnected)status(e.message||'Google 로그인을 다시 시도해 주세요.')}
   finally{directBusy=false;if(slot.isConnected&&used&&!hub&&!slot.dataset.done){slot.replaceChildren();const b=document.createElement('button');b.type='button';b.textContent='Google 로그인 다시 시도';b.onclick=()=>void directButton(slot,success,status);slot.append(b)}}
  }});
  slot.replaceChildren();g.renderButton(slot,{type:'standard',theme:'outline',size:'large',text:'signin_with',shape:'pill',width:Math.max(180,Math.min(320,slot.clientWidth||280))});status('');
 }catch(e){if(!current())return;status(e.message||'Google 로그인을 준비하지 못했습니다.');slot.replaceChildren();const b=document.createElement('button');b.type='button';b.textContent='Google 로그인 다시 시도';b.onclick=()=>void directButton(slot,success,status);slot.append(b)}
}
/* admin 쪽 작은 창(pass.html). 새 주소가 연 창이나 틀일 때만 일한다. 답도 새 주소로만 보낸다 */
if(W.IEPASS===1&&W.location.origin===DESK&&!FC&&!F24QA){const up=W.parent!==W?W.parent:W.opener,pop=W.parent===W,put1=m=>up.postMessage(m,SITE),hex=x=>typeof x==='string'&&/^[0-9a-f]{32}$/.test(x),CH=W.BroadcastChannel?()=>new BroadcastChannel('ieumon-pass'):null,$1=q=>document.querySelector(q),say=x=>{$1('#say').textContent=x};let used=false,sent='',late=0;
 const home=(x,link)=>{const b=document.createElement(link?'a':'button');b.className='back';b.textContent='이음온으로 돌아가기';if(link)b.href=SITE+'/';else{b.type='button';b.onclick=()=>{try{up?.focus()}catch{}W.close()}}$1('#slot').replaceChildren(b);$1('#top').textContent='로그인 확인';say(x)};
 const got=id=>{if(!sent||id!==sent)return;sent='';clearTimeout(late);setTimeout(()=>W.close(),300);setTimeout(()=>home('로그인했습니다. 아래 단추를 눌러 주세요. 그대로면 휴대폰의 뒤로 단추나 왼쪽 위 X를 눌러 주세요.'),900)};
 const go=(id,send)=>{used=true;void directButton($1('#slot'),async()=>{const h=directHQ;directHQ=null;$1('#slot').dataset.done='1';$1('#slot').replaceChildren();sent=id;send({ie:'hq',id,t:h.t,r:h.r});say('로그인했습니다. 이음온으로 돌아갑니다.');late=setTimeout(()=>home('이음온 화면과 이어지지 않았습니다. 휴대폰의 크롬 앱에서 ieumon.wdwave.kr을 열어 로그인해 주세요.',1),4000)},say)};
 if(up){W.addEventListener('message',async e=>{const d=e.data;if(e.origin!==SITE||e.source!==up)return;if(pop&&d?.ie==='got')return got(d.id);if(used||!hex(d?.id))return;
  if(!pop&&d.ie==='ask'&&typeof d.t==='string'){used=true;let s=0,t='';try{const r=await ownerAsk(d.t);s=r.status;if(r.ok)t=(await r.json()).access_token||''}catch{}put1({ie:'hub',id:d.id,s,t})}
  /* 숨은 틀: 새 주소가 로그인을 기다리는 동안에만, 끊긴 채 열린 로그인 창과 새 주소 사이를 잇는다 */
  if(!pop&&d.ie==='wait'&&CH){used=true;const c=CH(),id=d.id;c.onmessage=({data:m})=>{if(m?.ie==='hello'&&hex(m.p))c.postMessage({ie:'go',id,p:m.p});else if(m?.ie==='hq'&&m.id===id&&typeof m.t==='string')put1({ie:'hq',id,t:m.t,r:m.r})};W.addEventListener('message',x=>{if(x.origin===SITE&&x.source===up&&x.data?.ie==='got'&&x.data.id===id)c.postMessage({ie:'got',id})})}
  if(pop&&d.ie==='go')go(d.id,put1)});
 W.addEventListener('DOMContentLoaded',()=>put1({ie:'ready'}))}
 /* 연 화면과 끊긴 창: 기다리는 이음온이 있는지 같은 주소의 숨은 틀에 묻는다. 없으면 로그인 단추가 나오지 않는다 */
 if(pop&&CH)W.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{if(used)return;const c=CH(),p=rid();let n=0;const ask=()=>{if(used||n++>25)return clearInterval(iv);c.postMessage({ie:'hello',p})},iv=setInterval(ask,700);c.onmessage=({data:m})=>{if(m?.ie==='got')return got(m.id);if(!used&&m?.ie==='go'&&m.p===p&&hex(m.id))go(m.id,x=>c.postMessage(x))};ask()},up?1500:0))}
/* 표 하나를 끝까지 읽는다. 서버가 알려 준 전체 줄 수와 읽은 줄 수가 같을 때만 다 읽은 것이다. miss: 옛 자리라서 없어도 되는 표 */
async function read(p,key,miss,more=''){const by=key.length?key.join(','):'uid',a=[],seen=new Set;let all=null;for(let i=0;i<400;i++){if(!same())throw no('본진 로그인이 바뀌어 읽기를 멈췄습니다.','HQ');
  const r=await out(`${C.hub}/rest/v1/${p}?select=*&uid=eq.${C.uid}${more}&order=${by}&offset=${a.length}&limit=500`,{headers:{apikey:C.key,Authorization:'Bearer '+hub.t,Prefer:'count=exact'}});
  if((r.status===404||r.status===403)&&miss)return null;if(!r.ok)throw no(r.status===401?'로그인 시간이 지났습니다. 다시 읽기를 눌러 주세요.':'자료를 읽지 못했습니다. ('+r.status+')','READ');
  const b=await r.json(),n=+(/\/(\d+)$/.exec(r.headers.get('content-range')||'')?.[1]??NaN);if(!Array.isArray(b))throw no('자료의 모양이 다릅니다.','READ');
  if(isNaN(n))throw no('전체 몇 건인지 확인하지 못했습니다.','READ');all=n;
  for(const x of b){if(x.uid!==C.uid)throw no('다른 분의 자료가 섞여 와서 멈췄습니다.','OWNER');a.push(x)}
  if(a.length>=n||!b.length)break}
 for(const x of a)seen.add(key.map(k=>String(x[k])).join('|'));
 if(a.length!==all||seen.size!==a.length)throw no('읽는 사이 자료가 바뀌었습니다. 다시 읽기를 눌러 주세요.','READ');return a}
/* 전체 번호는 자료 줄에 섞지 않고 번호 보관함(vault)으로 따로 건넨다 */
const strip=v=>{if(Array.isArray(v))return v.map(strip);if(v&&typeof v==='object'){const o={};for(const k in v)if(!FULL.test(k))o[k]=strip(v[k]);return o}return v};
const nums=x=>{const d=x.data||{},o={},f=rrnOf(d.rrnFull);if(f.length===13)o.rrn=f;for(const p of Array.isArray(d.paymentMethods)?d.paymentMethods:[]){const n=rrnOf(p?.accountNumber||p?.cardNumber);if(n.length>4&&p.id!=null)(o.pay??={})[p.id]=n}return o};
/* 같은 기록이 본 자리와 옛 자리에 있으면 나중에 고친 것. 같거나 시각이 같으면 본 자리 */
const at=x=>Date.parse(x?.updated_at||'')||Date.parse(x?.created_at||'')||0,best=(o,a)=>{let w=o;for(const x of a)if(x&&(!w||at(x)>at(w)&&mark(x)!==mark(w)))w=x;return w};
/* GONE: 지웠다고 적어 둔 기록. 지운 뒤에 그 자리에서 또 고치면 다시 보인다. HIDE: 지운 고객. 그 고객 번호가 붙은 것은 모두 보이지 않는다 */
/* KEEP: 이음온에서 고친 고객 칸. 설계사허브가 옛 내용으로 덮었는지 견준다 */
const GONE=new Map,BIN=new Map,HIDE=new Map,KEEP=new Map,cusOf=(k,x)=>k.startsWith('wd_partners_customers|')?x.id:x.customer_id,dead=(k,x)=>HIDE.has(String(cusOf(k,x)))||GONE.has(k)&&GONE.get(k)>=at(x);
const unbox=(t,r)=>{const x=r.data?.row;return x&&x.uid===C.uid?{...x,updated_at:r.updated_at||x.updated_at}:null};
let memo2='';
const mix=(t,main,...olds)=>{const m=new Map;for(const x of main)m.set(kid(t,x),[x,[]]);for(const a of olds)for(const x of a||[]){const k=kid(t,x),v=m.get(k);v?v[1].push(x):m.set(k,[null,[x]])}
 const o=[];for(const [k,[x,a]] of m){const w=best(x,a);if(w&&!dead(k,w)){o.push(w);SEEN.set(k,mark(w))}}return o};
async function load(say=()=>{}){SEEN.clear();GONE.clear();HIDE.clear();BIN.clear();KEEP.clear();memo2='';const o={rows:{},miss:[],vault:{}};
 /* 지운 기록 목록을 먼저 알아야 나머지를 바르게 보인다. 이음온 기록 표를 읽지 못하면 여기서 멈춘다 */
 say(OWN);const own=await read(OWN,['customer_id','kind'],FC);if(!own)throw no('이 계정에는 이음온 기록 자리가 아직 없습니다. 자리가 만들어지면 들어오실 수 있습니다. 설계사허브는 그대로 쓰시면 됩니다.','ROOM');
 for(const r of own){if(r.kind==='gone')for(const k in r.data?.k||{})GONE.set(k,Date.parse(r.data.k[k])||0);if(r.kind.startsWith('trash:'))BIN.set(r.kind.slice(6),r);if(r.kind.startsWith('hide:')&&r.data?.at)HIDE.set(r.kind.slice(5),r.data);if(r.kind.startsWith('keep:')&&r.data?.f)KEEP.set(r.kind.slice(5),r.data.f)}
 const boxed=t=>own.filter(r=>r.kind.startsWith(DEF[t].old+':')).map(r=>unbox(t,r)).filter(Boolean);
 const one=async t=>{const d=DEF[t],[a,b]=await Promise.all([read(d.r,d.key),d.x?read(d.x,d.key,1):d.old?boxed(t):null]);
  if(t==='wd_partners_quickmemo'&&a[0]&&b?.[0]&&mark(a[0])!==mark(b[0])){const w=best(a[0],b);memo2=(w===a[0]?b[0]:a[0]).content||''}
  return mix(t,a,b)};
 for(const t of NEED){say(t);o.rows[t]=await one(t)}
 for(const t of MORE){say(t);try{o.rows[t]=await one(t)}catch(e){if(e.code!=='READ')throw e;o.rows[t]=[];o.miss.push(t)}}
 o.rows[OWN]=mix(OWN,own.filter(r=>r.kind!=='gone'&&!/^(trash|hide|keep|claim|consult):/.test(r.kind)));ownOK=true;
 for(const r of o.rows[OWN]){const t=Object.keys(DEF).find(t=>DEF[t].box&&r.kind.startsWith(DEF[t].box+':')),x=r.data?.row;if(!t||!x)continue;const k=kid(t,x);o.rows[t]=(o.rows[t]||[]).filter(y=>kid(t,y)!==k).concat([x]);SEEN.set(k,mark(x))}
 for(const r of BIN.values())for(const i of r.data?.prev?r.data.items||[]:[])if(i.t==='wd_partners_quickmemo'&&!memo2)memo2=i.row?.content||'';o.memo2=memo2;
 o.over=over(o.rows[CUS]);for(const x of o.rows[CUS]){const v=nums(x);if(v.rrn||v.pay)o.vault[x.id]=v}
 for(const t in o.rows)o.rows[t]=o.rows[t].map(strip);return o}
/* ---- 저장 ----
   화면은 가린 자료를 본다. 그래서 화면의 줄을 그대로 보내지 않고, 화면에서 바뀐 칸만 서버의 지금 줄에 옮겨 적어 보낸다. 가려 둔 번호와 화면에 없는 칸은 그대로 남는다.
   1. 저장 바로 전에 지금 줄을 읽어, 화면이 읽었을 때와 다르면 저장하지 않는다(STALE).
   2. 고칠 때는 그 줄의 시각이 그대로일 때만 고쳐진다. 그사이 바뀌면 0줄이라 다시 견준다.
   3. 답을 못 받으면 다시 읽어 저장됐는지 확인한다. 새 기록은 같은 번호로 다시 보내므로 두 줄이 되지 않는다.
   4. 저장한 뒤에는 서버에서 다시 읽은 줄을 돌려준다.
   5. 옛 자리(wd_test_, 28차 이음온 표)에만 있던 기록을 고치시면, 그 줄을 통째로 본 자리에 옮겨 적으면서 고친다. 본 자리의 더 오래된 내용을 덮게 되면 덮기 전 줄을 먼저 담아 둔다. */
const SEEN=new Map,LOST=new Map;let ownOK=false,line=Promise.resolve();
const kid=(t,x)=>[t,...DEF[t].key.map(k=>String(x[k]))].join('|'),cp=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const canon=v=>Array.isArray(v)?v.map(canon):obj(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canon(v[k])])):v,js=v=>JSON.stringify(canon(v)),eq=(a,b)=>js(a)===js(b),nil=v=>v===undefined||v===null||v===''||v===false;
/* 줄의 지문. 허브가 저장할 때마다 새로 적는 시각은 빼고 내용만 본다 */
const mark=x=>{const {updated_at,created_at,...r}=x;if(obj(r.data)){r.data={...r.data};delete r.data.updated}const s=js(r);let a=0xdeadbeef,b=0x41c6ce57,c=0x9e3779b9;for(let i=0;i<s.length;i++){const n=s.charCodeAt(i);a=Math.imul(a^n,2654435761);b=Math.imul(b^n,1597334677);c=Math.imul(c^n,2246822519)}return [a>>>0,b>>>0,c>>>0,s.length].join('.')};
/* 보낸 줄이 그대로 들어갔는지. 서버가 채워 넣은 빈칸과 시각은 다른 것이 아니다 */
const like=(x,w)=>{const d=o=>obj(o?.data)?{...o.data,updated:0}:o?.data;return Object.keys(w).every(c=>/^(created_at|updated_at)$/.test(c)||eq(c==='data'?d(x):x[c],c==='data'?d(w):w[c])||nil(x[c])&&nil(w[c]))};
const MASK='가려져 보이는 번호가 들었거나 다른 화면에서도 고친 칸이라 저장하지 않았습니다. 덮으면 원래 내용이 사라집니다. 다시 읽기를 누르신 뒤 확인해 주세요.',STALE='그사이 다른 화면에서 먼저 바뀌어 저장하지 않았습니다. 사무실에서 ‘다시 읽기’를 누르신 뒤 다시 적어 주세요.';
const same2=(b,r)=>b.length===r.length&&r.replace(/</g,'‹').replace(/>/g,'›')===b;
const words=(b,m,r)=>{if(r===b)return m;if(typeof b!=='string'||typeof r!=='string'||typeof m!=='string'){if(b===undefined||b===null)return m;throw no(MASK,'MASKED')}
 if(/^\s*[{[]/.test(r))try{const R=JSON.parse(r),B=JSON.parse(b),M=JSON.parse(m);return JSON.stringify(merge(B,M,R,[]))}catch(e){if(e.code)throw e}
 let p=0;while(p<b.length&&p<m.length&&b[p]===m[p])p++;let q=0;while(q<b.length-p&&q<m.length-p&&b[b.length-1-q]===m[m.length-1-q])q++;
 const be=b.length-q,me=m.length-q;if(same2(b,r))return r.slice(0,p)+m.slice(p,me)+r.slice(be);
 if(r.startsWith(b.slice(0,be)))return m.slice(0,me)+r.slice(be);if(r.endsWith(b.slice(p)))return r.slice(0,r.length-(b.length-p))+m.slice(p);throw no(MASK,'MASKED')};
/* b: 화면이 보던 것, m: 저장하려는 것, r: 서버의 지금 것, old: 화면이 그 전에 보던 것들(되돌림을 막는다) */
const merge=(b,m,r,old)=>{if(eq(b,m)||nil(b)&&nil(m))return r;for(const o of old)if(!nil(o)&&eq(o,m)&&!eq(o,b))throw no(STALE,'STALE');
 if(obj(b)&&obj(m)&&obj(r)){const o={...r};for(const k of new Set([...Object.keys(b),...Object.keys(m)])){if(!(k in m)){delete o[k];continue}const v=merge(b[k],m[k],r[k],old.filter(obj).map(x=>x[k]));if(v!==undefined)o[k]=v}return o}
 if(Array.isArray(b)&&Array.isArray(m)&&Array.isArray(r)&&b.length===r.length){const ids=b.map(x=>obj(x)&&x.id!=null?String(x.id):null),by=ids.length&&ids.every(Boolean)&&new Set(ids).size===ids.length,used=new Set;
  const hit=(x,i)=>{const j=by&&obj(x)&&x.id!=null?ids.indexOf(String(x.id)):b.findIndex((y,j)=>!used.has(j)&&eq(x,y));return j>=0?j:!by&&m.length===b.length&&obj(x)&&!m.some(y=>eq(y,b[i]))?i:-1};
  const o=m.map((x,i)=>{const j=hit(x,i);if(j<0)return x;used.add(j);return merge(b[j],x,r[j],[])});return o}
 if(typeof m==='string'||typeof r==='string'||typeof r==='number')return words(b,m,r);if(!eq(b,r)&&!nil(b))throw no(MASK,'MASKED');return m};
const ask=async(url,o={})=>{for(let i=0;;i++){if(!same())throw no('본진 로그인이 바뀌어 저장을 멈췄습니다.','HQ');const r=await out(url,{ms:12000,...o,headers:{apikey:C.key,Authorization:'Bearer '+hub.t,...o.headers}});if(r.status===401&&!i){await login();continue}return r}};
const where=(d,k)=>d.key.map(c=>`&${c}=eq.${encodeURIComponent(k[c])}`).join('');
const get1=async(p,q)=>{const r=await ask(`${C.hub}/rest/v1/${p}?select=*&uid=eq.${C.uid}${q}`);if(!r.ok)throw no(r.status===404?'저장할 자리를 찾지 못했습니다. 노아에게 이 화면을 보여 주세요.':'지금 저장된 것을 읽지 못해 저장하지 않았습니다. ('+r.status+')',r.status===404?'NOROOM':'READ');const a=await r.json();if(!Array.isArray(a)||a.length>1||a.some(x=>x.uid!==C.uid))throw no('저장할 기록을 하나로 정하지 못해 멈췄습니다.','READ');return a[0]||null};
/* 지금 줄(cur)과, 저장하는 표에 이미 있는 줄(phys), 옛 자리의 줄이 있는지(alt) */
const BOX=(t,k)=>({customer_id:0,kind:DEF[t].box+':'+k.id}),OK=k=>({customer_id:+k.customer_id,kind:k.kind});
const old1=async(p,q)=>{try{return await get1(p,q)}catch(e){if(e.code==='NOROOM')return null;throw e}};
const mainOf=async(t,k)=>get1(DEF[t].w,where(DEF[t],k));
const now1=async(t,k)=>{const d=DEF[t];if(d.box){const phys=await mainOf(OWN,BOX(t,k)),o=phys?.data?.row?null:await get1(d.r,where(d,k)).catch(()=>null);return {phys,cur:phys?.data?.row||o}}
 const [phys,x]=await Promise.all([mainOf(t,k),d.x?old1(d.x,where(d,k)):d.old?old1(OWN,`&kind=eq.${d.old}:${encodeURIComponent(k.id)}`).then(r=>r&&unbox(t,r)):null]),w=best(phys,[x]);return {phys,alt:!!x,cur:w&&!dead(kid(t,k),w)?w:null}};
const REP={'Content-Type':'application/json',Prefer:'return=representation'};
/* 보내기: 1 저장됨, 0 그사이 바뀜 */
const send=async(t,k,phys,want)=>{const d=DEF[t],at=new Date().toISOString();let b;if(d.box)return send(OWN,BOX(t,k),phys,{data:{row:want}});
 if(d.own)b=phys?{data:want.data}:{uid:C.uid,...OK(k),data:want.data};
 else if(phys){b={};for(const c of d.cols)if(!['uid','created_at','updated_at',...d.key].includes(c)&&!eq(want[c],phys[c]))b[c]=want[c]===undefined?null:want[c]}
 else{b={uid:C.uid};for(const c of d.cols)if(c!=='uid'&&want[c]!==undefined&&(want[c]!==null||c!=='created_at'&&c!=='updated_at'))b[c]=want[c]}
 if(d.cols.includes('updated_at'))b.updated_at=at;const v=d.ver||'updated_at';
 const r=phys?await ask(`${C.hub}/rest/v1/${d.w}?select=*&uid=eq.${C.uid}${where(d,k)}&${v}=${phys[v]==null?'is.null':'eq.'+encodeURIComponent(phys[v])}`,{method:'PATCH',headers:REP,body:JSON.stringify(b)}):await ask(`${C.hub}/rest/v1/${d.w}?select=*`,{method:'POST',headers:REP,body:JSON.stringify(b)});
 if(r.ok){const a=await r.json().catch(()=>null);if(!Array.isArray(a))throw no('저장 답을 읽지 못했습니다.','NET');return a.length===1?1:0}
 const e=await r.json().catch(()=>({}));if(r.status===409&&e.code==='23505')return 0;if(r.status>=500)throw no('서버가 답하지 않습니다.','NET');
 throw no(r.status===404?'저장할 자리를 찾지 못했습니다. 노아에게 이 화면을 보여 주세요.':r.status===403||e.code==='42501'?'이 자료는 저장 권한이 없어 저장하지 않았습니다.':'서버가 받지 않아 저장하지 않았습니다. ('+(e.code||r.status)+')','REFUSED')};
const rrnOf=v=>String(v??'').replace(/\D/g,'');
const calm=(t,w,c)=>{if(t!=='wd_partners_customers'||!c)return;const f=rrnOf(w.data?.rrnFull);if(f.length===13&&w.data.rrn&&w.data.rrn!==c.data?.rrn&&!f.startsWith(rrnOf(w.data.rrn).slice(0,7)))throw no('저장된 전체 주민번호와 다른 번호라 저장하지 않았습니다. 새 번호 열세 자리를 모두 적어 주세요.','RRN');
 for(const p of w.data?.paymentMethods||[]){const n=rrnOf(p?.accountNumber||p?.cardNumber);if(n&&p.last4&&!n.endsWith(p.last4))throw no('저장된 계좌나 카드 번호와 끝자리가 달라 저장하지 않았습니다. 새 계좌나 카드로 더해 주세요.','RRN')}};
/* 고객에게 딸린 새 기록은 고객이 있을 때만 */
const hideK=id=>({customer_id:0,kind:'hide:'+id}),hidden=async id=>{if(id==null||String(id)==='0'||!VAL.customer_id.test(String(id)))return false;const p=await mainOf(OWN,hideK(id));p?.data?.at?HIDE.set(String(id),p.data):HIDE.delete(String(id));return !!p?.data?.at};
const alive=async k=>{if(k.customer_id==null||+k.customer_id===0)return true;return !await hidden(k.customer_id)&&!!(await now1(CUS,{id:k.customer_id})).cur};
/* 옛 자리에만 있는 고객의 기록을 본 자리에 저장할 때는 그 고객부터 본 자리에 옮겨 적는다. 운영본에서 주인 없는 기록이 되지 않게 한다 */
const lift=async(t,m)=>{if(!DEF[t].kid||!+m.customer_id)return;const n=await now1(CUS,{id:m.customer_id});if(n.phys||!n.cur)return;if(!await send(CUS,{id:m.customer_id},null,n.cur)&&!(await mainOf(CUS,{id:m.customer_id})))throw no('고객을 먼저 옮겨 적지 못해 저장하지 않았습니다. 다시 저장을 눌러 주세요.','NET')};
/* 대표님이 적으신 전체 번호를 허브와 같은 칸에 넣는다(대표님 2026-12-26 승인) */
const full=(t,w,f)=>{if(t!==CUS||!f||!obj(w.data))return w;const d={...w.data},r=rrnOf(f.rrn);if(f.rrn===null)delete d.rrnFull;else if(r.length===13&&rrnOf(d.rrnFull)!==r)d.rrnFull=r;
 if(Array.isArray(d.paymentMethods))d.paymentMethods=d.paymentMethods.map(p=>{const n=rrnOf(f.pay?.[p?.id]),c=p?.kind==='card'?'cardNumber':'accountNumber';return n.length>4&&(!p.last4||n.endsWith(p.last4))&&rrnOf(p[c])!==n?{...p,[c]:n}:p});return {...w,data:d}};
/* 담아 두기: 지우거나 덮기 전의 줄. 번호는 시각이다 */
const stash=async(label,items,prev,hid)=>{const id=Date.now()+'-'+Math.random().toString(36).slice(2,6),k={customer_id:0,kind:'trash:'+id},data={at:new Date().toISOString(),label,items,...(prev?{prev:1}:{}),...(hid?{hid:1}:{})};if(!await send(OWN,k,null,{data}))throw no('되돌릴 자료를 담아 두지 못해 멈췄습니다. 다시 눌러 주세요.','NET');BIN.set(id,{...k,data});return id};
const sig=(t,m)=>{const {id,created_at,updated_at,data,...r}=m,{id:i,created,updated,...d}=obj(data)?data:{};return t+js(r)+js(d)};
/* ---- 설계사허브가 옛 내용으로 덮었는지 알아채기 ----
   설계사허브는 고객 구분을 바꾸거나 상담을 마칠 때 켜 둔 화면의 고객 전체를 다시 저장한다. 그 화면이 이음온에서 고치기 전에 열린 것이면 고친 칸이 옛 내용으로 돌아간다.
   그래서 이음온에서 고객을 고칠 때마다 칸마다 고치기 전 지문(b)과 고친 내용(h 지문, v 내용)을 keep:고객번호 한 줄에 적는다. 30일 동안 견준다.
   지금 내용이 고치기 전 것과 같으면 알린다. 일부러 되돌리신 것일 수 있어 저절로 고치지 않는다. 전체 번호가 든 칸은 내용을 담지 않고(x) 알리기만 한다. */
const flat=x=>{const o={};for(const c of ['name','phone','ctype'])o[c]=x?.[c];for(const c in x?.data||{})if(!/^(id|created|updated)$/.test(c)&&!FULL.test(c))o['d.'+c]=x.data[c];return o},tip=v=>mark({v:nil(v)?null:strip(v)}),keepK=id=>({customer_id:0,kind:'keep:'+id});
const over1=x=>{const f=KEEP.get(String(x.id));if(!f)return [];const c=flat(x);return Object.keys(f).filter(k=>{const t=tip(c[k]);return Date.parse(f[k].at)>Date.now()-2592e6&&t!==f[k].h&&f[k].b.includes(t)})};
const over=rows=>rows.map(x=>({id:x.id,k:over1(x)})).filter(x=>x.k.length).map(x=>{const f=KEEP.get(String(x.id));return {id:x.id,at:x.k.map(k=>f[k].at).sort().pop(),f:x.k.map(k=>({k:k.replace(/^d\./,''),v:f[k].v,x:f[k].x}))}});
const keepSet=async(id,f)=>{for(let i=0;i<3;i++){const p=await mainOf(OWN,keepK(id)),g=f({...(p?.data?.f||{})});if(!g)return;if(await send(OWN,keepK(id),p,{data:{f:g}})){KEEP.set(String(id),g);return}}};
/* 고친 것 적기. 적지 못해도 고객 저장은 이미 끝났으므로 막지 않는다 */
const note=async(id,a,b)=>{try{const x=flat(a),y=flat(b),ks=[...new Set([...Object.keys(x),...Object.keys(y)])].filter(k=>tip(x[k])!==tip(y[k]));if(!ks.length)return;const at=new Date().toISOString();
 await keepSet(id,f=>{for(const k in f)if(!(Date.parse(f[k].at)>Date.now()-2592e6))delete f[k];for(const k of ks){const h=tip(y[k]),no=deny(y[k])||k==='d.rrn'&&!!b.data?.rrnFull;f[k]={b:[...new Set([...(f[k]?.b||[]),tip(x[k])])].filter(t=>t!==h).slice(-5),h,at,...(no?{x:1}:{v:nil(y[k])?null:strip(y[k])})}}return f})}catch{}};
/* 되살리기: 서버를 다시 읽어 아직 옛 내용인 칸만 고친 내용으로 적는다. 그 밖의 칸은 건드리지 않는다 */
async function fix1(id){const {cur}=await now1(CUS,{id});if(!cur)throw no('고객을 찾지 못했습니다. 다시 읽기를 눌러 주세요.','GONE');const f=KEEP.get(String(id))||{},ks=over1(cur).filter(k=>!f[k].x);if(!ks.length)return 0;
 SEEN.set(kid(CUS,cur),mark(cur));const base=strip(cp(cur)),mine=cp(base);for(const k of ks){if(k.startsWith('d.'))mine.data[k.slice(2)]=cp(f[k].v);else mine[k]=cp(f[k].v)}await put1({t:CUS,base,mine});return ks.length}
/* 이대로 두기: 지금 내용이 맞다고 하신 칸은 더 견주지 않는다 */
async function leave1(id){const {cur}=await now1(CUS,{id}),ks=cur?over1(cur):[];if(ks.length)await keepSet(id,f=>{for(const k of ks)delete f[k];return f});return ks.length}
const keyOf=(t,m)=>Object.fromEntries(DEF[t].key.map(k=>[k,m[k]]));
async function done(t,k,want){const d=DEF[t],m=await mainOf(d.box?OWN:t,d.box?BOX(t,k):k),cur=d.box?m?.data?.row:m;if(!cur)throw no('저장한 뒤 다시 읽었더니 기록이 없습니다. 다시 읽기를 눌러 확인해 주세요.','GONE');SEEN.set(kid(t,cur),mark(cur));return {row:strip(cur),moved:!like(cur,want)}}
/* 저장됐는지 확인. 확인하지 못하면 UNKNOWN, 저장되지 않았으면 null */
async function sure(t,k,want){try{const {phys}=await now1(t,k),cur=DEF[t].box?phys?.data?.row:phys;return cur&&like(cur,want)?await done(t,k,want):null}catch{throw no('저장됐는지 확인하지 못했습니다. 인터넷을 확인하신 뒤 다시 저장을 눌러 주세요. 두 번 저장되지 않습니다.','UNKNOWN')}}
/* q: {t, base: 화면이 보던 줄(새 기록이면 없음), mine: 저장하려는 줄, olds, skip} */
async function put1(q){const t=q.t,d=DEF[t];if(C.write!==1)throw no('저장이 잠겨 있습니다.','LOCK');if(!d||!d.w&&!d.box)throw no('이 자료는 고치는 자료가 아닙니다.','NOTYET');
 const mine=strip(cp(q.mine));mine.uid=C.uid;if(q.base&&d.key.some(k=>String(q.base[k])!==String(mine[k])))throw no('기록의 번호가 달라 저장하지 않았습니다.','KEY');
 if(!q.base){const s=sig(t,mine),l=LOST.get(s);if(l&&Date.now()-l.at<(l.ok?6e4:6e5)&&'id' in l.k&&String(l.k.id)!==String(mine.id)){mine.id=l.k.id;if(obj(mine.data)&&'id' in mine.data)mine.data.id=l.k.id}
  const k=keyOf(t,mine);if(d.key.some(c=>!VAL[c].test(String(k[c]))))throw no('기록의 번호가 맞지 않아 저장하지 않았습니다.','KEY');if(!await alive(k))throw no('이미 지워진 고객이라 저장하지 않았습니다.','GONE');
  const was=await now1(t,k);if(was.cur){if(q.skip||like(was.cur,mine))return {...await done(t,k,was.cur),again:1};throw no('같은 번호의 다른 기록이 이미 있어 저장하지 않았습니다. 저장을 다시 눌러 주세요.','DUP')}
  const want=Object.fromEntries(Object.entries(mine).filter(([c])=>d.cols.includes(c)));if(deny(want))throw no('전체 번호가 들어 있어 저장하지 않았습니다.','FULL');want.data=full(t,want,q.full).data;if(want.data===undefined)delete want.data;await lift(t,mine);let r;const note=ok=>LOST.set(s,{k,at:Date.now(),ok});
  try{if(!await send(t,k,null,want)){r=await sure(t,k,want);if(!r)throw no('같은 번호의 다른 기록이 이미 있어 저장하지 않았습니다. 저장을 다시 눌러 주세요.','DUP')}}
  catch(e){if(e.code!=='NET')throw e;note(0);r=await sure(t,k,want);if(!r)throw no('저장하지 못했습니다. 적으신 글은 그대로 있습니다. 다시 저장을 눌러 주세요.','NET')}
  note(1);r??=await done(t,k,want);if(!await alive(k))throw no('저장하는 사이 고객이 지워졌습니다. 방금 기록은 지우지 않고 남겨 두었습니다. 노아에게 알려 주세요.','GONE');return r}
 const k=keyOf(t,mine);let want=null,sent=null;
 for(let i=0;i<4;i++){const {cur,phys}=await now1(t,k);if(!cur||!i&&await hidden(cusOf(kid(t,cur),cur)))throw no('다른 화면에서 이미 지운 기록이라 저장하지 않았습니다.','GONE');if(sent&&like(cur,sent))return done(t,k,sent);
  if(mark(cur)!==SEEN.get(kid(t,cur))){SEEN.set(kid(t,cur),mark(cur));throw Object.assign(no(STALE,'STALE'),{row:strip(cur)})}
  want=full(t,merge(q.base,mine,cur,q.olds||[]),q.full);calm(t,want,cur);if(mark(want)===mark(cur))return {row:strip(cur),none:1};
  if(!d.box&&phys&&cur!==phys&&!i)await stash('고치기 전 본 자리 기록',[{t,row:phys}],1);if(!phys)await lift(t,cur);
  try{if(await send(t,k,phys,want)){if(t===CUS)await note(k.id,cur,want);return done(t,k,want)}}catch(e){if(e.code!=='NET')throw e;const r=await sure(t,k,want);if(r){if(t===CUS)await note(k.id,cur,want);return r}throw no('저장하지 못했습니다. 적으신 글은 그대로 있습니다. 다시 저장을 눌러 주세요.','NET')}sent=want}
 throw no('다른 화면에서 계속 바뀌고 있어 저장하지 않았습니다. 잠시 뒤 다시 눌러 주세요.','STALE')}
/* 저장은 한 번에 하나씩 */
const put=q=>{const p=line.then(()=>put1(q));line=p.catch(()=>{});return p};
/* ---- 지우기 ----
   1. 화면이 보던 것과 서버의 지금 것이 같을 때만 지운다. 고객은 딸린 기록까지 모두 견준다. 그사이 새 기록이 생겼으면 지우지 않는다.
   2. 고객: 서버의 여러 표를 한 번에 지우는 길이 없어, 차례로 지우면 중간에 끊겼을 때 일부만 지워진다. 그래서 줄을 지우지 않고 '지운 고객' 표시 한 줄만 적는다(hide:고객번호).
      한 줄이라 적히거나 안 적히거나 둘 중 하나다. 원래 자료는 그대로 남고, 되돌리기도 그 한 줄만 고친다. 여러 건을 한꺼번에 지울 때도 같은 까닭으로 표시 한 줄(gone)에 함께 적는다.
   3. 한 건: 지울 줄을 먼저 담아 둔 뒤(되돌리기용, 30일) 그 줄 하나만 지운다.
   4. 옛 자리(wd_test_, 28차 이음온 표)의 줄은 지우지 않고, 지웠다고 적어 두어 다시 나타나지 않게 한다. */
/* add: 지웠다고 적을 [번호, 그 줄의 시각]. 답을 못 받으면 다시 읽어 적혔는지 보고, 아니면 다시 적는다 */
const gone=async(add,cut=[])=>{const v=new Map(add.map(([x,t])=>[x,Math.max(Date.now(),t||0)]));for(let i=0;i<5;i++){const k={customer_id:0,kind:'gone'};let p;try{p=await mainOf(OWN,k)}catch(e){if(!i)throw e;throw no('지운 표시가 적혔는지 확인하지 못했습니다. 인터넷을 확인하신 뒤 다시 읽기를 눌러 주세요.','UNKNOWN')}
 const m={...(p?.data?.k||{})};let ok=i>0&&[...v].every(([x,t])=>Date.parse(m[x])===t)&&!cut.some(x=>x in m);if(!ok&&i<4){for(const x of cut)delete m[x];for(const [x,t] of v)m[x]=new Date(t).toISOString();try{ok=await send(OWN,k,p,{data:{k:m}})}catch(e){if(e.code!=='NET')throw e}}
 if(ok){for(const x of cut)GONE.delete(x);for(const [x,t] of v)GONE.set(x,t);return}}throw no('지운 표시를 적지 못했습니다. 다시 눌러 주세요.','NET')};
/* 고객 한 분을 감추거나(d) 다시 보이게(null) 한다. 한 줄만 적는다 */
const veil=async(id,d)=>{for(let i=0;i<5;i++){let p;try{p=await mainOf(OWN,hideK(id))}catch(e){if(!i)throw e;throw no('바뀌었는지 확인하지 못했습니다. 인터넷을 확인하신 뒤 다시 읽기를 눌러 주세요.','UNKNOWN')}
 let ok=!!p?.data?.at===!!d;if(!ok&&i<4)try{ok=await send(OWN,hideK(id),p,{data:d||{}})}catch(e){if(e.code!=='NET')throw e}
 if(ok){d?HIDE.set(String(id),p?.data?.at?p.data:d):HIDE.delete(String(id));return}}throw no(d?'지우지 못했습니다. 하나도 바뀌지 않았습니다. 다시 눌러 주세요.':'되돌리지 못했습니다. 다시 눌러 주세요.','NET')};
const kidsOf=async id=>{const o=[];for(const t of Object.keys(DEF).filter(t=>DEF[t].kid)){const d=DEF[t],q='&customer_id=eq.'+encodeURIComponent(id),[a,b]=await Promise.all([read(d.w,d.key,0,q),d.x?read(d.x,d.key,1,q):d.old?read(OWN,['customer_id','kind'],1,q).then(l=>(l||[]).filter(r=>r.kind.startsWith(d.old+':')).map(r=>unbox(t,r)).filter(Boolean)):null]);
  const m=new Map(a.map(x=>[kid(t,x),{phys:x,x:null}]));for(const x of b||[]){const k=kid(t,x),v=m.get(k);v?v.x=x:m.set(k,{phys:null,x})}
  for(const [k,v] of m){const cur=best(v.phys,[v.x]);if(!dead(k,cur))o.push({t,k:keyOf(t,cur),kid:k,phys:v.phys,alt:!!v.x,cur})}}return o};
const chk=n=>{if(mark(n.cur)!==SEEN.get(n.kid))throw no('그사이 다른 화면에서 새로 적거나 고친 기록이 있어 지우지 않았습니다. 사무실에서 ‘다시 읽기’를 누르신 뒤 다시 지워 주세요.','STALE')};
async function cut1(q){if(C.write!==1)throw no('저장이 잠겨 있습니다.','LOCK');const L=[];
 for(const {t,base} of q.list){if(DEF[t]?.box){const b=await mainOf(OWN,BOX(t,base));if(b)await send(OWN,BOX(t,base),b,{data:{}});continue}if(!DEF[t]?.cut)throw no('이 자료는 지우지 않습니다.','NOTYET');const k=keyOf(t,base),n={t,k,kid:kid(t,base),...await now1(t,k)};if(!n.cur)continue;chk(n);if(t===CUS)for(const x of await kidsOf(k.id)){chk(x);L.push(x)}L.push(n)}
 if(!L.length)return {n:0};
 const who=L.filter(n=>n.t===CUS);if(who.length){const did=[];try{for(const c of who){const id=String(c.k.id);await veil(id,{at:new Date().toISOString(),label:who.length>1?'고객님':q.label||'고객님',n:1+L.filter(n=>n.t!==CUS&&String(n.cur.customer_id)===id).length});did.push(id)}}catch(e){/* 여러 분을 지우다 멈추면 앞에서 감춘 분을 다시 보이게 한다 */for(const id of did)await veil(id,null).catch(()=>{e.part=1});throw e}return {n:L.length,id:'c'+did.join('.'),kept:0,soft:1}}
 /* 30일이 지난 되돌리기 자료는 비운다 */
 for(const [id,r] of [...BIN].filter(([,r])=>r.data?.items&&!r.data.prev&&!r.data.hid&&Date.parse(r.data.at)<Date.now()-2592e6).slice(0,3)){try{const k={customer_id:0,kind:'trash:'+id},p=await mainOf(OWN,k);if(p)await send(OWN,k,p,{data:{}});BIN.delete(id)}catch{}}
 const many=L.length>1,id=await stash(q.label||'지운 기록',L.map(n=>({t:n.t,row:many?{uid:C.uid,...n.k}:n.cur})),0,many),hide=[];let n=0,kept=0;
 if(many){await gone(L.map(x=>[x.kid,Math.max(at(x.cur),at(x.phys))]));for(const x of L)SEEN.delete(x.kid);return {n:L.length,id,kept:0,soft:1}}
 try{for(const x of L){if(x.phys){const d=DEF[x.t],u=`${C.hub}/rest/v1/${d.w}?select=*&uid=eq.${C.uid}${where(d,x.k)}&updated_at=${x.phys.updated_at==null?'is.null':'eq.'+encodeURIComponent(x.phys.updated_at)}`;let r=null;
    try{r=await ask(u,{method:'DELETE',headers:{Prefer:REP.Prefer}})}catch(e){if(e.code!=='NET')throw e}
    const a=r?.ok?await r.json().catch(()=>null):null;if(!(Array.isArray(a)&&a.length===1)){const e=r&&!r.ok?await r.json().catch(()=>({})):{};
     if(r&&(r.status===403||e.code==='42501')){hide.push([x.kid,Math.max(at(x.cur),at(x.phys))]);kept++;n++;continue}
     if(e.code==='23503')throw no('다른 자료에 이어져 있어 지우지 못했습니다.','REFUSED');
     let left;try{left=await mainOf(x.t,x.k)}catch{throw no('지워졌는지 확인하지 못했습니다. 인터넷을 확인하신 뒤 다시 읽기를 눌러 주세요.','UNKNOWN')}/* 답은 왔는데 그 줄이 그대로면 서버의 행 규칙이 지우기를 막은 것이다. 이음온에서만 감춘다 */if(left&&r?.ok&&left.updated_at===x.phys.updated_at&&mark(left)===mark(x.phys)){hide.push([x.kid,Math.max(at(x.cur),at(x.phys))]);kept++;n++;continue}
     if(left)throw no(r?.ok?'지우는 사이 다른 화면에서 바뀌어 멈췄습니다.':'서버가 답하지 않아 멈췄습니다.',r?.ok?'STALE':'NET')}}
   if(x.alt)hide.push([x.kid,at(x.cur)]);SEEN.delete(x.kid);n++}}
 catch(e){/* 지우지 못했으면 담아 둔 것도 비운다. 확인하지 못했으면 남겨 둔다 */if(e.code!=='UNKNOWN')try{const k={customer_id:0,kind:'trash:'+id},p=await mainOf(OWN,k);if(p&&await send(OWN,k,p,{data:{}}))BIN.delete(id)}catch{}throw e}
 if(hide.length)try{await gone(hide)}catch(e){e.part=n;e.message+=' 옛 자리의 내용이 다시 보일 수 있습니다. ‘지운 기록’에서 되돌릴 수 있습니다.';throw e}return {n,id,kept}}
/* 되돌리기: 담아 둔 줄을 그대로 다시 적는다. 이미 같은 번호가 있으면 건드리지 않는다 */
async function back1(id){if(/^c[\d.]+$/.test(id)){let n=0;for(const c of id.slice(1).split('.')){const m=HIDE.get(c)?.n||1;await veil(c,null);n+=m}return n}
 const k={customer_id:0,kind:'trash:'+id},p=await mainOf(OWN,k),L=p?.data?.items;if(!L?.length)throw no('되돌릴 기록을 찾지 못했습니다.','GONE');let n=0;const ks=L.map(i=>kid(i.t,i.row));
 /* 표시만 적어 감춘 것은 원래 줄이 그대로 있다. 표시만 거둔다 */if(p.data.hid)n=L.length;else
 for(const i of [...L].reverse()){const kk=keyOf(i.t,i.row);if(await mainOf(i.t,kk)){n+=GONE.has(kid(i.t,i.row));continue}if(!await send(i.t,kk,null,i.row)&&!await mainOf(i.t,kk))throw no('되돌리다 멈췄습니다. 다시 눌러 주세요.','NET');n++}
 const h=ks.filter(x=>GONE.has(x));if(h.length)await gone([],h);await send(OWN,k,p,{data:{}});BIN.delete(id);return n}
const bin=()=>[...[...HIDE].map(([id,d])=>({id:'c'+id,at:d.at,label:d.label,n:d.n,hid:1})),...[...BIN].filter(([,r])=>r.data?.items?.length&&!r.data.prev&&(r.data.hid||Date.parse(r.data.at)>Date.now()-2592e6)).map(([id,r])=>({id,at:r.data.at,label:r.data.label,n:r.data.items.length,hid:r.data.hid}))].sort((a,b)=>b.at.localeCompare(a.at));
const row1=f=>v=>{const p=line.then(()=>f(v));line=p.catch(()=>{});return p};
/* 허브가 서버에 올려 둔 대표님 첨부 파일을 연다. 읽기만 한다 */
const file=async p=>{p=String(p||'');if(!p.startsWith(C.uid+'/')||/\.\.|[?#\\]/.test(p))throw no('대표님 자료가 아닌 파일은 열지 않습니다.','BLOCKED');const r=await ask(C.hub+'/storage/v1/object/authenticated/wd-partners-attachments/'+p.split('/').map(encodeURIComponent).join('/'),{ms:60000});if(!r.ok)throw no('파일을 열지 못했습니다. ('+r.status+')','READ');return r.blob()};
const look=async(t,k)=>{const {cur}=await now1(t,k);if(cur)SEEN.set(kid(t,cur),mark(cur));return cur?strip(cur):null};
/* ---- Google ---- */
const pop=more=>new Promise((ok,bad)=>{const g=W.google?.accounts?.oauth2;if(!g)return bad(no('Google 로그인을 준비하고 있습니다. 잠시 뒤 다시 눌러 주세요.','GOO'));
 g.initTokenClient({client_id:C.app,scope:['openid','email',...RO,...more].join(' '),include_granted_scopes:false,callback:r=>r?.error||!r?.access_token?bad(no('Google 연결을 마치지 않았습니다.','GOO')):ok(r),error_callback:e=>bad(no(e?.type==='popup_failed_to_open'?'팝업을 허용한 뒤 다시 눌러 주세요.':'Google 계정 선택창이 닫혔습니다.','GOO'))}).requestAccessToken({prompt:'select_account'})});
async function google(mode){const add=mode==='oni'?ON:[],epoch=life,r=await pop(add),s=String(r.scope||'').split(/\s+/).filter(Boolean),odd=s.filter(x=>!RO.includes(x)&&!ID.includes(x)&&!add.includes(x));if(odd.length)throw no('읽기보다 넓은 권한이 함께 와서 쓰지 않고 버렸습니다.','WIDE');
 const p=await out('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+r.access_token}}),u=p.ok?await p.json():null;if(!u||u.email_verified!==true||await sha(u.email)!==C.gmail)throw no('대표님 Google 계정을 골라 주세요.','OWNER');
 if(epoch!==life)throw no('로그인 세션이 종료되었습니다. 다시 이어 주세요.','HQ');
 goo={t:r.access_token,s:new Set(s),x:Date.now()+Math.min(+r.expires_in||3000,3500)*1000};return {drive:goo.s.has(RO[0]),cal:goo.s.has(RO[1]),task:goo.s.has(RO[2])}}
const can=k=>!!goo&&goo.x>Date.now()+10000&&goo.s.has(ON[{cal:0,task:1,mail:2}[k]]);
async function gput(m,url,b,what){if(!same())throw no('로그인 세션이 종료되었습니다.','HQ');if(!goo||goo.x<Date.now()+10000){goo=null;throw no('구글 연결 시간이 지났어요. 다시 눌러 주세요.','GOO')}
 const r=await out(url,{method:m,headers:{Authorization:'Bearer '+goo.t,...(b?{'Content-Type':'application/json'}:{})},body:b?JSON.stringify(b):undefined});if(r.status===401)goo=null;if(!r.ok&&!(m==='DELETE'&&r.status===410))throw no(r.status===401?'구글 연결 시간이 지났어요. 다시 눌러 주세요.':r.status===403?what+' 권한이 없거나 구글 설정에서 꺼져 있어요.':what+'에 넣지 못했어요. ('+r.status+')',r.status===401?'GOO':'WRITE');return r.status===204||m==='DELETE'?{}:r.json()}
const nextDay=d=>new Date(Date.parse(d+'T00:00:00Z')+864e5).toISOString().slice(0,10);
/* 일정: 시간이 있으면 한 시간, 없으면 하루 종일. 대표님 기본 달력에만 넣는다 */
async function addEvent({t,d,h}){if(!can('cal'))throw no('일정을 넣는 권한이 없어요.','GOO');const at=x=>({dateTime:new Date(x+324e5).toISOString().slice(0,16)+':00+09:00',timeZone:'Asia/Seoul'}),s=Date.parse(`${d}T${h||'00:00'}:00+09:00`),r=await gput('POST',K+'/calendars/primary/events',h?{summary:t,start:at(s),end:at(s+36e5)}:{summary:t,start:{date:d},end:{date:nextDay(d)}},'구글 일정');if(!r.id||r.summary!==t)throw no('구글 일정에 들어갔는지 확인하지 못했어요. 캘린더를 한 번 봐 주세요.','READ');const url=K+'/calendars/primary/events/'+E(r.id);MADE.add(url);return url}
async function addTask({t,d}){if(!can('task'))throw no('할 일을 넣는 권한이 없어요.','GOO');const r=await gput('POST',T+'/lists/@default/tasks',{title:t,...(d?{due:d+'T00:00:00.000Z'}:{})},'구글 할 일');if(!r.id||r.title!==t)throw no('구글 할 일에 들어갔는지 확인하지 못했어요.','READ');const url=T+'/lists/@default/tasks/'+E(r.id);MADE.add(url);return url}
async function fixTask(lid,id,b){if(!can('task'))throw no('할 일을 고치는 권한이 없어요.','GOO');const r=await gput('PATCH',`${T}/lists/${E(lid)}/tasks/${E(id)}`,'due' in b?{due:b.due?b.due+'T00:00:00.000Z':null}:{status:b.status},'구글 할 일');if('due' in b?(r.due||'').slice(0,10)!==(b.due||''):r.status!==b.status)throw no('구글 할 일이 바뀌었는지 확인하지 못했어요.','READ')}
async function undoGoogle(url){if(!MADE.has(url))throw no('방금 넣은 것만 되돌릴 수 있어요.','BLOCKED');await gput('DELETE',url,undefined,'구글');MADE.delete(url)}
async function mail(){const U='https://gmail.googleapis.com/gmail/v1/users/me/messages',l=await get(U,[['labelIds','INBOX'],['labelIds','UNREAD'],['labelIds','CATEGORY_PERSONAL'],['maxResults','50']],'메일'),a=l.messages||[],h=(m,n)=>(m.payload?.headers||[]).find(x=>x.name?.toLowerCase()===n)?.value||'';
 const items=(await Promise.all(a.slice(0,10).map(x=>get(U+'/'+E(x.id),[['format','metadata'],['metadataHeaders','Subject'],['metadataHeaders','From']],'메일')))).map(m=>({id:m.id,t:h(m,'subject')||'(제목 없음)',f:h(m,'from').replace(/<[^>]*>/,'').replace(/"/g,'').trim()||'보낸 분 모름'})).map(m=>({...m,hot:/(회신|답변|요청|확인|부탁|긴급|마감|서류|제출)/.test(m.t)}));return {n:a.length,more:!!l.nextPageToken,items}}
/* 업무센터 받은 요청: 본진 로그인 그대로, 읽기만. 답하지 않은 것만 센다 */
async function reqs(){const n=hq();if(!same()||!n)throw no('로그인 세션이 종료되었습니다.','HQ');const all=async p=>{const a=[];for(let i=0;i<10;i++){const r=await out(C.hq+'/rest/v1/wd_work_center_features?'+new URLSearchParams({select:WCQ,...p,order:'staff_key.asc,record_kind.asc,record_id.asc',limit:'1000',offset:String(a.length)}),{headers:{apikey:C.hk,Authorization:'Bearer '+n.t}});if(!r.ok)throw no('받은 요청을 읽지 못했어요. ('+r.status+')','READ');const v=await r.json();a.push(...v);if(v.length<1000)return a}throw no('받은 요청이 너무 많아 다 읽지 못했어요.','READ')};
 const [a,b]=await Promise.all([all({record_kind:'in.(request,request_reply)'}),all({record_kind:'eq.task_meta',record_id:'like.req125:*'})]);/* 한 줄도 없으면 비었는지 막혔는지 알 수 없다 */if(!a.length)throw no('받은 요청이 보이지 않아요. 비어 있는지 막혀 있는지 알 수 없어요.','READ');
 const k=r=>r.staff_key+'|'+r.record_id.replace(/^req125:/,''),done=new Set([...a.filter(r=>r.record_kind==='request_reply'&&r.result).map(k),...b.filter(r=>r.op==='withdraw').map(k)]),w=a.filter(r=>r.record_kind==='request'&&r.only!=='true'&&!r.result&&!done.has(k(r)));return {n:w.length,items:w.slice(0,5).map(r=>({t:String(r.title||r.kind||'확인 요청').split('\n')[0].slice(0,60),k:r.kind||''}))}}
async function get(url,p,what){if(!same())throw no('로그인 세션이 종료되었습니다.','HQ');if(!goo||goo.x<Date.now()+10000){goo=null;throw no('Google 연결 시간이 지났습니다. 다시 이어 주세요.','GOO')}
 const r=await out(url+(p?'?'+new URLSearchParams(p):''),{headers:{Authorization:'Bearer '+goo.t,Accept:'application/json'}});if(r.ok)return r.json();
 const e=await r.json().catch(()=>null),w=JSON.stringify(e||'');if(r.status===401)goo=null;throw no(r.status===401?'Google 연결 시간이 지났습니다. 다시 이어 주세요.':/SERVICE_DISABLED|accessNotConfigured/.test(w)?what+' 읽기가 Google 설정에서 꺼져 있습니다.':/insufficient|SCOPE/i.test(w)?what+' 읽기 권한을 허용하지 않으셨습니다.':what+'을(를) 읽지 못했습니다. ('+r.status+')',r.status===401?'GOO':'READ')}
const pages=async(url,p,k,what)=>{const a=[];let t='';for(let i=0;i<100;i++){const d=await get(url,{...p,...(t?{pageToken:t}:{})},what);a.push(...(d[k]||[]));t=d.nextPageToken;if(!t)return a}throw no(what+'이(가) 너무 많아 다 읽지 못했습니다.','READ')};
const T='https://tasks.googleapis.com/tasks/v1',K='https://www.googleapis.com/calendar/v3',D='https://www.googleapis.com/drive/v3/files',E=encodeURIComponent;
async function tasks(){const l=await pages(T+'/users/@me/lists',{maxResults:'100',fields:'nextPageToken,items(id,title)'},'items','할 일'),r=await Promise.allSettled(l.map(async x=>(await pages(`${T}/lists/${E(x.id)}/tasks`,{maxResults:'100',showCompleted:'false',showHidden:'false',fields:'nextPageToken,items(id,title,notes,due,status,deleted)'},'items','할 일')).filter(y=>!y.deleted&&y.status!=='completed').map(y=>({id:y.id,t:y.title||'제목 없음',n:y.notes||'',d:(y.due||'').slice(0,10),l:x.title||'',lid:x.id}))));
 if(r.length&&r.every(x=>x.status==='rejected'))throw r[0].reason;return {items:r.flatMap(x=>x.value||[]),part:r.some(x=>x.status==='rejected')}}
async function events(from,to){const l=(await pages(K+'/users/me/calendarList',{minAccessRole:'reader',maxResults:'250',fields:'nextPageToken,items(id,summary,selected,hidden,primary)'},'items','일정')).filter(x=>!x.hidden&&(x.primary||x.selected!==false)),m=new Map;
 const r=await Promise.allSettled((l.length?l:[{id:'primary'}]).map(x=>pages(`${K}/calendars/${E(x.id)}/events`,{singleEvents:'true',orderBy:'startTime',showDeleted:'false',timeMin:from+'T00:00:00+09:00',timeMax:to+'T00:00:00+09:00',fields:'nextPageToken,items(id,iCalUID,summary,start,end,status,location)'},'items','일정')));
 if(r.every(x=>x.status==='rejected'))throw r[0].reason;for(const e of r.flatMap(x=>x.value||[])){const s=e.start?.dateTime||e.start?.date;if(s&&e.status!=='cancelled')m.set((e.iCalUID||e.id)+'|'+s,{t:e.summary||'제목 없음',s,all:!e.start.dateTime,w:e.location||''})}
 return {items:[...m.values()].sort((a,b)=>a.s.localeCompare(b.s)),part:r.some(x=>x.status==='rejected')}}
/* 보장분석 찾기: 이름에 '보장분석'과 고객 이름이 있는 파일만 찾고, 위 폴더를 끝까지 따라가 보험 원본 폴더 안에 있는 것만 돌려준다. 읽기만 한다 */
const cv=new Map;
async function cover(name){const n=String(name||'').normalize('NFC').replace(/\s+/g,'');if(!/^[가-힣A-Za-z]{2,20}$/.test(n))throw no('이름에 한글이나 영문만 있는 고객님만 찾을 수 있습니다.','INPUT');return seek(` and name contains '${n}'`)}
/* 고객 이름 없이 한 번에: 이름에 '보장분석'이 있는 파일을 모두 모은다. 읽기만 한다 */
const covers=say=>seek('',say);
async function seek(more,say){const r=await root(),up=new Map([[r.id,Promise.resolve(true)]]);let part=false,far=0;
 const a=await pages(D,{q:`trashed = false and mimeType != '${FO}' and name contains '보장분석'${more}`,spaces:'drive',pageSize:'200',fields:'nextPageToken,files(id,name,mimeType,modifiedTime,size,webViewLink,md5Checksum,parents)'},'files','드라이브');
 const ins=(id,d=0)=>{if(d>12)return Promise.resolve(false);let p=up.get(id);if(!p){p=(async()=>{let f;try{f=await get(D+'/'+E(id),{fields:'id,parents'},'드라이브')}catch(e){if(e.code!=='READ')throw e;part=true;return false}for(const x of f.parents||[])if(await ins(x,d+1))return true;return false})();up.set(id,p)}return p};
 /* 위 폴더는 여덟 개씩 함께 확인한다 */
 if(!more){const ps=[...new Set(a.flatMap(f=>f.parents||[]))];for(let i=0;i<ps.length;i+=8){say?.(i,ps.length);await Promise.all(ps.slice(i,i+8).map(p=>ins(p)))}}
 const items=[];for(const f of a){let ok=false;for(const p of f.parents||[])if(await ins(p)){ok=true;break}if(!ok){far++;continue}cv.set(f.id,f);items.push({id:f.id,n:f.name,k:f.mimeType,m:f.modifiedTime,z:+f.size||0,h:f.md5Checksum||'',u:/^https:\/\/(drive|docs)\.google\.com\//.test(f.webViewLink||'')?f.webViewLink:''})}
 return {items,far,part}}
/* 방금 찾은 목록에 있는 PDF 하나만 이 탭의 기억으로 읽는다 */
async function driveFile(id){const f=cv.get(id);if(!f||f.mimeType!=='application/pdf')throw no('방금 찾은 PDF만 읽습니다.','BLOCKED');if(+f.size>31457280)throw no('30MB가 넘는 파일입니다.','READ');if(!same())throw no('로그인 세션이 종료되었습니다.','HQ');if(!goo||goo.x<Date.now()+10000){goo=null;throw no('Google 연결 시간이 지났습니다. 다시 이어 주세요.','GOO')}
 const r=await out(D+'/'+E(id)+'?alt=media',{headers:{Authorization:'Bearer '+goo.t},ms:60000});if(!r.ok){if(r.status===401)goo=null;throw no('파일을 읽지 못했습니다. ('+r.status+')',r.status===401?'GOO':'READ')}const blob=await r.blob();if(!same())throw no('로그인 세션이 종료되었습니다.','HQ');return {name:f.name,blob}}
/* 드라이브: 확정된 보험 원본 폴더와 그 아래만 연다. 이름이 같은 사본 폴더는 지문이 달라 열리지 않는다 */
const FO='application/vnd.google-apps.folder',FL='id,name,mimeType,modifiedTime,size,webViewLink,shortcutDetails',inn=new Set;let top=null;
async function root(){if(top)return top;const a=await pages(D,{q:`trashed = false and mimeType = '${FO}' and 'root' in parents and name contains 'WD'`,spaces:'drive',pageSize:'100',fields:'nextPageToken,files(id,name)'},'files','드라이브');for(const f of a)if(await sha(f.id)===C.root){inn.add(f.id);return top=f}throw no('보험 원본 폴더를 찾지 못했습니다. 이름이 같은 다른 폴더는 열지 않습니다.','READ')}
async function folder(id){const r=await root();id=id||r.id;if(!inn.has(id))throw no('보험 원본 폴더 밖은 열지 않습니다.','BLOCKED');
 const a=await pages(D,{q:`trashed = false and '${id}' in parents`,spaces:'drive',orderBy:'folder,name_natural',pageSize:'500',fields:`nextPageToken,files(${FL})`},'files','드라이브');
 return {id,top:id===r.id,items:a.map(f=>{const d=f.mimeType===FO;if(d)inn.add(f.id);return {id:f.id,n:f.name,d,k:f.mimeType,m:f.modifiedTime,z:+f.size||0,u:/^https:\/\/(drive|docs)\.google\.com\//.test(f.webViewLink||'')?f.webViewLink:''}})}}
function leave(){const t=hub?.t,d=directHQ?.k?'':directHQ?.t;ezy.forget();life++;directEpoch++;directHQ=null;revokeDirect(d);hub=goo=top=null;MADE.clear();SEEN.clear();LOST.clear();GONE.clear();HIDE.clear();BIN.clear();KEEP.clear();inn.clear();cv.clear();if(t)out(C.hub+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:C.key,Authorization:'Bearer '+t}}).catch(()=>{})}
W.addEventListener('pagehide',()=>{life++;directEpoch++;directHQ=null;hub=goo=top=null;MADE.clear();SEEN.clear();LOST.clear();GONE.clear();HIDE.clear();BIN.clear();KEEP.clear();inn.clear();cv.clear()});
W.addEventListener('storage',e=>{if((e.key==='wd-admin-auth-v1'||e.key===null)&&hub&&!directHQ&&!same())W.dispatchEvent(new Event('ielink-out'))});
/* Existing shared work-center tools. No token is exposed through the UI; scope stays the signed-in HQ user. */
const sharedHQ=()=>{try{const a=JSON.parse(LS.getItem('wd-admin-auth-v1'));return session(a?.access_token,a?.user)}catch{return null}};
const workTalkIdentity=()=>{const a=sharedHQ(),n=hq();return same()&&a?.oauth&&a.x>Date.now()+30000&&a.id===n?.id?a.id:''};
const workMemoIdentity=()=>{const n=hq();return same()&&n?.oauth&&n.x>Date.now()+30000?n.id:''};
let sharedMemo=null;
const workMemo=Object.freeze({
 open(){if(!workMemoIdentity()||!W.WDStickyNotes)return false;
  if(!sharedMemo)sharedMemo=W.WDStickyNotes.bind({base:C.hq,key:C.hk,identity:workMemoIdentity,trigger:()=>document.querySelector('#side .b-memo'),getToken:async uid=>{const n=hq();return workMemoIdentity()===uid&&n?.id===uid?n.t:''}});
  void sharedMemo.open();return true;
 },
 close:()=>sharedMemo?.close()!==false,
 reset:()=>sharedMemo?.reset(),
 isOpen:()=>!!sharedMemo?.isOpen()
});
async function megaTestCall(action,data={}){const n=hq();if(!n||!readyHQ()||!same())throw Error('이음온 로그인과 연결을 확인해 주세요.');if(!['open','read','logout','send','request','accept','reply','finish','download'].includes(action))throw Error('허용되지 않은 요청입니다.');const p=await F(C.hq+'/functions/v1/ieumon-mega-room-test',{method:'POST',headers:{Authorization:'Bearer '+n.t,'Content-Type':'application/json'},body:JSON.stringify({...data,action}),cache:'no-store',signal:TO(20000)});if(!same()||hq()?.id!==n.id)throw Error('로그인 상태가 바뀌었습니다.');const j=await p.json();if(!p.ok)throw Error(j.error||'검수 서버 연결 실패');return j;}
/* 온이와 이야기하기: 이름을 가린 글만, 본인 로그인으로만 보낸다. 읽는 쪽은 supabase/functions/ieumon-oni-talk, 설계사 한 분은 ieumon-oni-talk-fc */
async function oniTalk(b){if(!same())throw no(ME+' 로그인 연결을 확인해 주세요.','OWNER');const r=await ask(TALK,{method:'POST',ms:45000,headers:{'Content-Type':'application/json'},body:JSON.stringify({q:b.q,h:b.h,now:b.now})});if(!same())throw no('로그인 상태가 바뀌었습니다.','OWNER');
 if(!r.ok){const s=r.status;throw no(s===402?'이번 달 AI 한도를 다 썼어요. 일정과 할 일은 지금도 말씀하시면 돼요.':s===429?'지금은 조금 붐벼요. 잠시 뒤 다시 말씀해 주세요.':s===404||s===503?'AI 대화는 아직 켜지지 않았어요. 일정과 할 일은 지금도 말씀하시면 돼요.':s===401||s===403?ME+' 로그인을 확인하지 못했어요. 다시 로그인해 주세요.':'제가 답을 못 만들었어요. 한 번만 다시 말씀해 주세요.','TALK')}return await r.json()}
/* 온이 목소리: 이름을 뺀 글을 보내고 소리를 흘려 받는다(24kHz 16비트) */
async function oniVoice(b){if(!same())throw no(ME+' 로그인 연결을 확인해 주세요.','OWNER');const r=await ask(TALK,{method:'POST',ms:95000,headers:{'Content-Type':'application/json'},body:JSON.stringify({say:b.say,v:b.v})});if(!r.ok||!r.body||!/octet-stream/.test(r.headers.get('content-type')||''))throw Object.assign(no('목소리를 만들지 못했어요.','VOICE'),{status:r.status});return r.body}
async function contacts(b){if(!same())throw no(ME+' 로그인 연결을 확인해 주세요.','OWNER');const r=await ask(CON,{method:'POST',ms:20000,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});if(!same())throw no('로그인 상태가 바뀌었습니다.','OWNER');
 if(!r.ok){const s=r.status;throw no(s===409?'그사이 다른 분이 바꿨어요.':s===401||s===403?ME+' 로그인을 확인하지 못했어요. 다시 로그인해 주세요.':s===400?'적으신 이름이나 번호를 다시 확인해 주세요.':'연락처에 닿지 못했어요. 잠시 뒤 다시 눌러 주세요.',s===409?'CHANGED':'CONTACT')}return await r.json()}
/* 총무님과 함께 보기: 대표님만 여닫고 기록을 본다 */
async function deskDoor(b){if(!same())throw no(ME+' 로그인 연결을 확인해 주세요.','OWNER');const r=await ask(DSK,{method:'POST',ms:20000,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});if(!same())throw no('로그인 상태가 바뀌었습니다.','OWNER');
 if(!r.ok)throw no(r.status===400?'메일 주소를 다시 확인해 주세요.':r.status===401||r.status===403?ME+' 로그인을 확인하지 못했어요. 다시 로그인해 주세요.':'총무님 창구에 닿지 못했어요. 잠시 뒤 다시 눌러 주세요.','DESK');return await r.json()}
async function privateRoomCall(action,data={}){if(!same()||!['list','save'].includes(action))throw no('대표님 로그인 연결을 확인해 주세요.','OWNER');const body={p_action:action};if(action==='save'){if(!['plan','memo','reference'].includes(data.kind)||typeof data.body!=='string'||data.body.length>8000)throw no('입력 내용을 확인해 주세요.','INPUT');body.p_kind=data.kind;body.p_body=data.body;body.p_expected=data.expected||null}const r=await ask(C.hub+'/rest/v1/rpc/ieumon_private_room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(!same())throw no('로그인 상태가 바뀌었습니다.','OWNER');if(!r.ok)throw no(r.status===409?'다른 화면에서 수정됐습니다. 다시 읽어 주세요.':r.status===403?'대표님 전용 공간입니다.':'개인 업무실 서버 요청이 실패했습니다.','ROOM');return await r.json()}
const qaLoad=async()=>{if(!same())throw no('대표님 Google 인증을 확인해 주세요.','OWNER');return {rows:Object.fromEntries(Object.keys(DEF).map(k=>[k,[]])),miss:[],vault:{},memo2:'',odd:0}};
const qaBlock=async()=>{throw no('F24 가상 검수에서는 보험 고객 원본·외부 서비스 연결을 사용하지 않습니다.','BLOCKED')};
const qaLink=Object.freeze({qa:true,login,load:qaLoad,google:qaBlock,tasks:qaBlock,events:qaBlock,folder:qaBlock,file:qaBlock,f24Storage,leave,directButton,hqReady:readyHQ,has:same,left,ready:()=>readyHQ()&&!!W.google?.accounts?.oauth2,goo:()=>false,same,sent:()=>OUT.log.slice()});
Object.defineProperty(W,'IELINK',{value:F24QA?qaLink:Object.freeze({login,load,google,tasks,events,folder,cover,covers,driveFile,file,f21Storage,f24Storage,can,mail,reqs,addEvent,addTask,fixTask,undoGoogle,leave,directButton,workTalkIdentity,workMemo,megaTestCall,privateRoomCall,oniTalk,oniVoice,contacts,deskDoor:FC?undefined:deskDoor,easy:FC?undefined:Object.freeze({far:FAR,state:ezy.state,set:ezy.set,bio:ezy.bio,bioOff:ezy.bioOff,check:ezy.check,pin:ezy.pin,finger:ezy.finger,change:ezy.change,drop:ezy.drop,forget:ezy.forget,all:ezy.all}),who:Object.freeze({uid:C.uid,fc:FC}),hqReady:readyHQ,save:C.write===1?Object.freeze({row:put,look,kid,cut:row1(cut1),back:row1(back1),bin,fix:row1(fix1),keep:row1(leave1),can:t=>!!(DEF[t]?.cut||DEF[t]?.box),has:t=>!!(DEF[t]?.w||DEF[t]?.box),own:()=>ownOK}):undefined,has:same,left,ready:()=>readyHQ()&&!!W.google?.accounts?.oauth2,goo:()=>!!goo&&goo.x>Date.now()+10000,same,sent:()=>OUT.log.slice()}),writable:false,configurable:false});
})();
