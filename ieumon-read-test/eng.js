/* 설계사허브 원본 기능을 이음온 방 안에서 그대로 돌리는 자리.
   원본 화면은 가상 고객과 연습용 저장소만 쓴다. 바깥 연결은 원본 쪽(db.js)과 보안 줄에서 함께 막는다.
   이음온의 고객, 보험, 기록, 청구를 열 때 건네고, 원본에서 적은 것을 다시 받아 온다. */
const ENG=({cos,$,esc,S,C,X,G,view,go,render,toast,shut,room})=>{
/* 열쇠: [이름, 원본 화면, 열고 나서 할 일(w=원본 창, c=고객 번호), 짧은 설명] */
const by=(w,i)=>w.document.getElementById(i),tap=(w,i)=>by(w,i)?.click(),pg=k=>w=>w.goPage(k);
const EN={
 home:['오늘 업무와 마감','home',null,'온이의 확인 안내, 주간 일정, 고객 약속, 오늘 할 일'],
 first:['먼저 챙길 고객','home',w=>w.ieOni('먼저 챙길 고객'),'30일, 60일, 90일 안에 챙길 고객과 지난 약속, 상담 후 약속'],
 ready:['상담 전 브리핑','cust',(w,c)=>{if(c)w.showDetail(c);w.ieOni('고객 찾기',c)},'고객별 약속, 가족, 지난 기록, 연락 문구와 연락 결과'],
 brief:['지난 브리핑','home',w=>w.wdOpenBriefHistory(),'날짜를 누르면 그날의 업무 기록'],
 diary:['업무일지와 보험 메모','home',w=>w.openQuickMemo(),'날짜별 일지, 오늘 처리한 일, 기존 메모'],
 sales:['이번 달 영업계획','sales',null,'목표, 고객별 진행, 상담부터 가입 후 안내까지'],
 result:['계약·실적','sales',w=>[...by(w,'pg-sales').querySelectorAll('button')].find(b=>b.textContent.trim()==='계약·실적'&&b.offsetParent)?.click()??deep(w,'계약·실적'),'달마다 체결 내역과 보험사별 실적'],
 nb:['고객수첩','cust',(w,c)=>{if(!c)return;w.showDetail(c);return w.ieNotebook(c)},'고객님께 드리는 남색 표지 수첩 미리보기'],
 pay:['통합 수납관리','sales',w=>w.wdCollection35(false,''),'미납과 실패, 카드납 신청, 회신 기한, 납입 확인'],
 cust:['고객 상세 (표로 보기)','cust',(w,c)=>c&&w.showDetail(c),'업무기록 표, 거르기, 보험 등록, 청구현황, 자료실'],
 consult:['상담 진행 0~8단계','consulthub',(w,c)=>{if(!c)return;/* 하던 상담은 이어서, 마친 상담 뒤에는 새로 */if(w.cwf_cid==c&&w.cwf_consultationId&&!w.cwf_done?.[8])return w.cwf_showStep(w.cwf_currentStep||0);if(w.cwf_done?.[8])w.cwf_reset();const on=w.ieWork.dirty();w.cwf_selectCustomer(c);if(!on)w.ieWork.resume(c).then(v=>v&&toast('적어 두신 상담을 이었습니다.'))},'알릴 의무 확인, 서명, 상담 결과서와 PDF'],
 direct:['보험 방향 함께 정리','dgboard',null,'고객님이 직접 고르는 8단계와 결과 카드'],
 quick:['빠른 방향 점검','qcconsult',(w,c)=>{if(c){w._vid=c;w.qc_openFromCust()}else w.qc_goEntry()},'빠른 점검과 치료 이력 점검'],
 anal:['보장분석','cust',(w,c)=>{if(c)w.showDetail(c);const x=c&&w.getCusts().find(v=>String(v.id)===String(c));w.wdAnalyze47('main',w.document.body,x)},'증권 등록, 검수, 현황, 리모델링, 의견, 리포트'],
 design:['설계의뢰서','links',(w,c)=>w.wdRequestWriter.start(c||undefined),'고객, 보험사, 조건을 고르면 의뢰서가 만들어집니다'],
 progress:['설계 진행현황','links',w=>w.openDesignProgressModal(),'모든 의뢰를 표로 보고 거르기'],
 contract:['신계약 진행판','contract',(w,c)=>w.ieContractWho(c),'청약부터 증권 전달까지'],
 after:['계약 후 업무','aftercontract',(w,c)=>w.ieAfterWho(c),'접수, 확인, 스탭 요청문, 답변 대기'],
 claim:['보험금 청구 센터','claim',(w,c)=>w.ieClaimWho(c),'청구 목록, 새 청구, 서류 안내, 실비 계산'],
 claimnew:['새 보험금 청구','claim',(w,c)=>{if(c&&by(w,'wd-customer-claim-start')){w.goPage('cust');w.showDetail(c);const t=[...w.document.querySelectorAll('#det-tabs .itab')].find(b=>b.textContent.trim()==='청구현황');t?.click();setTimeout(()=>tap(w,'wd-customer-claim-start'),60)}else tap(w,'wd-claim-open')},'보험사 서식 64곳, 서명, 첨부, 청구서 PDF'],
 cguide:['청구 길잡이','claimguide',null,'치료와 상황에 맞는 서류와 결과 카드'],
 auto:['자동차보험 만기와 견적','auto',null,'만기 목록, 다이렉트 견적 비교, 카톡 문구'],
 cdoc:['고객 자료 만들기 14단계','custdoc',null,'첫 상담부터 안내 책자까지'],
 maker:['고객자료 제작실','wkit',w=>{for(const e of by(w,'wk-maker').parentElement.children)if(/^wk-(find19|copy|skill|maker|drawer|monthly)$/.test(e.id))e.style.display=e.id==='wk-maker'?'':'none';w.document.querySelectorAll('#pg-wkit .itab').forEach(b=>b.classList.remove('on'))},'점검 결과, 관리 안내서, 책자 만들기'],
 docs:['가입 후 서류 안내','postdocs',(w,c)=>w.ieDocsWho(c),'필요한 서류를 골라 안내문 만들기'],
 card:['마이페이지와 전자명함','mypage',null,'명함, 내 정보, 바로가기, 내 브랜드'],
 copy:['업무 문구','wkit',w=>tap(w,'wk-copy-btn'),'상황별 문구, 내 문구, 즐겨찾기'],
 skill:['교안·양식·AI 스킬','wkit',w=>tap(w,'wk-skill-btn'),'교안, 양식, 규정과 작업 지침'],
 news:['월별 소식지','wkit',w=>tap(w,'wk-monthly-btn'),'달마다 올라오는 보험사 소식'],
 deal:['월별 시책','wkit',w=>tap(w,'wk-incentives-btn'),'이달 시책 자료'],
 manual:['업무 매뉴얼북','manual',null,'업무 순서와 화면 사용법 20가지, 빠른 경로표'],
 flow:['질병·치료 흐름','manual',null,'암, 뇌, 심장, 수술비처럼 담보마다 확인할 내용과 설명'],
 codes:['내 코드·비밀번호','links',null,'기존 보험사 접속 계정 확인·복사·수정'],
 mgrs:['보험사 정보와 담당자','links',w=>tap(w,'hub-manager-btn'),'지점장, 매니저, 총무 연락처와 등록'],
 links:['공식 확인 링크','links',w=>tap(w,'hub-official-btn'),'협회, 금융위원회, 법령'],
 tools:['내 업무도구','links',w=>tap(w,'hub-tools-btn'),'내가 더한 바로가기'],
 my:['마이페이지','mypage',null,'내 이름과 계정'],
 sara:['오늘 볼 일 모아 보기','saramanagerroom',null,'지난 연락, 스탭 전달, 오늘 미완료 집계'],
 staff:['스탭지원 요청서','dsoffice',null,'준비 확인, 직접 처리 14가지, 요청서'],
 intro:['사무실 소개','officeintro',null,'방마다 하는 일 소개'],
 /* 원본 고객 상세 안에만 있던 단추 셋을 이음온 고객 화면에서 바로 연다 */
 pass:['상담 하이패스','cust',(w,c)=>{if(!c)return;w.showDetail(c);w.start47(w._vid)},'지난 상담과 남은 일, 가입보험을 불러와 상담을 잇습니다'],
 hist:['보장분석 이력','cust',(w,c)=>{if(!c)return;w.showDetail(c);w.wdHistory76.show(w._vid)},'이 고객님의 지난 보장분석'],
 bulk:['보장분석 일괄등록','cust',w=>w.ieBulk(),'보장분석 PDF 여러 장을 한 번에 고객 자료로'],
 payc:['이 고객 수납관리','cust',(w,c)=>{if(!c)return;w.showDetail(c);w.wdCollection35(true)},'이 고객님의 미납, 카드납 신청, 납입 확인']
};
const deep=(w,t)=>{for(const h of w.document.querySelectorAll('#pg-sales *'))if(h.shadowRoot){const b=[...h.shadowRoot.querySelectorAll('button')].find(b=>b.textContent.trim()===t);if(b){b.click();return}}};
/* ---- 고객 번호 맞추기: 별하 901, 솔이 902, 새 고객 1001부터 ---- */
const db={},H=window.IEHUB={db,say:m=>toast(m),fail:m=>{const p=$('#engw');if(p)p.textContent='화면을 여는 데 문제가 있습니다: '+m},changed(){H.dirty=1}};
const B=BRIDGE({cos,S,C,G,view,db}),idOf=B.idOf,T=()=>new Date(Date.now()+324e5).toISOString().slice(0,10);B.bind(X);
NOFULL.watch(document,m=>toast(m));
const give=()=>{if(window.IELINK)return;B.give();H.dirty=0},take=()=>{if(!H.dirty)return 0;H.dirty=0;return B.take()};
/* ---- 원본 꾸러미: 처음 열 때 한 번만 푼다 ---- */
const raw=k=>{const e=document.getElementById('pk-'+k);if(e)return Promise.resolve(e.textContent.trim());if(window.IEPK?.[k])return Promise.resolve(IEPK[k]);
 return new Promise((ok,no)=>{const s=document.createElement('script');s.src='pack/'+k+'.js';s.onload=()=>{s.remove();window.IEPK?.[k]?ok(IEPK[k]):no(Error('원본 꾸러미가 비어 있습니다'))};s.onerror=()=>{s.remove();no(Error('원본 꾸러미를 찾지 못했습니다. 폴더를 통째로 풀어서 열어 주세요.'))};document.head.append(s)})};
/* 한 번 쓰고 나면 다시 쓰지 않으므로 기억에서 비운다 */
const once=async k=>{let v=await raw(k);if(window.IEPK)delete IEPK[k];if(v[0]==='@'){const n=+v.slice(1),a=[];for(let i=0;i<n;i++)a.push(await once(k+i));v=a.join('')}return v};
const un=async(k,b)=>{const x=await once(k);if(b==='raw')return x;const u=Uint8Array.from(atob(x),c=>c.charCodeAt(0)),r=new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip')));if(b!=='b64')return r.text();const v=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
/* 보장분석 일괄등록: 새 계약이 없는 분석도 그 날짜의 이력으로 남길 수 있게 한다(N22). 꾸러미 원본은 그대로 두고 여는 순간에만 고친다.
   고칠 자리가 하나라도 다르면 아무것도 바꾸지 않고 원래 창을 연다. 저장은 원래처럼 사람이 확인하고 누른 뒤에만, 원래의 이력 저장 길로만 한다 */
const HISTFIX=[
 ["save.disabled=v||!plans.some(p=>p.items.some(x=>x.cb?.checked))","save.disabled=v||!plans.some(p=>p.keep?.checked||p.items.some(x=>x.cb?.checked))"],
 ["const update=()=>{save.textContent='선택 계약 '+plans.reduce((a,p)=>a+p.items.filter(x=>x.cb?.checked).length,0)+'건 등록';","const update=()=>{const only=plans.filter(p=>p.keep?.checked&&!p.items.some(x=>x.cb?.checked)).length;save.textContent='선택 계약 '+plans.reduce((a,p)=>a+p.items.filter(x=>x.cb?.checked).length,0)+'건 등록'+(only?' · 이력만 '+only+'건':'');"],
 ["title.textContent=summary;el(row,'small',f.name+' · 고객과 상품, 계약일을 확인해 주세요.');","title.textContent=summary+(counts.new?'':' · 이력만 남길 수 있음');el(row,'small',f.name+' · 고객과 상품, 계약일을 확인해 주세요.');p.keep=tick(row,counts.new?'계약 선택을 모두 풀어도 이 날짜의 분석 이력은 남기기':'새로 등록할 계약이 없습니다. 이 날짜의 분석 이력만 남기기');p.keep.checked=!counts.new;p.keep.onchange=update;"],
 ["lock(true);let done=0,failed=0;\n  try{for(const p of plans){","lock(true);let done=0,failed=0,kept=0;\n  try{for(const p of plans){"],
 ["const chosen=p.items.filter(x=>x.cb?.checked);if(!chosen.length)continue;","const chosen=p.items.filter(x=>x.cb?.checked);if(!chosen.length&&!p.keep?.checked)continue;"],
 ["await session.record(hash,snap83);guard();session.check();\n    const rows=[];","const first=!(await session.list()).some(x=>x.digest===hash)&&await session.record(hash,snap83);guard();session.check();if(p.keep){p.keep.checked=false;p.keep.disabled=true}\n    if(!approved.length){kept++;p.title.textContent=c.name+' · '+r.issued+(first?' 분석 이력 저장·재조회 확인':' 분석은 이미 이력에 있음')+' · 계약 등록 없음';continue}\n    const rows=[];"],
 ["}catch(e){failed++;if(!live())break;for(const x of chosen){x.cb.checked=false;x.cb.disabled=true}p.title.textContent=c.name","}catch(e){failed++;if(!live())break;if(p.keep){p.keep.checked=false;p.keep.disabled=true}for(const x of chosen){x.cb.checked=false;x.cb.disabled=true}p.title.textContent=c.name"],
 ["status.textContent=done+'건 저장·재조회 확인 · 미확인 '","status.textContent=done+'건 저장·재조회 확인'+(kept?' · 이력만 '+kept+'건 확인':'')+' · 미확인 '"]];
/* 보장분석 일괄등록: 등록되지 않은 고객의 PDF면 그 자리에서 고객을 등록하고 같은 파일을 이어서 분석한다. 등록은 사람이 누른 뒤에만, 원래 고객 저장(saveCusts)으로만 한다 */
const JOINFIX=[
 /* 처음 여셨을 때 무엇을 누를지 순서로 보인다. 저장 단추는 읽은 파일이 있을 때만 나온다 */
 ["연습 드라이브에서는 비공개 보장분석 PDF를 찾습니다. 다른 위치의 파일은 ‘PDF 여러 개 선택’으로 열어 주세요. 검사만으로는 저장되지 않습니다.');","1. ‘PDF 고르기’를 눌러 보장분석 PDF를 고릅니다. 여러 개도 됩니다.\\n2. 읽은 고객님과 계약을 확인합니다.\\n3. ‘등록’을 누르면 서버에 저장합니다. 고르기만 해서는 저장되지 않습니다.');status.style.whiteSpace='pre-line';status.style.lineHeight='1.7';local.style.cssText='background:#385182;color:white;order:-1';if(innerWidth<=820)dlg.style.margin='14px auto auto';"],
 ["local=button(tools,'PDF 여러 개 선택',","local=button(tools,'PDF 고르기 (여러 개 가능)',"],
 ["{status.textContent='상단 연습 드라이브를 연결하거나 PDF를 선택하세요.';return}\n  lock(true)","{status.textContent='이 창에서는 드라이브를 찾지 못합니다. ‘PDF 고르기’로 파일을 골라 주세요.';return}\n  lock(true)"],
 ["const update=()=>{const only=","const update=()=>{save.hidden=!plans.length;save.style.display=plans.length?'':'none';const only="],
 ["save.style.cssText='background:#385182;color:white';save.disabled=true;","save.style.cssText='background:#385182;color:white;display:none';save.disabled=true;"],
 ["if(found.length!==1)throw Error(found.length?'동명이인입니다. 고객을 개별 확인하세요.':'고객명 일치 없음 · 고객 등록과 원본을 확인하세요.');","if(!found.length){const q=norm(at(heads[0],70,135,41)).match(/\\((\\d{1,3})세,([남여])자?\\)/);throw Object.assign(Error('아직 등록되지 않은 고객입니다.'),{join81:{name,age:q?+q[1]:null,sex:q?.[2]||'',issued:at(heads[0],450,595,33).slice(0,10)}})}\n  if(found.length!==1)throw Error('동명이인입니다. 고객을 개별 확인하세요.');"],
 ["(e.name==='PasswordException'?'암호 PDF':e.name==='Error'?e.message.slice(0,90):'PDF 확인 필요')}","(e.name==='PasswordException'?'암호 PDF':e.name==='Error'?e.message.slice(0,90):'PDF 확인 필요');if(e.join81&&live())join81(row,e.join81,files)}"],
 ["async function commit(){\n  if(!live()||busy||!confirm('선택한 고객과 계약을",`function join81(row,q,files){
  row.open=true;const same=()=>getCusts().some(c=>String(c.name||'').normalize('NFKC').replace(/\\s/g,'')===q.name);
  const t=el(row,'p',q.name+'님이 고객 목록에 없습니다. 이름이 다르게 적혀 있지 않은지 먼저 확인해 주세요. 새 고객님이면 여기서 등록하고 이어서 분석합니다.'+(q.age!=null?' (PDF: '+q.age+'세'+(q.sex?', '+q.sex:'')+')':''));t.style.cssText='margin:8px 0;line-height:1.6';
  const line=bar(row),field=(s,type)=>{const l=el(line,'label',s+' '),i=el(l,'input');i.type=type;i.style.cssText='min-height:42px;padding:6px 10px;border:1px solid #cfd6e6;border-radius:9px;font:inherit;max-width:100%';return i};
  const birth=field('생년월일(선택)','date'),phone=field('전화(선택)','tel'),say=el(row,'p');say.setAttribute('role','status');birth.max=new Date().toISOString().slice(0,10);
  const go=button(bar(row),q.name+'님을 새 고객으로 등록하고 이어서 분석',async()=>{
   if(busy||!live())return;const b=birth.value;
   if(b&&q.age!=null&&/^\\d{4}/.test(q.issued)&&Math.abs(+q.issued.slice(0,4)-+b.slice(0,4)-q.age)>1){say.textContent='생년월일이 PDF의 나이('+q.age+'세)와 다릅니다. 확인해 주세요.';return}
   if(!same()){
    if(!confirm(q.name+'님을 새 고객으로 저장할까요?'))return;
    lock(true);say.textContent='고객을 저장하고 있습니다.';let ok=false;
    try{const now=new Date().toISOString(),d={id:claimNumericId(Date.now()),name:q.name,phone:cstFormatPhone(phone.value.trim()),birth:b,gender:q.sex,rrn:'',ctype:'가망고객',route:'',regdate:new Date(Date.now()+324e5).toISOString().slice(0,10),status:'신규',type:'',design:'미의뢰',claim:'없음',next:'',memo:'',mat:'',matLogs:[],created:now,updated:now};ok=!!(await saveCusts(getCusts().concat([d]),[d]))?.ok}catch{}finally{lock(false)}
    if(!ok||!live()){say.textContent='고객을 저장하지 못했습니다. 인터넷을 확인하고 다시 눌러 주세요.';return}
   }
   scan(files)});go.style.cssText='background:#385182;color:white'
 }
 async function commit(){
  if(!live()||busy||!confirm('선택한 고객과 계약을`]];
/* 어느 회사 자료든 읽기(room/any.js): 원래 서식이면 원래 읽기를 그대로 쓰고, 서식이 달라 멈추던 파일만 제목의 뜻으로 읽어 표로 확인받는다. 엑셀과 CSV도 고를 수 있다. 저장 길은 바꾸지 않는다 */
const ANYFIX=[
 ["input.accept='.pdf,application/pdf';input.multiple=true;input.hidden=true;\n const drive=","input.accept='.pdf,application/pdf,.xlsx,.xlsm,.csv,.xls';input.multiple=true;input.hidden=true;\n const drive="],
 ["'PDF 고르기 (여러 개 가능)'","'PDF 고르기 (엑셀도 가능)'"],
 ["보장분석 PDF를 고릅니다. 여러 개도 됩니다.","보장분석 자료를 고릅니다. 회사가 달라도 되고, PDF, 엑셀, CSV를 여러 개 골라도 됩니다."],
 ["if(file.size>31457280||await file.slice(0,5).text()!=='%PDF-')throw Error('30MB 이하 PDF 필요');\n    const data=","const any=window.__IE.any,tab=await file.slice(0,5).text()!=='%PDF-';if(file.size>31457280||tab&&!any.sheet.test(f.name))throw Error('30MB 이하 PDF나 엑셀이 필요해요');\n    const data="],
 ["if(seen.has(hash))throw Error('동일 PDF 제외');\n    const lib=await window.wdReportReader();guard();task=lib.getDocument({data,isEvalSupported:false,useWorkerFetch:false,useWasm:false});\n    const doc=await task.promise,pages=[];","if(seen.has(hash))throw Error('동일 PDF 제외');\n    let pages=[],raw=[],grid=null;if(tab)grid=await any.grid(f.name,data);else{const lib=await window.wdReportReader();guard();task=lib.getDocument({data,cMapUrl:'cmap/',cMapPacked:true,CMapReaderFactory:any.CMap,BinaryDataFactory:any.CMap,isEvalSupported:false,useWorkerFetch:false,useWasm:false});\n    const doc=await task.promise;"],
 ["pages.push(cover83.prepare(page,txt));page.cleanup()}\n","raw.push(any.page(page,txt));try{pages?.push(cover83.prepare(page,txt))}catch{pages=null}page.cleanup()}}\n"],
 ["const {c,r}=identify81(pages,getCusts(),day),session=","const {c,r}=any.pick({hash,pages:tab?null:pages,raw,grid,people:getCusts(),day,kb:identify81}),session="],
 ["if(e.join81&&live())join81(row,e.join81,files)}","if(e.join81&&live())join81(row,e.join81,files);if(e.any81&&live()){const n=window.__IE.any.count(e.any81);title.textContent=f.name+' · 읽었어요. 저장 전에 확인해 주세요'+(n?' (확인할 곳 '+n+')':'');window.__IE.any.show(row,e.any81,{people:getCusts(),day:new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date()),again:()=>scan(files),busy:()=>busy||!live()})}}"],
 ["reserved.set(cid,pending);seen.add(hash);","reserved.set(cid,pending);seen.add(hash);if(any.read(hash))button(bar(row),'읽은 내용 다시 고치기',()=>{if(!busy){any.back(hash);scan(files)}});"],
 ["  status.textContent=plans.length+'개 분석 완료 · 제외","  const asks=out.querySelectorAll('.ay').length;if(asks)status.textContent=plans.length+'개 분석 완료. 아래 자료 '+asks+'개는 읽은 내용을 확인해 주시면 등록으로 이어집니다.'+(files.length-plans.length-asks?' 읽지 못한 자료 '+(files.length-plans.length-asks)+'개는 이유를 적어 두었어요.':'');else status.textContent=plans.length+'개 분석 완료 · 제외"],
 ["renewal_type:'',status:'확인 필요',cov_summary:v.coverage","renewal_type:v.renewal||'',status:'확인 필요',cov_summary:v.coverage"],
 /* 자료에 해지, 실효, 만기로 적힌 계약은 그 상태 그대로 남긴다. 지난 보험에 들어가고 합계에는 넣지 않는다 */
 ["const data=record81(v,id,hash,r.issued);","const data=record81(v,id,hash,r.issued);if(v.state)data.status=v.state;"],
 /* 회사, 상품, 가입일이 같아도 사람이 서로 다르다고 둔 계약은 따로 등록한다. 이미 등록된 것이 있으면 원래대로 대조만 */
 ["const dup=report.contracts.filter(x=>key(x)===key(v)).length>1;","const dup=report.contracts.filter(x=>key(x)===key(v)).length>1&&!(v.dup&&!same.length);"],
 ["JSON.stringify([uid,c.id,v.insurer,v.product,v.start])","JSON.stringify([uid,c.id,v.insurer,v.product,v.start,...(v.dup>1?[v.dup]:[])])"],
 ["el(evidence,'summary','담보 '+v.rows.length+'개 · 원문 쪽수 확인')","el(evidence,'summary',v.rows.length?'담보 '+v.rows.length+'개 · 원문 쪽수 확인':'담보가 없어요. 이대로 등록하면 보장내역이 비어 있어요');if(!v.rows.length)evidence.firstChild.style.cssText='color:#7a5200;font-weight:700'"]];
/* 같은 계약 알아보기(대표님, 2026-12-31): "농협손보"와 "NH농협손보", 띄어쓰기와 괄호만 다른 상품 이름은 이미 있는 계약으로 본다. 이미 있는 계약은 원래처럼 새로 넣지 않는다 */
const SAMEFIX=[["return a[n]||n.replace(/손보$/,'손해보험')};","return window.__IE?.co?.(x)||a[n]||n.replace(/손보$/,'손해보험')},item=x=>window.__IE?.pk?.(x)||norm(x);"],["const key=x=>[insurer(x.insurer),norm(x.product),x.start||x.contract_date].join('|');\n const clean=","const key=x=>[insurer(x.insurer),item(x.product),x.start||x.contract_date].join('|');\n const clean="]];
const sameRead=h=>{if(!window.IEINS||!SAMEFIX.every(([a])=>h.split(a).length===2))return h;H.co=IEINS.co;H.pk=IEINS.pk;return SAMEFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h)};
const anyRead=h=>{if(!window.IEANY||!ANYFIX.every(([a])=>h.split(a).length===2))return h;H.any=window.IEANY;return ANYFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h)};
/* 업무일지의 약속(F05): 원본에 미리보기 계정 조건이 남아 있어, 로그인한 화면에서는 일지를 확정해도 고객님 기록에 약속이 남지 않았다. 계정 조건만 덜고 저장 길과 저장 뒤 다시 읽어 확인하는 것은 그대로 둔다.
   고객님 화면에서 마치거나 날을 옮긴 약속은 일지의 챙길 약속에서도 그렇게 보인다(읽어서 보이기만 한다) */
