// 알아 둘 것: 서재의 컴퓨터를 누르면 살면서 알아야 하는 제도와 혜택이 주제별로 나온다. 마감이 급한 것 하나가 맨 위, 지난 것은 아래.
// 고칠 때는 아래 CHECKED 와 LIST 만 고친다. 누구에게나 맞는 정보만 적는다(이름, 학교, 학과는 적지 않는다). 공식 안내를 확인한 것만 넣고, 정해지지 않은 것은 그렇게 적는다.
// tab: TOPIC 의 이름 / end: 마감(한국 시각) / when: 마감이 없을 때 보일 말 / soon: 아직 신청 전 / then: 마감이 지난 뒤 보일 말
(()=>{'use strict';const stage=document.querySelector('#stage'),F=window.MyonFamily;if(!stage||!F)return;
const CHECKED='2027-01-02',KEY='v47.mina.life-guide-v1',store=window.MYON30Storage;
const TOPIC=[['school','학교와 장학금','M3 9l9-4 9 4-9 4zM7 11v5c3 2.4 7 2.4 10 0v-5'],['phone','휴대폰','M8 3h8a1.5 1.5 0 0 1 1.500 1.500v15a1.500 1.500 0 0 1-1.500 1.500H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3zM11 18h2'],['move','교통','M6 4h12a1.500 1.500 0 0 1 1.500 1.500V17h-15V5.500A1.500 1.500 0 0 1 6 4zM4.500 11h15M8 17v3M16 17v3'],['home','집','M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5'],['work','일과 돈','M4 8h16v11H4zM9 8V5h6v3M4 13h16'],['body','건강','M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.500C20 15 12 20 12 20z'],['fun','문화','M4 6h16v12H4zM4 15l4.500-4 4 3.500 3-2.500L20 15.500'],['sos','급할 때','M6 4h3.500l1.500 4.500-2.200 1.600a12 12 0 0 0 5.100 5.100l1.600-2.200L20 14.500V18a2 2 0 0 1-2 2C11 20 4 13 4 6a2 2 0 0 1 2-2z']];
const LIST=[
{id:'kosaf27a',tab:'school',t:'국가장학금 1차',s:'등록금을 나라가 보태 줘',end:'2027-01-07T18:00:00+09:00',then:'2차는 날짜가 나오면',
 f:[['얼마나','한 해 최대 600만 원. 집 소득 구간에 따라 가 600만, 나 440만, 다 360만, 라 100만 원이고 마 구간은 없어. 기초생활수급과 차상위는 등록금 전액이야.'],['누가','대학생 모두 신청할 수 있어. 신입생은 입학할 학교가 정해지기 전에도 돼.'],['언제까지','1월 7일 목요일 오후 6시. 마지막 날은 6시에 딱 닫혀.'],['모르겠으면','한국장학재단 1599-2000, 평일 9시부터 6시까지']],
 go:['한국장학재단에서 신청','https://www.kosaf.go.kr/'],src:'https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21508'},
{id:'agree27a',tab:'school',t:'장학금 서류와 부모님 동의',s:'이것까지 해야 심사가 시작돼',end:'2027-01-14T18:00:00+09:00',then:'2차 때 다시',
 f:[['무엇을','국가장학금을 신청한 뒤, 부모님(결혼했으면 배우자)이 정보 제공에 동의해야 해. 서류는 내라고 나온 사람만 내면 돼.'],['누가','국가장학금을 신청한 사람. 예전에 동의했는지는 재단 화면에서 확인해.'],['언제까지','1월 14일 목요일 오후 6시']],
 go:['한국장학재단에서 확인','https://www.kosaf.go.kr/'],src:'https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21508'},
{id:'work27a',tab:'school',t:'국가근로장학금 1차',s:'학교나 기관에서 일하고 받아',end:'2027-01-07T18:00:00+09:00',then:'2차는 2~3월 예정',
 f:[['얼마나','일한 시간만큼 받아. 2027년 시급은 아직 확인하지 못했어.'],['누가','소득 구간이 라 구간 이하인 대학생. 지난 학기 성적은 70점 이상이어야 해. 신입생은 학교에 물어봐.'],['언제까지','1차는 1월 7일 오후 6시. 그때까지 다닐 학교가 안 정해진 신입생과 편입생은 2차에 신청해. 2차는 2월에서 3월 사이 예정이야.']],
 go:['한국장학재단에서 신청','https://www.kosaf.go.kr/'],src:'https://history.snu.ac.kr/scholarship/?mod=document&uid=270'},
{id:'rice27',tab:'school',t:'천원의 아침밥',s:'학교 식당 아침이 1,000원',when:'12월까지',end:'2027-12-31T23:59:00+09:00',quiet:1,
 f:[['얼마나','한 끼 1,000원'],['누가','이 일에 참여하는 대학의 학생. 학교마다 하는 때와 식당이 달라서, 우리 학교가 하는지 학생 식당이나 학생지원팀에 물어봐.'],['언제까지','2027년 1월부터 12월까지. 그날 준비한 것이 떨어지면 끝날 수 있어.']],
 go:['공식 안내 보기','https://www.mafra.go.kr/bbs/home/792/611660/download.do'],src:'https://www.mafra.go.kr/bbs/home/792/611660/download.do'},
{id:'loan27a',tab:'school',t:'학자금대출',s:'빌리는 돈이라 장학금 다음에',when:'미리 신청 받는 중',soon:1,
 f:[['무엇을','등록금과 생활비를 낮은 이자로 빌려. 갚아야 하는 돈이니까 장학금을 먼저 챙기고, 부모님과 꼭 의논해.'],['얼마나','지난 학기에는 이자가 1년에 1.7%, 생활비는 한 학기 200만 원까지였어. 이번 학기 것은 아직 확인하지 못했어.'],['언제까지','미리 하는 신청은 열려 있고, 본 신청 날짜는 재단이 따로 알려 줘.']],
 go:['한국장학재단에서 보기','https://www.kosaf.go.kr/'],src:'https://www.knue.ac.kr/www/selectBbsNttView.do?key=1443&bbsNo=207&nttNo=86115'},
{id:'plan',tab:'phone',t:'요금제 고르는 법',s:'내가 쓰는 만큼만 내기',
 f:[['먼저','통신사 앱에서 지난 석 달 동안 쓴 데이터를 봐. 늘 남으면 한 단계 낮춰도 돼.'],['비교','스마트초이스에 쓰는 만큼 넣으면 통신 3사와 알뜰폰 요금제를 나란히 보여 줘. 통신사들이 함께 만든 누리집이야.'],['알뜰폰','요금이 싼 대신 매장이나 멤버십, 가족 할인이 다를 수 있어. 지금 받는 할인까지 더해서 견줘 봐.'],['알아 둬','2026년 여름부터 통신 3사는 데이터를 다 써도 느린 속도로 이어져. 나이에 맞는 혜택도 있는지 물어봐.']],
 go:['스마트초이스에서 비교','https://www.smartchoice.or.kr/'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148928325'},
{id:'quarter',tab:'phone',t:'요금 25% 할인',s:'기기값 지원을 안 받았다면',
 f:[['무엇을','새 폰을 살 때 지원금을 받지 않으면, 대신 달마다 요금의 25%를 깎아 줘. 12개월이나 24개월을 약속해.'],['꼭 견줘 봐','지원금과 25% 할인은 하나만 고를 수 있어. 비싼 요금제일수록 할인이 커져.'],['조심','약속한 기간 안에 그만두면 깎아 준 돈을 돌려줘야 할 수 있어. 계약서의 기간과 부가서비스를 꼭 읽어.']],
 go:['내가 받을 수 있는지 보기','https://www.smartchoice.or.kr/'],src:'https://product.kt.com/wDic/productDetail.do?ItemCode=1657'},
{id:'msafer',tab:'phone',t:'내 이름으로 몰래 개통 막기',s:'무료로 잠가 두기',
 f:[['무엇을','내 이름으로 만들어진 휴대폰이 몇 대인지 보고, 새로 못 만들게 잠글 수 있어.'],['어떻게','엠세이퍼에서 간편인증으로 들어가 가입제한을 켜. 내가 새 폰을 만들 때는 잠깐 풀면 돼.'],['돈','무료']],
 go:['엠세이퍼 열기','https://www.msafer.or.kr/'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148967318'},
{id:'kpass',tab:'move',t:'모두의 카드(K-패스)',s:'버스와 지하철 값 30% 돌려받기',
 f:[['얼마나','만 19~34세는 쓴 교통비의 30%. 붐비는 시간을 피하면 더 많이 돌려받아. 수도권은 한 달 5만 5천 원을 넘게 쓰면 넘은 만큼 돌려주는 방식도 있고, 더 나은 쪽으로 저절로 계산돼.'],['어떻게','카드사에서 모두의 카드를 만들고, 앱에 가입해서 카드를 등록하면 돼. 한 달에 몇 번 이상 타야 하는지는 가입할 때 확인해.'],['언제까지','마감 없이 언제나']],
 go:['모두의 카드 가입','https://korea-pass.kr/'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148958934'},
{id:'ktx',tab:'move',t:'KTX 청년 할인',s:'미리 끊으면 표가 싸져',
 f:[['얼마나','만 25~33세는 "힘내라 청춘"으로 10~40%. 만 24세까지는 "청소년 드림"으로 찾아봐. 할인은 열차마다 달라.'],['어떻게','코레일톡에 가입하고 나이를 인증한 다음 미리 예매해. 싼 자리는 먼저 떨어져.'],['꼭','본인만 쓸 수 있고, 탈 때 신분증이 필요해.']],
 go:['코레일에서 보기','https://www.korail.com/ticket/discountSystem/youth'],src:'https://www.korea.kr/news/reporterView.do?newsId=148936530'},
{id:'lease',tab:'home',t:'방 계약하기 전에',s:'보증금을 지키는 순서',
 f:[['하나','안심전세 앱에서 그 집의 시세와 집주인의 사고 이력, 세금 밀린 것을 봐.'],['둘','등기부등본의 주인과 계약하러 온 사람이 같은지 보고, 돈은 집주인 이름 통장으로만 보내.'],['셋','처음 하는 계약은 부모님과 같이 가. 오늘 안 하면 놓친다는 말에 서두르지 마.']],
 go:['주택도시보증공사 보기','https://www.khug.or.kr/'],src:'https://www.korea.kr/news/reporterView.do?newsId=148962462'},
{id:'movein',tab:'home',t:'이사하면 전입신고',s:'14일 안에, 확정일자도 함께',
 f:[['무엇을','새 집 주소로 전입신고를 하고, 계약서에 확정일자를 받아. 둘 다 해야 보증금을 지킬 수 있어.'],['언제까지','이사한 날부터 14일 안. 늦으면 5만 원까지 과태료가 나올 수 있어. 이사한 날 바로 하는 게 가장 좋아.'],['어디서','주민센터나 정부24']],
 go:['정부24에서 신고','https://plus.gov.kr/'],src:'https://www.easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=629&ccfNo=3&cciNo=2&cnpClsNo=1'},
{id:'rent27',tab:'home',t:'청년월세 지원',s:'따로 살면 월세를 보태 줘',when:'신청 날짜 나오기 전',soon:1,
 f:[['얼마나','한 달에 최대 20만 원, 최대 24개월'],['누가','부모님과 따로 살고 집이 없는 만 18~34세. 내 소득과 부모님 소득, 재산을 함께 봐. 2027년에 소득 기준이 넓어지는데 자세한 숫자는 공고를 봐야 해.'],['언제까지','아직 날짜가 안 나왔어. 지난해에는 3월 30일부터 5월 29일까지였어.']],
 go:['복지로에서 찾기','https://www.bokjiro.go.kr/'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148979056'},
{id:'lhrent',tab:'home',t:'나라가 빌려주는 청년 방',s:'둘레 시세의 40~50%',when:'공고 날 때',
 f:[['무엇을','LH가 사들인 집을 싸게 빌려줘. 청년 매입임대라고 해.'],['누가','결혼하지 않았고 집이 없는 만 19~39세. 대학생도 돼. 소득과 재산에 따라 차례가 달라.'],['언제까지','모집 공고가 날 때마다 며칠만 받아. 2027년 첫 공고 날짜는 아직 확인하지 못했어.']],
 go:['LH청약플러스에서 공고 보기','https://apply.lh.or.kr/'],src:'https://apply.lh.or.kr/lhapply/cm/cntnts/cntntsView.do?cntntsId=201251&mi=1150'},
{id:'chungyak',tab:'home',t:'청약통장',s:'나중에 내 집을 살 준비',
 f:[['무엇을','집을 분양받을 때 쓰는 통장이야. 오래 가지고 있을수록 유리해.'],['누가','만 19~34세이고 집이 없으면 이자가 더 높은 청년 주택드림 청약통장을 먼저 물어봐. 소득 기준이 있어.'],['어떻게','은행 한 곳에서 한 사람이 하나만 만들 수 있어. 이미 있으면 바꿀 수 있는지 물어봐.']],
 go:['청년 주택드림 안내','https://www.molit.go.kr/2024dreamaccount/main.jsp'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148926066'},
{id:'wage27',tab:'work',t:'2027년 최저임금',s:'한 시간에 10,700원',
 f:[['얼마나','어떤 가게든 한 시간에 10,700원보다 적게 주면 안 돼. 2027년 1월 1일부터야.'],['수습이라면','1년 이상 계약했을 때만, 처음 석 달 동안 90%까지 줄 수 있어.']],
 go:['고용노동부 보기','https://www.moel.go.kr/'],src:'https://www.korea.kr/news/reporterView.do?newsId=148969730'},
{id:'alba',tab:'work',t:'알바 시작하는 날',s:'근로계약서와 주휴수당',
 f:[['근로계약서','하루만 일해도 써야 하고, 한 장은 내가 받아. 시급, 요일, 시간이 맞는지 보고 사진도 찍어 둬.'],['주휴수당','한 주에 15시간 이상 일하기로 하고 빠지지 않으면, 하루치를 더 받아.'],['못 받았다면','고용노동부 1350에 물어봐. 일한 날과 시간을 적어 두면 힘이 돼.']],
 go:['청년 알바 상담 보기','https://youthlabor.co.kr/'],src:'https://www.korea.kr/news/reporterView.do?newsId=148938752'},
{id:'tax',tab:'work',t:'뗀 세금 돌려받기',s:'알바비에서 3.3%를 뗐다면',
 f:[['무엇을','알바비에서 미리 뗀 세금이 더 많으면 돌려받아. 지난 5년 치까지 볼 수 있어.'],['어떻게','홈택스에서 원클릭 환급을 누르면 돌려받을 돈이 보여. 지난해 번 돈은 5월에 신고해.'],['돈','국세청 것은 무료야. 민간 앱은 수수료를 떼어 가.']],
 go:['홈택스 열기','https://www.hometax.go.kr/'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148941900'},
{id:'save27',tab:'work',t:'청년미래적금',s:'저축하면 나라가 더해 줘',when:'1~3월 모집 예정',soon:1,
 f:[['얼마나','넣은 돈의 6%부터 더해 주고, 조건이 맞으면 더 많아.'],['누가','만 19~34세. 2027년부터 소득 조건이 없어질 예정이야. 자세한 조건은 모집 공고를 봐야 해.'],['언제까지','아직 날짜가 안 나왔어. 몇 해 동안 묶이는 돈이니까 부모님과 의논하고 정해.']],
 go:['서민금융진흥원에서 보기','https://ylaccount.kinfa.or.kr/'],src:'https://fsc.go.kr/no010101/87726'},
{id:'card300',tab:'work',t:'국민내일배움카드',s:'배우는 돈 300만 원까지',
 f:[['무엇을','디자인 프로그램, 자격증, 외국어 같은 수업료를 나라가 보태 줘. 카드는 5년 동안 써. 과정마다 내가 내는 몫이 있어.'],['누가','졸업까지 2년이 안 남은 대학생부터. 그보다 많이 남았으면 아직 안 돼.']],
 go:['고용24에서 보기','https://www.work24.go.kr/'],src:'https://m.work24.go.kr/hr/h/a/1100/selectIssuGudn.do'},
{id:'exam',tab:'work',t:'자격증 시험비 반값',s:'국가기술자격 시험 50%',when:'예산이 있을 때까지',
 f:[['얼마나','국가기술자격 시험비의 50%, 한 해 3번까지'],['누가','만 34세까지. 디자인이나 컴퓨터그래픽 같은 시험도 국가기술자격이면 돼.'],['어떻게','큐넷에서 접수할 때 지원을 고르고 결제해. 2027년에도 같은지는 접수 화면에서 확인해.']],
 go:['큐넷에서 접수','https://www.q-net.or.kr/'],src:'https://www.moel.go.kr/policyitrd/policyItrdView.do?policy_itrd_sn=100'},
{id:'check',tab:'body',t:'무료 건강검진',s:'20세부터 2년에 한 번',when:'12월까지',
 f:[['얼마나','무료. 피검사, 소변검사, 마음 건강 검사까지 받아.'],['누가','2027년에는 태어난 해가 홀수인 20세 이상. 내가 대상인지 공단 앱에서 꼭 확인해.'],['언제까지','올해 12월 31일까지. 연말에는 붐비니까 가을 전에 가.']],
 go:['건강보험공단에서 확인','https://www.nhis.or.kr/'],src:'https://www.mohw.go.kr/menu.es?mid=a10706020200'},
{id:'hpv',tab:'body',t:'HPV 무료 예방접종',s:'여성 만 26세까지 넓어질 예정',when:'상반기 예정',soon:1,
 f:[['무엇을','자궁경부암을 막아 주는 주사. 15세 이후에 시작하면 세 번 맞아.'],['누가','지금은 만 12~17세와, 소득이 적은 만 18~26세 여성. 2027년에는 만 12~26세 여성 모두로 넓히기로 했어.'],['언제부터','새 백신은 2027년 상반기에 들어올 예정이고, 넓어지는 날짜는 아직 안 나왔어. 1339에 물어보고 맞아. 맞다 만 사람은 의사와 먼저 의논해.']],
 go:['예방접종도우미 보기','https://nip.kdca.go.kr/'],src:'https://nip.kdca.go.kr/irhp/infm/goVcntInfo.do?menuLv=1&menuCd=132'},
{id:'mind',tab:'body',t:'마음이 힘들 때',s:'상담 여덟 번까지 지원',
 f:[['먼저','학교 학생상담센터에 가 봐. 많이 힘든 밤에는 109로 전화해. 밤낮으로 받아.'],['나라 지원','심리상담을 여덟 번까지 도와줘. 소득에 따라 내는 돈이 달라. 상담센터나 병원의 의뢰서 같은 서류가 필요해.'],['언제까지','2026년에는 예산이 있을 때까지 받았어. 2027년 것은 주민센터에 물어봐.']],
 go:['복지로에서 신청','https://www.bokjiro.go.kr/'],src:'https://www.songpa.go.kr/ehealth/contents.do?key=6081'},
{id:'palace',tab:'fun',t:'고궁과 미술관 무료',s:'만 24세까지, 신분증만 챙겨',
 f:[['무엇을','경복궁, 창덕궁, 창경궁, 덕수궁, 종묘와 조선왕릉. 창덕궁 후원은 따로 돈을 내.'],['하나 더','국립현대미술관은 만 24세 이하도, 대학생도 무료야. 전시 보러 가기 좋아.'],['어떻게','표 사는 곳에서 신분증이나 학생증을 보여 줘.']],
 go:['궁 관람 안내','https://royal.khs.go.kr/ROYAL/contents/R703000000.do'],src:'https://www.mmca.go.kr/visitingInfo/seoulInfo.do'},
{id:'culture27',tab:'fun',t:'청년문화패스',s:'공연, 전시, 영화, 책 값 지원',when:'3월부터 예정',soon:1,
 f:[['얼마나','수도권에 살면 한 해 10만 원, 다른 지역은 15만 원'],['누가','만 19~34세. 2027년부터 나이가 넓어져.'],['언제까지','3월부터라고 알려졌는데, 신청 날짜와 방법은 아직 안 나왔어.']],
 go:['청년문화패스 누리집','https://youthculturepass.or.kr/'],src:'https://www.korea.kr/news/policyNewsView.do?newsId=148971276'},
{id:'phish',tab:'sos',t:'이상한 전화나 문자',s:'누르지 말고 1394',
 f:[['의심되면','끊고 1394에 물어봐. 나라 기관은 전화로 돈을 보내라고 하지 않아.'],['돈을 보냈다면','바로 112. 은행에도 전화해서 막아 달라고 해. 빠를수록 지킬 수 있어.'],['가족이라며 돈을 달라면','문자로 답하지 말고, 알던 번호로 직접 전화해.']],
 go:['1394에 전화','tel:1394'],src:'https://www.hankyung.com/amp/2026020163931'},
{id:'sick',tab:'sos',t:'밤에 아플 때',s:'문 연 병원 찾기',
 f:[['많이 아프면','바로 119'],['문 연 곳이 궁금하면','119에 물어보면 지금 여는 병원과 약국을 알려 줘. 응급의료포털에서도 찾을 수 있어.']],
 go:['응급의료포털 열기','https://www.e-gen.or.kr/'],src:'https://www.e-gen.or.kr/'},
{id:'law',tab:'sos',t:'계약이나 법이 어려울 때',s:'무료 상담 132',
 f:[['무엇을','보증금을 못 받거나 알바비를 떼였을 때, 대한법률구조공단에 물어봐. 전화와 채팅 상담이 돼.'],['누가','상담은 누구나. 소송까지 도와주는 것은 소득 같은 조건을 봐. 대학생도 들어갈 수 있어.']],
 go:['132에 전화','tel:132'],src:'https://www.easylaw.go.kr/CSA/template/hwp/csm/2619/4-2-2-2/parsed/content.view.html'}];
const el=(n,c,h)=>{const x=document.createElement(n);if(c)x.className=c;if(h!=null)x.innerHTML=h;return x},btn=(h,f,c='')=>{const b=el('button',c,h);b.type='button';b.onclick=f;return b},ico=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
{const c=el('link');c.rel='stylesheet';c.href=new URL('life-guide.css?v=1',document.currentScript.src).href;document.head.append(c)}
let did=[];try{const v=JSON.parse(store.getItem(KEY)||'[]');if(Array.isArray(v))did=v}catch{}
const date=t=>new Date(+t+324e5).toISOString().slice(0,10),days=x=>Math.round((Date.parse(x.end.slice(0,10))-Date.parse(date(Date.now())))/864e5),past=x=>!!x.end&&Date.now()>=Date.parse(x.end),live=x=>x.end&&!x.quiet&&!past(x)&&!did.includes(x.id);
const left=x=>{const n=days(x);return n>1?n+'일 남음':n?'내일까지':'오늘까지'},badge=x=>did.includes(x.id)?'했어':past(x)?x.then||'지났어':x.end&&!x.quiet?left(x):x.when||'';
// 차례: 마감 있는 것(가까운 것부터), 지금 되는 것, 곧 열리는 것, 지난 것, 한 것
const rank=x=>did.includes(x.id)?5:past(x)?4:x.end&&!x.quiet?0:x.soon?2:1,order=t=>LIST.filter(x=>x.tab===t).map((x,i)=>[x,i]).sort(([a,i],[b,j])=>rank(a)-rank(b)||(rank(a)===0?Date.parse(a.end)-Date.parse(b.end):0)||i-j).map(x=>x[0]);
const next=()=>LIST.filter(live).sort((a,b)=>Date.parse(a.end)-Date.parse(b.end))[0];
// 컴퓨터 화면: 가장 가까운 마감 하나
function screen(){if(stage.dataset.room!=='mina-my-study')return;const b=stage.querySelector('.st-hit.sg9');if(!b)return;let s=b.querySelector('.sg9-in');if(!s){s=el('span','sg9-in');s.setAttribute('aria-hidden','true');b.prepend(s)}const x=next();s.replaceChildren(el('b','',x?x.t.replace(/ 1차$/,''):'알아 둘 것'),el('em','',x?left(x):'모아 뒀어'))}
const hint=()=>{const x=next();return x&&days(x)<=7?x.t.replace(/ 1차$/,'')+', '+(days(x)>1?days(x)+'일 남았어.':left(x)+'야.'):''};
let root,pane,view='',shown='',from,deep=0;
const topic=k=>TOPIC.find(t=>t[0]===k);
// 첫 화면: 가장 급한 것 하나와 주제 여덟 권
function home(){view='';shown='';const x=next(),box=pane.querySelector('.sg-list');root.querySelector('h2').textContent='살면서 알아 둘 것';pane.classList.remove('in');box.replaceChildren();
 if(x)box.append(btn('<small>가장 급한 것</small><b>'+x.t+'</b><em>'+left(x)+'</em>',()=>go(x.tab,x.id),'sg-now'+(days(x)<=7?' hot':'')));
 const g=el('div','sg-books');for(const [k,n,i] of TOPIC){const b=btn(ico(i)+'<b>'+n+'</b>',()=>go(k),'sg-book');b.dataset.k=k;g.append(b)}box.append(g);box.scrollTop=0}
function go(k,id=''){view=k;shown=id;deep=1;history.pushState({good:2},'',location.href);F.chime(587,740);root.querySelector('h2').textContent=topic(k)[1];pane.classList.add('in');list();const box=pane.querySelector('.sg-list');box.scrollTop=0;(box.querySelector('[data-id="'+(id||'-')+'"]')||pane).focus({preventScroll:true})}
function list(){const box=pane.querySelector('.sg-list');box.replaceChildren(...order(view).map(x=>{const on=shown===x.id,bd=badge(x),r=el('div','sg-item'+(on?' on':'')+(rank(x)>3?' old':'')+(live(x)&&days(x)<=7?' hot':'')),h=btn('<span><b>'+x.t+'</b><small>'+x.s+'</small></span>'+(bd?'<em>'+bd+'</em>':ico('M6 9l6 6 6-6')),()=>{shown=on?'':x.id;F.chime(on?494:587);list();const n=box.querySelector('[data-id="'+x.id+'"]');n.focus({preventScroll:true});const p=n.parentNode;if(shown&&(p.offsetHeight>box.clientHeight||p.getBoundingClientRect().top<box.getBoundingClientRect().top))p.scrollIntoView({block:'start'});else p.scrollIntoView({block:'nearest'})},'sg-head');h.dataset.id=x.id;h.setAttribute('aria-expanded',on);r.append(h);
 if(on){const d=el('div','sg-more'),dl=el('dl');for(const [a,b] of x.f)dl.append(el('dt','',a),el('dd','',b));const go=el('a','sg-go',x.go[0]),src=el('a','sg-src','확인한 곳');go.href=x.go[1];src.href=x.src;for(const a of [go,src])if(a.protocol!=='tel:'){a.target='_blank';a.rel='noopener noreferrer'}const two=el('div','sg-two');two.append(go);if(x.end&&!x.quiet&&!past(x))two.append(btn(did.includes(x.id)?'아직 안 했어':'했어',()=>mark(x),'sg-did'));d.append(dl,two,src);r.append(d)}return r}))}
function mark(x){const old=did;did=did.includes(x.id)?did.filter(i=>i!==x.id):[...did,x.id];try{store.setItem(KEY,JSON.stringify(did))}catch{did=old;return}if(did.includes(x.id)){shown='';F.chime(523,659,784)}list();screen();pane.querySelector('[data-id="'+x.id+'"]').focus({preventScroll:true})}
function open(){if(root)return;from=document.activeElement;deep=0;root=el('section','sg','<div class="sg-pane" tabindex="-1"><h2></h2><div class="sg-list"></div><p class="sg-foot"></p></div>');root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','살면서 알아 둘 것');pane=root.querySelector('.sg-pane');
 const x=btn(ico('M6 6l12 12M18 6L6 18'),()=>history.go(deep?-2:-1),'sg-x'),b=btn(ico('M15 5l-7 7 7 7'),()=>history.back(),'sg-b');x.setAttribute('aria-label','닫기');b.setAttribute('aria-label','처음으로');pane.prepend(b);pane.append(x);
 const stale=Date.now()-Date.parse(CHECKED)>60*864e5;pane.querySelector('.sg-foot').innerHTML='<span>'+(+CHECKED.slice(5,7))+'월 '+(+CHECKED.slice(8))+'일에 확인했어. '+(stale?'시간이 지났으니 공식 안내를 먼저 봐.':'나이, 소득, 사는 곳에 따라 달라.')+'</span><span class="sg-find"><a href="https://plus.gov.kr/" target="_blank" rel="noopener noreferrer">내 혜택 알림 받기</a><a href="https://www.youthcenter.go.kr/" target="_blank" rel="noopener noreferrer">청년 정책 찾기</a></span>';
 document.body.append(root);stage.inert=true;history.pushState({good:1},'',location.href);home();F.chime(440,587,740);pane.focus({preventScroll:true})}
function shut(){if(!root)return;const r=root;root=null;stage.inert=false;r.classList.add('bye');setTimeout(()=>r.remove(),260);from?.focus?.({preventScroll:true})}
function back(){if(!root)return;if(deep&&history.state?.good===1){const k=view;deep=0;home();pane.querySelector('[data-k="'+k+'"]')?.focus({preventScroll:true})}else shut()}
addEventListener('popstate',back);addEventListener('hashchange',shut);
document.addEventListener('keydown',e=>{if(!root)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();history.back()}if(e.key==='Tab'){const L=[...root.querySelectorAll('button,a')],a=document.activeElement;if(e.shiftKey&&(a===L[0]||a===pane)||!e.shiftKey&&a===L.at(-1)){e.preventDefault();(e.shiftKey?L.at(-1):L[0]).focus()}}},true);
setInterval(screen,6e4);window.MinaLife={open,screen,hint};screen()})();
