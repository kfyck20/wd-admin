/* 조이(종훈의 아지트), 루디아(은혜의 뜰), 쉼터의 온이(교회, 건강, 시계탑). 기능 목록 대신 걸어 나와 묻고 답한다.
   원래 있던 기능은 그 단추를 대신 눌러 준다. 앞의 목록은 "할 수 있는 일 모두 보기"에 그대로 있다. 기록의 내용은 읽지 않는다(조이의 오늘 할 일 제목만).
   원칙: 진단, 약, 돈의 판단을 하지 않는다. 가족과 공동체의 기록을 전하지 않는다. 모르는 것은 모른다고 한다. */
(()=>{'use strict';const me=document.currentScript,who=me.dataset.who,root=new URL('../',me.src).href,S=window.MyonFamily,stage=document.querySelector('#stage'),O=window.MyonOni,W=window.MyonOniWords,N=window.MyonOniWhen;if(!S||!stage||!O||!W)return;
const nest=()=>window.MyonNest,pick=W.pick,tell=q=>[q,()=>O.ask(q)],shut=f=>()=>{O.close();f()};
/* 원래 단추 누르기: 그 단추가 있는 방으로 가서 누른다 */
const ready=(r,f,n=0)=>{if(S.room()===r&&nest()?.source&&!stage.classList.contains('ln-walk'))return f();if(n<40)setTimeout(()=>ready(r,f,n+1),150)};
const has=(t)=>Object.keys(S.C.more).filter(r=>S.C.more[r].some(x=>x[0]===t)),inRoom=(r,f)=>{const now=S.room()===r;if(!now)S.go(r);setTimeout(()=>ready(r,f),now?60:800)};
function run(t){const L=has(t),r=L.includes(S.room())?S.room():L[0];if(r)return inRoom(r,()=>nest().run(t));const q=Object.keys(S.C.rooms).find(r=>S.C.rooms[r].things.some(x=>x[0]===t));if(q)inRoom(q,()=>{[...S.world().querySelectorAll('.st-hit')].find(b=>b.dataset.n===t)?.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))})}
const B=(t,n)=>[n||t,shut(()=>run(t))],G=(r,n)=>[n,shut(()=>S.go(r))],call=(n,d)=>[n,()=>{location.href='tel:'+d}],say=(t,...a)=>()=>({t:Array.isArray(t)?pick(t):t,a});
const far=k=>/(열어|보여|펼쳐|틀어|켜|눌러|해)(줘|주세요|줄래|줄래요|봐)(요)?$|(가자|심을래|하자|걷자|갈래|갈래요|할래|할래요|볼래|볼래요|적을래|쓸래)$/.test(k);
const WAY={oni:'rooms/oni/oniDesign.html',myhome:'rooms/merge-review/test73.html#living',minju:'rooms/merge-review/minju/test73.html#door',mina:'rooms/13/mina47/test73.html#my-door',mill:'rooms/merge-review/mill/test73.html#my-door',parents:'rooms/parents/',church:'rooms/church/',grace:'rooms/grace/',tree:'rooms/oni/oniDesign.html#my-tree',health:'rooms/core30/health.html',tower:'rooms/clock/',stop:'rooms/station/',hq:me.dataset.hq||'saok/',day:'rooms/oni/day.html',library:'rooms/oni/library.html'};
const HOME=h=>new URL('rooms/merge-review/test73.html'+h,root).href,go=k=>{O.close();location.href=new URL(WAY[k],root).href},to=(n,k)=>[n,()=>go(k)],home=(n,h)=>[n,()=>{location.href=HOME(h)}];
const village=()=>{location.href=new URL('village/',root).href},light=n=>{nest()?.source?.().lights.find(b=>b.dataset.l===(n?'night':'day'))?.click();document.querySelector('.oni-live')?.classList.toggle('night',n)};
/* 대표님의 일정: 마을, 나의 집과 같은 기록함 */
const KEY='myon-test31-study-v1',load=()=>{const r=window.MYON30Storage.getItem(KEY);if(!r)return {agenda:[],people:[],records:[],days:{}};const d=JSON.parse(r);if(!Array.isArray(d.agenda)||!Array.isArray(d.people)||!Array.isArray(d.records)||!d.days)throw Error('invalid');return d},save=d=>window.MYON30Storage.setItem(KEY,JSON.stringify(d));
const HERS={agenda:()=>{try{return load().agenda}catch{return []}},add(r){const d=load();d.agenda.push({id:crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2),...r});save(d)},done(x){const d=load(),r=d.agenda.find(y=>y.id===x.id);if(!r)return false;r.done=true;save(d)},agendaLink:()=>home('일정 열기','#study/schedule'),mail:()=>({act:'give',t:'편지는 나의 집 우편함에 있어요. 같이 가 보실래요?',a:[home('우편함 열기','#door/mail')]})};
const SELF=[/누구야|누구니|누구세요|너는뭐|이름이|사람이야|사람이에요|ai야|너ai/];
const BOSS=/비밀|누가봐|저장돼|기록남/;
const WHO={
/* ---- 종훈의 아지트: 조이 ---- */
joy:{name:'조이',here:'mill',call:'종훈님',art:{src:new URL('rooms/merge-review/family-assets/mill-guide.webp',root).href,w:360,h:364,skin:['#fad3b1','#fad3b1','#f8cfab'],line:'#24453a',eyes:[[132,144,9.5,17],[202,139,9,17]],mouth:[170,163.5,16,11.5]},
 know:[
 [/사고(났|나|야)|넘어졌|부딪|박았|미끄러졌/,say('어디 다치신 데는 없으세요? 먼저 안전한 곳으로 비키세요. 다치셨으면 119, 사고는 112로 바로 전화하세요.',call('119에 전화','119'),call('112에 전화','112'))],
 [/운전중|달리는중|가는중/,say('지금은 길만 보세요! 멈추신 다음에 말씀하셔도 저 여기 있어요.')],
 [/단가|얼마야|콜/,say('단가판 보시게요? 방금 받은 건도 톡톡 눌러 남겨 두실 수 있어요.',B('오늘의 단가판'),B('한 건 메모'))],
 [/얼마벌|벌었|성적|수입|정산|목표|매출/,say('오늘도 부지런히 달리셨네요. 성적표 같이 펴 볼까요?',B('오늘 성적표'),B('주간 성적표'))],
 [/시동|출근|나가볼까|달리자|달려/,say(['좋아요! 헬멧, 타이어, 브레이크부터 톡톡톡 보고 나가요.','오늘도 안전이 먼저예요. 세 가지만 보고 출발해요!'],B('출발 전 확인'),B('시동 걸기'))],
 [/퇴근|마감|집에갈|그만할/,say('오늘도 정말 고생하셨어요. 무사히 오신 게 제일 좋아요. 하루 마무리할까요?',B('하루 마무리'),G('my-home','우리 집으로'))],
 [/정비|오일|체인|타이어|브레이크|수리|고장/,say('바이크도 쉬어 가며 봐 줘야 오래가요. 정비 수첩 펴 드릴게요. 소리나 느낌이 이상하면 타지 마시고 정비소에 먼저 보여 주세요.',B('정비 수첩'),B('안전 점검'))],
 [/비와|비오|눈와|눈오|미끄|추워|더워|날씨/,say('저는 아직 바깥 날씨를 못 봐요. 길이 젖은 날은 천천히 가세요. 한 건 덜 해도 괜찮아요.')],
 [/할일|일정/,()=>{const L=[...document.querySelectorAll('#joy-tasks li')].filter(l=>l.querySelector('input')&&!l.querySelector('input').checked).map(l=>l.querySelector('span')?.textContent||'').filter(Boolean);return {t:L.length?'남은 건 '+L.slice(0,3).map(t=>'"'+t+'"').join(', ')+(L.length>3?', 그리고 조금 더 있어요':'')+'. 하나씩 해요!':'적어 두신 일이 없어요. 오늘은 마음이 가볍겠어요.',a:[B('오늘 할 일')]}}],
 [/생각(났|이나)|아이디어|번뜩|메모/,say('오, 잊기 전에 상자에 쏙 넣어 둬요!',B('번뜩 상자'))],
 [/귀찮|답장|붙여|복사/,say('귀찮은 건 저한테 주세요. 글을 붙여 넣으시면 같이 정리해요.',B('복사한 글 붙이기'))],
 [/심심|놀자|재밌|종이|바구니/,say('종이 던지기 한 판 어때요? 저 오늘 감이 좋아요!',B('종이 던지기'))],
 [/커피|쉬고싶|쉴래|쉬자|지쳤|지친|피곤|힘들|고단/,say(['많이 고단하셨죠. 바이크 잠깐 세우고 십 분만 쉬어요.','오늘 정말 애쓰셨어요. 커피 한 잔 하고 가요. 콜은 또 와요.'],G('my-room','작업실에서 쉬기'),B('수면과 컨디션'))],
 [/나의집|우리집|집으로|집에가/,say('좋죠! 집에 가면 제일 편하시잖아요.',G('my-home','우리 집으로'))],
 [/작업실/,say('작업실로 같이 가요!',G('my-room','작업실로'))],[/차고/,say('차고로 같이 가요!',G('my-garage','차고로'))],
 [/온이(의|네)?집/,say('온이네 집이에요. 같이 가 보실래요?',to('온이의 집으로','oni'))]],
 self:'저 조이예요! 사람은 아니지만 종훈님 길동무예요. 달리시는 날도 쉬시는 날도 여기 있을게요.',
 hello:h=>h>=22||h<5?['종훈님, 이제 오셨어요? 늦었네요.','종훈님, 밤길 조심히 오셨죠?']:h<11?['종훈님, 좋은 아침이에요!','종훈님, 잘 주무셨어요?']:h<17?['종훈님, 오셨어요? 반가워요!','종훈님, 점심은 드셨어요?']:['종훈님, 오늘도 고생 많으셨어요.','종훈님, 기다리고 있었어요!'],next:['뭐부터 도와드릴까요?','편하게 말씀하세요.'],
 tips:()=>({'my-room':['오늘 할 일 뭐 있어?','번뜩 생각났어','심심해'],'my-home':['오늘 좀 지쳤어','할 일 적어 줘','차고로 가자']}[S.room()]||['이제 출근할게','오늘 성적 보여 줘','오늘 좀 지쳤어']).map(tell),rest:()=>[G('my-room','작업실에서 쉬기')],
 plan(q){const w=N.when(q),t=N.name(w.rest).slice(0,60);if(!t)return {t:'좋아요! 무슨 일인지 말씀해 주세요. "내일 체인 기름칠"처럼요.'};const d=w.date||N.plus(0),title=(w.time?N.clock(w.time)+' ':'')+t;return {t:N.said(d)+' '+title+', 이렇게 적어 둘까요?',card:{when:N.full(d),title,done:'적어 뒀어요! 같이 챙겨요.',save(){const f=document.getElementById('joy-task-form'),s=document.getElementById('joy-task-status');if(!f)return false;s.textContent='';f.elements.date.value=d;f.elements.title.value=title;f.requestSubmit();return /저장했/.test(s.textContent)}}}},link:()=>B('오늘 할 일'),where:'이 기기의 작업실 할 일에 들어가요.'},
/* ---- 은혜의 뜰: 루디아. 공동체가 함께 쓰는 곳이라 가족 집 이야기와 일정은 하지 않는다 ---- */
lydia:{name:'루디아',here:'grace',only:1,art:{src:new URL('rooms/grace/live/lydia.webp',root).href,w:369,h:502,skin:['#e6bd99','#f4cfb2','#edc7a8'],line:'#3a2320',eyes:[[124,167,15,20],[238,157,15,20]],mouth:[185,194.5,22,13]},
 know:[
 [/약(을|먹|은)|진통제|혈압약/,say('약은 제가 말씀드리면 안 돼요. 약 봉투 들고 약사님께 꼭 여쭤봐 주세요.')],
 [/슬퍼|슬프|눈물|울었|마음이(아|무)|우울|외로|힘들|지쳤|지친|피곤|고단/,()=>({t:pick(['많이 힘드셨죠. 여기서는 아무 말씀 안 하셔도 괜찮아요. 위로의 말씀 하나 펴 드릴까요?','애쓰셨어요. 벤치에 잠깐 앉아 계세요. 제가 곁에 있을게요.']),a:[heart(0),B('벤치에 앉기')]})],
 [/불안|걱정|무서|두려|떨려/,()=>({t:'마음이 놓이지 않으시죠. 다 들고 계시지 말고, 잠깐 내려놓으셔도 돼요.',a:[heart(5),B('함께 기도하기')]})],
 [/화나|화가|속상|서운|미워|용서/,()=>({t:'많이 속상하셨겠어요. 서둘러 괜찮아지지 않으셔도 돼요. 사랑의 말씀을 같이 볼까요?',a:[heart(3),B('함께 기도하기')]})],
 [/고민|결정|선택|지혜/,()=>({t:'쉽지 않은 일이시군요. 제가 정해 드리진 못하지만, 지혜의 말씀을 같이 펴 볼게요.',a:[heart(2),B('함께 기도하기')]})],
 [/감사(일기|꽃|할|한|하)|고마운일|꽃(심|을)/,say('참 좋아요. 한 줄이면 꽃 한 송이가 피어요.',B('감사 꽃 심기'),B('지난 감사'))],
 [/기도(제목|부탁)|중보/,say('같이 기도할게요. 중보기도는 들어가신 다음 나누실 수 있어요.',B('중보기도'),B('함께 기도하기'))],
 [/응답/,say('응답받은 기도, 다시 보시면 힘이 나실 거예요.',B('응답받은 기도'))],[/기도/,say('네, 같이 기도해요. 적지 않으셔도 돼요. 한 줄씩 천천히 따라오시면 돼요.',B('함께 기도하기'))],
 [/찬송|찬양|노래/,say('좋아요, 찬송가 펴 드릴게요.',B('찬송가'))],[/예배|방송/,say('예배 방송을 켜 드릴까요?',B('예배 방송'))],
 [/간직|표시한/,say('간직해 두신 말씀이 모여 있어요.',B('간직한 말씀'))],[/말씀|성경|구절/,say('오늘 펼쳐진 말씀이 있어요. 같이 읽어요.',B('말씀책','오늘의 말씀'),B('간직한 말씀'))],
 [/묵상|조용|쉬고|쉴래|쉬자|벤치/,say('새소리 들으면서 천천히 쉬세요.',B('벤치에 앉기'),B('묵상실'))],
 [/저녁|하루(를)?(돌아|마무리)|잘자|자야|졸려/,say('오늘도 애쓰셨어요. 마음에 남은 순간 하나만 떠올려 볼까요?',B('저녁 돌아보기'))],
 [/신앙여정|8주|여정/,say('한 주에 한 걸음이면 충분해요. 같이 걸어요.',B('8주 신앙 여정'))],[/사랑실천|봉사|안부|돕/,say('작은 안부 하나가 큰 위로가 돼요.',B('사랑 실천'))],
 [/임원|공간안내|어디에뭐|둘러|구경/,say('공간 안내를 펴 드릴게요. 천천히 둘러보세요.',B('마을 공간 안내'),B('은혜의 뜰 전체'))],
 [/뜰안|들어가|정원/,say('네, 뜰 안으로 같이 가요.',G('my-garden','뜰 안으로'))],[/마을/,()=>({t:'마을로 나가시게요? 또 오세요. 기다릴게요.',a:[['마을로',village]]})],
 [/(권사|집사|목사|회원|누가|누구는|그분).*(어때|뭐|기도제목|사정)/,say('다른 분의 이야기는 제가 전하지 않아요. 직접 안부를 물어봐 주시면 참 반가워하실 거예요.')],
 [/기뻐|기쁘|행복|감격|좋은일/,()=>({t:'정말 기쁜 일이네요! 그 마음을 꽃으로 심어 둘까요?',joy:1,a:[B('감사 꽃 심기')]})],
 [/고마워|고맙|감사해요|감사합니다/,()=>({t:pick(['제가 더 고마워요. 와 주셔서 뜰이 환해졌어요.','그 말씀에 마음이 따뜻해져요.']),joy:1})],[/미안/,say('괜찮아요. 언제든 편하게 오세요.')],
 [/할수있|뭘해|도와줘|도와줄|어떻게써/,say('마음에 맞는 말씀을 찾아 드리고, 감사 꽃을 같이 심고, 함께 기도해요.',B('말씀책','오늘의 말씀'),B('감사 꽃 심기'))],
 [/^(안녕|루디아|반가|샬롬|평안)/,()=>({t:pick(['어서 오세요. 참 반가워요.','네, 저 여기 있어요. 평안하셨어요?']),joy:1})]],
 self:'저는 루디아예요. 사람은 아니고, 이 뜰에서 말씀과 쉴 자리를 찾아 드리는 친구예요.',
 hello:h=>h>=22||h<5?['고요한 밤이에요. 잘 오셨어요.']:h<11?['평안한 아침이에요. 어서 오세요.','어서 오세요. 잘 주무셨어요?']:h<17?['어서 오세요. 참 반가워요.','오셨어요? 뜰이 환해졌어요.']:['오늘도 애쓰셨어요. 어서 오세요.','저녁 뜰에 잘 오셨어요.'],next:['오늘 마음은 어떠세요?','편하게 말씀해 주세요.'],
 tips:()=>['오늘 말씀 들려줘','마음이 좀 힘들어요','감사 꽃 심을래'].map(tell)},
/* ---- 쉼터의 온이: 마을 온이와 같은 온이. 그곳의 일을 먼저 알아듣는다 ---- */
church:{here:'church',know:[
 [/예배(시간|몇시|언제)|몇시.*예배/,say('예배 시간은 주보에서 같이 확인해요. 제가 잘못 말씀드리면 안 되니까요.',B('주보'),B('예배 순서'))],
 [/예배순서|순서/,say('네, 오늘 예배 순서 펴 드릴게요.',B('예배 순서'))],[/예배/,say('예배 드리시게요? 예배 화면을 열어 드릴까요?',B('예배 화면'),B('예배 순서'))],[/주보/,say('네, 주보 펴 드릴게요.',B('주보'))],
 [/설교|이번주말씀/,say('이번 주에 함께 듣는 말씀이에요. 천천히 읽어 보세요.',B('설교 요약'))],[/예수나무소리|묵상/,say('오늘 묵상 글이 올라와 있어요. 한 줄씩 천천히 읽어요.',B('예수나무소리'))],
 [/기도제목/,say('마음에 있는 한 줄이면 돼요. 기도실에 조용히 넣어 둘게요.',B('기도 제목 적기'))],[/기도/,say('네, 같이 기도해요. 주기도문을 한 줄씩 따라오시면 돼요.',B('기도','같이 기도하기'),B('기도실'))],
 [/찬송|찬양|노래/,say('좋아요! 찬양 방으로 갈까요, 창문으로 연주해 볼까요?',B('찬양'),B('창문 노래'))],[/성경|말씀|구절/,say('네, 성경책 펴 드릴게요.',B('성경책'),B('설교 요약'))],[/종(을|소리|쳐|치)/,say('종소리 들으면 마음이 맑아져요. 같이 울려 봐요.',B('종 울리기'))],
 [/처음|새가족|등록/,say('처음 오셨어요? 정말 잘 오셨어요. 제가 안내해 드릴게요.',B('처음 오신 분'))]],tips:['이번 주 말씀 들려줘','같이 기도하자','찬양하고 싶어'],next:['편히 머물다 가세요.','오늘 마음은 어떠세요?']},
health:{here:'health',know:[
 [/약(을|이|은|먹|같이|몇)|혈압약|진통제/,say('약은 제가 잘못 말씀드리면 큰일 나요. 약 봉투 들고 약사님께 꼭 여쭤봐 주세요.')],
 [/아파|아프|두통|어지러|열이나|감기|몸살|허리|무릎|어깨/,say('어머, 많이 불편하시겠어요. 어디가 언제부터 그런지 한 줄 적어 두시면 병원에서 말씀하시기 편해요. 심하시면 미루지 말고 꼭 가 보세요.',B('한 줄로 적기'),B('병원 가는 날 한 장'))],
 [/병원|진료|검진|예약/,say('병원 가시는 날, 챙길 것을 한 장으로 모아 드릴게요.',B('병원 가는 날 한 장'),B('진료 일정'))],[/운동|걷|산책|걸음/,say('좋아요! 저랑 바닷길부터 천천히 걸어요.',B('바닷길 산책'),B('운동 기록'))],
 [/스트레칭|기지개|몸깨|뻐근|찌뿌/,say('어깨부터 천천히 풀어요. 저도 같이 할게요!',B('몸 깨우기'))],[/영양제|건강식품|비타민/,say('드시는 것과 다시 살 날을 적어 두면 편해요.',B('건강식품'))],[/물(마|한잔|을)/,say('물 한 잔, 참 좋아요. 천천히 드세요.',B('오늘 한 장'))],
 [/지쳤|지친|피곤|힘들|고단|쉬고|쉴래/,say(['많이 고단하셨죠. 오늘은 쉬는 게 운동이에요.','애쓰셨어요. 편한 의자에 앉아서 바다만 봐요.'],B('창가에서 쉬기'))],[/오늘(할|뭐|은)|수첩/,say('오늘 것만 한 장으로 볼까요? 많이 안 하셔도 돼요.',B('오늘 한 장'),B('건강 수첩'))]],tips:['같이 걷자','몸이 좀 뻐근해','병원 가는 날 챙겨 줘'],next:['오늘 몸은 좀 어떠세요?','물 한 잔부터 드실까요?']},
clock:{here:'tower',know:[
 [/항공|비행기|가는길|표(를|값)|공항/,say('만나러 가는 길, 생각만 해도 설레죠. 같이 펴 봐요.',B('항공권과 가는 길'))],[/만날|만나|약속/,(k,q)=>N.ADD.test(q)?null:{t:'만날 날을 정해 두면 기다리는 것도 즐거워요.',a:[B('만날 약속')]}],
 [/전화|통화|좋은때/,say('두 곳이 다 깨어 있는 때를 찾아 드릴게요.',B('전화하기 좋은 때'))],[/태엽|감아|돌려/,say('태엽을 감으면 두 곳의 하늘이 같이 움직여요. 해 보실래요?',B('태엽 감기'))]],tips:['코틀랜드는 지금 몇 시야?','언제 전화하면 좋아?','만날 약속 보여 줘'],next:['두 곳의 시간을 지키고 있었어요.','보고 싶은 사람이 있으세요?']}};