const DIAFIX=[
 ["if(!active()||uid!=='preview'||!customer(x.cid))throw","if(!active()||!customer(x.cid))throw"],
 ["updated:stamp,diary54:true}","updated:stamp,nextDoneAt:x.done?prev?.nextDoneAt||stamp:'',diary54:true}"],
 ["(n.follow54||[]).filter(x=>x.accepted).map(x=>({...x,when:n.date}))","(n.follow54||[]).filter(x=>x.accepted).map(x=>({...x,...window.__IE?.dia?.(x),when:n.date}))"],
 ["if(!src)throw Error('기록을 다시 확인하세요.');await fn(src)","if(!src)throw Error('기록을 다시 확인하세요.');src.done=x.done;src.date=x.date;await fn(src)"]];
H.dia=x=>{const r=x.cid&&(db.wd_partners_communications||[]).find(r=>String(r.id)===String(x.id)&&String(r.customer_id)===String(x.cid)),d=r&&{...r.data};if(!d)return {};const dt=d.nextDate??r.next_date;return {done:!!(d.nextDoneAt||(d.contactDone??r.contact_done)),date:typeof dt==='string'?dt.slice(0,10):x.date}};
/* PDF의 보험과 이미 적힌 보험을 견줄 때: 계약일을 2021.07.15처럼 적었거나 비워 두었으면 같은 보험이 한 번 더 등록됐다. 날짜는 모양만 맞춰 견주고,
   한쪽 계약일이 비었는데 회사와 상품이 같아 보이면 등록하지 않고 대조로 보인다. 적혀 있는 글은 고치지 않는다 */
