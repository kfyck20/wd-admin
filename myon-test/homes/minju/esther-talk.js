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
[/빗소리|\brain/,say('그래, 같이 가자.',th('빗소리 듣기','room-2','빗소리'))],
[/쉬고|쉴래|쉬자|휴식|그네|음악|노래|relax|\brest\b|break|swing|music/,say('테라스 그네에 앉을래, 아니면 침실에서 빗소리 들을래?',th('그네에 앉기','terrace','그네'),th('빗소리 듣기','room-2','빗소리'))],
// 7. 인사
[/누구야|누구니|너는뭐|이름이뭐|사람이야|진짜야|너ai|who are you|what are you|your name|are you (real|human|an ai|ai)/,say('나는 에스더, 민주의 비서야. 요리와 미국 생활, 오늘 할 일을 도와줘. 생각하는 AI는 아니라서 미리 알아본 것만 답하고, 결정은 늘 네가 해.')],
[/고마워|고맙|최고야|thank|you'?re the best/,say('나도 고마워. 네가 웃으니까 좋다.')],[/미안|실수|sorry|my bad|mistake/,say('괜찮아. 그럴 수도 있지.')],
[/심심|뭐하지|뭐할까|놀자|bored|what should (i|we) do/,say('심심하구나. 카드 한 장 뽑아 볼래, 아니면 둘이 할 만한 걸 골라 볼래?',th('질문 카드 뽑기','room-1','질문 카드'),th('둘이 할 일 뽑기','dining','둘만의 시간'))],
[/^(안녕|하이|에스더|좋은아침|나왔어|다녀왔)|^(hi|hey|hello|goodmorning|goodevening|esther)/,say('안녕, 민주야. 와 줘서 좋다.')],[/도와줘|도와줄|^help/,say('뭘 해 줄까? 짧게 말해 줘도 돼.')]];
/* 비서의 일(요리, 미국 생활)은 esther-life.js에 있다. 안전과 몸에 관한 다섯 가지 다음, 나머지 말보다 먼저 */
const Z=window.EstherLife,WEB=u=>()=>window.open(u,'_blank','noopener');
if(Z)know.splice(5,0,...Z.COOK.slice(9,10).concat(Z.COOK.filter((_,i)=>i!==9)).map(c=>[c[0],(x,k,s)=>Z.LIFE.some(([r,,,o])=>o?.lines&&r.test(k)&&(!o.when||o.when.test(k)))||/보내|부쳐|가져가|mail|send|대신|사야|뭘사|뭐사/.test(k)?null:{t:c[1]+' 만들기',cook:c}]),...Z.LIFE.map(([r,t,,o={}])=>[r,(x,k)=>o.when&&!o.when.test(k)?null:{t,life:o,a:o.src?[['공식 누리집',WEB(o.src[1])]]:[]}]),
 [/집밥|한국음식|한식|뭐만들|만들수있|whatcan(you|we|i)(cook|make)|koreanfood/,x=>({t:'집밥 중에 내가 같이 만들 수 있는 게 열두 가지야. 먹고 싶은 걸 말해 줘.',dishes:1})]);
