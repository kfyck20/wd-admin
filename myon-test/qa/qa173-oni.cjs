// Independent MYON 173 ledger QA: M05-00 + O01..O56 + M15-00/M16-00.
// Source: GitHub kfyck20/wd-admin main 3977b20390b586c6cb28da4e3eb5c18080a24a50.
// Uses the existing test-only request guard; never requests a live account, AI, microphone, DB or external source.
module.exports = async function run(q) {
 const {page:p,open,check,click,log}=q;
 const oni='rooms/oni/oniDesign.html',day='rooms/oni/day.html',library='rooms/oni/library.html',tree='rooms/oni/tree.html',office='rooms/oni/office.html',home='rooms/merge-review/test73.html',lecture=home+'#hq/test/lecture',brand='rooms/brand/';
 const id=n=>'M05-O'+String(n).padStart(2,'0');
 const must=(v,msg)=>{if(!v)throw Error(msg)};
 const visible=async s=>p.locator(s).first().waitFor({state:'visible',timeout:10000});
 const has=async(s,t)=>{await visible(s);const l=p.locator(s).first();must((await l.innerText()).includes(t),'expected TEST text missing: '+t)};
 const named=async(name)=>{await p.getByRole('button',{name,exact:true}).filter({visible:true}).first().click({timeout:8000})};
 const marker='QA173ONI'+Date.now();
 const rows=[];
 let auditReady=false;
 await check('M05-00',async()=>{
   await open('');await click('a[href="'+oni+'"]');await has('#main h1','온이의 집');
   await p.waitForFunction(()=>{let im=document.querySelector('img[data-hero-image]');return im?.complete&&im.naturalWidth>0});
   await click('[data-page="audit"]');await visible('#list details');
   const ls=p.locator('#list details');must(await ls.count()===56,'56 ledger rows absent');
   for(let i=0;i<56;i++){let item=ls.nth(i);const title=await item.locator('summary').innerText();must(title.startsWith(String(i+1).padStart(2,'0')),'ledger number mismatch');rows.push(title.split('\n')[0].slice(0,100));}
   await p.locator('#q').fill('01　마을과 집에서 떠다니는 온이');must(await ls.count()===1,'ledger filter mismatch');
   await p.locator('#q').fill('');must(await ls.count()===56,'ledger reset mismatch');auditReady=true;
   await open(oni);await has('#main h1','온이의 집');await click('a[href="../../village/"]');await p.waitForURL('**/myon-test/village/**');
   return {detail:'통합 진입·개별 주소·온이 이미지·복귀·56개 원장 펼치기/검색 확인. 56개 기능 자체의 PASS는 별도.'};
 });
 const record=(n,status,detail)=>log(id(n),status,{detail:(rows[n-1]?rows[n-1]+' | ':'')+detail});
 const partial=async(n,fn)=>{try{const detail=await fn();record(n,'PARTIAL',detail)}catch(e){record(n,'FAIL','확인 가능한 부분 기능 실패: '+String(e.message).slice(0,220))}};
 const unavailable=(n,detail)=>record(n,auditReady?'UNIMPLEMENTED':'BLOCKED',detail+'; 50차 원장의 문구만으로 실행 완료 인정하지 않음.');
 const blocked=(n,detail)=>record(n,'BLOCKED',detail);
 const openVoice=async()=>{await open(home+'#study/today');await click('#call-oni');await visible('#village-oni[open] #voice-text')};
 const saveVoice=async(text,type)=>{
  await p.locator('#voice-text').fill(text);await click('#voice-add');await visible('#voice-out form');
  const select=p.locator('#voice-out select');const original=await select.inputValue();if(type)await select.selectOption(type);
  must((await p.locator('#voice-out textarea').inputValue())===text,'draft original lost');
  await click('#voice-out form button[type="submit"]');await has('#voice-status','저장');return original;
 };
 const quickMemo=async(text)=>{
   await open(home+'#study/today');await named('빠른 메모');await visible('dialog.study-dialog[open]');
   const d=p.locator('dialog.study-dialog[open]');await d.getByLabel('제목',{exact:true}).fill(text);await d.getByLabel('내용 · 메모',{exact:true}).fill('가상 검수 기록');
   await d.getByRole('button',{name:'저장',exact:true}).click();await d.waitFor({state:'hidden'});
   await open(home+'#study/records');await has('#study-actions',text);
 };
 const librarySearch=async(text)=>{await p.locator('#query input').fill(text);await click('#query button');await has('#results',text)};
 const goGuide=async()=>{
   await open('village/');const b=p.getByRole('button',{name:'공간 찾기',exact:true}).filter({visible:true}).first();
   await b.click({timeout:8000});await visible('#dlg[open]');
 };
 const openOffice=async()=>{await open(office);await visible('#nav')};
 // O01--08: local behavior, not original draggable/AI/voice account functions.
 await partial(1,async()=>{
   await open('village/');const panel=p.locator('#myon06-panel');
   if(!await panel.isVisible())await p.getByRole('button',{name:'동행·시간',exact:true}).filter({visible:true}).first().click();
   await visible('#m06-walk');await click('#m06-walk');
   await p.locator('#m06-reduce').check();await p.locator('#m06-select').selectOption('myhome');
   await click('#m06-go');await has('#m06-status','도착');await click('#m06-enter');await p.waitForURL('**/myon-test/rooms/merge-review/test73.html#door');
   await visible('#call-oni');return '마을 동행 설정→나의 집 도착/입장 및 집 안 온이 확인. 자유 드래그·위치 복원 기능 미확인.';
 });
 await partial(2,async()=>{await open(oni);await click('[data-room="day"]');await visible('#talk');await has('#paper','오늘의 말씀');await p.locator('#talk input').fill('오늘 할 일 보여줘');await click('#talk button');await has('dialog[open]','오늘 집중할 일');return '하루 동행·말씀 표시·텍스트 요청으로 집중할 일 열기 확인. 운영 말씀/대화 원본과의 통합 미연결.'});
 await partial(3,async()=>{
   await open(library);await click('[data-act="note"]');const d=p.locator('#newsource');await visible('#newsource');
   const title=marker+'MEM';await d.locator('[name=title]').fill(title);await d.locator('[name=answer]').fill('가상 출처 요약');
   await d.locator('[name=url]').fill('https://docs.google.com/document/d/QA173_FAKE_SOURCE_NOT_REAL/edit');await d.locator('button').click();
   await open(library);await librarySearch(title);await p.getByRole('button').filter({hasText:title}).filter({visible:true}).first().click();await has('dialog[open]','가상 출처 요약');
   return '가상 제목·요약·링크 등록/재조회/근거 대화상자 확인. AI 대화 기억 및 실제 Drive 원문은 미연결(외부 링크 미클릭).';
 });
 await check(id(4),async()=>{await goGuide();const target=p.locator('#dlg[open] [data-go="oni"]').first();must(await target.isVisible(),'온이 공간 선택 미표시');await target.click();await p.waitForURL('**/rooms/oni/oniDesign.html');await has('#main h1','온이의 집');return {detail:'공간 찾기 버튼→온이의 집 선택→실제 이동 확인.'}});
 blocked(5,'나의 집에 음성 인식 버튼이 있으나 마이크 권한 및 브라우저 제공사 서버 사용 가능. 실제 인식 시험은 승인 범위 밖; 텍스트 입력만 검수.');
 unavailable(6,'온이의 집 현재 메뉴·설정 시안에 변경할 호칭 입력과 저장 기능 없음');
 unavailable(7,'보호영역은 설명 페이지이며 실제 역할 원문·호칭 저장 화면 없음');
 await partial(8,async()=>{await open(oni);await click('[data-room="learning"]');await has('#paper h1','성장의 나무');await click('[data-act="add"]');await visible('#grow');return '학습과 성장→성장의 나무 기록 폼까지 정상 진입. 학습 질문함/답변 처리로 이어지지 않음.'});
 // O09--16: audit table describes 50차 features, not a functioning question/phrase editor.
 unavailable(9,'질문 대기열 등록 폼 없음: 학습과 성장 버튼은 성장의 나무로 이동');
 unavailable(10,'학습 질문 대기열 및 중복 검사 기능 없음');
 unavailable(11,'협업방 학습 질문 검토 모듈 없음; 업무관제실 모의 단계와 별개');
 unavailable(12,'학습 질문에 대한 답변 시험/수정 UI 없음');
 unavailable(13,'질문 답변 승인·반영 UI 없음');
 unavailable(14,'승인한 학습 답변의 대화 재사용 기능 없음');
 unavailable(15,'자유 자연어/별칭 모음 편집·내보내기/불러오기 UI 없음');
 unavailable(16,'등록한 자연어/별칭 데이터와 해석 시험 UI 없음');
 blocked(17,'공통 명령어사전 원본 Drive 링크 확인은 외부 실제 문서 접근 범위 밖. 현재 온이 UI에서 독립 TEST 명령어 편집/동기화 미확인.');
 blocked(18,'회수문·인계문의 실제 Google 문서는 외부 접근 금지. 인계 관련 요약만 기억 도서관에서 찾을 수 있으며 원문 이용은 미검수.');
 unavailable(19,'사옥 책상 메모는 존재하나 전체 프롬프트 원장 검색/서랍 연결 없음');
 unavailable(20,'원장 기록에 별도 온이 일지 진입 미연결. 하루 동행 감사 수첩은 별도 기능');
 unavailable(21,'지정 온이 일지의 저장/재조회 기능 없음. 대체 수첩은 O49에서 별도 검수');
 unavailable(22,'온이 일지에서 노아 인계문 자동 작성/복사하는 UI 없음');
 await partial(23,async()=>{await open(tree);await click('[data-act="add"]');await visible('#grow');const title=marker+'TREE';await p.locator('#grow select[name=group]').selectOption('0');await p.locator('#grow textarea').fill(title);await click('#grow button');await open(tree);await has('#paper',title);return '성장의 나무에서 가상 성장 기록 저장·새로고침 후 재조회. 지정 성장일지 원본 자산서랍 조회는 미연결.'});
 blocked(24,'3AI 협업기록 지정 원본은 외부 Drive 보호영역. 실제 원장 읽기·저장 금지; 사옥 모의 관제는 별개.');
 blocked(25,'자산 지도 지정 원본 외부 링크의 접근·내용 조회 금지, 원본 확인 기능 미검수.');
 unavailable(26,'온이 DNA 5문서 묶음 조회 UI 없음');
 await partial(27,async()=>{await open(library);await p.locator('#query input').fill('기도실');await click('#query button');await visible('#results [data-act^="book:"]');await click('#results [data-act^="book:"]');await visible('dialog[open]');return '기억 도서관 가상 인계 요약 검색·상세 보기. 실제 자료/방 찾기 원문 통합은 미검수.'});
 unavailable(28,'기억 도서관은 등록 제목·요약만 로컬 검색; 개인 편지/책 원문 통합 검색 없음');
 unavailable(29,'대화에서 직전 원본 맥락을 기억하여 자동 복귀하는 기능 없음');
 await partial(30,async()=>{await open(library);await librarySearch(marker+'MEM');await p.getByRole('button').filter({hasText:marker+'MEM'}).filter({visible:true}).first().click();await visible('dialog[open] a[href^="https://docs.google.com/"]');const href=await p.locator('dialog[open] a[href^="https://docs.google.com/"]').first().getAttribute('href');must(href.includes('QA173_FAKE_SOURCE_NOT_REAL'),'wrong reference');return '가상 등록 원본 링크 표시 재조회. 외부 원문으로 이동하지 않았음.'});
 blocked(31,'PLAUD 실제 녹음·만남 원본은 개인 보호영역. 현재 TEST와 연결 없음; 외부 계정 사용 금지.');
 await partial(32,async()=>{await open(office);await visible('#nav');await click('#nav [data-a="talk"]');await has('dialog[open]','회의실');return '회사 모의 TALK 진입. 실제 AI 담당·계정 호출 및 역할 원문 저장 미연결.'});
 blocked(33,'실제 AI 전송은 승인/외부 계정 필요. TEST에서는 호출하지 않음.');
 blocked(34,'실시간 AI 제안/외부 모델 호출 미연결. 실제 AI 사용은 금지 범위.');
 await partial(35,async()=>{await open(day);await p.locator('#talk input').fill('오늘 할 일 알려줘');await click('#talk button');await has('dialog[open]','오늘 집중할 일');return '규칙식 텍스트 문장 처리. 자유 생성형 AI 채팅 및 승인 답변 재사용은 아님.'});
 await partial(36,async()=>{
   await openVoice();await p.locator('#voice-text').fill('내일 오후 세 시 약속 '+marker);await click('#voice-add');await visible('#voice-out form');
   const val=await p.locator('#voice-out select').inputValue();must(val==='event','예상 일정 분류가 아님: '+val);must((await p.locator('#voice-out input[type=time]').inputValue())==='15:00','시간 파싱 오류');await p.locator('#voice-out select').selectOption('note');
   return '문장→일정 분류/시간 파싱/사용자 분류 수정 확인. 기록 업무 원장·AI 분류 통합 미연결.';
 });
 unavailable(37,'보험 전문 요청 및 고객 원문 연결은 TEST 온이에서 구현·확인되지 않음; 운영 보험 DB 접근 금지');
 await check(id(38),async()=>{
   await openVoice();const title=marker+'DRAFT';await saveVoice(title,'note');
   await open(home+'#study/records');await has('#study-actions',title);return {detail:'온이 텍스트 기록 준비→분류 수정→확인 저장→새 주소 재조회(가상 로컬 기록) 확인.'};
 });
 await partial(39,async()=>{
   await openVoice();await saveVoice(marker+'RETURN','note');await visible('#voice-out a[href="#study/records"]');await click('#voice-out a[href="#study/records"]');await p.waitForURL('**#study/records');await has('#study-actions',marker+'RETURN');
   return '로컬 저장 결과→개인 기록 화면 복귀 확인. 운영 원본의 동일 파일/서버 접수증 연결은 없음.';
 });
 await partial(40,async()=>{await open(home+'#hq/director/desk');await named('책상 메모 작성');await visible('dialog.study-dialog[open]');return '책상 메모 초안 입력 폼 진입. 실제 자료 자동 생성·협업 초안 전달 미연결.'});
 unavailable(41,'운영 업무 결과/다음 행동 서버 저장 및 동일 원본 재조회 기능 없음; 가상 업무 기록과 별개');
 unavailable(42,'협업 담당 자동 전달문 생성·복사 연결 없음');
 await check(id(43),async()=>{await quickMemo(marker+'NOTE');return {detail:'나의 오늘 빠른 메모→가상 제목/내용 저장→개인 기록 새 주소 재조회 확인.'}});
 await check(id(44),async()=>{await open(day);for(const [n,t] of [[1,'아침'],[2,'오후'],[3,'저녁']]){await click('[data-act="sun:'+n+'"]');await has('#paper .eyebrow',t)}await click('[data-act="sun:0"]');await visible('#paper .eyebrow');return {detail:'아침/낮/저녁 미리보기와 자동 모드 시간 안내 실제 변경 확인. Google 일정 조회 제외.'}});
 unavailable(45,'일정과 미팅 준비 자동 연결·생성 구현 미확인');
 unavailable(46,'실제 약속 원본 식별자와 미팅 원본 찾기 링크 기능 없음');
 await partial(47,async()=>{await open(home+'#study/meetings');await named('만남 기록 쓰기');await visible('dialog.study-dialog[open]');const title=marker+'MEETING',d=p.locator('dialog.study-dialog[open]');await d.getByLabel('제목',{exact:true}).fill(title);await d.getByLabel('내용 · 메모',{exact:true}).fill('가상 만남 정리');await d.getByRole('button',{name:'저장',exact:true}).click();await open(home+'#study/meetings');await has('#study-actions',title);return '가상 만남 기록 저장·다시 열기. 사람별 기존 만남 원장/실제 약속 연결 없음.'});
 unavailable(48,'오늘 날짜와 기존 만남 원장/회고 연결 자동화 UI 없음');
 await partial(49,async()=>{await open(day);await click('[data-act="reflect"]');await visible('#reflect');const title=marker+'REVIEW';await p.locator('#reflect [name=thanks]').fill(title);await p.locator('#reflect [name=learn]').fill('가상 오늘 배움');await click('[data-act="finish"]');await open(day);await click('[data-act="reflect"]');must((await p.locator('#reflect [name=thanks]').inputValue())===title,'감사 재조회 없음');must((await p.locator('#reflect [name=learn]').inputValue())==='가상 오늘 배움','배움 재조회 없음');return '하루 감사·배움 저장/하루 마치기 및 재조회. 지정 일일 회고 원본 연결은 미구현.'});
 await partial(50,async()=>{await openOffice();await click('#nav [data-a="talk"]');await visible('dialog[open] form[data-f="talk"]');const title=marker+'TALK';await p.locator('dialog form[data-f=talk] textarea').fill(title);await click('dialog form[data-f=talk] button');await openOffice();await click('#nav [data-a="talk"]');await has('dialog[open]',title);return '독립 사옥 모의 TALK 기록 추가/재조회 확인. 실제 직원이나 외부 채팅에 발송하지 않음.'});
 blocked(51,'실제 TALK 새 소식 동기화는 운영 계정 연결 금지; local demo의 대화 기록과 별개.');
 blocked(52,'실제 퇴근보고 원문은 업무센터 운영/직원 자료. 외부/운영 기록으로 접속하지 않음.');
 unavailable(53,'자료 찾기 후 공유 대상을 선택·미리보기·전송하는 UI 없음');
 await partial(54,async()=>{await open(home+'#door/mail');await visible('#house-view');must((await p.locator('#house-view').innerText()).includes('우편함'),'우편함 미표시');return '나의 집 로컬 우편함 직접 화면 진입. 첫 화면 온이의 링크 접수/대화 분류 통합은 미연결.'});
 await partial(55,async()=>{await openOffice();await click('[data-a="profile"]');await visible('dialog[open]');return '독립 사옥 TEST 역할 화면 진입. 실제 직원 권한/협업방과 연결하지 않음.'});
 await partial(56,async()=>{await open(oni);await click('[data-room="office"]');await p.waitForURL('**/myon-test/saok/**');await visible('a[href="../rooms/merge-review/test73.html#hq/test/lecture"]');await click('a[href="../rooms/merge-review/test73.html#hq/test/lecture"]');await has('#wdhq-root h1','강의센터');return '온이→사옥→강의센터 TEST 연결 확인. 각 센터 운영 로그인/외부 AI는 연결하지 않음.'});
 // M15/16: full integrated entry, direct card URL, and working return.
 await check('M15-00',async()=>{
   await open('');await click('a[href="'+lecture+'"]');await has('#wdhq-root h1','강의센터');await visible('#wdhq-root img');
   await open(lecture);await has('#wdhq-root h1','강의센터');await click('a[href="../../saok/"]');await p.waitForURL('**/myon-test/saok/**');await click('a.back-test[href="../"]');await p.waitForURL('**/myon-test/');return {detail:'깨움온 전체 TEST 버튼→강의센터, 직접 주소, 사옥 복귀→테스트실 확인. 운영 강의센터 접속 금지.'};
 });
 await check('M16-00',async()=>{
   const lobby=async()=>{await visible('body');const sample=p.locator('#t16-sample-btn');const out=p.locator('#t16-btn-out');await Promise.race([sample.waitFor({state:'visible',timeout:25000}),out.waitFor({state:'visible',timeout:25000})]);if(await sample.isVisible())await sample.click();
   await out.waitFor({state:'visible',timeout:15000});must(await p.locator('a[href="../../saok/"]:visible').count(),'그려온 TEST 사옥 복귀 단추 없음')};
   await open('');await click('a[href="'+brand+'"]');await lobby();await open(brand);await lobby();
   await click('a[href="../../saok/"]');await p.waitForURL('**/myon-test/saok/**');await click('a.back-test[href="../"]');await p.waitForURL('**/myon-test/');
   return {detail:'그려온 전체 TEST 진입→테스트 계정 모드→개별 주소 재진입→사옥/TEST 복귀. 실제 로그인·외부 DB 미접속.'};
 });
};