const DUPFIX=[
 ["x.start||x.contract_date].join('|')","day(x.start||x.contract_date)].join('|')"],
 [" const used=new Set(),items=[];\n for(const v of report.contracts){\n  const same=old.filter(x=>key(x)===key(v));"," const used=new Set(),items=[],core=x=>norm(x).replace(/\\([^)]*\\)|\\[[^\\]]*\\]|무배당|보험/g,''),near=(x,v)=>{const a=day(x.contract_date),b=day(v.start);if(a===b)return true;if(a&&b)return false;const p=core(x.product),q=core(v.product);return norm(x.product)===norm(v.product)||p.length>1&&q.length>1&&(p.includes(q)||q.includes(p))};\n for(const v of report.contracts){\n  const same=old.filter(x=>key(x)===key(v));"],
 ["insurer(x.insurer)===insurer(v.insurer)&&x.contract_date===v.start)","insurer(x.insurer)===insurer(v.insurer)&&near(x,v))"],
 ["similar.length?'동일 보험사·가입일, 상품명 차이':''","similar.length?similar.every(x=>day(x.contract_date)===day(v.start))?'동일 보험사·가입일, 상품명 차이':'적어 두신 보험에 계약일이 없어요. 같은 보험인지 봐 주세요':''"],
 [" const clean=x=>String(x||'').replace(/\\s*\\(\\d+쪽\\)/g,'').trim();\n const fee="," const day=x=>{const t=norm(x),m=/^(\\d{4})[.\\/년-]?(\\d{1,2})[.\\/월-]?(\\d{1,2})(?:[.일T]|$)/.exec(t);return m?m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0'):t};\n const clean=x=>String(x||'').replace(/\\s*\\(\\d+쪽\\)/g,'').trim();\n const fee="]];