const K={title:'에스더와 이야기',english:EN,sheets:'#sheet57,#e57',no:'그래, 안 해도 돼. 필요하면 불러.',call:['오늘 마음 나누기',()=>window.MyonEsther.act('heart')],know,
 // 급한 순서로 하나만. 오래 안 온 것, 밀린 일수, 마음 기록은 말하지 않는다
 first:x=>{const h=x.hour(),L=plans(x),n=L.filter(p=>!p.done).length,g=gap(x);if(h>=23||h<5)return {t:'늦은 밤이네. 불 끄고 쉬는 건 어때?',a:[['불 끄러 가기',()=>x.thing('room-2','불 끄기')]]};if(n)return {t:n>1?'오늘 적어 둔 일이 {n}개 있어. 하나만 골라 볼까?':'오늘 적어 둔 일이 하나 있어. 천천히 해도 돼.',v:{n},a:[desk(x)]};if(L.length)return {t:'오늘 적은 일을 다 했네. 수고했어!',a:[['꽃으로 꽂아 두기',()=>x.thing('dining','감사 꽃병')]]};if(!g.n)return {t:'지금 서울은 {t}. 엄마랑 통화하기 좋은 시간이야.',v:{t:x.clock(SEOUL)},a:[['두 도시 시간 보기',()=>x.thing('room-0','두 도시 시계')]]};if(x.S.play.watered[x.S.room()]!==x.day()&&x.S.C.rooms[x.S.room()]?.flower)return {t:'꽃에 물 줄 시간이야. 하루 한 번이면 돼.',a:[['꽃에 물 주기',()=>x.thing(x.S.room(),'꽃 돌보기')]]};return null},
 hello:x=>({t:x.hour()>=5&&x.hour()<11?'좋은 아침이야. 오늘은 뭐부터 도와줄까?':x.hour()>=18?'오늘 하루 어땠어? 듣고 있을게.':'민주야, 뭐 도와줄까?'}),
 chips:x=>{const r=x.S.room(),L=[];if(plans(x).some(p=>!p.done))L.push('오늘 할 일 뭐 남았어?');L.push(...({'room-0':['오늘 챙길 거 알려 줘','에이든한테 고맙다고 어떻게 말해?'],dining:['김치찌개 어떻게 끓여?','불고기 고기는 뭘 사?'],'room-1':['오늘 챙길 거 알려 줘','병원 예약 영어로 어떻게 해?'],'room-2':['쉬고 싶어','짧은 말씀 하나 들려줘'],terrace:['지금 엄마한테 전화해도 돼?','쉬고 싶어']}[r]||['오늘 챙길 거 알려 줘','불고기 어떻게 해?']),'오늘 좀 지쳤어','에이든한테 미안하다고 어떻게 말해?');return [...new Set(L)]}};
/* 살아 있는 에스더(oni-live): 걸어 나와 듣고, 우리말과 영어로 답한다. 아는 말은 위의 것 그대로 쓰고, 앞의 창과 기능 목록은 "할 수 있는 일 모두 보기"에 있다.
   이 줄은 안내 창(guide-talk.js)보다 먼저 눌림을 받아야 하므로 MyonGuideTalk보다 앞에 둔다 */
