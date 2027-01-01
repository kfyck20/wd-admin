// 에스더의 하루 10분 영어: 하루치 말. 말을 고치거나 날을 더할 때는 이 파일만 고친다.
// say = 오늘의 세 마디 [영어(|는 끊어 듣는 자리), 뜻, 소리], talk = 주고받기 [상대의 영어, 뜻, [내 대답 둘]]. easy = 쉬움, mid = 보통.
// {ME} 는 배우는 사람에 맞춰 바뀐다. 에이든의 나이, 일, 사는 곳, 사정은 적지 않는다. 연습용으로 지은 말만 쓴다.
window.EstherLessons={
ME:{mom:["Minju's mom",'민주 엄마예요','민주스 맘'],mina:["Minju's sister, Mina",'민주 동생 민아예요','민주스 씨스터, 미나']},
days:[
{id:'meet',title:'처음 만나는 인사',role:'에이든',scene:'공항 문이 열리고, 에이든이 손을 흔들어요.',
 easy:{say:[
  ["Hi, Aiden!| I'm {ME}.",'안녕하세요, 에이든! {ME}.','하이, 에이든! 아임 {ME}'],
  ["It's so nice| to meet you.",'만나서 정말 반가워요.','잇츠 쏘 나이스 투 미-츄'],
  ["I'm so happy| to be here.",'여기 오게 되어 정말 기뻐요.','아임 쏘 해피 투 비 히어']],
 talk:[
  ["Hi! It's so nice to meet you.",'안녕하세요! 만나서 정말 반가워요.',[["Nice to meet you, too.",'저도 반가워요.','나이스 투 미-츄, 투-'],["Hi, Aiden! I'm {ME}.",'안녕하세요, 에이든! {ME}.','하이, 에이든! 아임 {ME}']]],
  ["How was your flight?",'비행기는 어땠어요?',[["It was good, thanks.",'좋았어요, 고마워요.','잇 워즈 굿, 땡스'],["It was long, but okay.",'길었지만 괜찮았어요.','잇 워즈 롱, 벗 오케이']]],
  ["Are you tired?",'피곤하세요?',[["A little bit.",'조금요.','어 리를 빗'],["No, I'm okay.",'아니요, 괜찮아요.','노, 아임 오케이']]],
  ["Well, we're so glad you're here.",'와 주셔서 저희는 정말 기뻐요.',[["Me, too!",'저도요!','미, 투-!'],["I'm so happy to be here.",'여기 오게 되어 정말 기뻐요.','아임 쏘 해피 투 비 히어']]]]},
 mid:{say:[
  ["Hi, Aiden! I'm {ME}.| It's great| to finally meet you.",'안녕하세요, 에이든! {ME}. 드디어 만나네요.','하이, 에이든! 아임 {ME}. 잇츠 그레잇 투 파이널리 미-츄'],
  ["I've been looking forward| to this.",'이날을 손꼽아 기다렸어요.','아이브 빈 루킹 포-워드 투 디스'],
  ["Minju has told me| so much about you.",'민주한테 이야기 정말 많이 들었어요.','민주 해즈 톨드 미 쏘 머취 어바웃츄']],
 talk:[
  ["Hi, I'm Aiden. It's so great to finally meet you!",'안녕하세요, 에이든이에요. 드디어 만나서 정말 기뻐요!',[["I've been looking forward to this.",'이날을 손꼽아 기다렸어요.','아이브 빈 루킹 포-워드 투 디스'],["You, too! Minju has told me so much about you.",'저도요! 민주한테 이야기 많이 들었어요.','유, 투-! 민주 해즈 톨드 미 쏘 머취 어바웃츄']]],
  ["How was your flight?",'비행기는 어땠어요?',[["It was long, but I slept a little.",'길었는데 조금 잤어요.','잇 워즈 롱, 벗 아이 슬렙터 리를'],["Not bad at all. The food was pretty good.",'괜찮았어요. 밥도 꽤 맛있었고요.','낫 배드 앳 올. 더 푸드 워즈 프리티 굿']]],
  ["Can I help you with that bag?",'그 가방 들어 드릴까요?',[["Oh, thank you. That's so kind of you.",'어머, 고마워요. 참 다정하네요.','오, 땡큐. 댓츠 쏘 카인드 오뷰'],["I'm fine, but thank you.",'괜찮아요, 그래도 고마워요.','아임 파인, 벗 땡큐']]],
  ["Are you hungry? We could grab something to eat.",'배고프세요? 뭐 좀 먹고 가도 돼요.',[["Yes, that sounds great.",'네, 좋아요.','예스, 댓 사운즈 그레잇'],["Not yet. Maybe a little later.",'아직요. 조금 이따가요.','낫 옛. 메이비 어 리를 레이러']]]]}},
{id:'again',title:'못 알아들었을 때',role:'에이든',scene:'에이든의 말이 조금 빨라요. 다시 물으면 돼요.',
 easy:{say:[
  ["Sorry?| One more time, please.",'네? 한 번만 더요.','쏘리? 원 모어 타임, 플리즈'],
  ["A little slower,| please.",'조금만 천천히요.','어 리를 슬로워, 플리즈'],
  ["What does that mean?",'그게 무슨 뜻이에요?','왓 더즈 댓 민-']],
 talk:[
  ["Do you want to grab a bite?",'뭐 좀 먹으러 갈까요?',[["Sorry? One more time, please.",'네? 한 번만 더요.','쏘리? 원 모어 타임, 플리즈'],["A little slower, please.",'조금만 천천히요.','어 리를 슬로워, 플리즈']]],
  ["Sure! Do you want to eat something?",'그럼요! 뭐 좀 드실래요?',[["Oh, yes, please.",'아, 네, 좋아요.','오, 예스, 플리즈'],["Ah, now I get it. Yes!",'아, 이제 알겠어요. 네!','아, 나우 아이 게릿. 예스!']]],
  ["Great. There's a diner nearby.",'좋아요. 근처에 다이너가 있어요.',[["A diner? What does that mean?",'다이너요? 그게 무슨 뜻이에요?','어 다이너? 왓 더즈 댓 민-?'],["Sorry, what is a diner?",'미안해요, 다이너가 뭐예요?','쏘리, 왓 이저 다이너?']]],
  ["It's a casual restaurant. Nothing fancy.",'편하게 먹는 식당이에요. 격식 차리는 곳은 아니고요.',[["I see. Sounds good!",'그렇군요. 좋아요!','아이 씨. 사운즈 굿!'],["Oh, okay. Thank you.",'아, 네. 고마워요.','오, 오케이. 땡큐']]]]},
 mid:{say:[
  ["Sorry,| could you say that again?",'미안해요, 다시 말해 줄래요?','쏘리, 쿠쥬 쎄이 댓 어겐?'],
  ["Could you speak| a little more slowly?",'조금만 천천히 말해 줄래요?','쿠쥬 스픽- 어 리를 모어 슬로울리?'],
  ["How do you say this| in English?",'이건 영어로 뭐라고 해요?','하우 두 유 쎄이 디스 인 잉글리시?']],
 talk:[
  ["So, what are you up to tomorrow?",'그런데 내일은 뭐 하세요?',[["Sorry, could you say that again?",'미안해요, 다시 말해 줄래요?','쏘리, 쿠쥬 쎄이 댓 어겐?'],["Could you speak a little more slowly?",'조금만 천천히 말해 줄래요?','쿠쥬 스픽- 어 리를 모어 슬로울리?']]],
  ["Of course. What are your plans for tomorrow?",'그럼요. 내일 계획이 어떻게 되세요?',[["I don't have any plans yet.",'아직 아무 계획 없어요.','아이 돈 해브 애니 플랜즈 옛'],["I'd love to just relax.",'그냥 푹 쉬고 싶어요.','아이드 러브 투 저스트 릴랙스']]],
  ["Then let's play it by ear.",'그럼 그때그때 봐서 정해요.',[["What does \"play it by ear\" mean?",'"play it by ear"가 무슨 뜻이에요?','왓 더즈 플레이 잇 바이 이어 민-?'],["I've never heard that one. What does it mean?",'처음 듣는 말이에요. 무슨 뜻이에요?','아이브 네버 허드 댓 원. 왓 더짓 민-?']]],
  ["It means we don't plan. We just decide as we go.",'미리 정하지 않고 그때그때 정한다는 말이에요.',[["I like that. Let's do it.",'그거 좋네요. 그렇게 해요.','아이 라익 댓. 렛츠 두 잇'],["Oh, that makes sense. Thanks for explaining.",'아, 알겠어요. 설명해 줘서 고마워요.','오, 댓 메익스 쎈스. 땡스 포 익스플레이닝']]]]}},
{id:'plane',title:'비행기 안에서',role:'승무원',scene:'좌석에 앉았어요. 승무원이 다가와요.',
 easy:{say:[
  ["Water, please.",'물 주세요.','워러, 플리즈'],
  ["Can I have a blanket,| please?",'담요 하나 주시겠어요?','캐나이 해버 블랭킷, 플리즈?'],
  ["Excuse me.| Where is the restroom?",'실례합니다. 화장실이 어디예요?','익스큐즈 미. 웨어 이즈 더 레스트룸?']],
 talk:[
  ["Hello! Would you like something to drink?",'안녕하세요! 마실 것 드릴까요?',[["Water, please.",'물 주세요.','워러, 플리즈'],["Orange juice, please.",'오렌지 주스 주세요.','오린쥐 주-스, 플리즈']]],
  ["Chicken or beef?",'닭고기와 소고기 중에 뭘로 드릴까요?',[["Chicken, please.",'닭고기 주세요.','치킨, 플리즈'],["Beef, please.",'소고기 주세요.','비-프, 플리즈']]],
  ["Are you cold? Can I get you anything?",'추우세요? 뭐 좀 가져다드릴까요?',[["Can I have a blanket, please?",'담요 하나 주시겠어요?','캐나이 해버 블랭킷, 플리즈?'],["No, thank you. I'm okay.",'아니요, 괜찮아요.','노, 땡큐. 아임 오케이']]],
  ["Here you go. Enjoy your flight!",'여기 있습니다. 편안한 여행 되세요!',[["Thank you so much.",'정말 고마워요.','땡큐 쏘 머취'],["Thanks! You're very kind.",'고마워요! 참 친절하시네요.','땡스! 유어 베리 카인드']]]]},
 mid:{say:[
  ["Could I have some water,| please?",'물 좀 주시겠어요?','쿠다이 해브 썸 워러, 플리즈?'],
  ["Could I get| an extra blanket, please?",'담요 하나 더 주시겠어요?','쿠다이 게런 엑스트라 블랭킷, 플리즈?'],
  ["Excuse me,| could I get by, please?",'실례지만 잠깐 지나가도 될까요?','익스큐즈 미, 쿠다이 겟 바이, 플리즈?']],
 talk:[
  ["Hi there! What can I get you to drink?",'안녕하세요! 음료는 뭘로 드릴까요?',[["Could I have some water, please?",'물 좀 주시겠어요?','쿠다이 해브 썸 워러, 플리즈?'],["Coffee with milk, please.",'우유 넣은 커피 주세요.','커피 윗 밀크, 플리즈']]],
  ["Would you like the chicken or the pasta?",'닭고기와 파스타 중에 뭘로 드릴까요?',[["I'll have the chicken, please.",'닭고기로 할게요.','아일 해브 더 치킨, 플리즈'],["Could I get the pasta, please?",'파스타로 주시겠어요?','쿠다이 겟 더 파스타, 플리즈?']]],
  ["Can I take that for you?",'그거 치워 드릴까요?',[["Yes, please. I'm finished.",'네, 다 먹었어요.','예스, 플리즈. 아임 피니쉬트'],["Not yet, thank you. I'm still eating.",'아직요. 먹고 있어요.','낫 옛, 땡큐. 아임 스틸 이-링']]],
  ["Is there anything else you need?",'더 필요하신 것 있으세요?',[["Could I get an extra blanket, please?",'담요 하나 더 주시겠어요?','쿠다이 게런 엑스트라 블랭킷, 플리즈?'],["Could you help me with this form, please?",'이 서류 쓰는 것 좀 도와주시겠어요?','쿠쥬 헬프 미 윗 디스 폼, 플리즈?']]]]}},
{id:'arrive',title:'공항에 도착해서',role:'공항 직원',scene:'긴 줄이 끝나고, 공항 직원 앞에 섰어요.',
 easy:{say:[
  ["I'm here| to visit my family.",'가족을 만나러 왔어요.','아임 히어 투 비짓 마이 패밀리'],
  ["I'm staying| with my family.",'가족 집에서 지내요.','아임 스테잉 윗 마이 패밀리'],
  ["Where are my bags?",'제 가방은 어디에 있어요?','웨어 아 마이 백스?']],
 talk:[
  ["Hello. Why are you here today?",'안녕하세요. 어떤 일로 오셨어요?',[["I'm here to visit my family.",'가족을 만나러 왔어요.','아임 히어 투 비짓 마이 패밀리'],["To see my family.",'가족을 보러요.','투 씨- 마이 패밀리']]],
  ["Where are you staying?",'어디에서 지내세요?',[["I'm staying with my family.",'가족 집에서 지내요.','아임 스테잉 윗 마이 패밀리'],["At my family's house.",'가족 집에서요.','앳 마이 패밀리즈 하우스']]],
  ["Is this your first visit?",'이번이 처음 오시는 건가요?',[["Yes, it is.",'네, 처음이에요.','예스, 이리즈'],["No, it isn't.",'아니요, 처음은 아니에요.','노, 이리즌트']]],
  ["Okay, you're all set. Welcome!",'네, 다 됐습니다. 어서 오세요!',[["Thank you. Where are my bags?",'고마워요. 가방은 어디에 있어요?','땡큐. 웨어 아 마이 백스?'],["Thank you. Have a good day!",'고마워요. 좋은 하루 보내세요!','땡큐. 해버 굿 데이!']]]]},
 mid:{say:[
  ["I'm here| to visit my family.",'가족을 만나러 왔어요.','아임 히어 투 비짓 마이 패밀리'],
  ["I'll be staying| at my family's house.",'가족 집에서 지낼 거예요.','아일 비 스테잉 앳 마이 패밀리즈 하우스'],
  ["Excuse me,| where can I pick up my bags?",'실례지만 가방은 어디에서 찾아요?','익스큐즈 미, 웨어 캐나이 피컵 마이 백스?']],
 talk:[
  ["Good afternoon. What's the purpose of your visit?",'안녕하세요. 방문 목적이 어떻게 되세요?',[["I'm here to visit my family.",'가족을 만나러 왔어요.','아임 히어 투 비짓 마이 패밀리'],["I'm visiting family and doing some sightseeing.",'가족도 만나고 구경도 하려고요.','아임 비지팅 패밀리 앤 두잉 썸 싸잇씨-잉']]],
  ["And where will you be staying?",'어디에서 지내실 예정이세요?',[["I'll be staying at my family's house.",'가족 집에서 지낼 거예요.','아일 비 스테잉 앳 마이 패밀리즈 하우스'],["With my family. I have the address here.",'가족과요. 주소는 여기 있어요.','윗 마이 패밀리. 아이 해브 디 애드레스 히어']]],
  ["Could I see your return ticket, please?",'돌아가는 표를 보여 주시겠어요?',[["Sure, here it is.",'네, 여기 있어요.','슈어, 히어 이리즈'],["It's on my phone. One moment, please.",'휴대폰에 있어요. 잠시만요.','잇츠 온 마이 폰. 원 모먼트, 플리즈']]],
  ["Thank you. You're all set. Enjoy your stay!",'고맙습니다. 다 됐습니다. 즐겁게 지내세요!',[["Thank you. Where can I pick up my bags?",'고마워요. 가방은 어디에서 찾아요?','땡큐. 웨어 캐나이 피컵 마이 백스?'],["Thank you so much. Have a nice day.",'정말 고마워요. 좋은 하루 보내세요.','땡큐 쏘 머취. 해버 나이스 데이']]]]}},
{id:'pickup',title:'마중 나온 에이든',role:'에이든',scene:'문이 열리자 저쪽에서 에이든이 다가와요.',
 easy:{say:[
  ["Thank you| for coming.",'나와 줘서 고마워요.','땡큐 포 커밍'],
  ["It's so good| to see you.",'봐서 정말 좋아요.','잇츠 쏘 굿 투 씨-유'],
  ["Did you wait long?",'오래 기다렸어요?','디쥬 웨잇 롱?']],
 talk:[
  ["There you are! Welcome!",'여기 계셨네요! 어서 오세요!',[["Hi! It's so good to see you.",'안녕하세요! 봐서 정말 좋아요.','하이! 잇츠 쏘 굿 투 씨-유'],["Thank you for coming.",'나와 줘서 고마워요.','땡큐 포 커밍']]],
  ["Of course! Did everything go okay?",'당연하죠! 오시는 길은 괜찮으셨어요?',[["Yes, everything was fine.",'네, 다 괜찮았어요.','예스, 에브리띵 워즈 파인'],["Yes. Did you wait long?",'네. 오래 기다렸어요?','예스. 디쥬 웨잇 롱?']]],
  ["Let me take your bag.",'가방 이리 주세요.',[["Thank you. It's heavy!",'고마워요. 무거워요!','땡큐. 잇츠 헤비!'],["It's okay. I can carry it.",'괜찮아요. 제가 들 수 있어요.','잇츠 오케이. 아이 캔 캐리 잇']]],
  ["The car is this way. Ready to go?",'차는 이쪽이에요. 가실까요?',[["Yes, let's go!",'네, 가요!','예스, 렛츠 고!'],["One minute, please. Where is the restroom?",'잠시만요. 화장실이 어디예요?','원 미닛, 플리즈. 웨어 이즈 더 레스트룸?']]]]},
 mid:{say:[
  ["Thank you so much| for picking me up.",'데리러 와 줘서 정말 고마워요.','땡큐 쏘 머취 포 피킹 미 업'],
  ["I hope| you haven't been waiting long.",'오래 기다린 건 아니면 좋겠어요.','아이 호프 유 해븐 빈 웨이링 롱'],
  ["It's so good| to see you both.",'두 사람을 보니 정말 좋아요.','잇츠 쏘 굿 투 씨-유 보우쓰']],
 talk:[
  ["There you are! It's so good to see you!",'여기 계셨네요! 정말 반가워요!',[["It's so good to see you, too!",'저도 정말 반가워요!','잇츠 쏘 굿 투 씨-유, 투-!'],["Thank you so much for picking me up.",'데리러 와 줘서 정말 고마워요.','땡큐 쏘 머취 포 피킹 미 업']]],
  ["It's no trouble at all. How was customs?",'전혀 힘들지 않았어요. 세관은 어떠셨어요?',[["It was easy. I hope you haven't been waiting long.",'쉬웠어요. 오래 기다린 건 아니면 좋겠어요.','잇 워즈 이-지. 아이 호프 유 해븐 빈 웨이링 롱'],["The line was long, but it went fine.",'줄은 길었지만 잘 끝났어요.','더 라인 워즈 롱, 벗 잇 웬트 파인']]],
  ["Do you need anything before we go?",'가기 전에 필요하신 것 있으세요?',[["Could I use the restroom first?",'먼저 화장실에 다녀와도 될까요?','쿠다이 유즈 더 레스트룸 퍼스트?'],["No, I'm good. Let's go.",'아니요, 괜찮아요. 가요.','노, 아임 굿. 렛츠 고']]],
  ["Great. Minju is so excited you're here.",'좋아요. 오셔서 민주가 정말 신났어요.',[["I'm excited, too. I missed her so much.",'저도 신나요. 민주가 정말 보고 싶었어요.','아임 익사이릿, 투-. 아이 미스트 허 쏘 머취'],["That makes me so happy.",'그 말을 들으니 정말 기뻐요.','댓 메익스 미 쏘 해피']]]]}},
{id:'car',title:'차 안에서',role:'에이든',scene:'차가 출발하고, 창밖으로 새로운 풍경이 지나가요.',
 easy:{say:[
  ["It's beautiful here.",'여기 정말 아름다워요.','잇츠 뷰-리풀 히어'],
  ["Is it far?",'멀어요?','이짓 파-?'],
  ["Can we stop| for a minute?",'잠깐 세울 수 있어요?','캔 위 스탑 포 러 미닛?']],
 talk:[
  ["Are you comfortable back there?",'뒷자리는 편하세요?',[["Yes, I'm fine. Thank you.",'네, 괜찮아요. 고마워요.','예스, 아임 파인. 땡큐'],["It's a little cold.",'조금 추워요.','잇츠 어 리를 콜드']]],
  ["Okay! What do you think of the view?",'네! 풍경은 어떠세요?',[["It's beautiful here.",'여기 정말 아름다워요.','잇츠 뷰-리풀 히어'],["I love it. Is it far?",'정말 좋아요. 멀어요?','아이 러브 잇. 이짓 파-?']]],
  ["It's not far. Do you need a break?",'멀지 않아요. 잠깐 쉬었다 갈까요?',[["Yes. Can we stop for a minute?",'네. 잠깐 세울 수 있어요?','예스. 캔 위 스탑 포 러 미닛?'],["No, I'm okay.",'아니요, 괜찮아요.','노, 아임 오케이']]],
  ["Sure. Do you like this music?",'네. 이 음악 괜찮으세요?',[["Yes, I like it.",'네, 좋아요.','예스, 아이 라익 잇'],["It's nice. What is this song?",'좋네요. 이 노래는 뭐예요?','잇츠 나이스. 왓 이즈 디스 쏭?']]]]},
 mid:{say:[
  ["It's so beautiful here.",'여기 정말 아름답네요.','잇츠 쏘 뷰-리풀 히어'],
  ["How long does it take| to get home?",'집까지 얼마나 걸려요?','하우 롱 더짓 테익 투 겟 홈?'],
  ["Could we stop somewhere| for a minute?",'어디 잠깐 들를 수 있을까요?','쿠뒤 스탑 썸웨어 포 러 미닛?']],
 talk:[
  ["Is the temperature okay back there?",'뒷자리 온도는 괜찮으세요?',[["It's perfect, thank you.",'딱 좋아요, 고마워요.','잇츠 퍼펙트, 땡큐'],["Could you turn the heat up a little?",'조금만 더 따뜻하게 해 줄래요?','쿠쥬 턴 더 히-럽 어 리를?']]],
  ["Sure. So, what do you think so far?",'네. 와 보시니 어떠세요?',[["It's so beautiful here.",'여기 정말 아름답네요.','잇츠 쏘 뷰-리풀 히어'],["Everything looks so big!",'다 정말 커 보여요!','에브리띵 룩스 쏘 빅!']]],
  ["Right? I hope you're not too tired.",'그렇죠? 너무 피곤하지 않으셨으면 좋겠어요.',[["I'm okay. How long does it take to get home?",'괜찮아요. 집까지 얼마나 걸려요?','아임 오케이. 하우 롱 더짓 테익 투 겟 홈?'],["A little. I might close my eyes for a bit.",'조금요. 잠깐 눈 좀 붙일게요.','어 리를. 아이 마잇 클로즈 마이 아이즈 포 러 빗']]],
  ["It won't be long. Would you like some coffee on the way?",'오래 안 걸려요. 가는 길에 커피 드실래요?',[["Yes, could we stop somewhere for a minute?",'네, 어디 잠깐 들를 수 있을까요?','예스, 쿠뒤 스탑 썸웨어 포 러 미닛?'],["No, thanks. Let's go straight home.",'괜찮아요. 바로 집으로 가요.','노, 땡스. 렛츠 고 스트레잇 홈']]]]}},
{id:'house',title:'집 구경',role:'에이든',scene:'현관문이 열리고, 에이든이 안으로 안내해요.',
 easy:{say:[
  ["Your home is lovely!",'집이 정말 예뻐요!','유어 홈 이즈 러블리!'],
  ["Shoes off?",'신발 벗을까요?','슈-즈 오프?'],
  ["Can I look around?",'둘러봐도 돼요?','캐나이 룩 어라운드?']],
 talk:[
  ["Come on in! This is our home.",'들어오세요! 여기가 저희 집이에요.',[["Your home is lovely!",'집이 정말 예뻐요!','유어 홈 이즈 러블리!'],["Thank you. Shoes off?",'고마워요. 신발 벗을까요?','땡큐. 슈-즈 오프?']]],
  ["Yes, please. You can leave them here.",'네. 여기 두시면 돼요.',[["Okay, thank you.",'네, 고마워요.','오케이, 땡큐'],["Here? Okay.",'여기요? 네.','히어? 오케이']]],
  ["Would you like to see your room?",'지내실 방을 보시겠어요?',[["Yes, please!",'네, 좋아요!','예스, 플리즈!'],["Can I look around first?",'먼저 둘러봐도 돼요?','캐나이 룩 어라운드 퍼스트?']]],
  ["Of course. Make yourself at home.",'그럼요. 내 집처럼 편하게 지내세요.',[["Thank you. I love it here.",'고마워요. 여기 정말 좋아요.','땡큐. 아이 러브 잇 히어'],["You're so kind.",'정말 친절하네요.','유어 쏘 카인드']]]]},
 mid:{say:[
  ["What a lovely home| you have!",'집이 정말 예쁘네요!','와러 러블리 홈 유 해브!'],
  ["Should I take| my shoes off?",'신발을 벗을까요?','슈다이 테익 마이 슈-즈 오프?'],
  ["Could you show me around?",'집 구경 좀 시켜 줄래요?','쿠쥬 쇼우 미 어라운드?']],
 talk:[
  ["Come on in! We're so happy to have you.",'들어오세요! 와 주셔서 정말 기뻐요.',[["What a lovely home you have!",'집이 정말 예쁘네요!','와러 러블리 홈 유 해브!'],["Thank you. Should I take my shoes off?",'고마워요. 신발을 벗을까요?','땡큐. 슈다이 테익 마이 슈-즈 오프?']]],
  ["Thank you! You can put your things down right here.",'고맙습니다! 짐은 여기 내려놓으세요.',[["Great. Could you show me around?",'좋아요. 집 구경 좀 시켜 줄래요?','그레잇. 쿠쥬 쇼우 미 어라운드?'],["Thanks. Where should I put this bag?",'고마워요. 이 가방은 어디에 둘까요?','땡스. 웨어 슈다이 풋 디스 백?']]],
  ["This way. And this will be your room.",'이쪽이에요. 여기가 지내실 방이에요.',[["It's perfect. Thank you for getting it ready.",'딱 좋아요. 준비해 줘서 고마워요.','잇츠 퍼펙트. 땡큐 포 게링 잇 레디'],["It's so cozy. I love it.",'참 아늑하네요. 정말 마음에 들어요.','잇츠 쏘 코지. 아이 러브 잇']]],
  ["If you need anything, just let us know.",'필요한 게 있으면 말씀만 하세요.',[["Thank you. What's the Wi-Fi password?",'고마워요. 와이파이 비밀번호가 뭐예요?','땡큐. 왓츠 더 와이파이 패스워드?'],["I will. You're so thoughtful.",'그럴게요. 참 세심하네요.','아이 윌. 유어 쏘 쏘-트풀']]]]}},
{id:'table',title:'밥상',role:'에이든',scene:'식탁에 따뜻한 음식이 차려졌어요.',
 easy:{say:[
  ["It's delicious!",'맛있어요!','잇츠 딜리셔스!'],
  ["Salt, please.",'소금 좀 주세요.','쏠트, 플리즈'],
  ["I'm full.| Thank you.",'배불러요. 고마워요.','아임 풀. 땡큐']],
 talk:[
  ["Dinner is ready. Please, have a seat!",'저녁 다 됐어요. 앉으세요!',[["Wow, it looks so good!",'와, 정말 맛있어 보여요!','와우, 잇 룩스 쏘 굿!'],["Thank you. Where should I sit?",'고마워요. 어디 앉을까요?','땡큐. 웨어 슈다이 씻?']]],
  ["Anywhere you like. How is it?",'편한 데 앉으세요. 맛은 어때요?',[["It's delicious!",'맛있어요!','잇츠 딜리셔스!'],["It's good. Salt, please.",'좋아요. 소금 좀 주세요.','잇츠 굿. 쏠트, 플리즈']]],
  ["Would you like some more?",'더 드실래요?',[["Yes, a little, please.",'네, 조금만요.','예스, 어 리를, 플리즈'],["I'm full. Thank you.",'배불러요. 고마워요.','아임 풀. 땡큐']]],
  ["Do you want coffee or tea?",'커피나 차 드실래요?',[["Coffee, please.",'커피 주세요.','커피, 플리즈'],["Tea, please.",'차 주세요.','티-, 플리즈']]]]},
 mid:{say:[
  ["This is delicious.| Did you make it yourself?",'정말 맛있어요. 직접 만들었어요?','디스 이즈 딜리셔스. 디쥬 메이킷 유어쎌프?'],
  ["Could you pass the salt,| please?",'소금 좀 건네줄래요?','쿠쥬 패스 더 쏠트, 플리즈?'],
  ["I'm full,| but it was so good.",'배부른데, 정말 맛있었어요.','아임 풀, 벗 잇 워즈 쏘 굿']],
 talk:[
  ["Dinner's ready! I hope you like it.",'저녁 다 됐어요! 입에 맞으시면 좋겠어요.',[["It smells amazing!",'냄새가 정말 좋아요!','잇 스멜즈 어메이징!'],["This is delicious. Did you make it yourself?",'정말 맛있어요. 직접 만들었어요?','디스 이즈 딜리셔스. 디쥬 메이킷 유어쎌프?']]],
  ["We made it together. Do you need anything?",'같이 만들었어요. 필요한 것 있으세요?',[["Could you pass the salt, please?",'소금 좀 건네줄래요?','쿠쥬 패스 더 쏠트, 플리즈?'],["No, everything is perfect.",'아니요, 다 좋아요.','노, 에브리띵 이즈 퍼펙트']]],
  ["Here you go. There's plenty more if you want some.",'여기요. 더 드시고 싶으면 많이 있어요.',[["Maybe just a little more.",'조금만 더 먹을게요.','메이비 저스터 리를 모어'],["I'm full, but it was so good.",'배부른데, 정말 맛있었어요.','아임 풀, 벗 잇 워즈 쏘 굿']]],
  ["I'm so glad. Shall we have dessert later?",'다행이에요. 디저트는 이따가 먹을까요?',[["Good idea. Can I help with the dishes?",'좋은 생각이에요. 설거지 도와줄까요?','굿 아이디어. 캐나이 헬프 윗 더 디쉬즈?'],["Yes, later sounds good.",'네, 이따가가 좋겠어요.','예스, 레이러 싸운즈 굿']]]]}},
{id:'korean',title:'한국 음식 권하기',role:'에이든',scene:'이번에는 한국 음식을 차렸어요. 에이든이 젓가락을 들어요.',
 easy:{say:[
  ["Try this.",'이거 먹어 봐요.','트라이 디스'],
  ["It's a little spicy.",'조금 매워요.','잇츠 어 리를 스파이시'],
  ["Do you want more?",'더 줄까요?','두 유 원트 모어?']],
 talk:[
  ["Wow, what's this?",'와, 이건 뭐예요?',[["It's kimchi. Try this.",'김치예요. 이거 먹어 봐요.','잇츠 김치. 트라이 디스'],["It's Korean food.",'한국 음식이에요.','잇츠 코리안 푸드']]],
  ["Is it spicy?",'매워요?',[["It's a little spicy.",'조금 매워요.','잇츠 어 리를 스파이시'],["No, it's not spicy.",'아니요, 안 매워요.','노, 잇츠 낫 스파이시']]],
  ["Mmm! I really like it.",'음! 정말 맛있어요.',[["I'm so happy. Do you want more?",'정말 기뻐요. 더 줄까요?','아임 쏘 해피. 두 유 원트 모어?'],["Good! Eat a lot.",'좋아요! 많이 먹어요.','굿! 잇 얼랏']]],
  ["Yes, please! Can you teach me how to make it?",'네! 만드는 법 가르쳐 주실래요?',[["Sure! It's easy.",'그럼요! 쉬워요.','슈어! 잇츠 이-지'],["Yes! Let's make it together.",'네! 같이 만들어요.','예스! 렛츠 메이킷 투게더']]]]},
 mid:{say:[
  ["Try this.| It's one of my favorites.",'이거 먹어 봐요. 제가 좋아하는 음식이에요.','트라이 디스. 잇츠 워너브 마이 페이버릿츠'],
  ["It's a little spicy,| so be careful.",'조금 매우니까 조심해요.','잇츠 어 리를 스파이시, 쏘 비 케어풀'],
  ["Would you like| some more?",'더 먹을래요?','우쥬 라익 썸 모어?']],
 talk:[
  ["This looks amazing. What is it?",'정말 맛있어 보여요. 이게 뭐예요?',[["It's Korean food. Try this. It's one of my favorites.",'한국 음식이에요. 먹어 봐요. 제가 좋아하는 거예요.','잇츠 코리안 푸드. 트라이 디스. 잇츠 워너브 마이 페이버릿츠'],["It's bulgogi. It's sweet and savory.",'불고기예요. 달콤하고 짭짤해요.','잇츠 불고기. 잇츠 스윗 앤 쎄이버리']]],
  ["How about this red one?",'이 빨간 건요?',[["It's a little spicy, so be careful.",'조금 매우니까 조심해요.','잇츠 어 리를 스파이시, 쏘 비 케어풀'],["That's kimchi. Have it with some rice.",'그건 김치예요. 밥이랑 같이 먹어요.','댓츠 김치. 해빗 윗 썸 라이스']]],
  ["Oh, it's spicy, but so good!",'아, 매운데 정말 맛있어요!',[["Here, have some water. Would you like some more?",'물 좀 마셔요. 더 먹을래요?','히어, 해브 썸 워러. 우쥬 라익 썸 모어?'],["I'm so glad you like it!",'좋아하니 정말 기뻐요!','아임 쏘 글래드 유 라익 잇!']]],
  ["I'd love the recipe.",'만드는 법을 알고 싶어요.',[["Sure, let's cook it together sometime.",'그럼요, 언제 같이 만들어요.','슈어, 렛츠 쿡 잇 투게더 썸타임'],["I'll write it down for you.",'제가 적어 줄게요.','아일 롸이릿 다운 포 유']]]]}},
{id:'gift',title:'선물',role:'에이든',scene:'가방에서 작은 꾸러미를 꺼냈어요. 에이든의 눈이 동그래져요.',
 easy:{say:[
  ["This is for you.",'이거 선물이에요.','디스 이즈 포 유'],
  ["Open it!",'열어 봐요!','오픈 잇!'],
  ["I hope| you like it.",'마음에 들면 좋겠어요.','아이 호프 유 라익 잇']],
 talk:[
  ["Oh! What's this?",'어! 이게 뭐예요?',[["This is for you.",'이거 선물이에요.','디스 이즈 포 유'],["It's a small gift.",'작은 선물이에요.','잇츠 어 스몰 기프트']]],
  ["For me? Thank you! Can I open it?",'저한테요? 고맙습니다! 열어 봐도 돼요?',[["Yes, open it!",'네, 열어 봐요!','예스, 오픈 잇!'],["Of course! I hope you like it.",'그럼요! 마음에 들면 좋겠어요.','오브 코-스! 아이 호프 유 라익 잇']]],
  ["Wow, it's beautiful! Is it from Korea?",'와, 예뻐요! 한국 거예요?',[["Yes, it's from Korea.",'네, 한국에서 가져왔어요.','예스, 잇츠 프럼 코리아'],["Yes! Do you like it?",'네! 마음에 들어요?','예스! 두 유 라익 잇?']]],
  ["I love it. Thank you so much!",'정말 마음에 들어요. 정말 고맙습니다!',[["You're welcome.",'천만에요.','유어 웰컴'],["I'm so happy you like it.",'마음에 든다니 정말 기뻐요.','아임 쏘 해피 유 라익 잇']]]]},
 mid:{say:[
  ["I brought you| a little something.",'작은 선물을 가져왔어요.','아이 브롯- 유 어 리를 썸띵'],
  ["Go ahead,| open it.",'어서 열어 봐요.','고 어헤드, 오픈 잇'],
  ["I hope| you both like it.",'두 사람 다 좋아하면 좋겠어요.','아이 호프 유 보우쓰 라익 잇']],
 talk:[
  ["What's all this?",'이게 다 뭐예요?',[["I brought you a little something.",'작은 선물을 가져왔어요.','아이 브롯- 유 어 리를 썸띵'],["It's a gift for you and Minju.",'두 사람한테 주는 선물이에요.','잇츠 어 기프트 포 유 앤 민주']]],
  ["Oh, you didn't have to! May I open it?",'어, 안 그러셔도 되는데! 열어 봐도 될까요?',[["Go ahead, open it.",'어서 열어 봐요.','고 어헤드, 오픈 잇'],["Please do! I hope you both like it.",'그럼요! 두 사람 다 좋아하면 좋겠어요.','플리즈 두! 아이 호프 유 보우쓰 라익 잇']]],
  ["This is gorgeous. Where did you find it?",'정말 멋져요. 어디서 구하셨어요?',[["I found it at a little shop in Korea.",'한국의 작은 가게에서 찾았어요.','아이 파운딧 앳 어 리를 샵 인 코리아'],["I picked it out just for you.",'두 사람 생각하며 골랐어요.','아이 픽팃 아웃 저스트 포 유']]],
  ["That's so thoughtful. We'll treasure it.",'정말 세심하세요. 소중히 간직할게요.',[["I'm so glad you like it.",'마음에 든다니 정말 기뻐요.','아임 쏘 글래드 유 라익 잇'],["It was my pleasure.",'저도 기뻤어요.','잇 워즈 마이 플레저']]]]}},
{id:'photo',title:'사진',role:'에이든',scene:'햇살이 좋아요. 에이든이 휴대폰을 꺼내요.',
 easy:{say:[
  ["Let's take a picture!",'사진 찍어요!','렛츠 테이커 픽처!'],
  ["One more, please!",'한 장 더요!','원 모어, 플리즈!'],
  ["Send it to me,| please.",'저한테 보내 줘요.','쎈딧 투 미, 플리즈']],
 talk:[
  ["The light is so nice here.",'여기 햇살이 정말 좋아요.',[["Yes! Let's take a picture!",'네! 사진 찍어요!','예스! 렛츠 테이커 픽처!'],["It's so pretty.",'정말 예뻐요.','잇츠 쏘 프리리']]],
  ["Okay, everyone, smile! One, two, three!",'자, 모두 웃으세요! 하나, 둘, 셋!',[["One more, please!",'한 장 더요!','원 모어, 플리즈!'],["Cheese!",'치즈!','치-즈!']]],
  ["Look, this one is great.",'보세요, 이거 정말 잘 나왔어요.',[["Wow, I love it!",'와, 정말 좋아요!','와우, 아이 러브 잇!'],["Send it to me, please.",'저한테 보내 줘요.','쎈딧 투 미, 플리즈']]],
  ["Done! Do you want one with Minju?",'보냈어요! 민주랑 한 장 찍으실래요?',[["Yes, please!",'네, 좋아요!','예스, 플리즈!'],["Yes! You, too. Come here!",'네! 에이든도요. 이리 와요!','예스! 유, 투-. 컴 히어!']]]]},
 mid:{say:[
  ["Let's take a picture| together.",'같이 사진 찍어요.','렛츠 테이커 픽처 투게더'],
  ["Could you take one| of us?",'우리 사진 한 장 찍어 줄래요?','쿠쥬 테익 원 어버스?'],
  ["That's a great shot.| Can you send it to me?",'정말 잘 나왔네요. 저한테 보내 줄래요?','댓츠 어 그레잇 샷. 캔 유 쎈딧 투 미?']],
 talk:[
  ["This is a perfect spot, isn't it?",'여기 정말 좋은 자리죠?',[["It is! Let's take a picture together.",'그러네요! 같이 사진 찍어요.','이리즈! 렛츠 테이커 픽처 투게더'],["Could you take one of us?",'우리 사진 한 장 찍어 줄래요?','쿠쥬 테익 원 어버스?']]],
  ["Of course. Move in a little closer!",'그럼요. 조금 더 가까이 서 보세요!',[["Like this?",'이렇게요?','라익 디스?'],["Okay! Tell me when you're ready.",'네! 준비되면 말해 줘요.','오케이! 텔 미 웬 유어 레디']]],
  ["Perfect! Here, take a look.",'좋아요! 여기, 한번 보세요.',[["That's a great shot. Can you send it to me?",'정말 잘 나왔네요. 저한테 보내 줄래요?','댓츠 어 그레잇 샷. 캔 유 쎈딧 투 미?'],["Oh, my eyes were closed. One more?",'어머, 눈을 감았네요. 한 장 더요?','오, 마이 아이즈 워 클로즈드. 원 모어?']]],
  ["Sure, no problem. I'll send you all of them.",'네, 그럼요. 다 보내 드릴게요.',[["Thank you. I'll frame this one.",'고마워요. 이건 액자에 넣을게요.','땡큐. 아일 프레임 디스 원'],["Thanks! Now let me take one of you two.",'고마워요! 이제 두 사람을 찍어 줄게요.','땡스! 나우 렛 미 테익 원 어브 유 투-']]]]}},
{id:'thanks',title:'고마움과 축하',role:'에이든',scene:'다 같이 둘러앉아 잔을 들었어요.',
 easy:{say:[
  ["Thank you| for everything.",'모두 다 고마워요.','땡큐 포 에브리띵'],
  ["Congratulations!",'축하해요!','컨그래출레이션즈!'],
  ["I'm so happy| for you two.",'두 사람이 행복해서 저도 정말 기뻐요.','아임 쏘 해피 포 유 투-']],
 talk:[
  ["Thank you for being here with us.",'저희와 함께해 주셔서 고맙습니다.',[["Thank you for everything.",'모두 다 고마워요.','땡큐 포 에브리띵'],["I'm so happy to be here.",'여기 있어서 정말 기뻐요.','아임 쏘 해피 투 비 히어']]],
  ["We have something to celebrate today!",'오늘은 축하할 일이 있어요!',[["Congratulations!",'축하해요!','컨그래출레이션즈!'],["Wow! I'm so happy for you two.",'와! 정말 기뻐요.','와우! 아임 쏘 해피 포 유 투-']]],
  ["Would you like to say a few words?",'한 말씀 해 주실래요?',[["I love you both.",'둘 다 사랑해요.','아이 러브 유 보우쓰'],["Be happy, always.",'늘 행복해요.','비 해피, 올웨이즈']]],
  ["That means a lot to us. Cheers!",'저희에게 정말 큰 힘이 돼요. 건배!',[["Cheers!",'건배!','치어스!'],["To our family!",'우리 가족을 위하여!','투 아워 패밀리!']]]]},
 mid:{say:[
  ["Thank you| for everything you've done.",'그동안 해 준 것 모두 고마워요.','땡큐 포 에브리띵 유브 던'],
  ["Congratulations!| I'm so happy for you two.",'축하해요! 두 사람이 행복해서 저도 정말 기뻐요.','컨그래출레이션즈! 아임 쏘 해피 포 유 투-'],
  ["Thank you| for taking care of Minju.",'민주를 아껴 줘서 고마워요.','땡큐 포 테이킹 케어 어브 민주']],
 talk:[
  ["It means so much to us that you came.",'와 주셔서 저희에게 정말 큰 의미가 있어요.',[["Thank you for everything you've done.",'그동안 해 준 것 모두 고마워요.','땡큐 포 에브리띵 유브 던'],["I wouldn't miss it for the world.",'무슨 일이 있어도 왔을 거예요.','아이 우든트 미씻 포 더 월드']]],
  ["Minju and I are really happy.",'민주와 저는 정말 행복해요.',[["I can see that. I'm so happy for you two.",'그래 보여요. 저도 정말 기뻐요.','아이 캔 씨- 댓. 아임 쏘 해피 포 유 투-'],["Thank you for taking care of Minju.",'민주를 아껴 줘서 고마워요.','땡큐 포 테이킹 케어 어브 민주']]],
  ["She takes care of me, too!",'민주도 저를 잘 챙겨 줘요!',[["You two make a great team.",'둘이 참 잘 맞네요.','유 투- 메이커 그레잇 팀-'],["That's what family is for.",'그래서 가족이죠.','댓츠 왓 패밀리 이즈 포']]],
  ["Let's make a toast!",'건배해요!',[["To health and happiness!",'건강과 행복을 위하여!','투 헬쓰 앤 해피니스!'],["To our family, near and far!",'가까이 있든 멀리 있든, 우리 가족을 위하여!','투 아워 패밀리, 니어 앤 파-!']]]]}},
{id:'together',title:'같이 보내는 하루',role:'에이든',scene:'느긋한 아침이에요. 오늘은 아무 약속도 없어요.',
 easy:{say:[
  ["What do you want| to do today?",'오늘 뭐 하고 싶어요?','왓 두 유 원투 두 투데이?'],
  ["Let's go for a walk.",'산책 가요.','렛츠 고 포 러 웍-'],
  ["That was fun!",'재미있었어요!','댓 워즈 펀!']],
 talk:[
  ["Good morning! Did you sleep well?",'좋은 아침이에요! 잘 주무셨어요?',[["Yes, very well. Thank you.",'네, 아주 잘 잤어요. 고마워요.','예스, 베리 웰. 땡큐'],["Yes, I slept a lot.",'네, 많이 잤어요.','예스, 아이 슬렙터 랏']]],
  ["Are you free today?",'오늘 시간 괜찮으세요?',[["Yes! What do you want to do today?",'네! 오늘 뭐 하고 싶어요?','예스! 왓 두 유 원투 두 투데이?'],["Yes. Let's go for a walk.",'네. 산책 가요.','예스. 렛츠 고 포 러 웍-']]],
  ["Great idea! It's nice outside.",'좋은 생각이에요! 밖에 날씨가 좋아요.',[["I'll get my coat.",'외투 가져올게요.','아일 겟 마이 코웃'],["Let's go now!",'지금 가요!','렛츠 고 나우!']]],
  ["Did you have fun today?",'오늘 재미있으셨어요?',[["Yes, that was fun!",'네, 재미있었어요!','예스, 댓 워즈 펀!'],["Yes. Let's do it again.",'네. 또 해요.','예스. 렛츠 두 잇 어겐']]]]},
 mid:{say:[
  ["What would you like| to do today?",'오늘 뭐 하고 싶어요?','왓 우쥬 라익 투 두 투데이?'],
  ["How about| going for a walk?",'산책 가는 건 어때요?','하우 어바웃 고잉 포 러 웍-?'],
  ["That was so much fun.| We should do it again.",'정말 재미있었어요. 또 해요.','댓 워즈 쏘 머취 펀. 위 슛 두 잇 어겐']],
 talk:[
  ["Good morning! How did you sleep?",'좋은 아침이에요! 잘 주무셨어요?',[["Like a baby. How about you?",'아주 푹 잤어요. 에이든은요?','라이커 베이비. 하우 어바웃츄?'],["I woke up early, but I feel good.",'일찍 깼는데 개운해요.','아이 워컵 얼-리, 벗 아이 필- 굿']]],
  ["Same here. We have the whole day free.",'저도요. 오늘은 하루 종일 비어 있어요.',[["Nice! What would you like to do today?",'좋네요! 오늘 뭐 하고 싶어요?','나이스! 왓 우쥬 라익 투 두 투데이?'],["How about going for a walk?",'산책 가는 건 어때요?','하우 어바웃 고잉 포 러 웍-?']]],
  ["Sounds good. We could stop by a café, too.",'좋아요. 카페에 들러도 되고요.',[["I'd love that. My treat!",'정말 좋아요. 제가 살게요!','아이드 러브 댓. 마이 트릿-!'],["Let's do that. Give me ten minutes.",'그렇게 해요. 십 분만 줘요.','렛츠 두 댓. 깁 미 텐 미닛츠']]],
  ["I had a great time today.",'오늘 정말 즐거웠어요.',[["That was so much fun. We should do it again.",'정말 재미있었어요. 또 해요.','댓 워즈 쏘 머취 펀. 위 슛 두 잇 어겐'],["Me, too. Thank you for today.",'저도요. 오늘 고마웠어요.','미, 투-. 땡큐 포 투데이']]]]}},
{id:'bye',title:'헤어질 때',role:'에이든',scene:'다시 공항이에요. 에이든이 가방을 내려 줘요.',
 easy:{say:[
  ["I had| a wonderful time.",'정말 즐거웠어요.','아이 해더 원더풀 타임'],
  ["Take care!",'잘 지내요!','테익 케어!'],
  ["Come to Korea!",'한국에 와요!','컴 투 코리아!']],
 talk:[
  ["I can't believe you're leaving already.",'벌써 가신다니 믿기지 않아요.',[["I had a wonderful time.",'정말 즐거웠어요.','아이 해더 원더풀 타임'],["I will miss you.",'보고 싶을 거예요.','아이 윌 미스 유']]],
  ["We'll miss you, too.",'저희도 보고 싶을 거예요.',[["Come to Korea!",'한국에 와요!','컴 투 코리아!'],["Call me anytime.",'언제든 전화해요.','콜 미 애니타임']]],
  ["We will! Do you have everything?",'그럴게요! 다 챙기셨어요?',[["Yes, I have everything.",'네, 다 챙겼어요.','예스, 아이 해브 에브리띵'],["I think so. Thank you.",'그런 것 같아요. 고마워요.','아이 띵크 쏘. 땡큐']]],
  ["Have a safe flight!",'조심히 가세요!',[["Thank you. Take care!",'고마워요. 잘 지내요!','땡큐. 테익 케어!'],["Bye! See you soon!",'안녕! 곧 또 봐요!','바이! 씨- 유 쑨-!']]]]},
 mid:{say:[
  ["I had| such a wonderful time.",'정말 즐거운 시간이었어요.','아이 해드 써처 원더풀 타임'],
  ["Take care| of each other.",'서로 잘 챙겨 줘요.','테익 케어 어브 이-취 아더'],
  ["You're always welcome| in Korea.",'한국에 언제든 와요.','유어 올웨이즈 웰컴 인 코리아']],
 talk:[
  ["The time went by so fast.",'시간이 정말 빨리 갔어요.',[["It really did. I had such a wonderful time.",'정말 그래요. 정말 즐거운 시간이었어요.','잇 리얼리 디드. 아이 해드 써처 원더풀 타임'],["I know. I don't want to leave.",'그러게요. 가기 싫어요.','아이 노우. 아이 돈 워너 리-브']]],
  ["We loved having you here.",'함께 지내서 정말 좋았어요.',[["Thank you for having me.",'지내게 해 줘서 고마워요.','땡큐 포 해빙 미'],["Next time, it's your turn. You're always welcome in Korea.",'다음엔 두 사람 차례예요. 한국에 언제든 와요.','넥스트 타임, 잇츠 유어 턴. 유어 올웨이즈 웰컴 인 코리아']]],
  ["We'd love to visit! We'll start planning.",'꼭 가고 싶어요! 계획을 세워 볼게요.',[["Promise? I'll be waiting.",'약속이죠? 기다릴게요.','프라미스? 아일 비 웨이링'],["Take care of each other until then.",'그때까지 서로 잘 챙겨 줘요.','테익 케어 어브 이-취 아더 언틸 덴']]],
  ["Have a safe flight. Text us when you land!",'조심히 가세요. 도착하면 문자 주세요!',[["I will. Give me a big hug!",'그럴게요. 꼭 안아 줘요!','아이 윌. 깁 미 어 빅 허그!'],["I will. See you soon!",'그럴게요. 곧 또 봐요!','아이 윌. 씨- 유 쑨-!']]]]}}
]};