const dupSee=h=>DUPFIX.every(([a])=>h.split(a).length===2)?DUPFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h):h;
const diaBack=h=>DIAFIX.every(([a])=>h.split(a).length===2)?DIAFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h):h;
/* 설계사 본인 화면: 원본 화면 속 계정 번호를 그분 번호로. 대표님 카톡 상담 주소는 그분 고객님 수첩에 나가지 않게 비운다 */
const FCFIX=(h,uid)=>{const a="return _UID==='WD23000'&&!window.__wdSynthetic?'https://open.kakao.com";if(h.split(a).length!==2)throw Error('설계사 화면을 준비하지 못했습니다. 상담 주소를 확인해야 합니다.');return h.replace(a,()=>"return false?'https://open.kakao.com").split('WD23000').join(uid)};
const joinNew=h=>dupSee(diaBack(sameRead(anyRead(JOINFIX.every(([a])=>h.split(a).length===2)?JOINFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h):h))));
const histOnly=h=>HISTFIX.every(([a])=>h.split(a).length===2)?HISTFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h):h;
/* 담당자별 카톡 준비: 의뢰서는 의뢰 이력에 저장되는데 이 창은 보험 메모만 읽어 늘 0건이었다. 수신함과 같은 길(combine)로 함께 읽고,
   보냄 표시는 의뢰 이력에, 받은 회신은 보험 메모에 남긴다. 고칠 자리가 다르면 원래대로 연다 */
const KDFIX=[
 ["if(res.error)throw Error('내 업무기록을 불러오지 못했습니다.');return {data:res.data,all:wd09ParseInsuranceNotes(res.data||{})}}","if(res.error)throw Error('내 업무기록을 불러오지 못했습니다.');const own=wd09ParseInsuranceNotes(res.data||{}),m=await window.wdRequestWriter.combine(owner,db,structuredClone(own));secure();return {data:res.data,own,all:m.all,drive:m.drive,versions:m.versions}}"],
 ["const {data,all}=await read();if(!data)throw Error('원래 의뢰를 찾을 수 없습니다.');\n      apply(all);const patch={date:today(),updated_at:new Date().toISOString(),content:JSON.stringify({format:WD09_INSURANCE_MEMO_FORMAT,notes:all})};\n      let q=db.from('wd_partners_quickmemo').update(patch).eq('uid',owner);\n      q=data.updated_at?q.eq('updated_at',data.updated_at):q.is('updated_at',null);\n      const out=await q.select('uid');secure();if(out.error)throw Error('업무기록 저장에 실패했습니다. 다시 시도해 주세요.');\n      if(out.data?.length){notes=all;QUICKMEMO_CACHE={date:patch.date,content:patch.content};rebuild();return}\n    ","const {data,own,all,drive,versions}=await read();if(!data&&!versions.size)throw Error('원래 의뢰를 찾을 수 없습니다.');\n      const spot=(list,k)=>{const n=list.find(x=>x.kind==='wd-day-journal'&&k.startsWith(x.date+'~'));return [n,n?.requests?n.requests.findIndex(r=>n.date+'~'+r.id===k):-1]};\n      const was=new Map([...versions.keys()].map(k=>{const [n,at]=spot(all,k);return [k,JSON.stringify(n.requests[at])]}));\n      apply(all);let filed=0;\n      for(const [k,old] of was){const [n,at]=spot(all,k),now=JSON.stringify(n.requests[at]);if(now===old)continue;\n        const row=drive.requests.records().find(x=>x.month===k);if(!row)throw Error('의뢰 내용이 바뀌었습니다. 창을 다시 열어 확인해 주세요.');\n        await drive.requests.save(k,{...row.plan,record:JSON.parse(now)},versions.get(k),secure,async()=>0);secure();filed++}\n      for(const k of was.keys()){const [n,at]=spot(all,k),[o,oat]=spot(own,k);if(oat<0)n.requests.splice(at,1);else n.requests[at]=o.requests[oat]}\n      const rest=all.filter(n=>own.some(o=>o.id===n.id)||n.kind!=='wd-day-journal'||n.text||n.requests?.length||n.carrierReplies?.length),bare=l=>JSON.stringify(l.map(n=>({...n,final:0})));\n      if(filed&&bare(rest)===bare(own)){notes=(await read()).all;rebuild();return}\n      const patch={date:today(),updated_at:new Date().toISOString(),content:JSON.stringify({format:WD09_INSURANCE_MEMO_FORMAT,notes:rest})};\n      let q=db.from('wd_partners_quickmemo');\n      if(data){q=q.update(patch).eq('uid',owner);q=data.updated_at?q.eq('updated_at',data.updated_at):q.is('updated_at',null)}else q=q.insert({uid:owner,...patch});\n      const out=await q.select('uid');secure();if(out.error)throw Error('업무기록 저장에 실패했습니다. 다시 시도해 주세요.');\n      if(out.data?.length){QUICKMEMO_CACHE={date:patch.date,content:patch.content};notes=(await read()).all;rebuild();return}\n    "]];
/* 꾸러미에 담을 때 빠진 그림 29장. 원본 허브의 같은 그림을 파일로 두고 자리 순서대로 잇는다. 그림 허용은 이 폴더 하나만 더한다 */
const PKPIC=29,PKSRC='img-src data: blob:; font-src data: blob:; media-src',picBack=h=>{const a=h.split('data:image/webp;B64'),at=new URL('img/pk/',document.baseURI).href;return a.length!==PKPIC+1||h.split(PKSRC).length!==2?h:a.reduce((o,s,i)=>o+at+String(i-1).padStart(2,'0')+'.webp'+s).replace(PKSRC,()=>PKSRC.replace('data:',at+' data:'))};
const kdBack=h=>KDFIX.every(([a])=>h.split(a).length===2)?KDFIX.reduce((h,[a,b])=>h.replace(a,()=>b),h):h;
/* 보장분석 새 설계안: 칸을 옮기면 화면을 다시 그리는데, 숫자 칸은 글자 자리가 맨 앞으로 가서 30000이 300000으로 들어갔다.
   처음 보험료 0은 빈칸으로 보이고(흐린 0), 다시 그린 뒤에는 고르던 상태나 맨 뒤 자리를 지킨다. 고칠 자리가 다르면 원래대로 연다 */
const NUMFIX=[
 ["const key = on ? (a.id ?","const all = on && a.type === 'number' && a.value !== '' && String(getSelection()) === a.value;\n      const key = on ? (a.id ?"],
 ["if (n && n !== document.activeElement) { n.focus({ preventScroll: true }); if (n.tagName === 'INPUT'","if (n && n !== document.activeElement) { n.focus({ preventScroll: true }); if (n.type === 'number' && n.value !== '') { if (all) n.select(); else getSelection().modify?.('move', 'forward', 'lineboundary'); } if (n.tagName === 'INPUT'"],
 ["value=\"${esc(c[key] == null ? '' : c[key])}\" placeholder=\"${ph || ''}\"></label>`;","value=\"${esc(c[key] == null || key === 'premium' && !c[key] ? '' : c[key])}\" placeholder=\"${ph || (key === 'premium' ? '0' : '')}\"></label>`;"]];