const O=window.MyonOni,N=window.MyonOniWhen,stage=document.querySelector('#stage');let old=0;
if(O&&N&&stage)addEventListener('click',e=>{if(old||!e.target.closest?.('.st-oni')||!window.MyonLens||!window.MyonGuide||!stage.classList.contains('lens')||stage.dataset.pray||stage.dataset.sleep||stage.dataset.swing||stage.dataset.tv)return;e.stopImmediatePropagation();e.preventDefault();if(!stage.dataset.lens){EN.ready();O.open()}},true);
window.MyonGuideTalk?.(K);
const S=window.MyonFamily;if(!O||!N||!stage||!S||!window.MyonGuide)return;
// 방 안의 "영어로 들어 보기"도 같은 목소리로
{const say=S.speak,hush=S.hush;S.speak=(t,l)=>/^en/.test(l||'')&&EN.has(t)?EN.speak(t,'en'):(EN.stop(),say(t,l));S.hush=()=>{EN.stop();hush()}}
// 오늘과 내일은 민주가 사는 곳의 날짜로
N.shift=()=>Date.parse(S.day()+'T12:00:00Z')-Date.now();
const G=window.MyonGuide,X=G.ctx,T=X.T,en=X.en,form=()=>document.getElementById('mj-plan-form'),all=()=>{try{return JSON.parse(window.MYON30Storage.getItem('myon-test32-minju-v1')||'{}').plans||[]}catch{return []}};
let was='';const pick=L=>{const M=L.filter(x=>x!==was);return was=M[Math.random()*M.length|0]||L[0]},leave=f=>()=>{O.close();f()},say1=q=>[T(q),()=>O.ask(T(q))],last=s=>(s.charCodeAt(s.length-1)-44032)%28,tips=()=>K.chips(X).slice(0,3).map(say1);
/* 영어로 소리 낼 때: 시각이나 이름이 들어가는 말은 화면에 적고, 소리는 미리 만들어 둔 짧은 말로 */
const ALOUD={'지금 코틀랜드는 {a}, 서울은 {b}야. 지금 전화해도 좋아.':['Here are both clocks. Go ahead and call.'],'지금 코틀랜드는 {a}, 서울은 {b}야. 코틀랜드 {c}쯤이면 둘 다 깨어 있어.':["Here are both clocks. It's a little early to call, so let's wait until you're both up."],'오늘 남은 일은 {n}개야. "{a}"부터 해 볼까?':["Here's what's left for today. Want to start with this one?"],'오늘은 {d}, 코틀랜드는 {a}, 서울은 {b}야.':["Here's today's date and both clocks."],'오늘 적어 둔 일이 {n}개 있어. 하나만 골라 볼까?':['You have a few things on your list. Want to pick just one?'],'지금 서울은 {t}. 엄마랑 통화하기 좋은 시간이야.':["It's a good time to call your mom."],'{d} {a}, 이렇게 적어 둘까?':['Should I put this on your list?'],'{d} 적어 둔 일은 {a}.':["Here's what you have that day."],'{d}, 아직 적어 둔 일이 없어. 하나 적어 볼까?':['Nothing that day yet. Want to add something?'],...(window.EstherLife?.ALOUD||{}),'오늘의 말씀이야. {v}':v=>["Here's today's verse.",v.v]};
/* 우리말도 고르신 1번 목소리 파일로. 값이 들어가는 말은 화면에 적고, 소리는 짧은 말로. 파일이 없는 말(의료, 이민 안내)은 기기 목소리로 읽는다 */
const SORI={'지금 코틀랜드는 {a}, 서울은 {b}야. 지금 전화해도 좋아.':'두 곳 시간을 적어 뒀어. 지금 전화해도 좋아.','지금 코틀랜드는 {a}, 서울은 {b}야. 코틀랜드 {c}쯤이면 둘 다 깨어 있어.':'두 곳 시간을 적어 뒀어. 지금은 조금 이르니까, 둘 다 깨어 있을 때 전화하자.','오늘 남은 일은 {n}개야. "{a}"부터 해 볼까?':'오늘 남은 일이야. 이것부터 해 볼까?','오늘은 {d}, 코틀랜드는 {a}, 서울은 {b}야.':'오늘 날짜랑 두 곳 시간이야.','오늘 적어 둔 일이 {n}개 있어. 하나만 골라 볼까?':'오늘 적어 둔 일이 몇 가지 있어. 하나만 골라 볼까?','지금 서울은 {t}. 엄마랑 통화하기 좋은 시간이야.':'지금 엄마랑 통화하기 좋은 시간이야.','{d} {a}, 이렇게 적어 둘까?':'이렇게 적어 둘까?','{d} 적어 둔 일은 {a}.':'그날 적어 둔 일이야.','{d}, 아직 적어 둔 일이 없어. 하나 적어 볼까?':'그날은 아직 적어 둔 일이 없어. 하나 적어 볼까?','{a}은 {d}이야. {n}일 남았어.':'날짜를 찾아 뒀어.'};
const out=(t,v)=>{const x=T(t,v);if(!en())return {t:x,s:!EN.has(x)&&SORI[t]||x};const A=ALOUD[t];return {t:x,s:typeof A==='function'?A(v):A||[x]}};
/* 비서의 대답: 사실은 카드에, 누리집과 확인한 날을 함께. 요리는 한 가지씩 */
let pot=null;const site=o=>o.src?o.src[0]+' · '+(en()?'checked '+US(Z.CHECKED,{month:'short',day:'numeric',year:'numeric'}):N.said(Z.CHECKED).replace(/^(오늘|내일|모레)$/,+Z.CHECKED.slice(5,7)+'월 '+ +Z.CHECKED.slice(8)+'일').replace(/ .요일/,'')+' 확인'):'';
const phraseOf=p=>({...out('이렇게 말해 봐.'),act:'teach',p:[p[0],'en',p[1]],a:[[T('다시 듣기'),()=>O.say(p[0],'en')],[T('천천히 듣기'),()=>O.say(p[0],'en',{slow:1})]]});
const asked=q=>/영어로|뭐라고말|how (do|should) i say|in english/i.test(q);
function life(a,q){const o=a.life,foot=site(o),lines=(o.lines||[]).map(l=>l[en()?1:0]);if(o.p&&asked(q)&&!/^how do i make a doctor/i.test(q))return phraseOf(o.p);return {...out(a.t),...(lines.length||foot||o.pic?{note:{lines,foot,pic:PIC(o.pic)},act:o.pic==='basket'?'shop':'note'}:{}),a:[...(o.tel?[[T(o.tel[0]),()=>{location.href='tel:'+o.tel[1].replace(/-/g,'')}]]:[]),...(o.p?[[T('영어로 뭐라고 해?'),()=>O.reply(phraseOf(o.p))]]:[]),...(o.src?[[T('공식 누리집'),WEB(o.src[1])]]:[])]}}
const PIC=n=>n?'esther-pics/'+n+'.webp':'',list=c=>({pic:PIC(c.pic),lines:[c[en()?5:4]],foot:T('엄마만의 방법은 "엄마의 레시피"에 있어.')}),nameOf=c=>c[en()?2:1];
function shop(c){const d=N.plus(0),title=T('장보기: {a}',{a:en()?c[2]:c[7]}).slice(0,100);O.reply({...out('{d} {a}, 이렇게 적어 둘까?',{d:said(d),a:title}),act:'shop',card:{when:full(d),title,save:()=>write(d,title)}})}
function cook(c){pot={c,i:-1};return {...out('{a}, 두 사람 몫이고 {n}분쯤 걸려. 한 가지씩 같이 할까?',{a:nameOf(c),n:c[3]}),act:'cook',note:list(c),a:[[T('만들기 시작'),()=>O.reply(step(1))],[T('장 볼 것 적기'),()=>shop(c)]]}}
function step(n){const c=pot.c,L=c[6];pot.i=Math.max(0,Math.min(L.length,pot.i+n));if(pot.i>=L.length){pot=null;return {...out('다 됐다! 맛있게 먹어.'),joy:1}}const i=pot.i;return {...out(L[i][0]),act:'cook',note:{pic:PIC(c.pic),head:nameOf(c)+'  '+(i+1)+' / '+L.length,lines:[]},a:[[T('다음'),()=>O.reply(step(1))],[T('재료 다시 보기'),()=>O.reply({...out(L[i][0]),s:[],act:'cook',note:list(c),a:[[T('다음'),()=>O.reply(step(1))]]})]]}}
function kitchen(k){if(!pot)return null;if(pot.i<0&&/^(응|네|그래|좋아|yes|yeah|sure|ok)$/.test(k))return step(1);if(/^(시작|시작해|시작하자|start|letsgo|다음|다음은|다했어|했어|됐어|다됐어|계속|next|done|ok(ay)?next|whatsnext|nextstep|keepgoing)$/.test(k))return step(1);if(/^(이전|앞으로|아까거|back|goback|previous)$/.test(k))return step(-1);if(/^(다시|다시말해줘|한번더|뭐라고|again|repeat|sayitagain|sayagain)$/.test(k))return step(pot.i<0?1:0);if(/^(재료|재료다시|ingredients)/.test(k)){const c=pot.c;return {...out(T(c[6][Math.max(0,pot.i)][0])),t:nameOf(c),s:[],act:'cook',note:list(c),a:[[T('다음'),()=>O.reply(step(1))]]}}return null}
// 명절과 마감, 오늘 챙길 것
function feast(k,q){const f=Z.DAYS.find(d=>d[3].test(k)||d[3].test(q.toLowerCase()));if(!f||/떡국|선물|gift/.test(k))return null;const n=N.gap(f[0]),a=f[en()?2:1];if(n<0)return out('그 명절의 올해 날짜는 아직 확인하지 못했어.');const kr=/설날|추석|어버이날/.test(f[1]),x=n?out('{a}은 {d}이야. {n}일 남았어.',{a,d:full(f[0]).replace(/^.*?, (?=\d)/,''),n}):out('오늘이 {a}이야!',{a});if(!en())x.t=x.t.replace(a+'은',a+(last(a)?'은':'는'));x.act='date';if(!kr)return x;const b=out('한국은 하루가 먼저 시작돼. 전날 저녁에 전화하면 한국은 그날 아침이야.');return {...x,t:x.t+' '+b.t,s:[].concat(x.s,b.s)}}
function brief(){const L=plans(X).filter(p=>!p.done),g=gap(X),soon=[...Z.DUE.map(d=>[d[0],d[en()?2:1],60]),...Z.DAYS.map(d=>[d[0],d[en()?2:1],45])].map(([d,t,w])=>[N.gap(d),t,w]).filter(([n,,w])=>n>=0&&n<=w).sort((a,b)=>a[0]-b[0]).slice(0,3);
 return {...out('오늘 챙길 것만 모아 뒀어.'),act:'date',note:{lines:[en()?(L.length?'Today: '+L.slice(0,2).map(p=>p.title).join(', '):'Nothing on your list today'):(L.length?'할 일: '+L.slice(0,2).map(p=>p.title).join(', '):'오늘 적어 둔 일은 없어'),en()?'Seoul: '+X.clock(SEOUL)+(g.n?'':' (good time to call)'):'서울은 '+X.clock(SEOUL)+(g.n?'':', 통화하기 좋아'),...soon.map(([n,t])=>t+(en()?': '+(n?n+' days':'today'):', '+(n?n+'일 남음':'오늘')))]},a:[[T('책상 열기'),leave(()=>X.thing('room-1','오늘 할 일'))]]}}
