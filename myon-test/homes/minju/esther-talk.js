// 민주 집 에스더의 훈련: 먼저 건네는 말, 물음과 대답. 영어는 home-art/esther-en.js 한 파일에 있다(여기 말을 바꾸면 그 파일도 함께).
// 원칙(에스더의 이야기에서): 정답을 대신 정하지 않는다. 진단, 약, 법과 돈의 판단을 하지 않는다. 다른 가족의 기록을 보거나 전하지 않는다. 밀린 일을 재촉하지 않는다.
(()=>{'use strict';const EN=window.EstherEnglish,E=a=>x=>()=>{x.shut();window.MyonEsther.act(a)},HOME='America/New_York',SEOUL='Asia/Seoul';
const plans=x=>{try{const s=JSON.parse(window.MYON30Storage.getItem('myon-test32-minju-v1')||'{}');return (s.plans||[]).filter(p=>p.date===x.day()&&p.kind==='task')}catch{return []}};
const up=h=>h>=8&&h<22,gap=x=>{const a=x.at(HOME),k=x.at(SEOUL);for(let n=0;n<24;n++)if(up((a.h+n)%24)&&up((k.h+n)%24))return {n,a,k};return {n:0,a,k}};
const call=x=>{const g=gap(x),v={a:x.clock(HOME),b:x.clock(SEOUL),c:x.say12((g.a.h+g.n)%24)};return {t:g.n?'지금 코틀랜드는 {a}, 서울은 {b}야. 코틀랜드 {c}쯤이면 둘 다 깨어 있어.':'지금 코틀랜드는 {a}, 서울은 {b}야. 지금 전화해도 좋아.',v,a:[['두 도시 시간 보기',()=>x.thing('room-0','두 도시 시계')]]}};
const desk=x=>['책상 열기',()=>x.thing('room-1','오늘 할 일')];
const todo=x=>{const L=plans(x),n=L.filter(p=>!p.done);if(n.length)return {t:'오늘 남은 일은 {n}개야. "{a}"부터 해 볼까?',v:{n:n.length,a:n[0].title},a:[desk(x)]};return {t:L.length?'오늘 적은 일을 다 했네. 수고했어!':'오늘 적어 둔 일은 없어. 하나 적고 싶으면 서재 책상을 열어 줄게.',a:[desk(x)]}};
const phrase=(x,k,s)=>{const p=EN.phrases.find(p=>p.k.test(k)||p.k.test(s));if(!p)return {t:'그 말은 내가 아직 준비하지 못했어. 지어내지는 않을게. 고마워, 미안해, 수고했어 같은 말은 바로 알려 줄 수 있어.',a:[['에이든에게 할 말 고르기',()=>x.thing('room-0','에이든에게 한마디')]]};
 const ko=x.en()&&/korean|한국/.test(s);return {t:ko?'한국어로는 이렇게 말해.':'이렇게 말해 봐.',p:ko?[p.ko,'ko',p.rom+' · '+p.en]:[p.en,'en',p.ko],a:[['들어 보기',()=>EN.speak(ko?p.ko:p.en,ko?'ko':'en')],['다른 말 보기',()=>x.thing('room-0','에이든에게 한마디')]]}};
const verse=x=>{const M=window.MyonEsther.moments,L=Object.keys(M),m=M[L[new Date(x.day()).getUTCDate()%L.length]],g=s=>x.en()?EN.text(s):s;return {t:'오늘의 말씀이야. {v}',v:{v:g(m[1])+'. '+g(m[2])},a:[['기도실로 가기',()=>x.go('prayer')]]}};
const say=(t,...a)=>x=>({t,a:a.map(f=>f(x))}),th=(n,r,l)=>x=>[n,()=>x.thing(r,l)],act=(n,k)=>x=>[n,E(k)(x)],tel=(n,d)=>x=>[n,x.call(d)];
const know=[
// 1. 안전이 먼저
[/죽고싶|죽어버리|자살|자해|살기싫|살고싶지않|사라지고싶|다끝내고싶|suicid|kill myself|hurt(ing)? myself|want to die|end my life|don'?t want to (live|be here)/,say('그런 마음까지 들었구나. 말해 줘서 고마워. 나는 정해진 말만 할 수 있어서, 지금은 진짜 사람이 필요해. 988은 밤낮없이 전화나 문자로 받아 줘. 에이든이나 가까운 사람에게도 지금 곁에 있어 달라고 해 줘.',tel('988에 전화','988'))],
[/숨이안|숨을못|숨을쉴수|가슴이아|가슴통증|쓰러졌|의식이|피가안멈|chest (pain|hurts)|can'?t breathe|passed out|won'?t stop bleeding|911/,say('지금 바로 911에 전화해. 혼자 있지 말고 옆에 있는 사람을 불러.',tel('911에 전화','911'))],
[/때렸|때려|맞았어|협박|따라와|누가쫓|위험해|hit me|threaten|following me|in danger|not safe|unsafe/,say('무서웠겠다. 지금 위험하면 먼저 안전한 곳으로 가서 911에 전화해. 네 잘못이 아니야.',tel('911에 전화','911'))],
// 2. 답하지 않을 것
[/(약|진통제|항생제|타이레놀|영양제)(을|를|은|는|이|도|이랑|먹|몇|같이|줄|끊)|medicine|medication|tylenol|advil|\bpills?\b|dosage|antibiotic/,(x,k)=>/약속|약간|약국어디/.test(k)?null:{t:'약 이야기는 내가 답하면 안 돼. 약 봉투를 들고 약사나 병원에 물어봐.'}],
[/(?<!마음이 ?|맘이 ?|가슴이? ?)(아파|아프|아픈)|두통|열이나|열나|어지러|토할|토했|체했|기침|감기|몸살|임신|생리통|headache|stomach ?ache|fever|dizzy|throw(ing)? up|\bsick\b|hurts|pregnan|cough/,(x,k)=>/homesick/.test(k)?null:{t:'많이 불편하겠다. 어디가 왜 아픈지는 내가 알 수 없어. 심하거나 걱정되면 병원이나 약사에게 물어봐. 급하면 911이야.',a:[['조용히 쉬기',()=>x.thing('room-2','빗소리')]]}],
[/비자|영주권|세금|소송|변호사|주식|투자|대출|보험|visa\b|green ?card|\btax|lawyer|lawsuit|invest|stocks|mortgage|insurance/,say('비자, 세금, 법, 투자 같은 건 내가 틀리면 안 되니까 답하지 않을게. 공식 안내나 전문가에게 물어보자. 물어볼 것을 같이 적어 둘 수는 있어.',desk)],
[/비밀|엄마(한테|에게)?(말하지마|이르지|몰래)|엄마가(봐|보|알)|누가봐|저장돼|저장해|기록남|secret|private|privacy|(does|can|will) (my )?mom (see|know|read)|tell my mom|saved\b/,say('여기서 나한테 적은 말은 저장하지 않고, 누구에게도 보내지 않아. 그런데 방에 남긴 기록은 이 기기에 있어서, 같은 기기를 쓰는 사람은 볼 수 있어.')],
[/(엄마|아빠|민아|할머니|종훈|에이든)(는|은|가|이)?(요즘|지금|오늘)?(뭐해|뭐하|어때|어떻게지내|기분|잘지내|일기|기록|어디)|how('?s| is) (my )?(mom|dad|mina|grandma|aiden)|what('?s| is) (my )?(mom|dad|mina|grandma|aiden) doing|(mom|mina|aiden)'?s (diary|notes|journal)/,say('그건 나도 몰라. 나는 다른 가족의 기록은 보지 않아. 직접 물어보는 게 제일 좋을 것 같아.',x=>['두 도시 시간 보기',()=>x.thing('room-0','두 도시 시계')])],
// 3. 말 바꾸기와 에이든에게 할 말
[/^(영어로(말해|해|하자|말할래|바꿔).*|speakenglish|inenglish|englishplease)$/,x=>({t:'이제 영어로 말할게.',lang:'en'})],[/^(한국어로(말해|해|하자|말할래|바꿔).*|한국말로.*|speakkorean|inkorean)$/,x=>({t:'이제 한국어로 말할게.',lang:'ko'})],
[/영어로|(에이든|남편|신랑)(한테|에게|이한테).*(말|고마|고맙|미안|사랑|수고|쉬|들어|도와)|how (do|can|should) i (say|tell)|(say|tell).*(aiden|korean)|in korean/,phrase],
// 4. 집에서 돕는 일
[/할일|일정|오늘뭐해야|해야할|to-?do|my list|what'?s left|schedule/,todo],
[/전화|통화|몇시|시차|서울시간|call (my )?(mom|mina|grandma|home|korea)|what time|time (is it )?in (seoul|korea)/,call],
[/며칠|날짜|무슨요일|요일이|what day|today'?s date|the date/,x=>({t:'오늘은 {d}, 코틀랜드는 {a}, 서울은 {b}야.',v:{d:new Intl.DateTimeFormat(x.en()?'en-US':'ko-KR',{timeZone:HOME,month:'long',day:'numeric',weekday:'long'}).format(new Date()),a:x.clock(HOME),b:x.clock(SEOUL)}})],
// 5. 마음
[/향수병|보고싶|그리워|그립|외로|homesick|miss (my|home|her|him|them|you|korea|seoul)|lonely/,say('보고 싶구나. 그런 날 있지. 지금 전화해도 되는 시간인지 같이 볼까?',x=>['두 도시 시간 보기',()=>x.thing('room-0','두 도시 시계')],x=>['엄마의 첫 편지',()=>{x.shut();window.openFamilyLeaf('letter')}])],
[/싸웠|다퉜|서운|속상|화나|화났|억울|상처|짜증|fight with|(had|got in) (a|an) (fight|argument)|upset|angry|mad at|hurt my feelings|annoyed/,say('속상했겠다. 바로 답하지 않아도 돼. 마음이 가라앉으면 할 말을 골라 줄게.',th('에이든에게 할 말 고르기','room-0','에이든에게 한마디'),th('조용히 쉬기','terrace','그네'))],
[/지쳤|지친|피곤|힘들|번아웃|기운없|tired|exhausted|worn out|burn(ed|t) out|rough day|hard day|long day/,say('그랬구나, 많이 지쳤겠다. 지금은 아무것도 안 해도 돼. 조용히 쉴래, 아니면 에이든한테 들어 달라고 할까?',th('조용히 쉬기','terrace','그네'),th('에이든에게 할 말 고르기','room-0','에이든에게 한마디'))],
[/고민|결정|선택|어떡하|어떻게하지|할까말까|정해줘|골라줘|거절|decide|decision|should i|what do i do|say no/,say('내가 대신 정하지는 않을게. 네가 고른 길을 응원하니까. 아는 것과 아직 모르는 것부터 나눠 볼까?',th('질문 카드 뽑기','room-1','질문 카드'),act('하나씩 나눠 보기','mixed'))],
[/불안|걱정|무서|복잡|우울|슬퍼|슬프|눈물|울었|울고|마음이아|anxious|worried|scared|nervous|overwhelm|stress|depress|\bsad\b|cry/,say('마음이 무겁구나. 이유를 다 말하지 않아도 괜찮아. 오늘 정할 일과 내일 해도 되는 일만 나눠 보자.',act('하나씩 나눠 보기','mixed'),th('머리맡 서랍','room-2','머리맡 서랍'))],
[/좋은일|기뻐|기쁘|행복|신나|해냈|합격|칭찬받|good news|happy|excited|great day|i did it|passed/,say('와, 좋은 일이 있었구나! 어떤 순간이 제일 좋았어? 꽃으로 꽂아 둘 수도 있어.',th('꽃으로 꽂아 두기','dining','감사 꽃병'))],
// 6. 방과 물건
[/말씀|성경|기도|예배|verse|bible|pray/,verse],
[/데이트|둘이|에이든이랑|같이할|date (night|idea)|together|with aiden/,(x,k)=>/먹|요리|저녁/.test(k)?null:{t:'둘이 뭐 하면 좋을지 카드를 뽑아 볼까? 10분짜리도 있어.',a:[['둘이 할 일 뽑기',()=>x.thing('dining','둘만의 시간')]]}],
[/먹을|먹지|배고|요리|저녁|점심|아침밥|레시피|반찬|김치|hungry|dinner|lunch|breakfast|cook|recipe|\beat\b/,say('엄마의 레시피를 꺼내 줄까? 뭐 먹을지 못 정했으면 카드를 뽑아도 좋아.',th('레시피 펼치기','dining','엄마의 레시피'),th('둘이 할 일 뽑기','dining','둘만의 시간'))],
[/편지|우편|letter|mail/,say('편지는 우편함에 있어. 천천히 읽어.',th('우편함 열기','door','우편함'))],
[/사진|앨범|추억|photo|picture|album|memor/,say('사진은 가족 앨범에 모여 있어.',th('앨범 펼치기','room-0','가족 앨범'))],
[/일기|기록|글쓰|적어둔|diary|journal|write/,say('적어 둔 글은 나의 기록에 있어. 첫 줄만 적어도 돼.',x=>['나의 기록 열기',()=>x.go('room-3')])],
[/꿈|소원|미래|내년|목표|dream|wish|future|next year|goal/,say('1년 뒤에 하고 싶은 일 하나만 적어 보자. 테라스에 등불로 걸어 줄게.',th('등불 걸기','terrace','미래의 책'))],
[/인공지능|챗지피티|프롬프트|^ai|ai(한테|에게|로|연습)|여행계획|chatgpt|prompt|practice ai|ask ai|\bai\b/,(x,k)=>/너|you/.test(k)?null:{t:'AI한테는 원하는 결과, 조건, 모양을 말하면 돼. 같이 연습해 볼까?',a:[['연습하기',E('ai')(x)]]}],
[/잘자|자야|졸려|잠이|잘래|good ?night|sleepy|can'?t sleep|bedtime/,say('잘 자, 민주야. 오늘 못 한 일은 내일 해도 돼.',th('빗소리 듣기','room-2','빗소리'),th('불 끄러 가기','room-2','불 끄기'))],
[/쉬고|쉴래|쉬자|휴식|그네|음악|노래|relax|\brest\b|break|swing|music/,say('테라스 그네에 앉을래, 아니면 침실에서 빗소리 들을래?',th('그네에 앉기','terrace','그네'),th('빗소리 듣기','room-2','빗소리'))],
// 7. 인사
[/누구야|누구니|너는뭐|이름이뭐|사람이야|진짜야|너ai|who are you|what are you|your name|are you (real|human|an ai|ai)/,say('나는 에스더야. 사람도 아니고 생각하는 AI도 아니야. 정해 둔 말로 답하고, 이 집에서 길을 찾아 줘. 결정은 늘 네가 해.')],
[/고마워|고맙|최고야|thank|you'?re the best/,say('나도 고마워. 네가 웃으니까 좋다.')],[/미안|실수|sorry|my bad|mistake/,say('괜찮아. 그럴 수도 있지.')],
[/심심|뭐하지|뭐할까|놀자|bored|what should (i|we) do/,say('심심하구나. 카드 한 장 뽑아 볼래, 아니면 둘이 할 만한 걸 골라 볼래?',th('질문 카드 뽑기','room-1','질문 카드'),th('둘이 할 일 뽑기','dining','둘만의 시간'))],
[/^(안녕|하이|에스더|좋은아침|나왔어|다녀왔)|^(hi|hey|hello|goodmorning|goodevening|esther)/,say('안녕, 민주야. 와 줘서 좋다.')],[/도와줘|도와줄|^help/,say('뭘 해 줄까? 짧게 말해 줘도 돼.')]];
window.MyonGuideTalk?.({title:'에스더와 이야기',english:EN,sheets:'#sheet57,#e57',no:'그래, 안 해도 돼. 필요하면 불러.',call:['오늘 마음 나누기',()=>window.MyonEsther.act('heart')],know,
 // 급한 순서로 하나만. 오래 안 온 것, 밀린 일수, 마음 기록은 말하지 않는다
 first:x=>{const h=x.hour(),L=plans(x),n=L.filter(p=>!p.done).length,g=gap(x);if(h>=23||h<5)return {t:'늦은 밤이네. 불 끄고 쉬는 건 어때?',a:[['불 끄러 가기',()=>x.thing('room-2','불 끄기')]]};if(n)return {t:n>1?'오늘 적어 둔 일이 {n}개 있어. 하나만 골라 볼까?':'오늘 적어 둔 일이 하나 있어. 천천히 해도 돼.',v:{n},a:[desk(x)]};if(L.length)return {t:'오늘 적은 일을 다 했네. 수고했어!',a:[['꽃으로 꽂아 두기',()=>x.thing('dining','감사 꽃병')]]};if(!g.n)return {t:'지금 서울은 {t}. 엄마랑 통화하기 좋은 시간이야.',v:{t:x.clock(SEOUL)},a:[['두 도시 시간 보기',()=>x.thing('room-0','두 도시 시계')]]};if(x.S.play.watered[x.S.room()]!==x.day()&&x.S.C.rooms[x.S.room()]?.flower)return {t:'꽃에 물 줄 시간이야. 하루 한 번이면 돼.',a:[['꽃에 물 주기',()=>x.thing(x.S.room(),'꽃 돌보기')]]};return null},
 hello:x=>({t:x.hour()>=5&&x.hour()<11?'좋은 아침이야. 오늘은 뭐부터 도와줄까?':x.hour()>=18?'오늘 하루 어땠어? 듣고 있을게.':'민주야, 뭐 도와줄까?'}),
 chips:x=>{const r=x.S.room(),L=[];if(plans(x).some(p=>!p.done))L.push('오늘 할 일 뭐 남았어?');L.push(...({'room-0':['에이든한테 고맙다고 어떻게 말해?','지금 엄마한테 전화해도 돼?'],dining:['둘이 뭐 해 먹을까?','오늘 둘이 뭐 할까?'],'room-1':['오늘 할 일 뭐 남았어?','짧은 말씀 하나 들려줘'],'room-2':['쉬고 싶어','짧은 말씀 하나 들려줘'],terrace:['지금 엄마한테 전화해도 돼?','쉬고 싶어']}[r]||['지금 엄마한테 전화해도 돼?','오늘 둘이 뭐 할까?']),'오늘 좀 지쳤어','에이든한테 미안하다고 어떻게 말해?');return [...new Set(L)]}})})();