const NUMAT=".then(page=>page.replace(\"const portEvent='wd-analysis-v1';\",";
const numBack=h=>h.split(NUMAT).length!==2?h:h.replace(NUMAT,()=>NUMAT.replace('page=>page','page=>window.__IE.numFix(page)'));
H.numFix=a=>{a=NUMFIX.every(([x])=>a.split(x).length===2)?NUMFIX.reduce((a,[x,y])=>a.replace(x,()=>y),a):a;try{const z=window.TIDY?.tail?.()||'';/* 옛 색이 잠깐 비치지 않게 다 입힌 뒤에 보인다. 못 입혀도 2.5초 뒤에는 보인다 */return (z?a.replace(/<head[^>]*>/i,m=>m+'<style>@keyframes ieV{to{visibility:visible}}@media screen{body{visibility:hidden;animation:ieV 0s 2.5s forwards}}</style>'):a)+TINT.tail()+z}catch(e){return a}};
H.packA=()=>once('A');
H.pack=async()=>({B:await un('B','b64'),W:await un('W','b64'),C:await un('C','raw')});
let W=null,cur=null,job=null,hold=0;
const HOST=/^https:\/\//i;
/* 연습 드라이브의 파일은 이음온 안에서 바로 보여 준다 */
const drv=async(t,id)=>{const f=(db.__gd||[]).find(f=>f.id===id);if(t!=='file/d'||!f)return toast('연습 드라이브의 고객 폴더입니다. 실제 드라이브는 연결한 뒤에 열립니다.');const u=URL.createObjectURL(new Blob([f.bytes],{type:/^text/.test(f.mimeType)?'text/plain;charset=utf-8':f.mimeType}));window.open(u,'_blank');setTimeout(()=>URL.revokeObjectURL(u),6e4)};
H.open=u=>{u=String(u);if(/^(tel|sms|mailto):/i.test(u))return toast('연습 화면이라 전화와 문자는 보내지 않습니다.');const gd=/drive\.google\.com\/(file\/d|drive\/folders)\/(gd_\w+)/.exec(u);if(gd)return drv(gd[1],gd[2]);if(/wdwave\.kr/i.test(u))return toast('본진 화면은 실제로 이은 뒤에 열립니다.');if(!HOST.test(u)&&!/^http:\/\//i.test(u))return;try{const z=new URL(u);const y=z.origin+z.pathname+(/(^|\.)(wdwave|supabase)/.test(z.host)?'':z.search);typeof WEBBOX==='object'?WEBBOX.go(y):window.open(y,'_blank','noopener,noreferrer')}catch{}};
/* 연결판의 신계약 진행판은 원본 하나를 사용한다. 기존 이음온의 기록 요약·서류 안내도 같은 화면에서 호출한다. */
function contractActions(w){const bd=by(w,'ctb-board'),fn=w.ieContractWho;if(!bd||!fn)return;let active=null;
 w.ieContractWho=function(c){const k=B.kOf(c),next=k&&C[k]?k:null;const before=active;active=null;
  if(next!==before&&(!next||!G(next).ncm?.v?.date)){const date=by(w,'ctb-date');if(date)date.value=''}
  const result=fn.apply(this,arguments);active=next;return result};
 const actions=w.document.createElement('div');actions.className='ctb-panel-hd';
 for(const [label,act] of [['확인한 항목을 고객 업무기록으로','summary'],['가입 후 서류 안내 만들기','docs']]){const b=w.document.createElement('button');b.type='button';b.className='ctb-add';b.textContent=label;b.addEventListener('click',()=>{const k=active;if(act==='summary'&&(!k||!C[k]||by(w,'ctb-customer')?.value.trim()!==C[k].n))return toast('고객님을 정확히 선택해 주세요.');setTimeout(()=>{if(W!==w||cur!=='contract'||(act==='summary'&&(active!==k||!C[k]||by(w,'ctb-customer')?.value.trim()!==C[k].n)))return;close();if(act==='summary')X.cunw(k);else X.hpd()},0)});actions.append(b)}bd.append(actions)
}
/* 휴대폰에서 손끝으로 누르기 어렵던 낮은 단추의 누르는 자리만 넓힌다(F36). 원본 화면, 그 안의 창(iframe), 따로 그린 칸(shadow)에 저마다 넣는다. 일하는 방식은 바꾸지 않는다 */
const TAP='#m13-go{display:none!important}#m13-top{display:flex!important;gap:8px;padding:10px 10px 0;height:auto!important;min-height:56px;flex:none}#m13-top>:is(.m13-in,.m13-cal){position:static!important;flex:1;width:auto!important;height:auto!important;min-height:46px;display:flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:8px;border-radius:12px}#m13-top>:is(.m13-in,.m13-cal) span{font-size:15px!important;letter-spacing:-.3px}.ctb-checks{gap:0 14px!important}.ctb-checks .ctb-check,.ds-checks .ds-ck{min-height:40px;align-items:center!important}.ds-checks{row-gap:0!important}.ctb-check input,.ds-ck input{width:18px;height:18px;flex:none}.mi-number-value a{display:flex;align-items:center;min-height:40px}.wd-history-head>button{flex:none;width:44px;height:44px}.body>.bar>label{display:flex;align-items:center;gap:6px;min-height:44px}#pg-qcconsult .back-btn{min-height:44px}#wd30FixtureReceipt>summary{padding:10px 0;margin:-10px 0}.cc-btns .btn-sm,.mb-acc-bd .btn-sm{min-height:40px!important}',
 TAPIN='#links27{padding:11px 0;margin:-11px 0}main>.tools>a{display:flex;align-items:center;min-height:44px}',
 TAPSH='.goalcard .monthGoalButton{min-height:44px;margin:-11px 0}#board>details>summary{padding-top:9px;padding-bottom:9px}',PHONE='@media(max-width:820px){';
function taps(w){const add=(d,c)=>{if(!d?.head||d.getElementById('ie-tap'))return;const s=d.createElement('style');s.id='ie-tap';s.textContent=PHONE+c+'}';d.head.append(s)};add(w.document,TAP);
 w.document.addEventListener('load',e=>{if(e.target.tagName==='IFRAME')try{add(e.target.contentDocument,TAPIN)}catch{}},true);
 for(const f of w.document.querySelectorAll('iframe'))try{add(f.contentDocument,TAPIN)}catch{}
 try{const sh=new w.CSSStyleSheet;sh.replaceSync(PHONE+TAPSH+'}');const put=r=>{r.adoptedStyleSheets=[...r.adoptedStyleSheets,sh];return r},P=w.Element.prototype,at=P.attachShadow;P.attachShadow=function(o){return put(at.call(this,o))};for(const e of w.document.querySelectorAll('*'))if(e.shadowRoot)put(e.shadowRoot)}catch{}}
H.ready=w=>{W=w;/* 로그인 화면: 연습용 안내 글을 사실대로 바꾸고, 진짜 업무일지에 가상 이야기를 넣는 단추는 감춘다 */if(window.IELINK)try{const d=w.document,n=d.querySelector('#pg-wkit .sixNote');if(n)n.textContent=window.IELINK.save?'추가하거나 고친 문구는 내 계정에 저장됩니다. 고객님 이름은 보낼 때 넣으세요.':'읽기만 하는 화면이라 추가한 문구는 저장되지 않습니다.';const t=d.createElement('style');t.textContent='#j-main#j-main [data-j=example54],[data-j=example54]{display:none!important}';d.head.append(t)}catch(e){console.error(e)}try{TINT(w,TINT.key())}catch(e){}try{window.SKL?.(w)}catch(e){}try{window.TIDY?.(w)}catch(e){console.error(e)}try{window.IEHP?.(w)}catch(e){console.error(e)}{const s=w.document.createElement('style');s.textContent='@media(min-width:821px){#app #pg-manual{padding-left:30px!important}dialog[open]{max-width:calc(100vw - 204px)!important}}/* 오른쪽 온이 줄 자리. 접지 않은 메뉴 옆에서는 이 창이 좁아지므로 540부터 비운다 */@media(min-width:540px){html body #app#app{padding-right:84px!important}}#app .wd-chapter-counts>*{border-left:1px solid #e3daea!important}';w.document.head.append(s)}taps(w);try{window.IECARD?.(w)}catch(e){console.error(e)}if(window.IELINK){contractActions(w);/* 이 화면이 열려 있는 동안에는 저장이 멈춰 있어, 적은 링크와 문구가 닫을 때까지 서버에 없었다. 손을 뗀 뒤 조용히 보낸다 */let t=0;const go=()=>{clearTimeout(t);t=setTimeout(()=>{if(w===W&&cur&&H.soft?.())go()},1500)};for(const k of ['click','change'])w.document.addEventListener(k,go,true)}const g=w.goPage;w.dswPreloadManagerContacts??=()=>w.loadManagersFromSupa?.();
 /* 층이 안에 든 화면을 밖으로 꺼내 혼자 열리게 한다 */
 const home=by(w,'pg-home');for(const i of ['claimguide','dsoffice','officeintro','custdoc']){const e=by(w,'pg-'+i);if(e&&home&&e.parentElement.closest('.pg'))home.parentElement.append(e)}
 w.goPage=(id,...a)=>{if(id==='myspace')return w.openQuickMemo();const r=g.call(w,id,...a);if(w.document.querySelector('.pg.on')||['admin'].includes(id)){const e=EN[id]?.[1]===id?id:Object.keys(EN).find(k=>EN[k][1]===id);if(cur&&e&&EN[cur][1]!==id&&Date.now()>hold){cur=e;head()}}return r};
 /* 보장분석은 어느 화면에서 열어도 위 제목이 함께 바뀌고, 닫으면 열었던 화면으로 돌아간다 */
 const an=by(w,'wd-analysis-dialog');let was=null;if(an)new w.MutationObserver(()=>{if(!cur)return;if(an.open&&cur!=='anal'){was=cur;cur='anal';head()}else if(!an.open&&cur==='anal'){cur=was||'cust';was=null;head()}}).observe(an,{attributes:true,attributeFilter:['open']});
 /* 읽기 연결판: 원본 화면 안에서 고객을 누르셔도 그 고객의 자세한 자료를 읽어 다시 보여 준다 */
 if(H.need&&w.showDetail){const sd=w.showDetail;w.showDetail=(id,...a)=>{const r=sd.call(w,id,...a);if(!H.has(id))H.need(id).then(async v=>{if(!v||W!==w||String(w._vid)!==String(id))return;await w.loadCustomersFromSupa();if(String(w._vid)===String(id))sd.call(w,id,...a)});return r}}
 /* 화면 안에서 다른 고객을 여시면 이름 줄도 그분으로 바뀐다 */
 if(w.showDetail){const sd=w.showDetail;w.showDetail=(id,...a)=>{const r=sd.call(w,id,...a),k=B.kOf(id);if(cur&&C[k]&&k!==seat&&by(w,'pg-detail')?.classList.contains('on')){seat=k;head()}return r}}
 if(job){const j=job;job=null;run(...j)}};
function head(){const t=$('#engt'),e=EN[cur];if(t)t.innerHTML=`<b>${e[0]}</b><small>${esc(e[3])}</small>${['anal','design','progress','maker','cdoc'].includes(cur)?'<button type="button" data-a="f21" style="border:1px solid #d2c4e5;border-radius:8px;background:#f4eefb;color:#432e72;min-height:34px;padding:5px 10px;cursor:pointer">고객 맞춤 제안서</button>':''}${['claim','claimnew','cguide'].includes(cur)?'<button type="button" data-a="f24" style="border:1px solid #d2c4e5;border-radius:8px;background:#f4eefb;color:#432e72;min-height:34px;padding:5px 10px;cursor:pointer">온이 청구 준비·진행관리</button><button type="button" data-a="f24sample" style="border:1px solid #d2c4e5;border-radius:8px;background:#fff;color:#432e72;min-height:34px;padding:5px 10px;cursor:pointer">가상 청구 검수</button>':''}`;const ep=$('#eng .ep');if(ep){ep.dataset.t??=ep.textContent;ep.textContent=['card','my'].includes(cur)&&window.IELINK?'명함은 이 기기에 저장':ep.dataset.t}H.bar()}
H.bar=()=>{try{window.TIDY?.bar(cur,seat,C)}catch(e){console.error(e)}};
/* 화면 안쪽 메뉴까지 바로 연다: 보장분석은 그 화면 이름으로, 나머지는 보이는 단추 이름으로 찾아 누른다 */
const deepAll=(d,o=[])=>{o.push(d);for(const e of d.querySelectorAll('*'))if(e.shadowRoot)deepAll(e.shadowRoot,o);return o};
const step=(w,k,s,c)=>{if(k==='anal')return w.wdAnalyze47(s,w.document.body,c&&w.getCusts().find(v=>String(v.id)===String(c)));const f=t=>t.replace(/\s+/g,''),n=f(s);let i=0;const go=()=>{if(W!==w||cur!==k)return;const b=deepAll(w.document).flatMap(d=>[...d.querySelectorAll('button,summary,a,[role=tab]')]).filter(b=>b.getClientRects().length),x=b.find(b=>f(b.textContent)===n)||b.find(b=>f(b.textContent).startsWith(n));if(x){x.click();x.scrollIntoView({block:'nearest'});w.__ieStep=s;return}if(++i<24)setTimeout(go,150);else toast('화면은 열었습니다. ‘'+esc(s)+'’ 단추는 화면에서 눌러 주세요.')};setTimeout(go,120)};
/* 여는 순서: 한 번에 하나씩, 가장 나중에 누른 화면만 연다.
   협업실 회신을 의뢰서 이력에 맞추고 다시 읽어 확인할 때까지는 앞서 보던 화면을 가린다. 그사이 옛 이력이 보여 회신과 보험료가 빠진 것처럼 보였다(노아 26차 독립검수) */
/* 기존 본인 계정 관리창 재사용. 고객 조회 및 별도 저장소를 거치지 않는다. */
function clearCarrierCodes(w){
 if(!w)return;
 try{w.document.getElementById('ie-code-portal')?.remove();w.cmCloseEditor?.();w.closeCodeMgr?.()}catch{}
}
/* 원본 계정 편집기의 저장 확인을 이음온 서버 브리지의 실제 재조회 시각에 맞춘다.
   본인 기존 행만 수정하며, 가입보험/고객/권한 및 다른 계정은 건드리지 않는다. */
function bindCarrierSave(w){
 if(w.__ieCarrierSaveBound)return;
 w.__ieCarrierSaveBound=true;
 w.saveHubSystemAccount=async(payload)=>{
  const link=window.IELINK, owner=w._UID, sb=w.getSbClient?.();
  const live=()=>!!sb&&owner===(link?.who?.uid||'WD23000')&&owner===w._UID&&sb===w.getSbClient?.()&&sb===w.wd09VerifiedDb?.()&&!w.__wdSynthetic&&link?.same?.()&&link?.save?.has?.('wd_partners_hub_system_accounts');
  const fail=(reason,message)=>{if(live())toast(message);return {ok:false,reason}};
  if(!live()||payload?.uid!==owner)return {ok:false,reason:'NO_VERIFIED_CLIENT'};
  const key=w.hubSystemSavedKey(payload.company_type,payload.company_name),prev=w.HUB_SYSTEM_SAVED?.[key];
  if(!prev||prev.uid!==owner||!prev.updated_at||!Number.isFinite(Date.parse(prev.updated_at)))return fail('ORIGINAL_NOT_LOADED','등록된 보험사 계정을 다시 열어 주세요.');
  if(!payload.carrier_code&&!payload.login_pw)return fail('EMPTY_ACCOUNT','코드 또는 비밀번호를 입력해 주세요.');
  const table=()=>sb.from('wd_partners_hub_system_accounts'),owned=q=>q.eq('uid',owner).eq('company_type',payload.company_type).eq('company_name',payload.company_name);
  const change={carrier_code:payload.carrier_code,login_pw:payload.login_pw,updated_at:payload.updated_at};
  try{
   const saved=await owned(table().update(change)).eq('updated_at',prev.updated_at).select('updated_at');
   if(!live())return {ok:false,reason:'SESSION_CHANGED'};
   if(saved.error||!Array.isArray(saved.data)||saved.data.length!==1)return fail('SAVE_CONFLICT','다른 화면에서 변경되었거나 저장이 거절됐습니다. 계정 화면을 다시 열어 주세요.');
   /* 브리지에서 성공 응답을 받았을 때만 서버에서 해당 본인 행 하나를 다시 조회한다. */
   const row=await link.save.look('wd_partners_hub_system_accounts',{company_type:payload.company_type,company_name:payload.company_name});
   if(!live())return {ok:false,reason:'SESSION_CHANGED'};
   if(!row||row.uid!==owner||row.company_type!==payload.company_type||row.company_name!==payload.company_name||(row.carrier_code||'')!==payload.carrier_code||(row.login_pw||'')!==payload.login_pw||(row.login_id||'')!==(prev.login_id||'')||!Number.isFinite(Date.parse(row.updated_at)))return fail('VERIFY_FAILED','실제 저장 결과를 확인하지 못했습니다. 계정을 다시 열어 확인해 주세요.');
   /* 다음 수정도 서버의 정확한 시각 문자열을 조건으로 사용한다. 동일 값 저장도 정상 처리한다. */
   payload.updated_at=row.updated_at;payload.login_id=row.login_id||'';
   w.HUB_SYSTEM_SAVED[key]=row;
   return {ok:true};
  }catch{return fail('SAVE_EXCEPTION','계정 저장 결과를 확인하지 못했습니다. 연결 상태를 확인해 주세요.')}
 };
}
async function openCarrierCodes(w,s,mine){
 if(!window.IELINK?.same?.()||typeof w.openCodeMgr!=='function'||!w.codeMgrAllowed?.())throw Error('기존 계정 연결을 확인하지 못했습니다. 본인 계정으로 로그인해 주세요.');
 const [type,encoded]=String(s||'').split('~');
 let company='';
 if(encoded){try{company=decodeURIComponent(encoded)}catch{throw Error('보험사 선택을 다시 확인해 주세요.')}}
 const carrier=company?HUB.t.CAR.find(c=>c[0]===company&&(c[1]==='손해보험'?'nonlife':'life')===type):null;
 if(company&&!carrier)throw Error('보험사 선택을 다시 확인해 주세요.');
 bindCarrierSave(w);
 w.goPage('links');
 await w.openCodeMgr(false);
 if(!mine())return;
 if(carrier){
  w.swCodeMgrTab(type);
  const search=w.document.getElementById('cm-search');
  if(!search)throw Error('기존 계정 관리창을 찾지 못했습니다.');
  search.value=company;
  w.filterCodeMgrList();
  const panel=w.document.getElementById('wd09-code-panel');
  panel?.querySelector('#ie-code-portal')?.remove();
  const prefs=HUB.t.KEEP.get('url');
  const raw=(!Array.isArray(prefs)&&prefs[company]?.p)||carrier[2];
  if(panel&&raw){
   try{
    const href=w.cmParseUrl(raw);
    if(href){
     /* 복사하고, 열고, 인증하는 순서를 한곳에. 비밀번호를 보험사 화면에 대신 넣거나 인증번호를 읽지 않는다 */
     const d=w.document,mk=(g,x,c)=>{const e=d.createElement(g);if(x)e.textContent=x;if(c)e.style.cssText=c;return e};
     const way=HUB.t.wayNext(company),last=way.o.length?way.o:way.c;
     const box=mk('section','','margin:10px 16px;padding:14px 16px;border:1px solid #d9dfeb;border-radius:12px;background:#fff;color:#242933;font-size:15px;line-height:1.55');
     box.id='ie-code-portal';box.setAttribute('aria-label',company+' 여는 순서');
     const ol=mk('ol','','margin:8px 0 0;padding-left:22px;display:grid;gap:8px');
     const link=mk('a',company+' 전산 열기 ↗','display:block;margin-top:4px;padding:12px;text-align:center;border-radius:10px;background:linear-gradient(100deg,#34206f,#7b3191);color:#fff;font-weight:700;text-decoration:none');
     link.href=href;link.target='_blank';link.rel='noopener noreferrer';
     const two=mk('li','전산을 열고 붙여 넣으세요.');two.append(link);
     const three=mk('li',last.length?(way.o.length?'마지막 인증: ':'함께 넣을 것: '):'보험사가 보내는 인증을 직접 해 주세요.');
     if(last.length){three.append(mk('b',last.join(', ')));if(!way.sure)three.append(mk('small',' (예전 자료라 다를 수 있어요)','color:#5c616c'))}
     ol.append(mk('li','아래에서 코드와 비밀번호를 복사하세요.'),two,three);
     box.append(mk('b',company+' 여는 순서','font-size:16px'),ol,mk('p','혼자 쓰는 PC라면 브라우저가 물을 때 비밀번호를 저장해 두세요. 저장이 되는 보험사는 다음부터 인증만 하시면 됩니다.','margin:10px 0 0;font-size:14px;color:#5c616c'));
     panel.prepend(box);
    }
   }catch{} 
  }
 }
}
/* 위쪽 고객 이름 줄에 앉은 고객. 다른 업무로 넘어가도 이분으로 잇는다(tidy.js) */
let seat=null;
let turn=0,line=Promise.resolve();
const match=async w=>{for(let i=0;;i++){const q=B.reqs();try{if(q.length){await w.ieReqPut(q);if(B.reqs().length)throw Error('다시 읽은 이력이 적은 내용과 다릅니다.');B.seen()}else await w.ieReqSame?.(B.heads());return}catch(x){if(i)return toast('회신은 협업실에 그대로 있지만 의뢰서 이력에는 아직 맞추지 못했습니다. 화면을 다시 열면 한 번 더 맞춥니다. '+x.message)}}};
const run=(k,c,s)=>{const e=EN[k],w=W,me=++turn,mine=()=>me===turn&&w===W,f=$('#engf'),p=$('#engw');p.hidden=true;f.style.visibility='hidden';w.__ieAt='';const slow=setTimeout(()=>{if(mine()){p.textContent='적어 두신 내용을 이력에 맞추고 있습니다.';p.hidden=false}},250);
 line=line.then(async()=>{if(!mine())return;w.document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch{}});w.document.querySelectorAll('.modal.open,.modal-ov.open,.modal-ov.on').forEach(m=>m.classList.remove('open','on'));w.closeDesignProgressModal?.();w.wdCloseBriefHistory?.();w.ieSolo?.('');
  if(k==='codes'){await openCarrierCodes(w,s,mine);if(!mine())return;p.hidden=true;f.style.visibility='visible';w.__ieAt=k;w.__ieStep='';return;}
  /* 읽기 연결판: 여는 고객의 자세한 자료와 메모를 먼저 읽는다 */if(H.need){if(c)await H.need(c);if(e[1]==='home'||k==='diary')await H.memo();if(!mine())return}
  await w.loadCustomersFromSupa();/* 닫힌 창이 치워진 뒤에 연다. 바로 열면 수납처럼 한 번에 하나만 뜨는 창이 안 열린다 */await new Promise(r=>setTimeout(r,30));if(!mine())return;H.sys=1;try{await match(w)}finally{H.sys=0}if(!mine())return;
  p.hidden=true;f.style.visibility='visible';hold=Date.now()+1500;const pk=/^@/.test(s||'')?s.slice(1):'';if(pk)s='';w.iePick?.(c,pk);w.goPage(e[1]);e[2]?.(w,c);w.scrollTo(0,0);w.__ieAt=k;w.__ieStep='';if(s)step(w,k,s,c);head()}).catch(x=>{if(mine()){f.style.visibility='visible';p.hidden=false;H.fail(x.message)}}).finally(()=>clearTimeout(slow))};
