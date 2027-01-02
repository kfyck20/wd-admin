// 민아 집 한나의 훈련: 먼저 건네는 말, 물음과 대답. 집의 기능과 이 기기에 적어 둔 오늘 할 일만 읽는다.
// 원칙: 외모와 몸무게를 평가하지 않는다. 진단, 약, 시술, 돈의 판단을 하지 않는다. 다른 가족의 기록을 보거나 전하지 않는다. 밀린 일을 재촉하지 않는다.
(()=>{'use strict';const BASE=document.currentScript.src;const H=window.MinaHouse;if(!H)return;
const plans=x=>{try{const s=JSON.parse(window.MYON30Storage.getItem('v47.mina.sisters01-mina-test33-mina-v1')||'{}');return (s.plans||[]).filter(p=>p.date===x.day()&&p.kind!=='event')}catch{return []}};
const desk=x=>['책상 열기',()=>x.thing('my-study','오늘 할 일')],th=(n,r,l)=>x=>[n,()=>x.thing(r,l)],act=(n,k)=>x=>[n,()=>{x.shut();H.act(k)}],tel=(n,d)=>x=>[n,x.call(d)],say=(t,...a)=>x=>({t,a:a.map(f=>f(x))});
const todo=x=>{const L=plans(x),n=L.filter(p=>!p.done);if(n.length)return {t:'오늘 남은 건 {n}개! "{a}"부터 해 볼까?',v:{n:n.length,a:n[0].title},a:[desk(x)]};return {t:L.length?'오늘 적은 거 다 했네. 최고야!':'오늘 적어 둔 건 없어. 하나 적고 싶으면 책상 열어 줄게.',a:[desk(x)]}};
const sis=x=>{const a=x.at('America/New_York'),ok=a.h>=8&&a.h<22;return {t:ok?'지금 한국은 {k}, 언니 있는 코틀랜드는 {a}야. 지금 연락해도 좋아.':'지금 한국은 {k}, 언니 있는 코틀랜드는 {a}야. 자고 있을지도 몰라.',v:{k:x.clock('Asia/Seoul'),a:x.clock('America/New_York')}}};
const know=[
[/죽고싶|죽어버리|자살|자해|살기싫|살고싶지않|사라지고싶|다끝내고싶/,say('그런 마음까지 들었구나. 말해 줘서 고마워. 나는 정해진 말만 할 수 있어서, 지금은 진짜 사람이 필요해. 109는 밤낮없이 전화를 받아 줘. 가까운 사람에게도 지금 곁에 있어 달라고 해 줘.',tel('109에 전화','109'))],
[/숨이안|숨을못|숨을쉴수|가슴이아|가슴통증|쓰러졌|의식이|피가안멈|119/,say('지금 바로 119에 전화해. 혼자 있지 말고 옆에 있는 사람을 불러.',tel('119에 전화','119'))],
[/때렸|때려|맞았어|협박|따라와|누가쫓|위험해|스토킹/,say('무서웠겠다. 지금 위험하면 먼저 안전한 곳으로 가서 112에 전화해. 네 잘못이 아니야.',tel('112에 전화','112'))],
[/(약|진통제|항생제|타이레놀|영양제)(을|를|은|는|이|도|이랑|먹|몇|같이|줄|끊)/,(x,k)=>/약속|약간/.test(k)?null:{t:'약 이야기는 내가 답하면 안 돼. 약 봉투 들고 약사나 병원에 물어봐.'}],
[/(?<!마음이 ?|맘이 ?|가슴이? ?)(아파|아프|아픈)|두통|열이나|열나|어지러|토할|토했|체했|기침|감기|몸살|임신|생리통/,say('많이 불편하겠다. 어디가 왜 아픈지는 내가 알 수 없어. 심하거나 걱정되면 병원이나 약사에게 물어봐. 급하면 119야.',th('침대로 가기','my-bed','음악 듣기'))],
[/살빼|살쪘|살찐|다이어트|몸무게|못생|뚱뚱|성형|예뻐지|나예뻐|얼굴이커/,say('몸무게나 얼굴에는 점수를 안 매겨. 오늘 입어서 편하고 기분 좋은 옷은 같이 골라 줄게.',th('코디 뽑기','my-closet','오늘의 코디'))],
[/시술|보톡스|필러|여드름|피부과|트러블|화장품효과|효과있/,say('피부나 시술 이야기는 내가 틀리면 안 돼. 피부과에 물어보자. 써 본 제품과 느낌은 화장대에 적어 둘 수 있어.',act('화장대 노트 열기','!화장대'))],
[/장학|혜택|할인|지원금|학자금|국가근로|근로장학|교통비|케이패스|문화패스|천원의?아침|청년월세|월세지원|청년정책|요금제|통신비|알뜰폰|전입신고|확정일자|청약|최저임금|시급|주휴|근로계약|건강검진|보이스피싱|스미싱/,say('살면서 알아 둘 것을 서재 컴퓨터에 모아 뒀어. 급한 것부터 보여. 숫자는 바뀔 수 있으니까 공식 안내를 한 번 더 보자.',th('알아 둘 것 보기','my-study','알아 둘 것'))],
[/주식|코인|투자|대출|세금|보험|소송|변호사|전세사기|계약서/,say('투자, 대출, 계약은 내가 답하면 안 돼. 공식 안내나 전문가에게 물어보자. 물어볼 말은 책상에 적어 둘 수 있어.',desk)],
[/비밀|엄마(한테|에게)?(말하지마|이르지|몰래)|엄마가(봐|보|알)|누가봐|저장돼|저장해|기록남/,say('여기서 나한테 적은 말은 저장하지 않고, 누구에게도 안 보내. 그런데 방에 남긴 기록은 이 기기에 있어서, 같은 기기를 쓰는 사람은 볼 수 있어.')],
[/(언니|민주)(한테|랑|에게)?.*(전화|통화|연락|몇시|시간)|시차|코틀랜드/,sis],
[/(엄마|아빠|언니|민주|할머니|종훈)(는|은|가|이)?(요즘|지금|오늘)?(뭐해|뭐하|어때|어떻게지내|기분|잘지내|일기|기록|어디)/,say('그건 나도 몰라. 나는 다른 가족의 기록은 안 봐. 직접 물어보는 게 제일 좋아. 테라스에서 집들이 보이니까 놀러 가도 되고!',x=>['테라스로 가기',()=>x.go('my-terrace')])],
[/할일|일정|오늘뭐해야|해야할/,todo],
[/몇시|지금시간/,x=>({t:'지금 {k}야.',v:{k:x.clock('Asia/Seoul')}})],[/며칠|날짜|무슨요일|요일이/,x=>({t:'오늘은 {d}!',v:{d:new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric',weekday:'long'}).format(new Date())}})],
// 사람 사이의 말
[/거절|부탁|야근/,say('퇴근 직전에 부탁받는 장면으로 먼저 연습해 보자. 정답은 없고, 네 마음에 드는 말을 고르면 돼.',x=>['말 연습하기',()=>{x.shut();H.launch('!scene56')}])],
[/뭐라고(말|해|하지|답)|어떻게말|상사|팀장|선배|회식|말연습|대화연습/,say('이럴 땐 뭐라고 할지 나랑 먼저 연습해 보자. 정답은 없고, 네 마음에 드는 말을 고르면 돼.',th('말 연습하기','my-study','대화 연습'))],
[/싸웠|다퉜|서운|속상|화나|화났|억울|상처|짜증/,say('속상했겠다. 지금 바로 답장 안 해도 돼. 좀 가라앉으면 할 말을 같이 골라 보자.',th('말 연습하기','my-study','대화 연습'),th('마음 넣어 두기','my-bed','하루 내려놓기'))],
[/지쳤|지친|피곤|힘들|번아웃|기운없|퇴근/,say('오늘 많이 애썼구나. 지금은 아무것도 안 해도 돼. 노래 틀어 줄까, 모찌랑 랑떼 보러 갈까?',th('음악 듣기','my-bed','음악 듣기'),x=>['강아지들 보러 가기',()=>x.go('my-garden')])],
[/불안|걱정|무서|복잡|우울|슬퍼|슬프|눈물|울었|울고|마음이아|떨려|긴장/,say('마음이 무겁구나. 이유를 다 말 안 해도 괜찮아. 한 줄만 꺼내서 침대 옆에 내려놓고 자자.',th('마음 넣어 두기','my-bed','하루 내려놓기'),th('음악 듣기','my-bed','음악 듣기'))],
[/고민|결정|선택|어떡하|어떻게하지|할까말까|정해줘/,say('내가 대신 정하진 않을게. 오늘 꼭 정할 것과 내일 해도 되는 것, 그 두 가지로만 나눠 볼까?',desk)],
[/보고싶|그리워|그립|외로/,say('보고 싶구나. 편지 한 줄 써 둘까? 여기서는 보내지 않고 간직해.',act('엄마에게 쓰기','!엄마에게'),act('언니에게 쓰기','!민주 언니에게'))],
[/좋은일|기뻐|기쁘|행복|신나|해냈|합격|칭찬받/,say('우와, 진짜? 잊기 전에 한 줄 남겨 두자. 나중에 보면 또 기분 좋거든!',act('나의 기록 열기','!room-3'))],
// 집의 기능
[/입지|입을|코디|옷|뭐신|치마|원피스/,say('어디 가는 날이야? 카드를 뽑아도 되고, 옷장 속 네 옷으로 맞춰 봐도 돼.',th('코디 뽑기','my-closet','오늘의 코디'),act('내 옷장 열기','!clothes'))],
[/독립|자취|보증금|월세|저축|돈|용돈|가계부|아껴/,say('모을 돈과 한 달 저축을 넣으면 몇 달 걸리는지 같이 계산해 볼 수 있어. 숫자만 세고, 잔소리는 안 해.',act('독립비 계산','!money'),act('용돈 가계부','!budget'))],
[/먹을|먹지|배고|요리|저녁|점심|아침밥|레시피|반찬|떡볶이|맛집/,(x,k)=>/맛집/.test(k)?{t:'가고 싶은 맛집은 지도에 모아 두자.',a:[act('맛집 지도','!맛집')(x)]}:{t:'냉장고에서 뭐가 나올까? 카드 한 장 뽑아 보자. 엄마 레시피도 있어.',a:[th('오늘 뭐 먹지','my-cook','오늘 뭐 먹지')(x),['엄마의 레시피',()=>{x.shut();x.S.go('my-cook');setTimeout(()=>window.MyonNest.run('엄마의 레시피'),1200)}]]}],
[/화장|립|틴트|뷰티|메이크업|네일/,say('마음에 든 색이나 써 보고 싶은 제품은 화장대에 적어 두자.',act('화장대 노트 열기','!화장대'))],
[/과제|시험|개강|수강신청|새학기|작품|포트폴리오/,say('하나씩 하면 돼. 미래의 책에 잊으면 안 되는 날을 넣어 두고, 지금 할 것 하나만 같이 고르자.',th('미래의 책 펼치기','my-study','미래의 책'))],
[/마케팅|공부|자격증|진로|이직|취업|디자인/,say('궁금한 브랜드나 배우고 싶은 것 하나만 적어 두자. 거기서부터 시작하면 돼.',act('공부와 진로 열기','!공부와 진로'))],
[/인공지능|챗지피티|프롬프트|ai(한테|에게|로|연습|대본)|릴스|쇼츠|대본|영상만들/,say('15초 영상 대본을 AI에게 부탁하는 연습이 있어. 누구에게 보여 줄지만 정하면 돼.',x=>['AI 대본 연습',()=>{x.shut();H.launch('!ad56')}])],
[/모찌|랑떼|강아지|공던|산책/,say('둘 다 네가 부르기만 기다려! 잔디를 누르면 공을 쫓아가.',th('공 던지기','my-garden','공 던지기'))],
[/여행|캐리어|파리|비행기/,say('가고 싶은 곳이랑 여행비를 같이 적어 볼까? 매달 얼마씩 모을지도 나와.',act('여행 준비','!travel'))],
[/티비|tv|드라마|유튜브|영화/,say('거실 TV 켜 줄까? 모찌도 벌써 앉았어.',th('TV 켜기','my-live','TV 켜기'))],
[/잘자|자야|졸려|잠이|잘래|굿나잇/,say('잘 자, 민아야. 오늘 못 한 건 내일 해도 돼.',th('불 끄러 가기','my-bed','불 끄기'),th('음악 듣기','my-bed','음악 듣기'))],
[/음악|노래|쉬고|쉴래|쉬자|휴식|그네/,say('파도 옆에서 듣는 노래 어때? 그네에 앉아도 좋고.',th('음악 듣기','my-bed','음악 듣기'),th('그네에 앉기','my-terrace','그네'))],
[/친구|약속/,say('친구랑 한 약속이나 하고 싶은 말을 적어 둘까?',act('친구와 약속 열기','!친구와 관계'),th('말 연습하기','my-study','대화 연습'))],
[/편지|우편/,say('엄마 편지가 우체통에 있어. 읽고 싶을 때 열어 봐.',th('우체통 열기','my-door','우체통'))],
[/사진|앨범|추억/,say('사진은 가족 앨범에 모여 있어.',x=>['앨범 펼치기',()=>{x.shut();window.openFamilyLeaf('album')}])],
[/일기|기록|글쓰|적어둔/,say('적어 둔 글은 나의 기록에 있어. 첫 줄만 적어도 돼.',act('나의 기록 열기','!room-3'))],
[/꿈|소원|미래|내년|목표|가게/,say('하고 싶은 일은 꿈 정원에 꽃으로 심어 둘 수 있어. 1년 뒤 소원은 테라스에서 적자.',act('꿈 정원 가기','!studio54'),th('미래의 책 펼치기','my-terrace','미래의 책'))],
[/기도|감사|성경|예배/,say('잠깐 조용히 있어도 좋아. 고마운 일 하나만 적어도 되고.',act('감사와 기도 열기','!감사와 기도'))],
// 인사
[/누구야|누구니|너는뭐|이름이뭐|사람이야|진짜야|너ai/,say('나는 민아 집의 한나야. 사람도 아니고 생각하는 AI도 아니야. 정해 둔 말로 답하고, 이 집에서 길을 찾아 줘. 결정은 늘 네가 해.')],
[/고마워|고맙|최고야/,say('헤헤, 나도 고마워. 네가 웃으니까 모찌도 웃어.')],[/미안|실수/,say('괜찮아. 그럴 수도 있지!')],
[/심심|뭐하지|뭐할까|놀자/,say('그럼 공 던지기 한 판! 아니면 코디 카드 뽑아 볼래?',th('공 던지기','my-garden','공 던지기'),th('코디 뽑기','my-closet','오늘의 코디'))],
[/^(안녕|하이|한나|토끼|온이|좋은아침|나왔어|다녀왔)/,say('안녕, 민아야! 와 줘서 좋다.')],[/도와줘|도와줄/,say('뭐든 말해 봐. 짧게 말해도 돼!')]];
const K={title:'한나와 이야기',no:'그래, 안 해도 돼. 필요하면 불러!',call:['한나와 둘러보기',()=>H.launch('!guide56')],know,
 first:x=>{const h=x.hour(),n=plans(x).filter(p=>!p.done).length,d=plans(x).length;if(h>=23||h<5)return {t:'늦었다! 불 끄고 누울까? 모찌는 벌써 졸려.',a:[['불 끄러 가기',()=>x.thing('my-bed','불 끄기')]]};if(n)return {t:n>1?'오늘 적어 둔 게 {n}개 있어. 하나만 골라 볼까?':'오늘 적어 둔 게 하나 있어. 천천히 해도 돼.',v:{n},a:[desk(x)]};if(d)return {t:'오늘 적은 거 다 했네. 최고야!',a:[['강아지들이랑 놀기',()=>x.thing('my-garden','공 던지기')]]};if(h>=6&&h<10)return {t:'오늘 뭐 입을지 정했어? 코디 카드 한 장 뽑아 볼래?',a:[['코디 뽑기',()=>x.thing('my-closet','오늘의 코디')]]};if(x.S.play.watered[x.S.room()]!==x.day()&&x.S.C.rooms[x.S.room()]?.flower)return {t:'꽃이 목마르대. 물 한 번만 줄래?',a:[['꽃에 물 주기',()=>x.thing(x.S.room(),'꽃 돌보기')]]};return null},
 hello:x=>({t:x.hour()>=5&&x.hour()<11?'좋은 아침! 뭐부터 도와줄까?':x.hour()>=18?'오늘 어땠어? 나 듣고 있어.':'민아야, 뭐 도와줄까?'}),
 chips:x=>{const r=x.S.room(),L=[];if(plans(x).some(p=>!p.done))L.push('오늘 할 일 뭐 남았어?');L.push(...({'my-live':['오늘 좀 지쳤어','TV 보고 싶어'],'my-cook':['오늘 뭐 먹지?','맛집 어디 적어 뒀지?'],'my-closet':['오늘 뭐 입지?','립 색깔 적어 둘래'],'my-study':['부탁 거절할 때 뭐라고 해?','독립하려면 얼마 모아야 해?'],'my-bed':['노래 듣고 쉬고 싶어','오늘 속상했어'],'my-garden':['모찌랑 랑떼랑 놀래','꿈 정원 보여 줘'],'my-terrace':['언니한테 지금 전화해도 돼?','엄마 보고 싶어']}[r]||['오늘 뭐 입지?','오늘 뭐 먹지?']),'오늘 좀 지쳤어','부탁 거절할 때 뭐라고 해?','오늘 뭐 먹지?');return [...new Set(L)]}};
/* 살아 있는 온이(oni-live): 걸어 나와 듣고 답한다. 아는 말은 위의 것 그대로 쓰고, 앞의 창과 기능 목록은 "할 수 있는 일 모두 보기"에 있다.
   이 줄은 안내 창(guide-talk.js)보다 먼저 눌림을 받아야 하므로 MyonGuideTalk보다 앞에 둔다 */
const O=window.MyonOni,N=window.MyonOniWhen,stage=document.querySelector('#stage');let old=0;
if(O&&N&&stage)addEventListener('click',e=>{if(old||!e.target.closest?.('.st-oni')||!window.MyonLens||!window.MyonGuide||!stage.classList.contains('lens')||stage.dataset.pray||stage.dataset.sleep||stage.dataset.swing||stage.dataset.tv)return;e.stopImmediatePropagation();e.preventDefault();if(!stage.dataset.lens)O.open()},true);
window.MyonGuideTalk?.(K);
if(!O||!N||!stage)return;
const X=()=>window.MyonGuide.ctx,form=()=>document.getElementById('mn-plan-form'),all=()=>{try{return JSON.parse(window.MYON30Storage.getItem('v47.mina.sisters01-mina-test33-mina-v1')||'{}').plans||[]}catch{return []}};
let was='';const pick=L=>{const M=L.filter(x=>x!==was);return was=M[Math.random()*M.length|0]||L[0]},leave=f=>()=>{O.close();f()},say1=q=>[q,()=>O.ask(q)],last=s=>(s.charCodeAt(s.length-1)-44032)%28;
// 적어 둔 말에서 고른 대답을 한나의 대답으로
const dress=a=>{const t=X().T(a.t,a.v);return {t,a:(a.a||[]).map(([n,f])=>[n,leave(f)]),joy:/우와|최고|헤헤|반가|좋다\.$/.test(t),...(/편지/.test(t)?{act:'give'}:{})}};
const two=L=>L.slice(0,3).map(p=>'"'+p.title+'"').join(', ');
// 적기: 미래의 책에 있는 그 칸을 대신 채운다. "응" 하거나 누른 뒤에만
const write=(date,title)=>{const f=form(),e=f?.elements;if(!e)return false;const keep=[e.date.value,e.kind.value,e.title.value];e.date.value=date;e.kind.value='task';e.title.value=title;f.dispatchEvent(new Event('submit',{cancelable:true}));e.date.value=keep[0];e.kind.value=keep[1];e.title.value=keep[2];e.date.dispatchEvent(new Event('change'));return all().some(p=>p.date===date&&p.title===title)};
function plan(q){const w=N.when(q),t=N.name(w.rest).slice(0,60);if(!t||/^(일정|할일|하나|뭐|그거|이거|그것)$/.test(t.replace(/\s/g,'')))return {t:'좋아! 언제, 뭐 하는 거야? "내일 세 시 친구 만나기"처럼 편하게 말해 줘.'};const d=w.date||N.plus(0),title=(w.time?N.clock(w.time)+' ':'')+t;return {t:N.said(d)+' '+title+', 이렇게 적어 둘까?',card:{when:N.full(d),title,save:()=>write(d,title),done:'적어 뒀어! 잊지 않게 나도 기억할게.'}}}
function read(q){const w=N.when(q),d=w.date;if(!d||d===N.plus(0))return null;const L=all().filter(p=>p.date===d&&!p.done),n=N.said(d);return {t:L.length?n+'은 '.replace('은',last(n)?'은':'는')+two(L)+(L.length>3?', 그리고 조금 더 있어':last(L.at(-1).title)?'이 있어':'가 있어')+'. 하나씩 천천히 하자.':n+(last(n)?'은':'는')+' 아직 비어 있어. 하고 싶은 거 하나 넣어 볼까?'}}
const esther=()=>document.querySelector('.ee-visitor:not([hidden])');
function ours(k,q){if(/죽|자살|자해|119|112/.test(k))return null;
 if(N.ADD.test(q)&&!/마음|일기|편지|립|색/.test(k))return plan(q);if(N.LIST.test(q)||/뭐있|뭐해야/.test(k)){const a=read(q);if(a)return a}
 const did=/(했어|했다|끝냈|끝났|마쳤|다함)/.test(k)&&all().find(p=>p.date===N.plus(0)&&!p.done&&k.includes(p.title.toLowerCase().replace(/[\s.,!?]/g,'').slice(0,4)));if(did)return {t:'오, 벌써 했어? 진짜 멋지다! 책상에서 동그라미 쳐 둘까?',joy:1,a:[['책상 열기',leave(()=>X().thing('my-study','오늘 할 일'))]]};
 if(/에스더|영어/.test(k)){const b=esther();return b?{t:'좋아, 에스더 불러올게. 잠깐만!',go:()=>b.click()}:{t:'에스더는 거실에 있어. 같이 가 볼까?',a:[['거실로 가기',leave(()=>X().go('my-live'))]]}}
 return null}
O.start({name:'한나',sheet:{src:new URL('live/hanna-act.webp?v=1',BASE).href,n:9,w:340,h:430,acts:{idle:[[0,2600],[1,150],[0,2100],[1,140],[0,170],[1,140]],hi:[[0,500],[1,420],[0,600]],walk:[[8,1150]],listen:[[2,2400]],think:[[6,1600]],write:[[6,1600]],give:[[6,1500]],joy:[[7,1250]],speak:[[3,210],[4,170],[3,260],[4,140],[3,190],[4,210],[3,300],[4,150],[5,150],[3,230],[4,260]]}},here:'mina',night:()=>X().S.night(),agendaLink:()=>['책상 열기',leave(()=>X().thing('my-study','오늘 할 일'))],
 words:{answer(q,k){const o=ours(k,q);if(o)return o;const a=window.MyonGuide.answer(q);if(!a||!a.t)return null;const r=dress(a);if(/(틀어|열어|보여|펼쳐|켜|꺼)(줘|줄래|주라)?$|(가자|갈래|하러가)$/.test(k)&&!a.v&&r.a.length&&!/전화/.test(r.a[0][0]))return {t:pick(['좋아, 내가 먼저 가 있을게!','응, 같이 가자!','그래! 바로 해 줄게.']),go:r.a[0][1]};return r},
  unknown:()=>({t:pick(['음, 그건 아직 내가 잘 몰라. 얼른 배워 올게. 대신 이런 건 어때?','미안, 그건 아직 못 배웠어. 아는 척은 안 할게. 이런 건 도와줄 수 있어!']),tips:1,a:tips()}),
  hello(){const x=X(),h=x.hour(),hi=pick(h>=23||h<5?['민아야, 아직 안 자?','늦었네, 민아야.']:h<11?['민아야, 잘 잤어?','민아야, 좋은 아침!']:h<17?['민아야, 왔어? 반가워!','민아야, 밥은 먹었어?']:['민아야, 오늘도 애썼어.','민아야, 왔구나! 기다렸어.']),f=!/밥은/.test(hi)&&h>=5&&h<23&&K.first(x),a=f?dress(f):null;return a?{t:hi+' '+a.t,a:a.a}:{t:hi+' '+(/\?$/.test(hi)?'나한테 편하게 말해.':pick(['오늘 어땠어? 나 듣고 있어.','나한테 편하게 말해.'])),tips:1,a:tips()}}},
 tips:()=>tips(),talk:{who:'민아',title:'한나와 이야기',mic:'한나에게 말하기',hear:'듣고 있어. 누르면 멈춰',think:'생각하고 있어',stop:'누르면 멈춰',write:'응, 적어 둘게. 잠깐만!',saved:'적어 뒀어!',unsaved:'어쩌지, 지금은 못 적었어. 책상을 열어서 직접 적어 줄래?',yes:'적어 줘',no:'아니야',sure:'응',where:'이 기기의 미래의 책에 적어 둘게.',keep:'그래, 그대로 둘게. 마음 바뀌면 또 말해.',fine:'그래, 괜찮아. 나 여기 있을게.',bye:'응, 쉬고 있어. 부르면 얼른 올게!',secret:'그런 번호는 소중하니까 나한테도 말하지 마. 그것만 빼고 다시 말해 줄래?',listen:'응, 듣고 있어. 편하게 말해.',hush:'응, 잠깐 멈췄어. 말하고 싶을 때 다시 눌러 줘.',quiet:'조용하네. 나는 옆에서 쉬고 있을게. 누르면 또 들을게.',block:'마이크가 막혀서 잘 안 들려. 주소 옆 자물쇠를 눌러서 마이크를 허용해 줄래?',net:'인터넷이 불안해서 잘 못 들었어. 한 번만 더 말해 줄래?',nomic:'마이크를 못 찾았어. 글로 적어 줘도 돼.',tap:['응, 민아야. 나 여기 있어!','불렀어? 뭐든 말해 봐.','헤헤, 간지러워!'],type:'글로 적어도 돼',typeOnly:'여기에 적어 줘',n2:'목소리는 브라우저가 글로 바꿔. ',n3:'나눈 말은 저장하지 않아.'},
 allName:'할 수 있는 일 모두 보기',all(){old=1;stage.querySelector('.st-oni').click();old=0;let n=0;const t=setInterval(()=>{const b=stage.querySelector('.gt-all');if(b){clearInterval(t);if(b.getAttribute('aria-expanded')!=='true')b.click()}else if(++n>30)clearInterval(t)},100)}});
const tips=()=>K.chips(X()).slice(0,3).map(say1);
addEventListener('hashchange',()=>O.state.open&&O.close());
})();
