/* 온이 길 안내: 방, 이음온 도구, 설계사허브 원본 화면을 이름과 평소 말로 찾아 바로 연다. 밖으로 보내지 않고 이 목록 안에서만 찾는다.
   한 줄: [이름, 어디에 있나, 행동, 설명, 평소에 부르는 말, 표시]. 원본 행동은 '화면/안쪽 단추'이고, 별표(*)가 붙으면 고객님을 먼저 고른다. */
const FIND=({$,esc,C,S,X,ROOMS,EL,EN,CAR,COS,sheet,who,close,legacy,recent,hit})=>{
const O='설계사허브 원본',I='이음온';
/* 원본 화면을 평소에 부르는 말. 이름과 설명은 EN에서 그대로 가져온다 */
const ALIAS={home:'오늘할일 할일 일정 약속 달력 홈 출근 마감',brief:'브리핑 지난기록 지난하루',diary:'업무일지 일지 일기 보험메모 메모장',sales:'영업계획 영업관리 목표 가망고객',result:'실적 계약실적 체결 매출',nb:'수첩 남색수첩',pay:'수납 미납 연체 카드납 자동이체실패 납입확인',cust:'고객관리 고객목록 고객정보 고객명단 고객찾기 업무기록',consult:'상담진행 상담단계 동의서명 상담결과서 결과서 진행판',direct:'방향점검 방향 방향정리 함께정리 고객과함께',quick:'방향점검 빠른점검 치료이력',anal:'보장분석 보분 보장이부족 얼마나보장 보장분석 보험분석 증권분석 보분 담보분석',design:'설계의뢰 의뢰서 설계요청 설계부탁 설계매니저요청',progress:'설계현황 의뢰현황 진행현황',contract:'신계약 청약 증권전달',after:'계약후 계약후 유지관리 변경접수 부활 해지',claim:'보험금청구 청구센터 청구목록 청구 보험금',claimnew:'새청구 청구서 청구서작성 청구서식 청구하기',cguide:'청구서류 필요서류 필요한서류 무슨서류 어떤서류 청구서류 필요서류 무슨서류 서류안내',auto:'자동차만기 자동차갱신 자동차보험 자동차 자동차보험 자동차만기 갱신',cdoc:'고객자료 안내자료 14단계 자료만들기',maker:'제작실 자료제작',docs:'서류안내 가입후서류 증권안내',card:'명함 전자명함 브랜드 프로필 유튜브 블로그 홈페이지',copy:'문구 카톡문구 카톡 문자 인사말 보낼글',skill:'교안 양식 프롬프트 스킬 규정 AI스킬',news:'소식지 상품소식 월별소식',deal:'시책 시책자료 이달시책',manual:'매뉴얼 메뉴얼 업무매뉴얼 사용법',flow:'질병 치료흐름 병 수술 치료 상담북',codes:'전산 보험사전산 접속계정 아이디 원수사전산 사번',mgrs:'매니저 매니저연락처 지점장 담당자 대직 연락처 전화번호',links:'공식링크 링크 협회 금융위원회 금융감독원 금감원',tools:'업무도구 바로가기 내도구',my:'마이페이지 내정보 계정',sara:'오늘볼일 업무실장 볼일모아보기',staff:'스탭지원 총무요청 요청서',intro:'사무실소개 소개'};
/* 원본 화면 안쪽 메뉴: [이름, 화면/단추, 설명, 부르는 말] */
const IN=[
 ['가입보험','*cust/가입보험','고객님별 보험 목록과 등록','가입보험 보험등록 증권등록 보험추가 기존보험 가입내역'],['고객소통','*cust/고객소통','통화, 카톡, 만남 기록','소통 소통기록 상담기록 통화기록 지난상담'],['청구현황','*cust/청구현황','고객님별 청구 진행','청구현황 청구진행 청구내역'],['고객자료실','*cust/고객자료실','고객님 서류와 파일','고객자료실 고객서류 첨부파일 파일올리기 증권파일'],['계좌·카드','*cust/계좌·카드','은행과 카드사, 가린 번호','계좌 카드 계좌번호 카드번호 은행'],
 ['리모델링','anal/remodel','보험마다 그대로, 줄이기, 바꾸기를 고르고 돈과 보장 견주기','리모델링 보험리모델링 보험정리 갈아타기'],['증권·분석자료 등록','anal/load','보장분석 PDF(KB 등), 증권 사진, 직접 적기로 가입보험 넣기','증권등록 증권올리기 분석자료 PDF불러오기 증권불러오기'],['보장 직접 입력','anal/entry','무엇을 얼마나 받는지 눌러서 적기','직접입력 담보입력 보장입력'],['보장 현황','anal/status','필요한 만큼과 견주어 없는 것과 모자란 것 보기','보장현황 담보현황 보장금액 부족한보장'],['고객과 함께 보기','anal/sum','한 장에 이야기 하나씩 넘겨 보며 상담','고객과함께보기 고객화면 요약'],['종합 의견','anal/opinion','고객님께 드리는 한마디를 책 맨 앞에','종합의견 분석의견 의견'],['분석 리포트','anal/report','상담에서 함께 본 것을 표지까지 갖춘 한 권으로','상담한권 상담책 리포트 분석리포트 분석지 보고서 출력'],['노후·연금','anal/pension','매달 들어올 돈과 비는 때를 그림으로','연금 노후 연금계산 노후준비'],['알릴 의무 확인','anal/med','묻는 기간과 살펴볼 진료 기록','알릴의무 고지의무 고지 고지사항 병력'],['그림으로 쉽게 설명','anal/guide','뇌, 심장, 암 병원비, 오래 돌봄을 그림으로','그림설명 뇌 심장 산정특례 장기요양 설명자료 상담자료'],['보험 계산 도구','anal/tools','보험나이, 실손, 기한, 수익률을 한 창에서','계산기 계산도구 보험계산'],['수익률 계산','anal/yield','찾으면 얼마인지, 낸 돈만큼 되는 때','수익률 환급률 해지환급금 이율'],['보장 기준 설정','anal/rec','보장 현황이 쓰는 기간과 금액','보장기준 권장금액 기준설정'],['청구 서류 찾기','anal/claimDocs','무엇을 챙길지 청구하는 일마다','청구서류 서류찾기'],
 ['수신함·회신','design/수신함 · 회신','설계의뢰서 안에서 매니저님 회신 보기','회신 수신함 매니저회신 답장 설계회신'],['의뢰 도구','design/의뢰 도구','설계의뢰서 안의 도구 모음','의뢰도구'],['월별 의뢰 이력','design/월별 의뢰 이력','지난 설계의뢰 찾기','의뢰이력 지난의뢰 의뢰기록'],
 ['실손 계산기','claim/실손 계산기','청구 센터 안의 실손 계산','실비계산기 실손계산기 실비 실손 계산기'],['다이렉트 견적 비교','auto/다이렉트 견적 비교','자동차보험 보험사별 견적 화면','다이렉트 자동차견적 견적비교 견적'],
 ['할 일 추가','home/+ 할 일 추가','오늘 화면에 할 일 적기','할일추가 할일적기 일정추가 약속추가'],['보험메모','diary/보험메모','업무일지 옆 보험메모','보험메모 메모 메모장'],['예전 보험메모','diary/기존 보험메모','전에 적어 두신 메모','기존메모 예전메모 옛메모'],
 ['점검 결과 만들기','maker/점검 결과 만들기','제작실에서 점검 결과 만들기','점검결과'],['관리 안내서 만들기','maker/관리 안내서 만들기','제작실에서 관리 안내서 만들기','관리안내서 안내서'],['보험관리 책자 만들기','maker/보험관리 책자 만들기','제작실에서 책자 만들기','책자 보험관리책자 소책자'],
 ['상담 주제와 계산기','tools/상담·업무도구','아홉 가지 상담 주제, 웹팩스, 바로가기','팩스 웹팩스 상담주제'],['내보험다보여와 공식 주소','links','내보험다보여, 페이인포, 심평원, 내보험찾아줌','내보험다보여 다보여 페이인포 심평원 숨은보험 내보험찾아줌 보험협회']];
/* 이음온에서 바로 쓰는 화면. 원본과 이름이 같으면 설명에 다른 점을 적는다 */
const IE=[
 ['알릴 의무 확인','cust','hgi','일반, 유병자, 건강체 질문과 기간','알릴의무 고지의무 고지 고지사항'],['통화 글 넣기','cust','htx','플라우드, 클로바노트 글을 고객 기록에 남기기','플라우드 플라우도 클로바노트 클로버노트 녹취 통화녹음 상담내용정리 하이패스 상담하이패스 전사 녹음 상담정리'],['신계약 진행판','cust','hnc','청약부터 전달까지 확인표','신계약 청약순서 모니터링'],['보장관리 안내서','cust','hgd','고객님께 드리는 안내서','안내서 보장관리'],['고객 추가','cust','cuadd','가상 고객 새로 넣기','고객추가 고객등록 새고객 신규고객'],['보장 찾기','cust','cuif','상품명, 보험사, 보장으로 찾기','보장찾기 담보찾기 상품찾기'],
 ['실손 계산기','lib','hcalc','1세대부터 5세대까지, 통원과 입원','실비계산 실손계산 계산기 실비 실손 실손보험금 실비보험금 실손 예상 보험금'],['보험 계산 도구','lib','hcl','보험나이, 세대, 수익률, 기한','계산기 계산도구'],['기한 계산','lib','hdt','청구, 철회, 상속 마지막 날','기한 며칠까지 철회 청약철회 마지막날'],['보험료 비교','ins','hcm:fee','견적을 적으면 낮은 순서로','보험료비교 가격비교'],['보험나이','lib','hag','나이가 바뀌는 날까지','보험나이 상령일 나이계산'],['실손 세대 찾기','lib','hsg','가입한 날로 찾기','몇세대 세대찾기 실손세대'],['실손 세대별 차이','lib','hsd','1세대부터 5세대까지','세대차이 세대별 4세대 5세대'],['수익률 계산','lib','hyl','해지 시점별로 간단히','수익률 환급률'],['질병코드 찾기','lib','hkc','진단서의 알파벳과 숫자','질병코드 KCD 진단코드 상병코드'],['보장 기준 설정','cust','hrc','쉬는 기간과 간병 기간의 처음 값','보장기준 권장금액'],['계약 변경','cust','hsb','대리인, 수익자, 해지','계약변경 수익자변경 계약자변경 대리청구 대리인'],['보험료 납입','cust','htop:8','카드와 자동이체 안내','카드결제 자동이체 보험료납입'],['자주 하는 상담','cust','htop','무엇부터 여쭐지 막막할 때','자주하는상담 상담주제'],
 ['보험사 연락처와 전산','ins','hcars','전산 주소와 고객센터','전산 고객센터 콜센터 전화번호 보험사번호 원수사'],['설계 요청하기','ins','askins','매니저님께 보낼 요청 적기','설계요청 설계의뢰 매니저요청'],['보낸 의뢰와 회신','ins','mvrq','고객별, 보험사별로 보기','보낸의뢰 회신'],['보낸 요청과 회신','mega','mvmg','메가에 요청한 일','보낸요청 메가요청 총무요청 배서'],['대화방','mega','mvtalk','총무님, 대표님과 나눈 이야기','대화방 채팅 대화'],
 ['업무 문구','lib','hphr','상황별 짧은 글','문구 카톡 카톡문구 보낼글'],['업무 매뉴얼','lib','hmb','20항목 간단히','매뉴얼 메뉴얼 업무순서'],['보험사별 업무 안내','ins','crg','청구, 고객센터, 약관을 검수된 것만','보험사안내 업무안내 보험사업무'],['공식 링크와 내 바로가기','lib','hlk','내보험다보여, 실손24 같은 주소','링크 바로가기 다보여 실손24 페이인포 팩스 전자서명 메가전자서명 영업지원 메가영업지원 노트북LM 구글드라이브 보케어'],['약관·인수기준 찾기','lib','mvyk','삼성, 메리츠, KB 약관 쪽수','약관 인수기준 약관찾기 심사기준 인수'],
 ['나가기 전 확인','boss','mvtrip','고객님 만나기 전 준비물','나가기전 방문준비 준비물 외근'],['메모','boss','memo','지점장실 메모','메모 스티커노트']];
const SHUT=[[/나만의?공간/,'나만의 공간은 원본에서도 막아 두신 화면입니다. 여실지는 대표님께서 정하시면 됩니다.'],[/관리자(화면|페이지|메뉴)|대표전용/,'대표 전용 관리는 원본에서도 막아 두신 화면입니다. 여실지는 대표님께서 정하시면 됩니다.'],[/고객시트|시트만들기/,'기존 고객 시트 만들기는 이음온에서 빼기로 하신 기능입니다.'],[/캐릭터고르기/,'결과서 캐릭터 고르기는 이음온에서 빼기로 하신 기능입니다.']];
const rmOf=k=>Object.keys(EL).find(r=>EL[r].includes(k))||'boss';
const flat=s=>String(s).replace(/[\s·.,?!~()"'“”‘’:/&+-]/g,'').toUpperCase();
const R=[...Object.keys(EN).map(k=>({n:EN[k][0],r:rmOf(k),e:k+(k==='nb'?'*':''),d:EN[k][3],s:ALIAS[k]||'',t:O})),
 ...IN.map(([n,e,d,s])=>({n,r:rmOf(e.replace('*','').split('/')[0]),e:e[0]==='*'?e.slice(1).replace('/','*/'):e,d,s,t:O,sub:1})),
 ...IE.map(([n,r,a,d,s])=>({n,r,a,d,s,t:I})),
 ...Object.keys(ROOMS).map(r=>({n:ROOMS[r].n,r,a:'room:'+r,d:ROOMS[r].w,s:{boss:'지점장실 지점장방 내방',cust:'상담실 고객상담실',ins:'협업실 보험사협업실',mega:'메가 대전팀 총무님방',lib:'자료실 책장 보험자료센터 도서관'}[r],t:'방'}))];
for(const x of R){x.k=[...new Set([flat(x.n),...x.s.split(' ').map(flat)])].filter(k=>k.length>1);x.i=R.indexOf(x)}
/* 30차: 업무별 진입을 하나로 묶되 원래의 동작과 저장 경로는 그대로 보존한다. */
const GROUPS=[
 ['today','오늘 업무·할 일','boss',['e:home','e:first','e:sara','e:home/+ 할 일 추가']],
 ['memo','메모','boss',['e:diary/보험메모','a:memo','e:diary/기존 보험메모']],
 ['profile','내 정보·브랜드','boss',['e:card','e:my']],
 ['direction','보험 방향 점검','cust',['e:direct','e:quick']],
 ['disclosure','알릴 의무 확인','cust',['e:anal/med','a:hgi']],
 ['contract','신계약 진행판','cust',['e:contract','a:hnc']],
 ['criteria','보장 기준 설정','cust',['e:anal/rec','a:hrc']],
 ['design','설계 의뢰·회신','ins',['e:design','a:askins','e:progress','a:mvrq','e:design/수신함 · 회신','e:design/의뢰 도구','e:design/월별 의뢰 이력']],
 ['carrier','보험사 정보·전산','ins',['e:mgrs','e:codes','a:hcars']],
 ['staff','메가 업무 요청·회신','mega',['a:mvmg','e:staff']],
 ['news','월별 소식·시책','lib',['e:news','e:deal']],
 ['phrase','업무 문구','lib',['e:copy','a:hphr']],
 ['calc','보험 계산 도구','lib',['e:anal/tools','a:hcl','a:hag','a:hsg','a:hsd','a:hdt','a:hkc']],
 ['yield','수익률 계산','lib',['e:anal/yield','a:hyl']],
 ['medical','실손 계산기','lib',['a:hcalc']],
 ['official','공식 링크·업무도구','lib',['e:links','e:tools','e:tools/상담·업무도구','a:hlk']],
 ['manual','업무 매뉴얼·치료 흐름','lib',['e:manual','a:hmb','e:flow']],
 ['materials','고객 자료 만들기','lib',['e:maker','e:cdoc','e:maker/점검 결과 만들기','e:maker/관리 안내서 만들기','e:maker/보험관리 책자 만들기','a:hgd']]
];
/* 겹친 화면 정리 표시. 표시만 하고 여는 길과 자료는 그대로 둔다. K 남길 화면, M 합칠 것, H 숨길 것, D 삭제 후보. 글은 겹치는 점과 여기에만 있는 것 */
const TAGS={K:'남길 화면',M:'합칠 것',H:'숨길 것',D:'삭제 후보'};
const MARK={
 'e:home':['K','약속, 일정, 할 일을 한 화면에서 보고 저장합니다.'],'e:first':['M','보험나이가 바뀌는 고객을 30일, 60일, 90일로 보는 기능은 여기에만 있습니다.'],'e:sara':['H','숫자는 오늘 업무와 겹칩니다. 인수인계함은 여기에만 있습니다.'],'e:home/+ 할 일 추가':['H','오늘 업무 안에 같은 단추가 있습니다.'],
 'e:diary/보험메모':['K','날짜별로 여러 장 저장하고 업무일지와 나란히 봅니다.'],'a:memo':['M','옆 메모창입니다. 글이 따로 저장되어 옮긴 뒤에 합쳐야 합니다.'],'e:diary/기존 보험메모':['H','같은 메모를 목록 모양으로 보여 줍니다.'],
 'e:card':['K','명함, 내 정보, 바로가기를 한 화면에서 고칩니다.'],'e:my':['D','누르면 위와 같은 화면이 열립니다.'],
 'e:direct':['K','8단계를 고르면 결과 카드가 나옵니다. 고른 내용은 저장되지 않습니다.'],'e:quick':['M','치료 이력 점검은 여기에만 있습니다. 이 화면도 저장되지 않습니다.'],
 'e:anal/med':['K','묻는 기간을 날짜로 보고, 진료 기록 PDF를 질문마다 맞춰 봅니다.'],'a:hgi':['D','누르면 위와 같은 화면이 열립니다.'],
 'e:contract':['K','확인한 단계가 고객님별로 저장됩니다.'],'a:hnc':['D','누르면 위와 같은 화면이 열립니다.'],
 'e:anal/rec':['M','누르면 아래와 같은 화면이 열립니다.'],'a:hrc':['K','보장 현황이 쓰는 기간과 금액의 처음 값입니다.'],
 'e:design':['K','의뢰서 작성, 회신, 이력이 모두 들어 있고 저장됩니다.'],'a:askins':['D','누르면 위와 같은 화면이 열립니다.'],'e:progress':['H','같은 의뢰를 표로 보여 줍니다. 회사와 상태로 거르기는 여기가 편합니다.'],'a:mvrq':['M','며칠째 기다리는지와 다시 여쭤볼 글은 여기에만 있습니다.'],'e:design/수신함 · 회신':['H','설계의뢰서 안의 탭입니다.'],'e:design/의뢰 도구':['H','설계의뢰서 안의 단추입니다.'],'e:design/월별 의뢰 이력':['H','설계의뢰서 맨 위에 있습니다.'],
 'e:codes':['K','전산 계정, 고객센터, 담당자를 보험사별로 함께 봅니다.'],'e:mgrs':['H','같은 등록창이 보험사 전산 계정 안에도 있습니다.'],'a:hcars':['D','전산 주소와 고객센터가 겹칩니다. 번호와 별표를 견준 뒤에 정합니다.'],
 'a:mvmg':['K','메가에 요청하고 회신을 확인합니다.'],'e:staff':['M','직접 처리 14가지 순서는 여기에만 있습니다. 요청은 전송되거나 저장되지 않습니다.'],
 'e:news':['K','월별시책이 바로 옆 탭에 있습니다.'],'e:deal':['H','월별 소식지와 같은 화면의 옆 탭입니다. 자료는 서로 다릅니다.'],
 'e:copy':['K','내 문구를 더하고 고치면 저장됩니다.'],'a:hphr':['M','짧은 글 37개입니다. 없는 글만 옮기면 됩니다.'],
 'a:hcl':['K','보험나이, 실손 세대, 수익률, 기한을 한 창에서 바로 계산합니다.'],'e:anal/tools':['H','누르면 위와 같은 화면이 열립니다.'],'a:hag':['H','보험 계산 도구 안에 있습니다.'],'a:hsg':['H','보험 계산 도구 안에 있습니다.'],'a:hsd':['H','보험 계산 도구 안에 있습니다.'],'a:hdt':['H','보험 계산 도구 안에 있습니다.'],'a:hkc':['M','보험 계산 도구에 아직 없습니다. 그 안으로 옮기면 됩니다.'],
 'e:anal/yield':['K','고객님 보험의 환급금을 그림으로 보고, 예시표를 PDF나 사진으로 넣습니다.'],'a:hyl':['H','손으로 적는 간단한 계산입니다. 보험 계산 도구 안에도 있습니다.'],
 'a:hcalc':['K','1세대부터 5세대까지 통원과 입원을 계산합니다. 청구 센터의 단추도 여기를 엽니다.'],
 'e:links':['K','공식 주소를 모아 보고 더한 주소를 저장합니다.'],'e:links#2':['D','누르면 위와 같은 화면이 열립니다.'],'e:tools':['H','공식 링크와 같은 화면의 옆 탭입니다. 상담 주제 아홉 가지가 있습니다.'],'e:tools/상담·업무도구':['D','내 업무도구와 같은 화면이 열립니다.'],'a:hlk':['M','따로 더해 두신 바로가기가 있을 수 있어 옮긴 뒤에 합칩니다.'],
 'e:manual':['K','업무 순서와 화면 사용법이 모두 들어 있습니다.'],'a:hmb':['H','매뉴얼을 짧게 줄인 글입니다.'],'e:flow':['D','화법 책장의 담보별 칸이 열립니다.'],
 'e:maker':['K','점검 결과, 관리 안내서, 책자, 서류 안내를 여기에서 고릅니다.'],'e:cdoc':['H','제작실의 책자 만들기와 같은 14단계입니다. 적은 내용은 저장되지 않습니다.'],'e:maker/점검 결과 만들기':['H','제작실 안의 단추입니다.'],'e:maker/관리 안내서 만들기':['H','제작실 안의 단추입니다.'],'e:maker/보험관리 책자 만들기':['H','제작실 안의 단추입니다.'],'a:hgd':['M','한 장짜리 안내서는 여기에만 있습니다.']};
const routeKey=x=>x.e?'e:'+x.e:'a:'+x.a, byMember=new Map, G=GROUPS.map(([id,n,r,keys])=>{
 const members=keys.flatMap(key=>R.filter(x=>routeKey(x)===key));
 if(!members.length)throw Error('업무 메뉴가 비어 있습니다: '+id);
 const seen={},marks=new Map(members.map(x=>{const k=routeKey(x),c=seen[k]=(seen[k]||0)+1,m=MARK[c>1?k+'#'+c:k];if(!m)throw Error('정리 표시가 없습니다: '+x.n);return [x.i,m]})),keep=members.filter(x=>marks.get(x.i)[0]==='K');
 if(keep.length!==1)throw Error('남길 화면은 하나여야 합니다: '+id);
 const g={id,n,r,t:'업무 메뉴',d:`${keep[0].n}${members.length>1?` (겹친 화면 ${members.length-1}개)`:''}`,members,marks,keep:keep[0],k:[...new Set([flat(n),...members.flatMap(x=>x.k)])]};
 for(const x of members){if(byMember.has(x.i))throw Error('업무 메뉴 중복: '+x.n);byMember.set(x.i,g)}return g;
});
const catalogRoom=x=>['pass','hist','bulk','payc'].includes(x.e)?'cust':x.r;
const archived=x=>x.e==='intro';
const catalog=R.filter(x=>!byMember.has(x.i)).map(x=>({...x,r:catalogRoom(x)})).concat(G);
const keyOf=x=>x.id?'g:'+x.id:Number.isInteger(x.i)?'r:'+x.i:'a:'+x.a;
const grouped=rows=>{const seen=new Set;return rows.map(x=>{const g=byMember.get(x.i);return g?{...g,p:x.p}:({...x,r:catalogRoom(x)})}).filter(x=>{const k=keyOf(x);if(seen.has(k))return false;seen.add(k);return true})};
/* 길을 묻는 말끝과 군말을 떼어 낸다 */
const GO=/(어디(에|서)?(있어|있나|있지|있니|있는지|있|야|예요|에요|이야|죠|지|가야|로가|서해|서하|서봐|서보|서열|서찾)|어딨|어딧|어디$|어디야|열어|찾아|보여줘|보여주|가줘|가자|이동|들어가|켜줘|띄워|바로가|메뉴|화면|버튼|단추|하고싶|하려면|하려고|어떻게들어|어떻게가)/;
const TAIL=/(은|는|이|가|을|를|의|에서|에|으로|로|도|좀|요|하는데|하는곳|하는거|하는것|하는|하기|할래|하고싶어|하고싶은데|하려면|하려고|해줘|해야돼|해야되|해야하는데|보는곳|보기|쓰는곳|있는곳|곳)+$/;
const KEYS=()=>new Set(R.flatMap(x=>x.k));let KS=null;
const strip=f=>{KS??=KEYS();let s=f.replace(/^(온이야|온이|저기|그|혹시|나온아)/,'');s=s.replace(/(어디|어딨|어딧|열어|찾아|보여줘|보여주|가줘|가자|이동|들어가|켜줘|띄워|바로가줘).*$/,'')||s;s=s.replace(/(메뉴|화면|페이지|버튼|단추|탭|창)(은|는|이|가|을|를|으로|에)?$/,'');if(KS.has(s))return s;let u=s;while(/(은|는|이|가|을|를|의|에|로|도|좀|요)$/.test(u)&&u.length>2){u=u.slice(0,-1);if(KS.has(u))return u}const t=s.replace(TAIL,'');return t.length>1?t:s};
/* 오타: 자모로 풀어 두 글자씩 견준다 */
const jm=s=>{const j=s.normalize('NFD'),o=[];for(let i=0;i<j.length-1;i++)o.push(j.slice(i,i+2));return o},near=(a,b)=>{const x=jm(a),y=jm(b).slice(),n=x.length+y.length;let c=0;for(const g of x){const i=y.indexOf(g);if(i>=0){y.splice(i,1);c++}}return n?2*c/n:0};
const alias=c=>[c[0],c[0].replace(/(손해보험|연금보험)$/,'손보'),c[0].replace(/(화재|손해보험|생명|해상)$/,'')].map(flat).filter(x=>x.length>1);
/* 결과: nav=길을 물었는가, rows=바로 열 곳, note=막힌 기능 안내, near=비슷한 이름 */
const find=q=>{const f0=flat(q);let f=f0,c=null;for(const id of Object.keys(C)){const n=flat(C[id].n);if(n.length>1&&f.startsWith(n)){c=id;f=f.slice(n.length).replace(/^(고객)?님?(의|은|는|이|가|을|를|에게|한테)?/,'');break}}
 const nav=GO.test(f0),core=strip(f),note=SHUT.find(x=>x[0].test(f0))?.[1]||'';
 const car=[];CAR.forEach((x,i)=>{const full=alias(x).slice(0,2).some(a=>f.includes(a)),short=alias(x)[2]&&f.startsWith(alias(x)[2]);if(full||short&&/전산|고객센터|콜센터|전화|번호|매니저|지점장|담당|청구|홈페이지/.test(f))car.push([x,i,full])});
 const cars=(car.some(x=>x[2])?car.filter(x=>x[2]):car).slice(0,3).flatMap(([x,i])=>{const m=(COS[x[1]]||[]).includes(x[0])&&/매니저|지점장|담당|대직|설계/.test(f)?[{n:x[0]+' 매니저님 책',r:'ins',a:'nb:'+x[0],d:'연락처, 설계 요청, 회신',t:I,p:99}]:[];return [...m,{n:x[0]+' 연락처와 전산',r:'ins',a:'hcar:'+i,d:x[3]?`고객센터 ${x[3]}`:'고객센터 번호는 아직 확인 전입니다.',t:I,p:98}]});
 let rows=[];if(core.length>1)for(const x of R){let p=0;for(const k of x.k){if(k===core)p=Math.max(p,40+(k===flat(x.n)?6:0));else if(core.includes(k)&&(k.length>2||nav||core.startsWith(k)))p=Math.max(p,8+k.length*4);else if(core.length>1&&k.includes(core))p=Math.max(p,k===flat(x.n)?22:18)}if(p){if(x.t===O&&!x.sub)p+=3;if(x.t===O&&x.sub)p+=1;if(x.t==='방')p-=2;rows.push({...x,p})}}
 if(cars.length)rows=rows.filter(x=>!/전산|고객센터|전화|매니저|연락처/.test(x.n));
 rows.sort((a,b)=>b.p-a.p);const top=rows[0]?.p||0;rows=rows.filter(x=>x.p>=Math.max(16,top-16));
 const ask=/(뭐|무엇|무슨뜻|왜|언제|얼마|나요|인가요|되나|될까|까요|란|이야\?)/.test(f0),cover=Math.max(0,...rows.flatMap(x=>x.k.filter(k=>core.includes(k)).map(k=>k.length)))/(core.length||1);
 const exact=top>=40||!!cars.length&&f.length<14||!ask&&!!rows.length&&(cover>=.6||/(계산|계산기|찾기|등록|추가|관리|현황|작성|만들기|비교|점검|하기)$/.test(core));
 let nr=[];if(!rows.length&&!cars.length&&core.length>1)nr=R.map(x=>({...x,p:Math.max(...x.k.map(k=>near(core,k)))})).filter(x=>x.p>=(nav?.5:.72)).sort((a,b)=>b.p-a.p).slice(0,4);
 /* 묶음 이름도 직접 검색할 수 있고, 기존 이름·별칭은 그대로 검색된다. */
 const groupHits=G.filter(g=>flat(g.n)===core).map(g=>({...g,p:60}));
 const found=grouped(rows);
 for(const g of groupHits){const j=found.findIndex(x=>x.id===g.id);if(j>=0)found.splice(j,1);found.unshift(g)}
 return {nav:nav||exact||!!groupHits.length,core,c,note,rows:[...cars,...found].slice(0,nav||exact||groupHits.length?6:3),near:grouped(nr)}};
const cid=c=>c||(who()&&C[who()]?who():null);
/* 고객님 자리에서 물으셨거나 이름을 함께 적으셨으면 그 고객님으로 연다 */
const act=(x,c)=>{const id=cid(c);if(x.e){const need=x.e.includes('*'),[k,s]=x.e.replace('*','').split('/');return need&&!id?'opick:'+x.i:`ogo:eng:${k}.${id||''}${s?'.'+s:''}`}return 'ogo:'+(x.a==='hba'&&id?'cuba:'+id:x.a)};
const row=(x,c)=>{const id=cid(c),a=x.id?'opgroup:'+x.id+':'+encodeURIComponent(id||''):act(x,c),f=id&&(x.id||x.e||x.a==='hba')?`${C[id].n}님으로 `:'';return `<button class="tlb nvb" data-a="${esc(a)}"><span class="nvt ${x.t===O?'o':''}">${x.t}</span><span class="nvn"><b>${esc(x.n)}</b><small>${ROOMS[x.r].n}. ${esc(x.d)}</small></span><i>${f}${a.startsWith('opick')?'고객 고르고 열기':'열기'} ›</i></button>`};
const mrow=(x,[k,why],c)=>{const a=act(x,c);return `<button class="tlb nvb gm ${k}" data-a="${esc(a)}"><span class="gt ${k}">${TAGS[k]}</span><span class="nvn"><b>${esc(x.n)}</b><small>${esc(why)}</small></span><i>${a.startsWith('opick')?'고객 고르고 열기':'열기'} ›</i></button>`};
const marked=(g,c)=>['K','M','H','D'].flatMap(k=>g.members.filter(x=>g.marks.get(x.i)[0]===k)).map(x=>mrow(x,g.marks.get(x.i),c)).join('');
const names=()=>Object.keys(C).filter(k=>C[k]?.n);
const run=a=>{const b=document.createElement('button');b.dataset.a=a;document.body.append(b);b.click();b.remove()};
/* 설계사 화면에서는 열 수 없는 업무를 목록에 넣지 않는다 */
const FC=()=>document.body.classList.contains('role-fc'),shutFC=x=>FC()&&(/^(sales|staff)/.test(x.e||'')||/^(eng:sales|eng:staff|privateRoom|room:boss|hq$)/.test(x.a||'')),rname=r=>r==='boss'&&FC()?'내 업무':ROOMS[r].n;
const roomRows=r=>catalog.filter(x=>x.r===r&&!shutFC(x)&&x.t!=='방'&&!archived(x)).sort((a,b)=>Number(!!b.id)-Number(!!a.id));
const archiveRows=catalog.filter(archived);
/* 고객 고르기: 먼저 보실 몇 분만 보이고, 이름이나 첫소리, 끝번호를 치면 나온다. 모두 보기를 누르면 예전처럼 모두 나온다 */
const ask=(h,say,act,foot='')=>{const all=names(),top=(recent?.()||[]).filter(k=>C[k]?.n).slice(0,5);sheet(`<div class="pkw"><h2>${esc(h)}</h2>${say?`<p>${esc(say)}</p>`:''}<input id="pkq" type="search" autocomplete="off" placeholder="이름, 첫소리, 전화 끝번호" aria-label="고객 이름으로 찾기"><div id="pkl" aria-live="polite"></div><div class="ac">${foot}<button data-a="shut">닫기</button></div></div>`);
 const i=$('#pkq'),l=$('#pkl');let full=0;const b=k=>{const same=all.filter(j=>C[j].n===C[k].n).length>1,p=String(C[k].p||'').replace(/\D/g,'').slice(-4);return `<button type="button" data-a="${esc(act(k))}">${esc(C[k].n)}님${same&&p?` <small>끝번호 ${esc(p)}</small>`:''}<i aria-hidden="true">›</i></button>`};
 const draw=()=>{const q=i.value.trim().replace(/\s|님$/g,''),a=q?all.filter(k=>hit(k,q)):full?all:top;l.innerHTML=(q?'':`<h3>${full?`모두 ${all.length}분`:top.length?'먼저 보실 분':'이름을 치시면 나옵니다'}</h3>`)+(a.slice(0,q?12:999).map(b).join('')||(q?'<p>찾는 고객님이 없습니다.</p>':''))+(q&&a.length>12?`<p>${a.length-12}분이 더 계십니다. 한 글자만 더 적어 주세요.</p>`:'')+(q||full||all.length<=top.length?'':`<button type="button" class="pka">모두 보기 ${all.length}명</button>`);const m=l.querySelector('.pka');if(m)m.onclick=()=>{full=1;draw()}};
 i.oninput=draw;i.onkeydown=v=>{if(v.key==='Enter'&&!v.isComposing&&i.value.trim()){v.preventDefault();l.querySelector('[data-a]')?.click()}};draw()};
return {find,row,R,ask,catalog,groups:G,strip,X:{
 ogo(a){if(!a.startsWith('eng:'))close();run(a)},
 opick(i){const x=R[+i],[k,s]=x.e.replace('*','').split('/');return ask(`${x.n}, 어느 고객님인가요?`,x.d,id=>`ogo:eng:${k}.${id}${s?'.'+s:''}`,'<button data-a="hask">온이에게 다시 묻기</button>')},
 /* 겹친 메뉴를 한 번에 훑어보는 자리 */
 odup(){const n=k=>G.reduce((a,g)=>a+[...g.marks.values()].filter(m=>m[0]===k).length,0);sheet(`<div class="nb hb"><div class="nbb"><h2>겹친 메뉴 정리</h2><p class="mt">표시만 해 두었습니다. 지운 것은 없고 모두 눌러서 열 수 있습니다.</p><div class="gsum">${Object.keys(TAGS).map(k=>`<span class="gt ${k}">${TAGS[k]} ${n(k)}</span>`).join('')}</div>${G.map(g=>`<details class="nc"><summary><b>${esc(g.n)}</b><span>${g.members.length}개</span></summary><div>${marked(g,null)}</div></details>`).join('')}<div class="ac"><button data-a="oall">업무 메뉴</button><button data-a="shut">닫기</button></div></div></div>`,'wide')},
 opgroup(arg){const [key,encoded='',mode='']=String(arg||'').split(':');const g=G.find(x=>x.id===key);if(!g)return;
  let c=null;try{const v=decodeURIComponent(encoded);if(v&&C[v])c=v}catch{};c=cid(c);
  const pc=mode==='pc'&&key==='materials',quick=pc?['nb','maker','cdoc','docs'].map(k=>R.find(x=>x.e===k||x.e===k+'*')).filter(Boolean):[];
  sheet(`<div class="nb hb"><div class="nbb"><h2>${pc?'제작·출력':esc(g.n)}</h2><div>${(key==='materials'||key==='design')?'<button class="tlb nvb" data-a="f21:'+esc(c||'')+'"><span class="nvn"><b>고객 맞춤 제안서</b><small>가입보험 · 설계 비교 · 7장 PDF</small></span><i>열기 ›</i></button>':''}${pc?quick.map(x=>row({...x,e:x.e.includes('*')?x.e:x.e+'*'},c)).join(''):mrow(g.keep,g.marks.get(g.keep.i),c)}</div><details class="nc"><summary>기존 화면과 보조 기능 (보존)</summary><div>${['M','H','D'].flatMap(k=>g.members.filter(x=>g.marks.get(x.i)[0]===k&&!quick.some(q=>q.i===x.i))).map(x=>mrow(x,g.marks.get(x.i),c)).join('')}</div></details><div class="ac"><button data-a="oall">업무 메뉴</button><button data-a="shut">닫기</button></div></div></div>`,'wide')},
 oroom(r){if(!ROOMS[r])return;const a=roomRows(r);sheet(`<div class="nb hb"><div class="nbb"><h2>${esc(rname(r))} 업무 메뉴</h2>${a.map(x=>row(x)).join('')}<div class="ac"><button data-a="oall">전체 업무 메뉴</button><button data-a="shut">닫기</button></div></div></div>`,'wide')},
 oall(){sheet(`<div class="nb hb"><div class="nbb"><h2>전체 메뉴</h2><p class="mt">업무별로 모았습니다. 같은 업무의 기존 화면도 여기에서 열 수 있습니다.</p><div class="ac"><button class="go" data-a="hask">온이에게 묻기</button><button data-a="odup">겹친 메뉴 정리 보기</button><button data-a="shut">닫기</button></div>${Object.keys(ROOMS).map(r=>{const a=roomRows(r);return `<details class="nc"><summary><b>${rname(r)}</b><span>${a.length}개</span></summary><div>${a.map(x=>row(x)).join('')}</div></details>`}).join('')}${archiveRows.length?`<details class="nc"><summary>보존 메뉴</summary>${archiveRows.map(x=>row(x)).join('')}</details>`:''}${legacy?legacy():''}</div></div>`,'wide')}
}}};