let from=null;
H.C=C;H.sit=k=>{seat=k&&C[k]?k:null;H.bar()};H.cur=()=>cur;
H.seat=()=>seat&&C[seat]?seat:null;
/* 원본의 상담북 칸은 제목만 있고 숨겨져 있어, 이음온 책장의 담보별 칸을 연다 */
const flowBook=()=>{shut();if(cur)close();view.talk='';view.ts=2;X.lb('1')};
function open(a){if(String(a).split('.')[0]==='flow')return flowBook();const [key,c,...z]=String(a).split('.'),k=key==='my'?'card':key,s=z.join('.');if(!EN[k])return;if(cur==='codes')clearCarrierCodes(W);shut();if(document.body.classList.contains('engo')&&!window.IELINK)take();give();const at=c||(/^(claim|docs|anal|design|contract|after)$/.test(k)?document.body.classList.contains('engo')&&H.seat()||($('#win .r-cust')?view.who:null):null);cur=k;from=k==='codes'?null:c||view.who||null;seat=at&&C[at]?at:null;let e=$('#eng');
 if(!e){e=document.createElement('section');e.id='eng';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.innerHTML='<header><button class="eb" data-a="engx">‹ <span id="engb"></span></button><div id="engt"></div><button class="eb" data-a="hask" title="온이에게 물어 다른 화면으로 가기">메뉴 찾기</button>'+(window.IELINK?.save?.row?'<span class="ep" title="저장을 누르시면 서버에 저장하고 다시 읽어 옵니다. 지우신 것은 30일 동안 되돌릴 수 있습니다.">서버에 저장하는 화면</span>':window.IELINK?'<span class="ep" title="이 화면에서 고치거나 적은 내용은 저장되지 않습니다.">읽기만 하는 화면 · 저장되지 않음</span>':'<span class="ep" title="새로고침하면 적은 내용이 지워집니다. 실제 저장은 서버를 이은 뒤에 됩니다.">연습 화면</span>')+'</header><p id="engw" role="status">화면을 준비하고 있습니다. 처음 한 번만 조금 걸립니다.</p><iframe id="engf" title="업무 화면" referrerpolicy="no-referrer"></iframe>';document.body.append(e);un('E').then(h=>{if(window.IELINK?.who?.fc)h=FCFIX(h,window.IELINK.who.uid);h=picBack(numBack(kdBack(joinNew(histOnly((window.IECLAIM?.fix||(x=>x))(h))))));const f=$('#engf');f.style.visibility='hidden';f.srcdoc=h}).catch(x=>H.fail(x.message))}
 e.hidden=false;document.body.classList.add('engo');$('#engb').textContent=room()||'사무실';window.TIDY?.open?.();head();$('#eng .eb').focus({preventScroll:true});/* 상담실에서 고객님을 모신 채 메뉴로 여셔도 그분으로 잇는다 */const id=at&&C[at]?idOf(at):null;if(W)run(k,id,s);else job=[k,id,s]}
