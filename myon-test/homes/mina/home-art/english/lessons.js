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
  ["Is there anything else you need?",'더 필요하신 것 있으세요?',[["Could I get an extra blanket, please?",'담요 하나 더 주시겠어요?','쿠다이 게런 엑스트라 블랭킷, 플리즈?'],["Could you help me with this form, please?",'이 서류 쓰는 것 좀 도와주시겠어요?','쿠쥬 헬프 미 윗 디스 폼, 플리즈?']]]]}}
]};