function work(k,q){if(!Z)return null;const c=kitchen(k);if(c)return c;if(pot?.i<0)pot=null;if(/챙길|챙겨야|브리핑|오늘어때$|brief|what should i know|what'?s going on today/i.test(k)||/what should i know|brief me/i.test(q))return brief();const v=Z.convert(q);if(v)return {...out('계산해 뒀어.'),note:{lines:v.split('|').map(t=>en()?t.replace('한국 계량컵','Korean cup'):t.replace('US cup','미국 컵'))}};return feast(k,q)}
// 어느 말에 어느 몸짓을: 마음이 힘든 말은 안아 주기, 날짜와 할 일은 달력, 두 곳 시간은 통화. 급한 말(911, 988)에는 몸짓을 얹지 않는다
const HUG=/^(보고 싶구나|속상했겠다|그랬구나, 많이 지쳤|마음이 무겁구나)/,CAL=/^오늘(은 \{d\}| 남은 일은| 적어 둔 일| 적은 일을)/,PHONE=/^지금 (코틀랜드는|서울은)/;
const dress=(a,q='')=>{if(a.cook)return cook(a.cook);if(a.life)return life(a,q);if(a.dishes)return {...out(a.t),note:{lines:[Z.COOK.map(c=>nameOf(c)).join(', ')]}};const r=out(a.t,a.v),p=a.p;return {...r,p,a:p?[[T('다시 듣기'),()=>O.say(p[0],p[1])],[T('천천히 듣기'),()=>O.say(p[0],p[1],{slow:1})]]:(a.a||[]).map(([n,f])=>[T(n),leave(f)]),joy:/좋은 일이|수고했어!|와 줘서|네가 웃으니까/.test(a.t),...(/편지는/.test(a.t)?{act:'give'}:p?{act:'teach'}:HUG.test(a.t)?{act:'hug'}:CAL.test(a.t)?{act:'date'}:PHONE.test(a.t)?{act:'phone'}:{})}};
/* 영어로 말한 날짜와 시각 */
const WD=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'],MO=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],US=(d,o)=>new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...o}).format(new Date(d+'T00:00:00Z'));
const said=d=>{if(!en())return N.said(d);const n=N.gap(d);return n===0?'today':n===1?'tomorrow':US(d,{weekday:'long',month:'long',day:'numeric'})},full=d=>{if(!en())return N.full(d);const n=N.gap(d);return (n===0?'Today, ':n===1?'Tomorrow, ':'')+US(d,{weekday:'long',month:'long',day:'numeric'})},clock=t=>{if(!en())return N.clock(t);const h=+t.slice(0,2);return (h%12||12)+t.slice(2)+(h<12?' AM':' PM')};
function when(q){if(/[가-힣]/.test(q))return N.when(q);let s=' '+q+' ',date='',time='',m;const cut=x=>{s=s.replace(x,' ')};
 if(m=s.match(/\b(the )?day after tomorrow\b/i)){date=N.plus(2);cut(m[0])}else if(m=s.match(/\b(today|tonight|tomorrow)\b/i)){date=N.plus(/tomorrow/i.test(m[1])?1:0);cut(m[0])}
 else if(m=s.match(/\bin (\d+|a|two|three) (day|week)s?\b/i)){date=N.plus(({a:1,two:2,three:3}[m[1].toLowerCase()]||+m[1])*(/week/i.test(m[2])?7:1));cut(m[0])}
 else if(m=s.match(/\b(?:on )?(this |next )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/i)){const w=WD.indexOf(m[2].toLowerCase()),t=N.dow(N.plus(0));date=N.plus((w-t+7)%7+(/next/i.test(m[1]||'')&&(w-t+7)%7<7-t?7:0));cut(m[0])}
 else if(m=s.match(/\b(?:on )?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})(?:st|nd|rd|th)?\b/i)){const y=+N.plus(0).slice(0,4),f=y=>new Date(Date.UTC(y,MO.indexOf(m[1].toLowerCase()),+m[2])).toISOString().slice(0,10);date=f(y);if(N.gap(date)<0)date=f(y+1);cut(m[0])}
 if(m=s.match(/\b(?:at )?noon\b/i)){time='12:00';cut(m[0])}else if(m=s.match(/\b(?:at |by )?(\d{1,2})(?::(\d\d))?\s*(am|pm|a\.m\.|p\.m\.)(?=\W)/i)||s.match(/\b(?:at|by) (\d{1,2})(?::(\d\d))?(?: o'?clock)?\b/i)){let h=+m[1];const a=m[3]||'';if(h<=23){if(/p/i.test(a))h=h%12+12;else if(/a/i.test(a))h%=12;else if(h&&h<8)h+=12;time=String(h).padStart(2,'0')+':'+(m[2]||'00');cut(m[0])}}
 return {date,time,rest:s.replace(/\s+/g,' ').trim()}}
const ADD=/^(please |can you |could you )*(add|put|remind me|write down|jot down|note( down)?|schedule|don'?t let me forget)\b/i;
const name=s=>{if(/[가-힣]/.test(s))return N.name(s);s=s.replace(ADD,' ').replace(/\b(to|on|in|onto) (my |the )?(list|plan|calendar|schedule|to-?do list)\b/ig,' ').replace(/[.!?]+\s*$/,'').replace(/\s+/g,' ').trim().replace(/^(to|that|about|a task)\s+/i,'').replace(/\s+(please|for me)$/i,'').replace(/\s+(on|at|by)$/i,'');return s&&s[0].toUpperCase()+s.slice(1)};
// 적기: 서재 책상에 있는 그 칸을 대신 채운다. "응" 하거나 누른 뒤에만
const write=(date,title)=>{const f=form(),e=f?.elements;if(!e)return false;const keep=[e.date.value,e.kind.value,e.title.value];e.date.value=date;e.kind.value='task';e.title.value=title;f.dispatchEvent(new Event('submit',{cancelable:true}));[e.date.value,e.kind.value,e.title.value]=keep;e.date.dispatchEvent(new Event('change'));return all().some(p=>p.date===date&&p.title===title)};
function plan(q){const w=when(q),n=name(w.rest).slice(0,60);if(!n||/^(일정|할일|하나|뭐|그거|이거|그것|something|it|this|that)$/i.test(n.replace(/\s/g,'')))return out('그래. 언제, 뭐 하는 거야? "내일 세 시 장보기"처럼 말해 줘.');const d=w.date||N.plus(0),title=(w.time?clock(w.time)+' ':'')+n;return {...out('{d} {a}, 이렇게 적어 둘까?',{d:said(d),a:title}),act:'date',card:{when:full(d),title,save:()=>write(d,title)}}}
function read(q){const d=when(q).date;if(!d||d===N.plus(0))return null;const L=all().filter(p=>p.date===d&&!p.done).slice(0,3).map(p=>'"'+p.title+'"').join(', ');return L?out('{d} 적어 둔 일은 {a}.',{d:said(d),a:L}):out('{d}, 아직 적어 둔 일이 없어. 하나 적어 볼까?',{d:said(d)})}
// 안전에 관한 말은 언제나 위의 대답이 먼저
const urgent=(k,s)=>know.slice(0,5).some(([r])=>r.test(k)||r.test(s));
function ours(k,q){if(urgent(k,q.toLowerCase()))return null;
 const w=work(k,q);if(w)return w;
 if((ADD.test(q)||N.ADD.test(q))&&!/마음|일기|편지|꽃/.test(k))return plan(q);
 if(N.LIST.test(q)||/뭐있|뭐해야/.test(k)||/\b(what|anything|plans?|list|schedule)\b/i.test(q)){const a=read(q);if(a)return a}
 const did=(/(했어|했다|끝냈|끝났|마쳤|다함)$/.test(k)||/\b(done|did|finished)\b/i.test(q))&&all().find(p=>p.date===N.plus(0)&&!p.done&&k.includes(p.title.toLowerCase().replace(/^.*\d(시|분| am| pm)\s*/,'').replace(/[\s.,!?]/g,'').slice(0,5)));if(did)return {...out('벌써 했어? 정말 잘했다! 책상에서 동그라미 쳐 둘까?'),joy:1,a:[[T('책상 열기'),leave(()=>X.thing('room-1','오늘 할 일'))]]};return null}
// 말을 건 나라 말로 답한다
const tune=q=>{const ko=/[가-힣]/.test(q),l=ko?'ko':/[a-z]+['’]?[a-z]*\s+[a-z]+/i.test(q)||/^(hi|hey|hello|help|thanks|sorry|esther)\b/i.test(q)?'en':'';if(l&&l!==G.lang()){G.lang(l);O.label()}};
const GOING=/(틀어|열어|보여|들려|펼쳐|켜|꺼)(줘|줄래|주라)?$|(가자|갈래|하러가)$/,GOEN=/^(please |can you |could you )*(open|show|play|take me|go to|let'?s go|turn o)/i,find=q=>{const F=s=>s.toLowerCase().replace(/\s/g,''),w=q.toLowerCase().split(/\s+/).map(F).filter(x=>x.length>1);return (window.MyonNest?.source?.().list||[]).map(x=>x[0]).filter((t,i,L)=>L.indexOf(t)===i&&w.some(x=>/[가-힣]/.test(x)?F(t).includes(x.slice(0,2)):x.length>3&&F(EN.text(t)).includes(x))).slice(0,2)};
const TALK={who:'민주',title:'에스더와 이야기',mic:'에스더에게 말하기',hear:'듣고 있어. 누르면 멈춰',think:'생각하고 있어',stop:'누르면 멈춰',write:'응, 적어 둘게. 잠깐만.',saved:'적어 뒀어. 잊지 않게 나도 기억할게.',unsaved:'지금은 적어 두지 못했어. 책상을 열어서 직접 적어 줄래?',yes:'적어 줘',no:'아니야',sure:'응',where:'이 기기의 나의 계획에 적어 둘게.',keep:'그래, 그대로 둘게. 마음 바뀌면 또 말해 줘.',fine:'그래, 괜찮아. 나 여기 있을게.',bye:'응, 쉬고 있어. 부르면 바로 올게.',secret:'그런 번호는 소중하니까 나한테도 말하지 마. 그것만 빼고 다시 말해 줄래?',listen:'응, 듣고 있어. 편하게 말해 줘.',hush:'응, 잠깐 멈췄어. 말하고 싶을 때 다시 눌러 줘.',quiet:'조용하네. 나는 곁에서 쉬고 있을게. 누르면 또 들을게.',block:'마이크가 막혀 있어서 잘 안 들려. 주소 옆 자물쇠를 눌러서 마이크를 허용해 줄래?',net:'인터넷이 불안해서 잘 못 들었어. 한 번만 더 말해 줄래?',nomic:'마이크를 못 찾았어. 글로 적어 줘도 돼.',type:'글로 적어도 돼',typeOnly:'여기에 적어 줘',n1:'',n2:'목소리는 브라우저가 글로 바꿔.',n3:'나눈 말은 저장하지 않아. 내 목소리는 컴퓨터가 만든 소리야.',on:'소리 켜짐',off:'소리 꺼짐',shut:'닫기',send:'보내기'},TAP=['응, 민주야. 나 여기 있어.','불렀어? 천천히 말해 줘.','네가 오면 집이 환해져.'];
O.start({name:'에스더',here:'minju',pitch:1.04,night:()=>S.night(),agendaLink:()=>[T('책상 열기'),leave(()=>X.thing('room-1','오늘 할 일'))],
 // 노아의 에스더 여섯 몸짓(발 위치가 같다). 차례: 0~3 서기(눈 감기, 작은 입, 큰 입), 4 5 손 흔들기, 6~8 손 내밀고 말하기(큰 입, 다문 입, 작은 입), 9 10 듣기, 11 기뻐하기, 12~14 요리(다문 입, 말하기, 눈 감기), 15~17 적기, 18~20 걷기
 sheet:{src:S.C.guide.src.replace(/[^/]*$/,'minju-guide-lilac-moves.webp'),n:21,w:360,h:602,acts:{idle:[[0,2600],[1,170],[0,1900],[1,150],[0,180],[1,150]],hi:[[4,900],[5,160],[4,700]],walk:[[18,130],[19,130],[20,130],[19,130],[18,130],[19,130],[20,130],[19,130]],listen:[[9,2100],[10,160]],think:[[0,900],[1,500]],write:[[15,500],[17,160]],
  speak:[[6,140],[8,110],[7,100],[6,130],[8,120],[7,140],[6,120],[8,110],[6,130],[7,160],[8,110],[6,140],[7,120]],joy:[[11,500],[3,160],[11,500]],give:[[6,300],[7,800]],cook:[[13,140],[12,110],[13,130],[12,100],[13,120],[12,150],[13,110],[14,140]],'cook-rest':[[12,2400],[14,160]],note:[[16,140],[15,110],[16,130],[15,110],[16,120],[15,150],[16,130],[17,140]],'note-rest':[[15,2300],[17,160]],phone:[[23,150],[21,110],[23,130],[21,120],[23,160],[21,150],[23,120],[21,130],[22,140]],'phone-rest':[[21,2400],[22,160]],shop:[[26,150],[24,110],[26,130],[24,120],[26,160],[24,150],[26,120],[24,130],[25,140]],'shop-rest':[[24,2400],[25,160]],teach:[[29,150],[27,110],[29,130],[27,120],[29,160],[27,150],[29,120],[27,130],[28,140]],'teach-rest':[[27,2400],[28,160]],date:[[32,150],[30,110],[32,130],[30,120],[32,160],[30,150],[32,120],[30,130],[31,140]],'date-rest':[[30,2400],[31,160]],hug:[[35,150],[33,110],[35,130],[33,120],[35,160],[33,150],[35,120],[33,130],[34,140]],'hug-rest':[[33,2400],[34,160]]},more:{src:S.C.guide.src.replace(/[^/]*$/,'minju-guide-lilac-errands.webp'),n:15}},
 lang:{get:()=>G.lang(),name:()=>en()?'한국어로':'English',flip(){G.lang(en()?'ko':'en');return out(en()?'이제 영어로 말할게.':'이제 한국어로 말할게.')}},
 say:(t,l,o)=>EN.clip(t,o.slow),hush:()=>EN.stop(),
 talk:new Proxy({},{get:(_,k)=>k==='tap'?TAP.map(t=>T(t)):TALK[k]?T(TALK[k])+(k==='n2'?' ':''):TALK[k]}),
 words:{answer(q,k){tune(q);const o=ours(k,q);if(o)return o;const a=G.answer(q);if(!a||!a.t)return null;if(a.lang){G.lang(a.lang);O.label();return out(a.t)}const r=dress(a,q);if(a.cook||a.life||a.dishes)return r;if((GOING.test(k)||GOEN.test(q))&&!a.v&&!a.p&&r.a.length&&!urgent(k,q.toLowerCase()))return {...out(pick(['좋아, 내가 먼저 가 있을게.','그래, 같이 가자.'])),go:r.a[0][1]};return r},
  unknown(q){const F=find(q);return F.length?{...out('그건 내가 답을 몰라. 비슷한 걸 찾아 뒀어.'),a:F.map(t=>[en()?EN.text(t):t,leave(()=>X.run(t))])}:{...out(pick(['음, 그건 아직 내가 몰라. 지어내지는 않을게. 대신 이런 건 어때?','미안, 그건 아직 못 배웠어. 이런 건 도와줄 수 있어.'])),tips:1,a:tips()}},
  hello(){const h=X.hour(),late=h>=23||h<5,hi=pick(late?['민주야, 아직 안 잤어?']:h<11?['민주야, 잘 잤어?','좋은 아침, 민주야.']:h<17?['민주야, 왔구나. 반가워.','민주야, 밥은 먹었어?']:['민주야, 오늘도 애썼어.','민주야, 왔구나. 기다렸어.']),f=!/밥은|잘 잤어/.test(hi)&&K.first(X),a=f?dress(f):{...out(h>=17?pick(['오늘 어땠어? 나 듣고 있어.','편하게 말해 줘. 다 들을게.']):'편하게 말해 줘. 다 들을게.'),tips:1,a:tips()},b=out(hi);return {...a,t:b.t+' '+a.t,s:[].concat(b.s,a.s)}}},
 tips,get allName(){return T('할 수 있는 일 모두 보기')},all(){old=1;stage.querySelector('.st-oni').click();old=0;let n=0;const t=setInterval(()=>{const b=stage.querySelector('.gt-all');if(b){clearInterval(t);if(b.getAttribute('aria-expanded')!=='true')b.click()}else if(++n>30)clearInterval(t)},100)}});
addEventListener('hashchange',()=>O.state.open&&O.close());
})();