H.leave=()=>{if(cur)close()};
/* 신계약 진행판은 고객마다 하나다. 원본 판과 이음온 판이 같은 것을 본다 */
H.ncOf=c=>{const k=B.kOf(c);if(!C[k])return null;const x=G(k),m=x.ncm||{},q=S().rq.filter(r=>r.who===k&&r.st>0).slice(-1)[0];setTimeout(()=>ncBar(k,c));return {n:C[k].n,nc:{...x.nc,'0.0':1},way:m.way,log:m.log,todo:m.todo,v:{company:q?.co||'',agent:'',...(m.v||{})}}};
H.ncPut=(c,d)=>{const k=B.kOf(c);if(!C[k])return;const x=G(k);for(const n in x.nc)delete x.nc[n];Object.assign(x.nc,d.nc);x.ncm=NOFULL.deep({way:d.way,v:d.v,log:d.log,todo:d.todo,at:T()});ncSave(k);ncBar(k,c)};
/* 한 고객님이 여러 계약을 함께 진행하시면 판을 나눈다. 지금 보는 판은 원래 자리(nc, ncm) 그대로 쓰고, 나머지는 ncl에 둔다. 아무것도 적지 않은 판만 치우고, 적은 판은 지우지 않는다 */
const ncHas=(n,m)=>Object.keys(n||{}).some(y=>y!=='0.0'&&n[y])||!!(m?.v?.product||m?.v?.date||m?.log?.length||m?.todo?.length),ncName=(n,m,i)=>[m?.v?.company,m?.v?.product].filter(Boolean).join(' ').slice(0,30)||`계약 ${i+1}`,ncEnd=n=>!!(n?.['3.5']&&n['4.2']&&n['5.5']);
function ncBar(k,c){const w=W,d=w?.document,h=d?.querySelector('#ctb-board .ctb-top');if(!h||!C[k])return;let b=d.getElementById('ie-nc');if(!b){b=d.createElement('div');b.id='ie-nc';b.setAttribute('role','group');b.setAttribute('aria-label','진행 중인 계약');h.before(b)}
 const x=G(k),L=x.ncl||[],A=[...L.map((y,i)=>({y,i,s:y.s})),{i:-1,s:x.ncs||1,y:{nc:x.nc,ncm:x.ncm}}].sort((p,q)=>p.s-q.s);b.hidden=!C[k];b.replaceChildren();
 const bt=(t,on,f)=>{const e=d.createElement('button');e.type='button';e.textContent=t;if(on!=null)e.setAttribute('aria-pressed',on);e.onclick=f;b.append(e);return e};
 if(A.length>1||ncHas(x.nc,x.ncm))A.forEach((z,n)=>bt(ncName(z.y.nc,z.y.ncm,n)+(ncEnd(z.y.nc)?' · 마침':z.y.ncm?.off?' · 그만둠':''),z.i<0,()=>z.i<0||ncGo(k,c,z.i)));
 if(ncHas(x.nc,x.ncm))bt('＋ 다른 계약 더하기',null,()=>ncGo(k,c,-1)).className='add';/* 그만둔 계약은 지우지 않고 챙기기만 멈춘다. 다시 적으시면 저절로 풀린다 */if(ncHas(x.nc,x.ncm)&&!ncEnd(x.nc))bt(x.ncm?.off?'다시 진행하기':'이 계약 그만두기',null,()=>{x.ncm={...x.ncm,off:x.ncm?.off?'':T(),at:T()};ncSave(k);ncBar(k,c);[...(W?.document.querySelectorAll('#ie-nc .off')||[])].at(-1)?.focus()}).className='off'}
function ncGo(k,c,i){const x=G(k),L=[...(x.ncl||[])],to=i<0?{nc:{'0.0':1},ncm:{v:{company:'',product:''}},s:Math.max(x.ncs||1,...L.map(y=>y.s||1))+1}:L.splice(i,1)[0];if(!to)return;if(ncHas(x.nc,x.ncm))L.push({nc:{...x.nc},ncm:x.ncm||{},s:x.ncs||1});x.ncl=L;for(const n in x.nc)delete x.nc[n];Object.assign(x.nc,to.nc);x.ncm=to.ncm;x.ncs=to.s||1;W?.ieContractWho(c);ncSave(k);setTimeout(()=>(W?.document.querySelector('#ie-nc [aria-pressed=true]')||W?.document.getElementById('ctb-product'))?.focus(),30)}
/* 원본 화면이 열려 있는 동안에는 저장이 멈춰 있어, 누른 것이 닫을 때까지 서버에 없었다. 누르고 잠시 뒤 바로 보내고, 서버에 남은 것을 본 뒤에만 저장했다고 적는다 */
let ncT=0,ncN=0;const ncSave=k=>{if(!window.IELINK||!H.push||!H.kept)return;const me=++ncN,w=W,say=(t,c)=>{const e=me===ncN&&w===W&&w?.document.querySelector('#ctb-board .ctb-badge');if(e){e.textContent=t;e.setAttribute('role','status');e.style.cssText=c?`color:${c};background:#fff;border-color:${c}`:''}};clearTimeout(ncT);say('저장하는 중이에요');ncT=setTimeout(async()=>{H.push();let r='wait';for(let i=0;i<40&&r==='wait';i++){await new Promise(f=>setTimeout(f,300));if(me!==ncN)return;r=H.kept(k)}r==='ok'?say('저장했어요','#1f7a4d'):say('아직 저장하지 못했어요','#b3361e')},900)};
/* 원본 허브에서 로그아웃하면(단추, 만료, 계정 바뀜) 퇴근과 똑같이 보관함을 비우고 집으로 나간다(노아 23차 검수).
   닫은 원본은 서버 로그아웃이 끝날 틈(3초)만 숨겨 두었다가 치우고, 다음에는 새로 연다 */
H.signedOut=()=>{const w=W;full.clear();setTimeout(()=>{if(w!==W)return;if(cur)close();full.clear();const e=$('#eng');W=null;job=null;
 if(e){e.removeAttribute('id');e.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));setTimeout(()=>e.remove(),3000)}
 X.bye(1);toast('로그아웃했습니다. 적어 두신 전체 번호와 저장하지 않은 글은 모두 지웠습니다.')});return true};
