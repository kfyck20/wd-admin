/* 온이가 아는 말(존댓말). 고칠 때는 이 파일만 고친다.
   원칙: 모르는 것은 모른다고 한다. 진단, 약, 투자, 보험의 판단을 하지 않는다. 가족의 기록을 보거나 전하지 않는다. 재촉하지 않는다. */
(()=>{'use strict';
/* ---- 날짜와 시각 ---- */
const DAY=864e5,W='일월화수목금토',NUM={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12};
const seoul=()=>new Date(Date.now()+324e5),iso=d=>d.toISOString().slice(0,10),plus=n=>iso(new Date(+seoul()+n*DAY)),dow=s=>new Date(s+'T00:00:00Z').getUTCDay();
const gap=s=>Math.round((Date.parse(s)-Date.parse(plus(0)))/DAY),said=s=>{const n=gap(s),b=`${+s.slice(5,7)}월 ${+s.slice(8)}일 ${W[dow(s)]}요일`;return n===0?'오늘':n===1?'내일':n===2?'모레':b},full=s=>{const n=gap(s),b=`${+s.slice(5,7)}월 ${+s.slice(8)}일 ${W[dow(s)]}요일`;return n>=0&&n<3?['오늘','내일','모레'][n]+', '+b:b};
const clock=t=>{const h=+t.slice(0,2),m=+t.slice(3);return (h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'')};
// 말에서 날짜와 시각을 떼어 낸다. 나머지가 제목이 된다
function when(q){let s=q,date='',time='',m;const cut=x=>{s=s.replace(x,' ')};
 if(m=s.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/)){const y=seoul().getUTCFullYear(),f=y=>{const d=new Date(Date.UTC(y,m[1]-1,+m[2]));return d.getUTCMonth()===m[1]-1&&d.getUTCDate()===+m[2]?iso(d):''};date=f(y);if(date&&gap(date)<0)date=f(y+1);cut(m[0])}
 else if(m=s.match(/(오늘|내일|모레|글피)/)){date=plus({오늘:0,내일:1,모레:2,글피:3}[m[1]]);cut(m[0])}
 else if(m=s.match(/(\d{1,2})\s*일\s*(뒤|후)/)){date=plus(+m[1]);cut(m[0])}
 else if(m=s.match(/(이번\s*주|다음\s*주|담주)?\s*([월화수목금토일])요일/)){const t=seoul().getUTCDay(),w=W.indexOf(m[2]);if(m[1]){const mon=-((t+6)%7);date=plus(mon+(w+6)%7+(/이번/.test(m[1])?0:7))}else date=plus((w-t+7)%7);cut(m[0])}
 else if(m=s.match(/(?<![\d월])(\d{1,2})일(?!\s*(동안|간))/)){const d=seoul();let y=d.getUTCFullYear(),o=d.getUTCMonth();if(+m[1]<d.getUTCDate())o++;const r=new Date(Date.UTC(y,o,+m[1]));if(r.getUTCDate()===+m[1]){date=iso(r);cut(m[0])}}
 else if(/오늘밤|이따|저녁에/.test(s))date=plus(0);
 const ap=s.match(/(오전|아침|새벽|오후|낮|점심|저녁|밤)/)?.[1]||'';
 if(m=s.match(/(?:(오전|아침|새벽|오후|낮|점심|저녁|밤)에?\s*)?(\d{1,2}|열한|열두|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*시(?!간)\s*(?:(\d{1,2})\s*분|(반))?\s*(에|쯤|까지|부터)?/)||(m=s.match(/()(\d{1,2}):(\d\d)()()/))){let h=NUM[m[2]]||+m[2],n=m[4]?30:+(m[3]||0);const a=m[1]||ap;if(h<=24&&n<60){if(/오전|아침|새벽/.test(a))h=h===12?0:h;else if(/오후|점심|저녁|낮/.test(a))h=h<12?h+12:h;else if(a==='밤')h=h===12?24:h>=6&&h<12?h+12:h;else if(h>=1&&h<8)h+=12;if(h===24){h=0}time=String(h).padStart(2,'0')+':'+String(n).padStart(2,'0');cut(m[0])}}
 return {date,time,rest:s.replace(/\s+/g,' ').trim()}}
/* ---- 일정 ---- */
const ADD=/(넣어|적어|추가|등록|기록해|메모해|기억해|잡아|올려)\s*(줘|주세요|줄래|둬|놔|달라|해|요|$)|(추가|등록)해|잊지\s*(않게|말)/,LIST=/일정|할\s*일|스케줄|스케쥴|약속|계획/;
const name=s=>s.replace(ADD,' ').replace(/(나의\s*집\s*)?(일정|달력|할\s*일|스케줄)(에다가|에다|에|으로|로|을|를|도|이|좀)?(?=\s|$)/g,' ').replace(/(온이야|있다고|있다|있어요?|가야\s*(해|돼)|잡혔어|좀|꼭|해\s*줘|줘|주세요|하게|하는\s*거|하는\s*것|이라고|라고)(?=\s|$|[.!?])/g,' ').replace(/[.!?~]/g,' ').replace(/^\s*(에|은|는|에는|까지|부터|쯤)\s+/,' ').replace(/\s+/g,' ').trim().replace(/(을|를|에|도)$/,x=>x).replace(/([가-힣]{2,})(을|를)$/,'$1');
const at=(P,d)=>P.agenda().filter(x=>x.date===d).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')),tell=x=>(x.time?clock(x.time)+' ':'')+x.title;
function read(P,d){const L=at(P,d),R=L.filter(x=>!x.done),w=said(d),l=[P.agendaLink()];if(!L.length)return {t:`${w}은 적어 두신 일정이 없어요. ${gap(d)===0?'천천히 보내셔도 돼요.':'말씀하시면 제가 넣어 드릴게요.'}`.replace(/([모내])(레|일)은/,(m,a,b)=>a+b+(b==='레'?'는':'은')),a:l};if(!R.length)return {t:`${w} 일은 모두 마치셨어요. 애쓰셨어요.`,joy:1,a:l};return {t:`${w} 일정은 ${R.length}건이에요. ${R.slice(0,4).map(tell).join(', ')}${R.length>4?' 그리고 더 있어요':''}.`,a:l}}
function week(P){const L=P.agenda().filter(x=>!x.done&&gap(x.date)>=0&&gap(x.date)<7).sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99')));return L.length?{t:`이레 안에 ${L.length}건이 있어요. ${L.slice(0,4).map(x=>said(x.date)+' '+tell(x)).join(', ')}${L.length>4?' 그리고 더 있어요':''}.`,a:[P.agendaLink()]}:{t:'이레 안에는 적어 두신 일정이 없어요.',a:[P.agendaLink()]}}
function plan(q,P){const w=when(q),title=name(w.rest).slice(0,60);if(!title||/^(일정|할일|하나|새로|뭐|그거|이거|그것)$/.test(title.replace(/\s/g,'')))return {t:'네, 넣어 드릴게요. 언제, 무슨 일인지 한 번에 말씀해 주세요. "내일 세 시 미용실"처럼요.'};const date=w.date||plus(0);
 return {t:`${said(date)} ${w.time?clock(w.time)+' ':''}${title}, 이렇게 넣을까요?`,card:{when:full(date)+(w.time?' '+clock(w.time):''),title,save:()=>P.add({type:w.time?'event':'task',title,date,time:w.time,memo:'',done:false}),done:`네, 넣었어요. ${said(date)}${w.time?' '+clock(w.time):''}, 일정에서 언제든 보실 수 있어요.`}}}
function finish(k,P){const L=at(P,plus(0)).filter(x=>x.type==='task'&&!x.done),x=L.find(x=>{const t=x.title.replace(/\s/g,'');return k.includes(t)||t.length>2&&k.includes(t.slice(0,-1))});return x?{t:`${x.title}, 마치셨어요? 마친 것으로 적어 둘게요.`,card:{when:'오늘 할 일',title:x.title,yes:'네, 마쳤어요',save:()=>P.done(x),done:'잘하셨어요! 마친 것으로 적었어요.'}}:null}
/* ---- 마을의 곳들 ---- */
const PLACE=[['oni','온이의 집',/온이(의|네)?집|온이집/,'제가 지내는 집이에요. 동화 온이들이 일하는 곳도 있어요.'],['myhome','나의 집',/나의집|우리집|내집|대표님집/,'대표님의 집이에요. 거실, 서재, 침실, 기도실이 있어요.'],['minju','민주의 집',/민주(의|네)?(집|한테가|에게가|보러)|민주집/,'민주의 라일락 집이에요. 에스더가 맞아 줘요.'],['mina','민아의 집',/민아(의|네)?(집|한테가|에게가|보러)|민아집/,'민아의 장미 집이에요. 모찌와 랑떼가 정원에서 놀아요.'],['mill','종훈의 아지트',/아지트|종훈(의|네)?(집|방)/,'종훈 님의 아지트예요. 차고와 작업실이 있어요.'],['parents','부모님 집',/부모님(의)?집|할머니(네)?집|어머니집|엄마집|친정/,'부모님 집이에요. 큰 단추로 편하게 쓰실 수 있어요.'],['church','예수나무교회',/예수나무|교회/,'예배와 말씀이 있는 곳이에요.'],['grace','은혜의 뜰',/은혜의?뜰|공동체/,'함께 기도하고 나누는 신앙공동체예요.'],['tree','성장의 나무',/성장의?나무|벚나무/,'지나온 시간을 꽃으로 보는 나무예요.'],['health','건강생활센터',/건강(생활)?센터|건강관리/,'물 마시기와 걷기처럼 몸을 돌보는 곳이에요.'],['tower','시계탑',/시계탑/,'서울과 코틀랜드의 시각이 함께 보여요.'],['stop','마을 정류장',/정류장|버스|택시|기차|교통/,'버스와 길을 알아보는 곳이에요.'],['hq','사옥',/사옥|본사|회사|사무실|출근|이음온|업무센터|두레온/,'일하는 곳이에요. 이음온과 업무센터로 이어져요.'],['day','온이의 하루',/온이의하루|하루동행/,'제가 대표님의 하루를 함께 걷는 곳이에요.'],['library','기억 도서관',/기억(의)?도서관/,'지난 기억을 모아 둔 도서관이에요.']];
const go=(P,[k,n,,d],about)=>about?{t:`${n}은요, ${d} 가 보실래요?`.replace(/([가-힣])은요/,(m,c)=>c+((c.charCodeAt(0)-44032)%28?'은요':'는요')),a:[['가 볼래요',()=>P.go(k)]]}:P.here===k?{t:'지금 계신 곳이 바로 여기예요. 편히 쉬세요.'}:{t:`네, ${n}${(c=>c&&c!==8?'으로':'로')((n.charCodeAt(n.length-1)-44032)%28)} 모실게요.`,go:()=>P.go(k)};
/* ---- 마음과 이야기 ---- */
const pick=L=>L[Math.random()*L.length|0],say=(...L)=>()=>({t:pick(L)}),tel=(t,n,d)=>()=>({t,a:[[n,()=>{location.href='tel:'+d}]]});
const ye=s=>s+((s.charCodeAt(s.length-1)-44032)%28?'이에요':'예요');const city=z=>new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
const CARE=[
[/죽고싶|죽어버리|자살|자해|살기싫|살고싶지않|사라지고싶|다끝내고싶/,tel('그런 마음까지 드셨군요. 말씀해 주셔서 고마워요. 지금은 저보다 사람의 목소리가 필요해요. 109는 밤낮없이 받아요. 가까운 분께도 곁에 있어 달라고 해 주세요.','109에 전화','109')],
[/숨이안|숨을못|숨을쉴수|숨이막|가슴이(아파|조여)|가슴통증|쓰러졌|쓰러지셨|의식이|피가안멈|마비|말이어눌|119/,tel('지금 바로 119에 전화하세요. 혼자 계시지 말고 곁의 분을 부르세요.','119에 전화','119')]];
const TALK=[
[/(약|진통제|혈압약|영양제)(을|를|은|는)?(먹|몇|같이|줄|끊)/,say('약은 제가 말씀드리면 안 돼요. 약 봉투를 들고 약사님이나 병원에 물어봐 주세요.')],
[/(마음|맘|가슴)이(아프|아파|무거)|우울|슬퍼|슬프|눈물|울었|울고/,say('마음이 무거우시군요. 말씀 안 하셔도 괜찮아요. 제가 잠깐 곁에 있을게요.','많이 힘드셨나 봐요. 오늘은 잘하려고 하지 않으셔도 돼요.')],
[/아파|아프|두통|어지러|열이나|감기|몸살|허리|무릎/,P=>({t:'많이 불편하시겠어요. 왜 아프신지는 제가 알 수 없어요. 심하거나 오래가면 꼭 병원에 가 보세요.',a:[['건강생활센터',()=>P.go('health')]]})],
[/주식|코인|투자|대출|세금|소송|보험금/,say('그건 제가 판단해 드리면 안 되는 일이에요. 공식 안내나 전문가에게 확인해 주세요.')],
[/힘들|지쳤|지친|피곤|번아웃|기운없|고단|쉬고싶|쉴래|퇴근/,P=>({t:pick(['오늘도 많이 애쓰셨어요. 지금은 아무것도 안 하셔도 돼요.','고단하셨죠. 잠깐 앉아서 숨부터 고르세요.']),a:P.rest()})],
[/화나|화가|짜증|속상|서운|억울/,say('속상하셨겠어요. 바로 답하지 않으셔도 돼요. 마음이 가라앉은 다음에 해도 늦지 않아요.')],
[/불안|걱정|무서|긴장|떨려/,say('걱정이 되시는군요. 오늘 꼭 하실 것 하나만 정하고, 나머지는 내일로 넘겨 두어요.')],
[/외로|보고싶|그리워|그립/,P=>({t:'보고 싶으시군요. 짧게라도 안부를 보내 보시면 어떨까요?',a:P.miss()})],
[/신나|기뻐|기쁘|행복|좋은일|해냈|합격|잘됐|성공/,()=>({t:pick(['와, 정말요? 저까지 신나요!','정말 잘됐어요! 오늘은 마음껏 기뻐하세요.']),joy:1})],
[/(민주|민아|종훈|엄마|아빠|부모님|할머니|에이든)(는|은|가|이|님은|님이)?(요즘|지금|오늘)?(뭐해|뭐하|어때|어떻게지내|기분|어디)/,()=>({t:'그건 저도 몰라요. 가족의 기록은 제가 들여다보지 않아요. 직접 안부를 물어보시면 더 반가워할 거예요.'})],
[/코틀랜드|미국(은|시간|몇시)|민주(는|한테|에게)?.*(몇시|시간|전화)|시차/,()=>{const t=city('America/New_York'),h=+t.slice(0,2);return {t:`코틀랜드는 지금 ${ye(clock(t))}. ${h>=8&&h<22?'지금 연락하셔도 좋겠어요.':'자고 있을 수 있어요. 조금 뒤가 좋겠어요.'}`}}],
[/몇시|지금시간|시간이/,()=>({t:`지금 ${ye(clock(city('Asia/Seoul')))}.`})],[/며칠|날짜|무슨요일|요일이/,()=>{const s=plus(0);return {t:`오늘은 ${+s.slice(5,7)}월 ${+s.slice(8)}일, ${W[dow(s)]}요일이에요.`}}],
[/날씨|비와|비오|눈와|눈오|더워|추워|우산|미세먼지/,say('바깥 날씨는 제가 아직 볼 수 없어요. 나가시기 전에 휴대폰 날씨를 한 번 봐 주세요.')],
[/(랑|이랑|하고|같이)(밥|식사|차).*(싶|그리)/,P=>({t:'같이 드시면 참 좋겠어요. 먼저 안부 한 줄 보내 보세요.',a:P.miss()})],[/먹었(어|다|지|네)/,()=>({t:'잘하셨어요! 든든하시겠어요.',joy:1})],
[/뭐먹|먹을까|배고|점심|저녁밥|아침밥|식사/,P=>({t:'끼니는 꼭 챙기세요. 따뜻한 국 한 그릇이면 좋겠어요.',a:P.meal()})],
[/말씀|성경|기도|예배|찬양/,P=>({t:'조용히 앉아 한 구절만 읽어도 좋아요. 기도실로 모실까요?',a:P.pray()})],
[/할수있|뭘해|뭐해줘|도와줄|도와줘|사용법|어떻게써/,P=>({t:'오늘 일정을 읽어 드리고, 새 일정을 넣고, 가고 싶은 곳으로 모셔요. 편하게 이야기하셔도 돼요.',a:P.tips().slice(0,2)})],
[/누구야|누구니|너는뭐|이름이|사람이야|진짜야|ai야|너ai/,say('저는 마이온의 온이예요. 사람은 아니고, 대표님 곁에서 마을 일을 돕는 친구예요.')],
[/고마워|고맙|감사해|수고|잘했어|최고|예쁘|귀여|사랑해/,()=>({t:pick(['헤헤, 저도 고마워요.','그 말씀에 힘이 나요!','저도 대표님이 참 좋아요.']),joy:1})],
[/미안/,say('괜찮아요. 저는 대표님 편이에요.')],[/바보|못해|답답|별로/,say('답답하셨죠. 죄송해요. 짧게 한 번만 더 말씀해 주시겠어요?')],
[/심심|놀아|놀자|재밌|재미/,P=>({t:'그럼 저랑 마을 한 바퀴 어떠세요? 성장의 나무 아래가 참 예뻐요.',a:[['성장의 나무로',()=>P.go('tree')]]})],
[/노래(해|불러)|춤/,()=>({t:'랄라라, 바람이 살랑, 오늘도 마이온. 어때요, 저 잘하죠?',joy:1})],
[/잘자|자야|졸려|잘게|굿나잇/,say('안녕히 주무세요. 오늘 못 하신 일은 내일 저랑 해요.')],
[/다녀올게|나갔다|나간다|외출/,say('잘 다녀오세요! 휴대폰이랑 열쇠 챙기셨죠?')],[/다녀왔|왔어|나왔어|돌아왔/,()=>({t:'다녀오셨어요? 기다리고 있었어요!',joy:1})],
[/^(안녕|하이|온이|좋은아침|굿모닝|반가|여보세요|거기있)/,()=>({t:pick(['안녕하세요, 대표님! 반가워요.','네, 대표님! 저 여기 있어요.']),joy:1})]];
function answer(q,k,P){for(const [r,f] of CARE)if(r.test(k))return f(P);
 if(ADD.test(q)&&!/열어|보여/.test(k))return plan(q,P);
 const w=when(q);if(w.date&&w.time&&!/[?]|뭐|있어\?|알려|몇/.test(q)&&!LIST.test(q)&&name(w.rest))return plan(q,P);
 if(/(다했|했어|끝냈|끝났|마쳤|먹었)/.test(k)){const f=finish(k,P);if(f)return f}
 if(LIST.test(q)&&/열어|보여|화면/.test(k)&&!w.date)return {t:'네, 일정을 열어 드릴게요.',go:P.agendaLink()[1]};
 if(LIST.test(q)||/오늘뭐(있|하|해)|뭐해야|바빠|내일뭐/.test(k))return /이번주|일주일|한주|다음주/.test(k)&&!/요일/.test(k)?week(P):read(P,w.date||plus(0));
 if(/편지|우편|메일|소식/.test(k))return P.mail(k);
 if(/불(꺼|끄|켜)|(밤|저녁|낮|아침)(으로|로)|어둡게|환하게|밝게/.test(k)){const n=/꺼|끄|밤|저녁|어둡/.test(k);P.light(n);return {t:n?'네, 불을 낮췄어요. 아늑하죠?':'네, 환하게 켰어요.'}}
 const own=P.find?.(k,q);if(own)return own;
 const far=/가자|갈래|가줘|가고|가볼|데려|열어|보여|들어가|어디|이동|으로$|로$|보러/.test(k),about=/뭐|무엇|어떤|소개|궁금|설명/.test(k),p=PLACE.find(p=>p[2].test(k));
 if(p&&(far||about||k.replace(p[2],'').length<3))return go(P,p,about&&!/가자|가줘|데려/.test(k));
 if(/둘러|구경|마을(가|보)|공간찾|어디(로)?(갈|가)/.test(k))return {t:'네, 마을을 펼쳐 드릴게요. 가고 싶은 곳을 눌러 주세요.',go:P.all};
 for(const [r,f] of TALK)if(r.test(k))return f(P);return p?go(P,p,1):null}
const unknown=(q,P)=>({t:pick(['그 말씀은 제가 아직 못 배웠어요. 지어내지 않을게요. 대신 이런 건 할 수 있어요.','아직 모르는 말씀이에요. 아는 척하지 않을게요. 이런 건 도와드릴 수 있어요.']),tips:1,a:P.tips()});
function hello(P){const h=seoul().getUTCHours(),L=at(P,plus(0)).filter(x=>!x.done),n=`${String(h).padStart(2,'0')}:${String(seoul().getUTCMinutes()).padStart(2,'0')}`,next=L.find(x=>x.time&&x.time>=n)||L.find(x=>!x.time),hi=h>=23||h<5?'아직 안 주무셨어요?':h<11?'대표님, 좋은 아침이에요.':h<17?'대표님, 어서 오세요.':'대표님, 오늘도 애쓰셨어요.';return {t:hi+' '+(next?`${next.time?clock(next.time)+'에 ':'오늘 '}${next.title} 있으세요.`:'무엇을 도와드릴까요?'),tips:1,a:P.tips()}}
window.MyonOniWords={answer,unknown,hello,when,name}})();