const K=WHO[who];if(!K)return;
// 루디아: 마음에 맞는 말씀은 은혜의 뜰에 있는 본문 그대로 펼친다
function heart(i){return ['말씀 펴기',shut(()=>{S.C.guide.tap(S);setTimeout(()=>S.card.querySelector('[data-a="'+i+'"]')?.click(),60)})]}
const call1=s=>K.call?s.replaceAll('대표님',K.call):s,voice=a=>a&&{...a,t:call1(a.t)};
// "…해 줘", "…하자" 하시면 여쭙지 않고 바로 모시고 간다. 전화와 적는 일은 늘 누르셔야 한다
const walk=(a,k)=>!a.go&&!a.card&&a.a?.length&&far(k)&&!/전화$/.test(a.a[0][0])?{...a,a:[],go:a.a[0][1]}:a;
const tips=()=>typeof K.tips==='function'?K.tips():K.tips.map(tell);
const P={name:K.name||'온이',here:K.here,art:K.art,night:()=>S.night(),...HERS,...(K.plan||K.only?{agenda:()=>[],add:()=>false,done:()=>false,agendaLink:K.link||(()=>['닫기',()=>O.close()])}:{}),go,light,
 rest:K.rest||(()=>[home('나의 집에서 쉬기','#bed'),home('기도실로','#prayer')]),miss:()=>K.call?[]:[to('부모님 집으로','parents')],meal:()=>K.call?[G('my-home','우리 집으로')]:[home('식탁으로','#table')],pray:()=>[to('예수나무교회','church')],find:()=>null,tips,allName:'할 수 있는 일 모두 보기',
 words:{answer(q,k){const c=W.care(k,P);if(c)return c;if(K.self&&SELF[0].test(k))return {t:K.self,joy:1};if(BOSS.test(k))return {t:'여기서 나눈 말은 저장하지 않아요. 적어 두신 기록은 이 기기에 있어서, 같은 기기를 쓰시는 분은 보실 수 있어요.'};
   if(N.ADD.test(q)&&!/마음|감사|기도|제목|열어|보여/.test(k)&&(K.plan||!K.only))return K.plan?K.plan(q):W.answer(q,k,P);
   for(const [r,f] of K.know)if(r.test(k)){const a=f(k,q);if(a)return walk(a,k)}
   if(K.only){if(/몇시|지금시간|며칠|날짜|요일/.test(k))return W.answer(q,k,P);return null}return voice(W.answer(q,k,P))},
  unknown:q=>voice(W.unknown(q,P)),
  hello(){const h=S.hour(),n=S.C.id==='mill'&&document.body.classList.contains('working');if(K.hello){const t=pick(K.hello(h));return {t:t+' '+(n?'멈추신 다음에 천천히 말씀하세요.':/\?$/.test(t)?K.next[1]:pick(K.next)),tips:1,a:tips()}}const a=W.hello(P);return {t:a.t.split(/(?<=[.?!])\s/)[0]+' '+pick(K.next),tips:1,a:tips()}}},
 talk:{who:K.only?'나':K.call||'대표님',title:(K.name||'온이')+(K.name?(/[아이]$/.test(K.name)?'와':'과'):'와')+' 이야기',mic:(K.name||'온이')+'에게 말하기',...(K.where?{where:K.where}:{}),...(K.name?{tap:K.only?['네, 저 여기 있어요.','부르셨어요? 편하게 말씀하세요.']:['네, 종훈님! 저 여기 있어요.','부르셨어요? 뭐든 말씀하세요.','헤헤, 간지러워요!']}:{})},
 all(){old=1;stage.querySelector('.st-oni').click();old=0}};
let old=0;O.start(P);
addEventListener('click',e=>{if(old||!e.target.closest?.('.st-oni')||stage.dataset.pray||stage.dataset.sleep||stage.dataset.swing||stage.dataset.tv||stage.querySelector('.pray8,.pray9,.keys9'))return;e.stopImmediatePropagation();e.preventDefault();if(!stage.dataset.lens)O.open()},true);
addEventListener('hashchange',()=>O.state.open&&O.close());
})();