function close(){if(cur==='codes')clearCarrierCodes(W);turn++;const n=window.IELINK?0:take(),bk=B.back(),e=$('#eng');full.rest();if(e)e.hidden=true;document.body.classList.remove('engo');cur=null;if(from&&!C[from])from=null;/* 이름 줄에서 고객을 바꾸셨으면 상담실도 그분으로 */if(H.seat()&&view.dr&&view.who&&view.who!==seat&&$('#win .r-cust')){view.iq=view.lc=view.iv=null;view.who=seat}seat=null;render();toast(bk?'별하와 솔이는 연습용 고객이라 지우지 않고 남겨 두었습니다.':n?`여기에서 적은 ${n}건을 고객 자료에 이었습니다.`:'이음온으로 돌아왔습니다.')}
H.to=a=>{close();const b=document.createElement('button');b.dataset.a=a;document.body.append(b);b.click();b.remove()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur&&document.activeElement?.closest?.('#eng'))close()});
/* 처음부터를 누르면 원본 저장소도 비운다 */
const reset=()=>{full.clear();for(const k in db)delete db[k];B.reset();H.ls?.clear();H.ss?.clear();$('#eng')?.remove();document.body.classList.remove('engo');W=null;cur=null;job=null};
const drop=()=>{full.rest();if(W||$('#eng')){if(!window.IELINK)take();$('#eng')?.remove();document.body.classList.remove('engo');W=null;cur=null;job=null}};
/* 원본 화면이 열린 채로 밖에서 기록을 남겼을 때: 건네주고 보이는 목록만 다시 읽는다 */
const fresh=()=>{if(window.IELINK)return;give();const w=W,v=w&&w._vid;if(!w)return;Promise.resolve(v&&w.loadCommsFromSupa(v)).then(()=>{if(v&&w._vid===v)w.renderCustomerWorkTable();return w.wd09RefreshHomeFollowups?.()}).catch(()=>{})};
/* 주민번호·계좌·카드 전체 번호의 임시 보관함. 저장소가 아니고 이 탭의 기억에만 있다.
   한 번 적으면 다음 청구, 설계의뢰, 수납에 다시 적지 않게 둔다(20차). 원본을 닫을 때, 사무실로 나갈 때,
   함께 보기를 켤 때는 화면에 펼쳐 둔 번호만 다시 가린다(rest). 퇴근, 새로고침, 처음부터, 고객 빼기, 번호 지우기에서는 지운다(clear, del) */
const VT=H.vault={},dg=x=>String(x??'').replace(/\D/g,''),mask=r=>r.slice(0,6)+'-'+r[6]+'******';
/* 주민번호 한 곳에서 읽기: 번호 앞자리와 뒷자리 첫 숫자로 생년월일과 성별을 안다(가린 번호도 된다). 숫자가 아닌 글자는 지우지 않고 알린다 */
const rrInfo=r=>{const m=/^(\d\d)(\d\d)(\d\d)-?([1-8])/.exec(r||'');if(!m)return null;const b=(m[4]%4===3||m[4]%4===0?'20':'19')+m[1]+'-'+m[2]+'-'+m[3],t=new Date(b+'T00:00:00Z');return !isNaN(t)&&t.toISOString().slice(0,10)===b&&b<=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'})?{birth:b,sex:m[4]%2?'남':'여'}:null};
const rrRead=v=>{const s=String(v??'').normalize('NFKC').replace(/[‐‑‒–—―−]/g,'-').trim(),d=dg(s),E=err=>({d:'',err});if(!s)return {d:''};if(/[^\d\s-]/.test(s))return E('주민번호에는 숫자만 적어 주세요.');if(d.length!==13)return {...E(`주민번호는 열세 자리입니다. 지금 ${d.length}자리입니다.`),len:d.length};const info=rrInfo(d);return info?{d,info}:E('없는 날짜이거나 뒷자리 첫 숫자가 맞지 않습니다. 번호를 확인해 주세요.')};
/* 고객 정보와 어긋나는지. 비어 있는 칸은 어긋난 것이 아니다 */
const rrDiff=(x,i)=>!!i&&!!(x.birth&&x.birth!==i.birth||x.sex&&x.sex!==i.sex);
const rrnOK=v=>!!rrRead(v).d,box=k=>VT[idOf(k)]??={};
const full={rrn:k=>VT[idOf(k)]?.rrn||'',setRrn(k,v,al){const p=rrRead(v),x=G(k);if(!p.d||!al&&rrDiff(x,p.info))return 0;box(k).rrn=p.d;x.rr=mask(p.d);x.birth=p.info.birth;x.sex=p.info.sex;return 1},read:rrRead,info:rrInfo,why(k,v){const p=rrRead(v);return p.err||(!p.d?'주민번호 열세 자리를 적어 주세요.':rrDiff(G(k),p.info)?'고객님 기본정보의 생년월일이나 성별과 다른 번호입니다. 번호를 확인하시고, 번호가 맞으면 기본정보를 고쳐 주세요.':'')},pay:(k,p)=>VT[idOf(k)]?.pay?.[PID(p)]||'',setPay(k,p,v){(box(k).pay??={})[PID(p)]=dg(v)},del(k,p){const o=VT[idOf(k)];if(!o)return;if(p)delete o.pay?.[PID(p)];else window.IELINK?o.rrn=null:delete o.rrn;try{W?.ieDropNo?.(idOf(k))}catch{}},gone(k){const i=idOf(k);delete VT[i];try{W?.ieDropNo?.(i)}catch{}},ok:rrnOK,mask,any:()=>Object.values(VT).some(o=>o.rrn||Object.keys(o.pay||{}).length),
 rest(){document.querySelectorAll('#sheet [data-nofull]').forEach(e=>{if(e.value){e.value='';e.dispatchEvent(new Event('input',{bubbles:true}))}});try{W?.ieForget?.()}catch{}},clear(){for(const k in VT)delete VT[k];try{W?.ieDropNo?.()}catch{}full.rest()}};
/* 저장을 켠 판: 서버에 저장된 전체 번호를 보관함에 놓는다. 화면에는 계속 가려 보이고, 보기를 누르실 때만 펼친다 */
const vault=v=>{for(const k in VT)delete VT[k];Object.assign(VT,v)};
addEventListener('pagehide',()=>full.clear());
/* 지금 보고 있는 고객: 원본의 고객 상세가 열려 있으면 그 고객, 아니면 데리고 들어온 고객 */
const who=()=>{const w=W,d=w&&w.document.getElementById('pg-detail');return d?.classList.contains('on')&&w._vid&&B.kOf(w._vid)||from};
/* 원본 화면에 저장하지 않은 입력이 있는지는 원본이 스스로 세는 것을 그대로 쓰고, 작성 중인 청구서를 더한다 */
const dirty=()=>{try{return !!W&&(W.wdlv_dirty?.()||W.ieClaimBusy?.())}catch{return false}};
/* 퇴근할 때 업무 화면에 적던 것을 저장한다. 저장할 수 없으면 까닭을 돌려준다 */
const save=async()=>{const w=W;try{if(w?.ieClaimBusy?.())return '작성 중인 청구서는 청구 화면에서 마치셔야 저장됩니다';if(w?.ieWork?.dirty()){const m=await w.ieWork.save();if(m)return m}return dirty()?'그 화면에서 저장해 주세요':''}catch{return '저장하지 못했습니다'}};
/* 읽기 연결판: 서버에서 읽은 줄을 원본 저장소에 그대로 놓고 이음온으로 옮긴다. 줄은 오래된 것부터 놓아 새 기록이 위에 온다 */
const tagx=v=>typeof v==='string'?v.replace(/</g,'‹').replace(/>/g,'›'):Array.isArray(v)?v.map(tagx):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,tagx(x)])):v,rd=NOFULL.reader('db');
const seed=R=>{reset();const d=r=>String(r.date||r.data?.date||r.created_at||'').slice(0,10)+'|'+(r.created_at||r.data?.created||'');for(const t in R){const a=t==='wd_partners_communications'||t==='wd_partners_claim_records'?[...R[t]].sort((x,y)=>d(x).localeCompare(d(y))):R[t];db[t]=a.map(r=>view1(r,t))}B.live();B.take();H.dirty=0};
/* 나중에 읽은 자료를 끼워 넣는다. one: 고객 한 분의 자료면 그 고객 번호. 그 고객의 줄만 새것으로 바꾸고 나머지는 건드리지 않는다 */
const put=(R,one)=>{const id=(t,r)=>t==='wd_partners_quickmemo'?'m':r.id;for(const t in R){const a=db[t]??=[],m=new Map(R[t].map(r=>{rd(r);return [String(id(t,r)),view1(r,t)]})),mine=r=>one===undefined||String(t==='wd_partners_customers'?r.id:r.customer_id)===String(one);
 db[t]=a.flatMap(r=>{if(!mine(r))return [r];const k=String(id(t,r)),v=m.get(k);m.delete(k);return v?[v]:[]}).concat([...m.values()])}B.take();H.dirty=0};
/* 저장을 켠 판: 저장한 뒤 서버에서 다시 읽은 줄 하나를 놓는다 */
/* 보험사 전산 계정의 코드와 비밀번호는 번호표처럼 생겨도 가리지 않는다. 가리면 로그인에 쓸 수 없다 */const view1=(r,t)=>{rd(r);return t==='wd_partners_hub_system_accounts'?JSON.parse(JSON.stringify(r)):tagx(NOFULL.deep(r))},row=(t,r)=>{const K=window.IELINK.save.kid,k=K(t,r),a=db[t]??=[],i=a.findIndex(x=>K(t,x)===k),v=view1(r,t);if(i<0)a.push(v);else a[i]=v;B.take1(t,r.id);H.dirty=0;return v};
const again=()=>{const w=W;if(w)setTimeout(()=>{if(w!==W)return;Promise.resolve(w.loadCustomersFromSupa()).then(()=>w._vid&&w.loadCommsFromSupa(w._vid)).catch(()=>{})},400)};
H.same=()=>B.same();H.plain=t=>B.plain(t);H.recIn=c=>B.recIn(c);H.idOf=k=>idOf(k);H.kOf=i=>B.kOf(i);
return {seed,put,row,view1,again,diff:()=>B.diff(),vault,cut:l=>{const K=window.IELINK.save.kid,s=new Set(l.map(([t,r])=>K(t,r)));for(const t of new Set(l.map(x=>x[0])))db[t]=(db[t]||[]).filter(r=>!s.has(K(t,r)));const T1=Object.fromEntries(Object.entries(B.TB).map(([a,b])=>[b,a]));B.cut(new Set(l.filter(([t])=>T1[t]).map(([t,r])=>T1[t]+'|'+r.id)));H.dirty=0},reqs:()=>B.takeReq(),ack:(j,r)=>B.ack(j,r),note:()=>B.note(),EN,dirty,save,current:()=>cur,lastAt:()=>(W?.__ieAt||'home')+(from&&C[from]?'.'+from:''),reset,drop,fresh,who,full,X:{eng:open,engx:close},give,take,db,id:idOf,W:()=>W}};
