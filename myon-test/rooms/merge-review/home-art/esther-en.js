// 에스더의 영어를 모아 둔 한 파일. 민주 집이 쓰고, 나의 집과 민아 집에서도 이 파일만 부르면 쓸 수 있다.
// 쓰는 법: EstherEnglish.t('한국어 말') → 영어(없으면 null), EstherEnglish.phrases → 생활 표현, EstherEnglish.speak('글','en'|'ko') → 미리 만든 영어 목소리, 없으면 기기 목소리
// 한 줄에 "한국어 = 영어". {n} 같은 자리는 그대로 둔다. 번역투가 아니라 친구가 하는 말로 적는다.
window.EstherEnglish=(()=>{'use strict';
const RAW=`
# 방에서 하는 말
어서 와, 민주야! = Come on in, Minju!
깊은 밤이야. 불빛을 낮춰 둘게. = It's late. I'll keep the lights low.
좋은 아침, 민주야. = Good morning, Minju.
민주야, 어서 와. = Hey Minju, you're home.
오늘도 수고했어, 민주야. = You made it through the day, Minju.
불을 낮췄어. 아늑하지? = I turned the lights down. Cozy, right?
다시 환하게 켰어. = Lights back up.
오늘 꽃은 벌써 활짝 피었어. = The flowers are already taken care of today.
꽃이 가득하네. 보기만 해도 좋다. = So many flowers. It's nice just looking at them.
새 꽃이 한 송이 피었어! = Look, a new flower opened!
푹 쉬었어? 언제든 또 앉아. = Feel better? The swing's yours anytime.
흔들흔들, 바다만 보고 있어도 돼. = Just sway and watch the sea. That's enough.
잘 자. 문단속은 내가 할게. = Sleep well. I'll lock up.
불을 켰어. 뭐 필요해? = Lights are on. Need anything?
바람이 불어온다. = There's a breeze.
물결이 반짝반짝 인사해. = The water's all sparkly today.
구름이 천천히 지나간다. = The clouds are taking their time.
하늘 색 좀 봐. 해가 막 졌나 봐. = Look at that sky. The sun must have just gone down.
저녁 바람 좋다. 잠깐 쉬어 갈까? = Nice evening breeze. Want to take a break?
커튼이 살랑, 안은 들어와서 봐. = The curtain moved! Come in and see.
창에 바다가 비쳐. = You can see the ocean in the glass.
문을 열고 들어오면 보여 줄게. = Open the door and I'll show you around.
수국이 바람에 살랑여. = The hydrangeas are swaying.
연보라 수국이 활짝 피었어. = The lilac hydrangeas are in full bloom.
끼익, 꽃문은 늘 열려 있어. = Creak. The flower gate's always open.
오늘은 어느 방이 좋아? = Which room feels right today?
거실에 라일락 수국을 꽂아 뒀어. = I put some hydrangeas in the living room.
테라스 그네가 비어 있어. = The swing on the terrace is free.
에이든한테 해 줄 말, 골라 볼까? = Want to pick something nice to say to Aiden?
에이든한테 한마디 건네 볼까? = How about a few words for Aiden?
따라 말해 봐. 잘하고 있어. = Say it with me. You're doing great.
이 기기는 읽어 주는 소리가 없네. = This device doesn't have a reading voice.
오늘은 둘이 뭐 할까? 하나 뽑아 봐. = What should you two do today? Draw a card.
카드 한 장 뽑아 볼까? = Want to draw a card?
지금은 엄마가 쉬는 시간일 거야. = Your mom's probably resting right now.
지금 전화하면 딱 좋아! = Now's a great time to call!
편지가 와 있어. 봉투를 눌러 봐. = You've got a letter. Tap the envelope.
천천히 읽어. 여기서 기다릴게. = Take your time. I'll be right here.
오늘 고마웠던 일, 꽃으로 꽂아 둘까? = Want to turn something good from today into a flower?
꽃이 한 송이 늘었어. 식탁이 환해졌다! = One more flower. The table looks brighter already!
오늘은 하나만 정해도 충분해. = Just one thing is plenty for today.
오늘은 한 가지만 정해도 충분해. = Just one thing is plenty for today.
해냈다! 잘했어. = You did it! Nice work.
여기 넣어 두고 자. 내일 봐도 돼. = Leave it in here tonight. It can wait till tomorrow.
잘 넣어 뒀어. 이제 푹 쉬어. = It's tucked away. Now get some rest.
눈 감고 들어도 돼. = You can close your eyes and just listen.
눈 감고 들어 봐. = Close your eyes and listen.
창밖에 비가 와. 자장가 같지? = It's raining outside. Kind of like a lullaby, right?
비가 그쳤어. = The rain stopped.
하고 싶은 일 하나, 등불로 걸어 두자. = Let's hang up one wish as a lantern.
소원 등을 걸었어! 미래의 책에도 적어 뒀어. = Your lantern's up! I wrote it in your future book, too.
어느 때로 가 볼까? = Which day should we go back to?
유리가 반짝반짝해. = The glass is so sparkly.
폭신폭신해! = So soft!
다리 올리고 쉬어. = Put your feet up.
여기가 내 자리야. = This one's my spot.
오늘은 둘이 뭐 해 먹을까? = What are you two making tonight?
유리장 안이 반짝반짝해. = Everything in the cabinet's sparkling.
보글보글, 맛있는 냄새. = Mmm, something smells good.
졸졸졸, 물이 시원해. = Ah, nice cool water.
여긴 에이든 자리. = This is Aiden's seat.
여기 앉으면 창밖이 잘 보여. = You get the best view from here.
꽃이 반짝반짝해. = The flowers are glowing.
쓱쓱, 뭐든 적어 봐. = Go ahead, jot something down.
담요 덮고 책 한 권 어때? = A blanket and a good book?
여기 누우면 바다가 넓게 보여. = You can see the whole ocean from here.
유리 방울이 반짝반짝해. = Look at all that sparkle.
폭신한 의자야. 앉아 봐. = It's a comfy chair. Try it.
오늘도 여기까지 온 너, 수고했어. = You made it through today. I'm proud of you.
햇살이 좋아. 잠깐 누웠다 가. = The sun feels nice. Lie down for a minute.
폭신폭신, 구름 같아. = Soft as a cloud.
거울 속 너, 오늘도 예쁘다. = Hey, you look lovely today.
여기 앉아서 머리 빗자. = Sit here and brush your hair.
불 켜진 집들이 예쁘지? 그네에 앉아서 볼까? = The houses look pretty all lit up. Want to watch from the swing?
저기 엄마 집이랑 민아 집, 할머니 집이 보여. = You can see your mom's, Mina's, and Grandma's from here.
엄마 집에 불이 켜져 있어. 편지 꺼내 볼까? = The lights are on at your mom's. Want to read her letter?
민아네 창문이 반짝거려. = Mina's windows are glowing.
할머니 목소리 들으러 갈까? = Want to go say hi to Grandma?
따뜻할 때 마셔. = Drink it while it's warm.
바람이 솔솔, 여기가 명당이야. = Feel that breeze? Best seat in the house.
# 작은 창
한 줄만 적어 줘. = Just one line is fine.
남기지 못했어. 다시 눌러 줘. = That didn't save. Try once more?
고마워 = Thank you
오늘은 어땠어? = How was your day?
잠깐 쉬고 싶어 = I need a break
그냥 들어 줘 = Just listen
웃긴 일 있었어 = Something funny happened
같이 걷자 = Walk with me
네가 있어서 좋아 = Glad I have you
영어로 들어 보기 = Hear it in English
다른 말 고르기 = Try another one
10분 = 10 minutes
5분 = 5 minutes
15분 = 15 minutes
20분 = 20 minutes
30분 = 30 minutes
1시간 = 1 hour
차 한 잔과 사진 한 장 = A cup of tea and one photo
서로 좋아하는 사진을 골라 그날 이야기를 들려줘. = Each pick a favorite photo and tell the story behind it.
같은 길, 다른 시선 = Same walk, different eyes
걷다가 보여 주고 싶은 풍경을 하나씩 찾아봐. = Each find one thing on the way to show the other.
둘만의 작은 식당 = A tiny restaurant for two
한 사람은 요리, 한 사람은 음악과 식탁. = One cooks. The other does music and sets the table.
거실 영화 예고편 대결 = Movie trailer showdown
하나씩 골라 틀고, 더 보고 싶은 쪽이 이겨. = Each pick a trailer. The one you both want to watch wins.
눈 감고 맛 맞히기 = Blind taste test
냉장고에서 세 가지만 꺼내 봐. = Grab three things from the fridge.
엄마한테 영상 통화 = Video call with Mom
둘이 같이 얼굴 보여 주면 엄마가 제일 좋아해. = Mom loves it most when she sees you both.
노래 한 곡 춤추기 = Dance to one song
부엌 불 하나만 켜고. = With just one kitchen light on.
다시 뽑기 = Draw again
엄마의 레시피 펼치기 = Open Mom's recipes
오늘의 질문 = Today's question
지금 지키고 싶은 건 뭐야? = What do you want to protect right now?
시간일까, 마음일까, 사람일까? = Your time, your heart, or someone you love?
내가 아는 사실과 아직 모르는 건 뭘까? = What do I know, and what don't I know yet?
나눠 보면 덜 무서워져. = It's less scary once you split it up.
오늘 내가 나답다고 느낀 순간은? = When did you feel most like yourself today?
아주 작은 것도 좋아. = Even something tiny counts.
내일까지 기다려도 되는 일은 뭐야? = What can wait until tomorrow?
지금 다 정하지 않아도 돼. = You don't have to figure it all out now.
열 살의 네가 오늘의 너를 보면? = What would ten-year-old you think of you today?
아마 눈이 동그래질걸. = Her eyes would go wide, I bet.
거절해도 괜찮은 부탁이 있어? = Is there something it's okay to say no to?
“내일 알려 줄게.” 한마디면 충분해. = "Let me get back to you tomorrow." That's all you need.
다른 질문 = Another question
AI에게 묻는 법 연습 = Practice asking AI
두 도시의 시간 = Two cities, right now
코틀랜드 = Cortland
서울 = Seoul
지금 둘 다 깨어 있을 시간이야. = You're both up right now.
통화 약속 잡기 = Plan a call
안부 한 줄 고르기 = Pick a quick hello
우편함 모두 보기 = See all mail
에스더의 첫 편지 = Esther's first letter
민주야, 책상 위 서울 사진을 보다가 네 생각이 났어. 멀리 와서 처음 해낸 일들이 그 작은 액자에 다 담길까? = Minju, I was looking at the photo of Seoul on your desk and thought of you. Could that little frame ever hold all the firsts you've pulled off so far from home?
오늘은 네가 용기 냈던 순간 하나를 가만히 떠올려 봐. 그때의 네게 내가 먼저 박수를 보낼게. = Today, think back to one moment when you were brave. I'll be the first to clap for you.
— 에스더가 = — Esther
감사 꽃병 = Thank-you vase
오늘 고마웠던 일 하나 = One good thing from today
예: 에이든이 커피를 내려 줬어 = e.g. Aiden made me coffee
꽂기 = Add
감사 기도 모두 보기 = See all thank-you prayers
오늘의 책상 = Today's desk
예: 도서관 들르기 = e.g. Stop by the library
오늘 할 일 한 줄 = One thing to do today
적기 = Add
일정까지 자세히 보기 = See the full schedule
머리맡 서랍 = Bedside drawer
오늘 내려놓고 싶은 마음 한 줄 = One thing to let go of tonight
예: 발표 걱정 = e.g. Worried about my presentation
넣기 = Put away
오늘 마음 펼쳐 보기 = Look back at today
읽어 주기 = Read it to me
은혜의 기도실로 = Go to the prayer room
미래의 책 = Future book
1년 뒤에 하고 싶은 일 하나 = One thing you want to do a year from now
예: 엄마랑 바다 보러 가기 = e.g. See the ocean with Mom
걸기 = Hang it
미래의 책 펼치기 = Open the future book
이 액자 펼치기 = Open this frame
사진 보내기 = Send a photo
놀러 가기 = Go visit
마을 문으로 놀러 가기 = Visit through the village gate
통화하기 좋은 시간 = Good time to call
엄마 집 = Mom's place
민아 집 = Mina's place
할머니 집 = Grandma's place
멀리 있어도, 엄마 마음은 네 곁에. = Even from far away, Mom's heart is right beside you.
엄마의 편지 읽기 = Read Mom's letter
엄마에게 안부 한 줄 = A quick hello to Mom
닫기 = Close
# 방과 기능 이름(에스더가 안내할 때)
거실 = Living room
우리 식탁 = Our table
식탁 = Dining
서재 = Study
침실 = Bedroom
나만의 테라스 = My terrace
테라스 = Terrace
기도실 = Prayer room
현관 = Front door
집 안 = Inside
집 전체 보기 = See the whole house
나의 기록 = My journal
우편함 = Mailbox
시계탑 = Clock tower
은혜의 기도실 = Prayer room
모든 방 찾기 = Find any room
뭐 할까? = What should we do?
에스더와 둘러보기 = Tour with Esther
엄마의 첫 편지 = Mom's first letter
에스더의 이야기 = About Esther
표지 다시 보기 = See the cover again
서울에 전할 안부 = A note for Seoul
같이 보고 싶은 것 = Things to watch together
가족 앨범 = Family album
받은 앨범 = Albums I got
가족 통화 약속 = Family call plans
코틀랜드 밥상 = Meals in Cortland
함께 먹던 음식 = Food we shared
엄마의 레시피 = Mom's recipes
감사 기도 = Thank-you prayer
독서 노트 = Reading notes
나의 공부 = My studies
AI 연습 = AI practice
오늘 마음 나누기 = Talk about my day
짧은 기도 = A short prayer
엄마의 추억 앨범 = Mom's memory album
사진·영상·앨범 보내기 = Send photos and videos
내 앨범 = My album
이사 가방 = Moving bag
소리 끄기 = Sound off
소리 켜기 = Sound on
예전 화면으로 보기 = Old view
# 에스더와 이야기(고르는 창)
에스더 · 체험판 = Esther · Preview
에스더와 함께 = With Esther
민주야, 오늘 마음은 어때? = How are you feeling today, Minju?
한마디만 골라도 돼. 이 선택은 저장하거나 전송하지 않아. = Just pick one. I don't save it or send it anywhere.
좋은 일이 있었어 = Something good happened
오늘은 좀 지쳤어 = I'm kind of worn out
누군가 보고 싶어 = I miss someone
마음이 복잡해 = It's complicated
그냥 집을 둘러볼래 = I'll just look around
같이 기뻐하고 싶어 = I want to celebrate with you
오늘 장면 중 딱 한 순간을 사진처럼 남긴다면 어떤 순간일까? = If you could keep one moment from today like a photo, which one?
에이든이랑 기쁨 나누기 = Share it with Aiden
다른 마음 고르기 = Pick another feeling
오늘 내 얘기 좀 들어볼래? = Want to hear about my day?
둘만의 시간 고르기 = Pick something for two
오늘도 애썼어, 민주야 = You tried hard today, Minju
이유를 다 설명하지 않아도 괜찮아. 지금은 뭐가 편할까? = You don't have to explain. What would feel good right now?
테라스에서 조용히 쉬기 = Quiet time on the terrace
에이든에게 부탁하고 싶어 = Ask Aiden for something
잠들기 전 기도 = Bedtime prayer
오늘은 내 얘기를 들어 줘 = Just hear me out today
혼자 쉴 시간이 필요할 때 = When you need time alone
어떤 시간이 그리워? = What are you missing?
목소리를 듣고 싶은 날도 있고, 잠깐 그 시절을 떠올리는 것만으로 좋은 날도 있지. = Some days you want to hear a voice. Some days just remembering is enough.
서울과 코틀랜드 시간 보기 = Seoul and Cortland time
엄마에게 건넬 한마디 = A few words for Mom
가족을 위한 기도 = A prayer for family
한 번에 하나씩 생각해 보자 = Let's take it one thing at a time
지금 바로 정해야 하는 일과 내일까지 기다려도 되는 일을 나눠 볼까? = What needs deciding now, and what can wait till tomorrow?
거절하기 어려운 부탁이 있어 = It's hard to say no to someone
지혜를 구하는 기도 = A prayer for wisdom
잠시 쉬어 갈래 = I want to rest a bit
밤 기도 = Night prayer
기도 마치기 = Done
아멘. = Amen.
잠시, 꽃그늘에서 = A moment under the flowers
여기선 아무것도 하지 않아도 돼. = You don't have to do anything here.
그네가 있는 테라스로 = Go to the swing
이대로 닫기 = Close
이대로 쉬기 = Just rest here
오늘은 뭐가 좋을까? = What sounds good today?
민주야, 네가 고른 것부터 함께하자. = You pick, Minju, and we'll start there.
그네에서 쉬고 싶어 = Rest on the swing
에이든이랑 시간을 보내고 싶어 = Spend time with Aiden
선택이 고민돼 = I can't decide something
AI로 여행 계획 짜기 = Plan a trip with AI
기도하고 싶어 = I want to pray
지금 지키고 싶은 건 뭘까? = What do you want to protect right now?
바로 답을 정하지 않아도 돼. = You don't have to answer right away.
내 시간 = My time
우리 생활비 = Our budget
답을 잠시 미뤄도 괜찮아 = It's okay to answer later
“일정 확인하고 내일 알려 줄게.” 이렇게 말하면 생각할 여유가 생겨. = "Let me check my schedule and get back to you tomorrow." That buys you time to think.
다시 고르기 = Pick again
둘이 편한 예산부터 = Start with a budget you're both okay with
이번 주에 꼭 쓸 돈을 먼저 빼고, 남은 범위에서 둘이 즐길 일을 골라 볼까? = Set aside what you have to spend this week, then pick something fun with what's left.
집에서 데이트 = Date night at home
에이든에게 건네는 한마디 = A few words for Aiden
지금 마음과 가까운 표현을 골라 봐. = Pick the one that feels closest.
오늘 하루가 궁금해 = I want to hear about your day
잠깐 혼자 쉬고 싶어 = I need some time alone
다른 표현 = Another one
민주와 에이든의 시간 = Minju and Aiden time
둘이 편한 만큼만 골라 봐. = Pick whatever's easy for you both.
10분 · 차 한 잔 = 10 minutes · A cup of tea
30분 · 산책 = 30 minutes · A walk
한 시간 · 저녁 만들기 = 1 hour · Make dinner
차를 마시며 둘이 웃고 있는 사진을 한 장씩 골라 봐. 그날 사진 밖에선 무슨 일이 있었어? = Over tea, each pick a photo where you're both laughing. What was going on outside the frame?
나란히 걷다가 서로에게 보여 주고 싶은 풍경을 하나씩 찾아볼까? 돌아오는 길에 그 이유도 들려줘. = On your walk, each find one thing to show the other. Tell each other why on the way back.
한 사람은 냉장고 재료로 요리를, 한 사람은 음악과 식탁을 준비해 봐. 오늘의 메뉴에 둘만의 이름을 붙여도 좋아. = One of you cooks with what's in the fridge. The other handles music and the table. Give the dish your own name.
다른 시간 고르기 = Pick a different one
어깨에 힘을 풀고 편하게 숨을 쉬어 봐. 오늘 다 해내지 못한 일은 내일 생각해도 돼. = Drop your shoulders and breathe. Whatever didn't get done can wait till tomorrow.
오늘은 여기까지 = That's enough for today
조용히 쉬기 = Quiet time
오늘의 첫 문장 = A first line for today
“오늘 내가 나답다고 느낀 순간은…” = "I felt most like myself today when…"
“둘이 눈을 마주치고 웃었던 이유는…” = "We caught each other's eye and laughed because…"
검수본에서는 가상 이야기로만 연습해 봐. = In this preview, practice with made-up stories.
엄마에게 안부 한 줄 = A quick hello to Mom
예시 문구야. 전송되지는 않아. = Just an example. It doesn't get sent.
오늘의 기도 = Today's prayer
하나님, 오늘 저에게 필요한 지혜와 용기를 주세요. 저와 에이든이 서로의 이야기를 귀 기울여 듣게 해 주세요. 아멘. = God, give me the wisdom and courage I need today. Help Aiden and me really listen to each other. Amen.
하나님, 오늘 제 마음에 웃음을 주셔서 감사합니다. 이 기쁨을 사랑하는 사람과 나누게 해 주세요. 아멘. = God, thank you for putting a smile in my heart today. Help me share this joy with the people I love. Amen.
둘을 위한 여행 계획 = A trip for two
“여행을 추천해 줘”에 조건을 더해 볼까? 원하는 하루를 골라 봐. = Let's add some details to "recommend a trip." What kind of day do you want?
여유로운 산책 = An easy walk
비 오는 날 실내 데이트 = A rainy day indoors
AI에게 이렇게 물어봐 = Try asking AI like this
다른 상황 = Another one
음악 = Music
말씀 한 구절 = A verse
시편 121편 8절 = Psalm 121:8
집을 나설 때도 돌아올 때도 주님이 늘 지켜 주신다는 약속이야. = It's a promise that God watches over you, going out and coming home.
오늘 문밖에 두고 들어오고 싶은 걱정이 있어? = Is there a worry you'd like to leave outside the door?
주님, 집으로 돌아온 제 마음도 편히 쉬게 해 주세요. = Lord, now that I'm home, let my heart rest too.
쉼을 위한 말씀 = A verse for rest
마태복음 11장 28절 = Matthew 11:28
예수님은 지치고 무거운 짐을 진 사람들을 쉼으로 초대하셔. = Jesus invites everyone who's tired and carrying too much to come and rest.
지금 잠시 내려놓아도 괜찮은 일은 뭘까? = What could you set down, just for now?
예수님, 애쓰던 마음을 내려놓고 주님 안에서 쉬게 해 주세요. = Jesus, help me stop striving and rest in you.
마음 듣기 = Listening
야고보서 1장 19절 = James 1:19
먼저 귀를 기울이고 말과 화는 천천히 하라는 권면이야. = It tells us to be quick to listen, and slow to speak or get angry.
하나님, 대답을 준비하기 전에 사랑하는 사람의 말을 끝까지 듣게 해 주세요. = God, help me hear the people I love all the way through before I answer.
함께 감사 = Grateful together
골로새서 3장 15절 = Colossians 3:15
그리스도의 평화가 마음을 이끌게 하고 감사하는 사람이 되라는 말씀이야. = Let the peace of Christ lead your heart, and be thankful.
하나님, 오늘도 한 식탁에 앉을 수 있어 감사합니다. 서로에게 받은 작은 친절을 알아보게 해 주세요. = God, thank you that we get to sit at one table again. Help us notice the small kindnesses we give each other.
지혜 구하기 = Asking for wisdom
야고보서 1장 5절 = James 1:5
지혜가 부족할 때 아낌없이 주시는 하나님께 구해도 된다는 말씀이야. = When you need wisdom, you can ask God, who gives generously.
오늘 결정할 일에서 내가 아는 사실과 아직 모르는 건 뭘까? = In what you're deciding today, what do you know, and what don't you know yet?
하나님, 서두르지 않고 분별할 지혜와 모르는 것을 물어볼 용기를 주세요. = God, give me the wisdom not to rush and the courage to ask about what I don't know.
빌립보서 1장 3절 = Philippians 1:3
바울은 사랑하는 이들을 생각할 때마다 하나님께 감사했어. = Paul thanked God every time he thought of the people he loved.
그네에서 잠깐 눈을 감고 떠오르는 사람의 이름을 불러 볼까? = Close your eyes on the swing. Whose name comes to mind?
하나님, 멀리 있는 엄마와 민아의 하루를 지켜 주세요. 서로 다른 시간 속에서도 사랑을 표현하게 해 주세요. = God, watch over Mom and Mina today, far away. Even in different time zones, help us show our love.
시편 4편 8절 = Psalm 4:8
평안히 누워 잠드는 것은 주님이 안전하게 살게 하시기 때문이라는 고백이야. = It says we can lie down and sleep in peace because God keeps us safe.
오늘 다 해결하지 못한 일 하나를 주님께 맡겨 볼까? = Is there one unfinished thing you can hand over to God tonight?
주님, 오늘도 제 곁에 계셔서 감사합니다. 저와 에이든에게 평안한 밤을 주세요. 아멘. = Lord, thank you for staying close today. Give Aiden and me a peaceful night. Amen.
잠시 드리는 기도 = A moment of prayer
말씀을 쉽게 풀어봤어. = Here's what it means, in plain words.
묵상 질문 = A question to sit with
# 묻고 답하기: 창에 늘 있는 말
말을 걸거나 찾아봐 = Ask me or look for something
정해 둔 말로 답해. 여기 적은 말은 남지 않아. = My answers are written ahead of time. Nothing you type here is saved.
할 수 있는 일 모두 보기 = See everything I can do
접기 = Show less
물어보기 = Ask
소리 내어 읽기 = Read aloud
방을 열면 화면의 글은 아직 한국어야. = The room screens are still in Korean.
# 먼저 건네는 말
오늘 적어 둔 일이 하나 있어. 천천히 해도 돼. = There's one thing on your list today. No rush.
오늘 적어 둔 일이 {n}개 있어. 하나만 골라 볼까? = You've got {n} things on your list. Want to pick just one?
오늘 적은 일을 다 했네. 수고했어! = You finished everything on your list. Nice work!
지금 서울은 {t}. 엄마랑 통화하기 좋은 시간이야. = It's {t} in Seoul. Good time to call your mom.
늦은 밤이네. 불 끄고 쉬는 건 어때? = It's pretty late. How about lights out?
꽃에 물 줄 시간이야. 하루 한 번이면 돼. = The flowers could use some water. Once a day is plenty.
좋은 아침이야. 오늘은 뭐부터 도와줄까? = Good morning. What can I help with first?
민주야, 뭐 도와줄까? = Hey Minju, what can I do for you?
오늘 하루 어땠어? 듣고 있을게. = How was your day? I'm listening.
# 대답
그랬구나, 많이 지쳤겠다. 지금은 아무것도 안 해도 돼. 조용히 쉴래, 아니면 에이든한테 들어 달라고 할까? = Ah, you must be worn out. You don't have to do anything right now. Want some quiet, or want to ask Aiden to just listen?
와, 좋은 일이 있었구나! 어떤 순간이 제일 좋았어? 꽃으로 꽂아 둘 수도 있어. = Oh, that's great! What was the best part? You can turn it into a flower if you like.
보고 싶구나. 그런 날 있지. 지금 전화해도 되는 시간인지 같이 볼까? = You miss them. Some days are like that. Want to check if it's a good time to call?
마음이 무겁구나. 이유를 다 말하지 않아도 괜찮아. 오늘 정할 일과 내일 해도 되는 일만 나눠 보자. = That sounds heavy. You don't have to explain it all. Let's just sort what's for today and what can wait.
속상했겠다. 바로 답하지 않아도 돼. 마음이 가라앉으면 할 말을 골라 줄게. = That must have hurt. You don't have to answer right away. When you're ready, I'll help you find the words.
내가 대신 정하지는 않을게. 네가 고른 길을 응원하니까. 아는 것과 아직 모르는 것부터 나눠 볼까? = I won't decide for you, because I'm behind whatever you choose. Want to start with what you know and what you don't?
오늘 적어 둔 일은 없어. 하나 적고 싶으면 서재 책상을 열어 줄게. = Nothing on your list today. If you want to add one, I'll open your desk.
오늘 남은 일은 {n}개야. "{a}"부터 해 볼까? = {n} left for today. Want to start with "{a}"?
지금 코틀랜드는 {a}, 서울은 {b}야. 지금 전화해도 좋아. = It's {a} in Cortland and {b} in Seoul. Go ahead and call.
지금 코틀랜드는 {a}, 서울은 {b}야. 코틀랜드 {c}쯤이면 둘 다 깨어 있어. = It's {a} in Cortland and {b} in Seoul. Around {c} your time, you'll both be up.
오늘은 {d}, 코틀랜드는 {a}, 서울은 {b}야. = It's {d}. {a} in Cortland, {b} in Seoul.
그건 나도 몰라. 나는 다른 가족의 기록은 보지 않아. 직접 물어보는 게 제일 좋을 것 같아. = I don't know, and I don't look at anyone else's notes. Asking them yourself is probably best.
여기서 나한테 적은 말은 저장하지 않고, 누구에게도 보내지 않아. 그런데 방에 남긴 기록은 이 기기에 있어서, 같은 기기를 쓰는 사람은 볼 수 있어. = What you type to me isn't saved or sent to anyone. But notes you leave in the rooms stay on this device, so anyone using it could see them.
많이 불편하겠다. 어디가 왜 아픈지는 내가 알 수 없어. 심하거나 걱정되면 병원이나 약사에게 물어봐. 급하면 911이야. = That sounds rough. I can't tell you what's causing it. If it's bad or you're worried, ask a doctor or a pharmacist. If it's urgent, call 911.
약 이야기는 내가 답하면 안 돼. 약 봉투를 들고 약사나 병원에 물어봐. = I shouldn't answer questions about medicine. Take the label and ask your pharmacist or doctor.
지금 바로 911에 전화해. 혼자 있지 말고 옆에 있는 사람을 불러. = Call 911 right now. Don't stay alone. Get someone next to you.
그런 마음까지 들었구나. 말해 줘서 고마워. 나는 정해진 말만 할 수 있어서, 지금은 진짜 사람이 필요해. 988은 밤낮없이 전화나 문자로 받아 줘. 에이든이나 가까운 사람에게도 지금 곁에 있어 달라고 해 줘. = That sounds so heavy. I'm really glad you told me. I can only say things written ahead of time, and right now you need a real person. You can call or text 988 any time, day or night. Please ask Aiden or someone close to stay with you, too.
무서웠겠다. 지금 위험하면 먼저 안전한 곳으로 가서 911에 전화해. 네 잘못이 아니야. = That sounds scary. If you're in danger, get somewhere safe first and call 911. This isn't your fault.
비자, 세금, 법, 투자 같은 건 내가 틀리면 안 되니까 답하지 않을게. 공식 안내나 전문가에게 물어보자. 물어볼 것을 같이 적어 둘 수는 있어. = Visas, taxes, law, investing: I can't risk getting those wrong, so I won't answer. Check the official site or a professional. I can help you write down what to ask.
이렇게 말해 봐. = Try this.
한국어로는 이렇게 말해. = In Korean, you say this.
그 말은 내가 아직 준비하지 못했어. 지어내지는 않을게. 고마워, 미안해, 수고했어 같은 말은 바로 알려 줄 수 있어. = I don't have that one yet, and I won't make it up. I can help with things like thank you, I'm sorry, or good job today.
둘이 뭐 하면 좋을지 카드를 뽑아 볼까? 10분짜리도 있어. = Want to draw a card for something to do together? Some only take ten minutes.
엄마의 레시피를 꺼내 줄까? 뭐 먹을지 못 정했으면 카드를 뽑아도 좋아. = Want me to get Mom's recipes? If you can't decide, you can draw a card.
오늘의 말씀이야. {v} = Here's today's verse. {v}
편지는 우편함에 있어. 천천히 읽어. = Your letters are in the mailbox. Take your time.
사진은 가족 앨범에 모여 있어. = Your photos are in the family album.
적어 둔 글은 나의 기록에 있어. 첫 줄만 적어도 돼. = Your writing is in your journal. Even one line is enough.
1년 뒤에 하고 싶은 일 하나만 적어 보자. 테라스에 등불로 걸어 줄게. = Write down one thing you want to do a year from now. I'll hang it as a lantern on the terrace.
AI한테는 원하는 결과, 조건, 모양을 말하면 돼. 같이 연습해 볼까? = Tell AI what you want, the conditions, and the format. Want to practice?
테라스 그네에 앉을래, 아니면 침실에서 빗소리 들을래? = The swing on the terrace, or the sound of rain in the bedroom?
잘 자, 민주야. 오늘 못 한 일은 내일 해도 돼. = Good night, Minju. Whatever's left can wait till tomorrow.
나는 에스더, 민주의 비서야. 요리와 미국 생활, 오늘 할 일을 도와줘. 생각하는 AI는 아니라서 미리 알아본 것만 답하고, 결정은 늘 네가 해. = I'm Esther, your assistant. I help with cooking, life in the States, and your day. I'm not a thinking AI, so I only answer what I've looked up ahead of time. The decisions are always yours.
안녕, 민주야. 와 줘서 좋다. = Hi, Minju. I'm glad you're here.
나도 고마워. 네가 웃으니까 좋다. = Thank you, too. It's nice to see you smile.
심심하구나. 카드 한 장 뽑아 볼래, 아니면 둘이 할 만한 걸 골라 볼래? = Bored, huh? Want to draw a question card, or pick something for the two of you?
괜찮아. 그럴 수도 있지. = It's okay. It happens.
그래, 안 해도 돼. 필요하면 불러. = Sure, no need. Just call me if you want anything.
뭘 해 줄까? 짧게 말해 줘도 돼. = What can I do for you? Short is fine.
그건 내가 아직 모르는 말이야. 지어내지 않을게. 이 중에 비슷한 게 있어? = I don't know that one yet, and I won't make something up. Is it close to any of these?
이제 영어로 말할게. = Okay, I'll speak English now.
이제 한국어로 말할게. = Okay, back to Korean.
# 대답 아래 단추
조용히 쉬기 = Quiet time
에이든에게 할 말 고르기 = Words for Aiden
꽃으로 꽂아 두기 = Turn it into a flower
두 도시 시간 보기 = See both clocks
하나씩 나눠 보기 = Sort it out
질문 카드 뽑기 = Draw a question card
책상 열기 = Open my desk
우편함 열기 = Open the mailbox
앨범 펼치기 = Open the album
나의 기록 열기 = Open my journal
등불 걸기 = Hang a lantern
연습하기 = Practice
그네에 앉기 = Sit on the swing
빗소리 듣기 = Hear the rain
침실로 가기 = Go to the bedroom
기도실로 가기 = Go to the prayer room
둘이 할 일 뽑기 = Draw something for two
레시피 펼치기 = Open the recipes
들어 보기 = Hear it
다른 말 보기 = More phrases
911에 전화 = Call 911
988에 전화 = Call 988
꽃에 물 주기 = Water the flowers
불 끄러 가기 = Lights out
# 물어볼 만한 말
오늘 할 일 뭐 남았어? = What's left for today?
지금 엄마한테 전화해도 돼? = Can I call Mom now?
에이든한테 미안하다고 어떻게 말해? = How do I say sorry to Aiden?
에이든한테 고맙다고 어떻게 말해? = How do I say thank you to Aiden?
오늘 좀 지쳤어 = I'm tired today
둘이 뭐 해 먹을까? = What should we eat?
오늘 둘이 뭐 할까? = What should we do together?
쉬고 싶어 = I want to rest
짧은 말씀 하나 들려줘 = Share a short verse
너는 누구야? = Who are you?
# 걸어 나와 이야기할 때(oni-live)
민주야, 아직 안 잤어? = Hey Minju, still up?
민주야, 잘 잤어? = Morning, Minju. Did you sleep okay?
민주야, 왔구나. 반가워. = Minju, you're here! Good to see you.
민주야, 밥은 먹었어? = Hey Minju, have you eaten?
민주야, 오늘도 애썼어. = You did a lot today, Minju.
민주야, 왔구나. 기다렸어. = There you are, Minju. I was waiting for you.
오늘 어땠어? 나 듣고 있어. = How was today? I'm all ears.
편하게 말해 줘. 다 들을게. = Talk to me. I'm listening.
응, 민주야. 나 여기 있어. = Yes, Minju. I'm right here.
불렀어? 천천히 말해 줘. = You called? Take your time.
네가 오면 집이 환해져. = The house feels brighter when you're home.
응, 적어 둘게. 잠깐만. = Sure, let me write that down.
적어 뒀어. 잊지 않게 나도 기억할게. = It's on your list. I'll help you remember.
지금은 적어 두지 못했어. 책상을 열어서 직접 적어 줄래? = I couldn't save that just now. Could you open your desk and write it in?
적어 줘 = Yes, add it
아니야 = No, thanks
응 = Yes
이 기기의 나의 계획에 적어 둘게. = It stays on this device, in your plan.
그래, 그대로 둘게. 마음 바뀌면 또 말해 줘. = Okay, I'll leave it. Just tell me if you change your mind.
그래, 괜찮아. 나 여기 있을게. = That's okay. I'll be right here.
응, 쉬고 있어. 부르면 바로 올게. = Okay, get some rest. Call me and I'll come right back.
그런 번호는 소중하니까 나한테도 말하지 마. 그것만 빼고 다시 말해 줄래? = That kind of number is private, so don't tell even me. Could you say it again without it?
응, 듣고 있어. 편하게 말해 줘. = I'm listening. Go ahead.
응, 잠깐 멈췄어. 말하고 싶을 때 다시 눌러 줘. = Okay, I've stopped. Tap again when you want to talk.
조용하네. 나는 곁에서 쉬고 있을게. 누르면 또 들을게. = It's quiet. I'll rest here beside you. Tap and I'll listen again.
마이크가 막혀 있어서 잘 안 들려. 주소 옆 자물쇠를 눌러서 마이크를 허용해 줄래? = Your mic is blocked, so I can't hear you. Could you tap the lock by the address and allow it?
인터넷이 불안해서 잘 못 들었어. 한 번만 더 말해 줄래? = The connection is shaky and I missed that. Could you say it once more?
마이크를 못 찾았어. 글로 적어 줘도 돼. = I can't find a mic. You can type instead.
에스더에게 말하기 = Talk to Esther
듣고 있어. 누르면 멈춰 = Listening. Tap to stop
생각하고 있어 = Thinking
누르면 멈춰 = Tap to stop
글로 적어도 돼 = Or type here
여기에 적어 줘 = Type here
목소리는 브라우저가 글로 바꿔. = Your browser turns your voice into text.
나눈 말은 저장하지 않아. = What we say isn't saved.
나눈 말은 저장하지 않아. 내 목소리는 컴퓨터가 만든 소리야. = What we say isn't saved. My voice is computer-made.
소리 켜짐 = Sound on
소리 꺼짐 = Sound off
닫기 = Close
보내기 = Send
민주 = Minju
에스더와 이야기 = Talk with Esther
좋아, 내가 먼저 가 있을게. = Okay, I'll go ahead and meet you there.
그래, 같이 가자. = Sure, let's go together.
음, 그건 아직 내가 몰라. 지어내지는 않을게. 대신 이런 건 어때? = Hmm, I don't know that one yet, and I won't make it up. How about one of these?
미안, 그건 아직 못 배웠어. 이런 건 도와줄 수 있어. = Sorry, I haven't learned that yet. I can help with these, though.
그건 내가 답을 몰라. 비슷한 걸 찾아 뒀어. = I don't have an answer for that, but I found something close.
그래. 언제, 뭐 하는 거야? "내일 세 시 장보기"처럼 말해 줘. = Sure. What is it, and when? Something like "groceries tomorrow at three."
{d} {a}, 이렇게 적어 둘까? = {a}, {d}. Should I put that on your list?
{d} 적어 둔 일은 {a}. = For {d}, you have {a}.
{d}, 아직 적어 둔 일이 없어. 하나 적어 볼까? = Nothing for {d} yet. Want to add something?
벌써 했어? 정말 잘했다! 책상에서 동그라미 쳐 둘까? = Already done? Nice work! Want to check it off at your desk?
다시 듣기 = Hear it again
천천히 듣기 = Slower
`;
const D={};for(const l of RAW.split('\n')){const i=l.indexOf(' = ');if(i>0&&l[0]!=='#')D[l.slice(0,i).trim()]=l.slice(i+3).trim()}
// 에이든과 쓰는 생활 표현: ko 한국말, en 사람이 하는 영어, rom 한국말을 영어로 읽는 법, k 찾는 말
const phrases=[
{k:/고마|고맙|감사|thank/i,ko:'고마워. 네 덕분이야.',en:'Thank you. I couldn’t have done it without you.',rom:'go-ma-wo. ne deok-bun-i-ya'},
{k:/미안|사과|sorry|apolog/i,ko:'미안해. 속상하게 하려던 건 아니었어.',en:'I’m sorry. I didn’t mean to upset you.',rom:'mi-an-hae. sok-sang-ha-ge ha-ryeo-deon geon a-ni-eo-sseo'},
{k:/사랑|love you|i love/i,ko:'사랑해. 오늘도.',en:'I love you. Today, too.',rom:'sa-rang-hae. o-neul-do'},
{k:/수고|고생|good job|hard work|worked hard|proud/i,ko:'오늘도 수고했어.',en:'You worked hard today. I’m proud of you.',rom:'o-neul-do su-go-hae-sseo'},
{k:/보고싶|그리웠|miss/i,ko:'보고 싶었어.',en:'I missed you.',rom:'bo-go si-peo-sseo'},
{k:/들어달|들어줘|들어줄|listen/i,ko:'잠깐 내 얘기만 들어 줄래?',en:'Could you just listen for a bit? I don’t need advice right now.',rom:'jam-kkan nae yae-gi-man deu-reo jul-lae'},
{k:/혼자|쉬고|쉴|조용|alone|space|quiet|rest/i,ko:'잠깐 조용히 쉬고 싶어. 저녁 먹고 얘기할까?',en:'I need a little quiet time. Can we talk after dinner?',rom:'jam-kkan jo-yong-hi swi-go si-peo. jeo-nyeok meok-go yae-gi-hal-kka'},
{k:/오해|그게아니|말실수|misunder|came out wrong/i,ko:'내 말은 그게 아니었어. 다시 말해 볼게.',en:'That came out wrong. Let me try again.',rom:'nae ma-reun geu-ge a-ni-eo-sseo. da-si mal-hae bol-ge'},
{k:/도와|help me|a hand/i,ko:'이것 좀 도와줄래?',en:'Could you give me a hand with this?',rom:'i-geot jom do-wa-jul-lae'},
{k:/저녁|먹을|배고|dinner|hungry|eat/i,ko:'저녁 뭐 먹을까?',en:'What do you feel like for dinner?',rom:'jeo-nyeok mwo meo-geul-kka'},
{k:/어땠|하루|your day/i,ko:'오늘 어땠어?',en:'How was your day?',rom:'o-neul eo-ttae-sseo'},
{k:/괜찮|위로|힘내|comfort|it'?s okay|here for/i,ko:'괜찮아. 내가 옆에 있어.',en:'It’s okay. I’m right here.',rom:'gwaen-cha-na. nae-ga yeo-pe i-sseo'},
{k:/생일|birthday/i,ko:'생일 축하해. 태어나 줘서 고마워.',en:'Happy birthday. I’m so glad you were born.',rom:'saeng-il chu-ka-hae. tae-eo-na jwo-seo go-ma-wo'},
{k:/조심|다녀와|운전|drive safe|be careful|take care/i,ko:'조심히 다녀와.',en:'Drive safe, okay?',rom:'jo-sim-hi da-nyeo-wa'},
{k:/언제와|몇시에와|come home|be home/i,ko:'오늘 몇 시에 와?',en:'What time will you be home today?',rom:'o-neul myeot si-e wa'},
{k:/잘자|굿나잇|good ?night/i,ko:'잘 자. 좋은 꿈 꿔.',en:'Good night. Sweet dreams.',rom:'jal ja. jo-eun kkum kkwo'},
{k:/맛있|잘먹|delicious|tastes/i,ko:'진짜 맛있다. 잘 먹었어.',en:'That was so good. Thanks for cooking.',rom:'jin-jja ma-sit-da. jal meo-geo-sseo'},
{k:/축하|잘했|congrat|did great/i,ko:'축하해! 정말 잘했어.',en:'Congratulations! You did so well.',rom:'chu-ka-hae! jeong-mal jal-hae-sseo'}];
const fill=(s,v)=>v?s.replace(/\{(\w)\}/g,(_,k)=>v[k]):s;
const t=(ko,v)=>{const e=D[ko];return e==null?null:fill(e,v)};
// 시각과 날짜가 섞인 글, 여러 줄, "이름 · 이름"은 나눠서 옮긴다
const clock=s=>s.replace(/(오전|오후) (\d+:\d\d)/g,(_,a,b)=>b+(a==='오전'?' AM':' PM'));
function text(s){const k=s.trim();if(!/[가-힣]/.test(k))return s;const put=x=>s.replace(k,()=>x);if(D[k])return put(D[k]);
 let m;if(m=k.match(/^“두 사람이 (.+) 반나절 일정을 짜 줘\./)){return put('"Plan a half day for two people '+(/실내/.test(m[1])?'staying indoors on a rainy day':'taking an easy walk')+'. Our total budget is $40. Ask me what city we\'re starting from first, then show times and estimated costs in a table."\n\nTelling AI how many people, the budget, and the format makes it easier to compare. Check opening hours yourself.')}
 if(m=k.match(/^코틀랜드 (오전|오후) (\d+:\d\d)쯤이면 둘 다 깨어 있어\.$/))return put('Around '+clock(m[1]+' '+m[2])+' in Cortland, you\'ll both be up.');
 if(/^(오전|오후) \d+:\d\d$/.test(k))return put(clock(k));
 if(k.includes('\n'))return put(k.split('\n').map(text).join('\n'));
 if(/ 아멘\.$/.test(k)&&D[k.slice(0,-4)])return put(D[k.slice(0,-4)]+' Amen.');
 if(k.includes(' · '))return put(k.split(' · ').map(text).join(' · '));
 if(/^[✧☰‹] /.test(k))return put(k.slice(0,2)+text(k.slice(2)));
 return s}
/* 우리말도 같은 폴더에 있다(대표님이 고르신 1번, 2027-01-02. Supertonic 3, 미리 들어 있는 목소리).
   영어 목소리: 하루 10분 영어와 같은 목소리(대표님이 고르신 1번)로 미리 만들어 둔 파일(esther-voice/). 부를 때 그 한마디만 받는다.
   영어 말을 고치거나 더하면 그 파일도 다시 만들어야 한다. 없는 말은 기기 목소리로 읽는다 */
const ME=document.currentScript?.src,CLIPS=new Set('1picha1 pz32ja stvngl 1o9s17 15ewrpf 1djhvd1 1i609qm e6thz1 1y64c73 1adzfm7 8zrqc5 1rxwn0w 1bk4d9b esgtda 1dvfceg g1hgxm 8yxu2h ouz84b 102pjks 1oz5jp0 ull88g 16o79r0 o97af4 16he6o3 1emhbhc 1tzigy6 11s0dto lt44wc dvl5yp 1ugra83 6qa1xi 1fnxnfz 1rrlgfv hxgbhu 99nh9n 1b6bbbd 1hsfbte rj5rhy 1a9s87d 59rdtc y74zoz gqmddn 1hqpjgp vveqb8 5i1o9y 11fg1wu 1ycwwsh 1bhf50l mpjg7e iww9zz 1bi35bg 11xow2w wxr5b9 1rkwc0u 12xusdt 3vtw3 lx93fd 1uq5sf1 yzkuaf 1wc1xlv tjwemi 1xnvlsh 1tuxjf 2dwnzv 1h7psz0 863qvv 5uktgj z3pvaa hnqmzh 1y85ui3 fa2ad8 1aa88hi 18llenv mmfacw 154am0f 6xsn2r 1lauvmh 1yexubp 1k3qqre 4xme5u f14u4h 4o8udq 1w11bwp gjo6qv bly8ti pikius 1q7h6pb 1qo2s37 xs3aot 1fst9vo wbqd9t 1it4z0c thpblj 1dkejah 18nxh3u xw5vb0 xi00ot 1elfs1t nvu8z2 1e205kl g9nalj 1kh0oto vec9lz fslp4b 1gejbdb 1l9ejgz 1y268vk 112ke2u 1vafv7d 1wrq9wr 24uh55 1nocjp0 tiw10w 3b6pi1 319hzx 4ojdlc 1ao6x1y 7rp12v 1bnxgjc 1cje2ns 17jzy9a 151lrmf 1j16mmd s9t95k 1nnm7bo 1kqhfgm jsg0ks 1w7x58y pk87hb rnftev 1w5fdyx kprt1b uqv1yv 4eupwz 5ts0s4 cl5jxb 5ss0t4 jnfctj 759at0 16desb1 qlo84k q4yvsc 1wij773 nb3xts 1qorctj 16kvzg2 1cljram gqich5 1epg8jm cca7kv 2lgk7o rk4kxf 1qj3vxz tpe25y 1vuv9js 1s9yk5b zxgfdb 1f48zls 1v7i2yt 117v21i bsggml 1ke9bvs 1yg6yr f0zjm0 1o8z66h 1p9tb8m wnfn3g 1dilfgk bgtjjl cagd27 282c0i 26k21e be4c6i 1qmmozk 1ro9sfx twc2h4 1y410s1 1eo7dml rpzf03 1nhzc7y t07yiu 82d29t 14jcca3 1737mdh 14wfwtu 5hjs62 1ssjz2z ac6obh 8sqtsw 1m735t4 1y42a31 ukellt 1v9l20 c41r79 4ujp35 12qwem4 qt9gol 1irmsi 18okzhy r01y2r 1ri4wev 15xagns htci4z 1jtwt5y hv7nfq 1cctajj hzqtxg 1k6erej 5xhm0m cdhptf 15ezo1c 1ypugsh dxs2gm 1c6yt5 1n9ksfk prucg0 1bwo7ho uzenia dp7koj 141cnwg vfvvaf j9ytcd 1hfedli jwswq8 kqgax7 pkbhqr zvx5o0 4jvhu3 5n6tbc 6snsbj 1yaabjd 16keo5d 13f118z 1q56klt 1b4msz2 qcfxyd vpbhry y61ejn 1damprv 1g2wafn 1ecwd7a 1z4k2a 6bxkrv 19xcpik w5yqro k7xyh3 1wm7u1j 1nflxgw yk1f70 15zxfr ri7cbc r9yzsi h6131z pfgn4y 1ks8bij 1yywnxe r2aen9 1b6gkki zy8cwh 1jh63v7 1ef2y5v 38c8j0 116non4 1w9tp26 1lf5c08 cdsxja qyjale 1f3tih0 wfk89h q6s73u 1h03ren 4qkbo1 hg704a eh68q 2nfy8b 8yah2h nzzn86 1h2i9wt 8jm9cm 1rd9jv4 1a1w4m6 19vr3xu e54q2e 1gclykn tbabe8 d07uu1 rnvisd 1d5alrm 6vpxrs 1qt31m6 ivch9s 1jipjso 19jqrm0 vevb9s 9dz7na scf71y bt5vtj xpp38k 1ro26gy 1vq82za 1jmmo3e xam1lg fa1lpx 12mgjzc sws4co 1oq63st onz7qf 15j850q 66ue2g i4oyam o8vz3e luea14 1drccqj 1gktarp 1o3bngt 19denkt 1jjma9l 1h2ymw9 1jezf6o nupg7d 5txq8c dgjp1f h38yk6 sfkn2t xfryfz 18wezg8 eaxgow 1y62oea cdirqg 1meso5f 1ixap9p xdwbaq 1ftd7vz 1ycp39y 1gdix25 1d1bst0 hr4ej2 18lsn14 xlnadm 1skj5dp k3p71l m4ffn4 1b1y0az 7lsuyd 11y8oyy 1klvpgd 1nqwel 2h4422 1tzrm8 h703m5 1y08a9q 199ojn 1os83os 1ttioha 1rxspqy bzfwgo 1i8lnex 1csvjpn a5xdo8 22jp77 1agxfwt 55pkwl uvxhje 1230b0a 1qvacvy 1hjzab9 ul4xaz 1kf80z8 evnr9m 442l1k 1xsiceu 2netkl 1vxulo2 ledn8h 1vswjod itzpq9 16p0uao 1x80ew0 1i4wfjw 12mx0a4 asfa31 1ci4m4d 9za0qd xbgaoa ii1j3j 1kylnrd 16dwbd1 avhrxr gqvted 134ykk3 1530jck eojdnq ei4k3b 9iqho2 dvrddx vpt39i ffyb6u 10tgoc7 1mvaqhq 1m0rcf7 g3tv4w 6x9is2 j7mjdu 126binw 1o4mm73 onqa7p 1p2qvsx 1huunal 13h3gyo ur7rck kroe9d 1ajpev6 tsvfqh 1hufzx3 14hvanj xt3gd faw9uv 6c1xbd 1jwz3cc fii4m0 1l0wx3a 3zb6z3 1lmccm1 1kof1vv mx1k29 1a5p07y 18k84ud mr0krm 1q17wy0 2cbvbs 1us5bu5 7snma9 1hcgh3u 1bqkvhe 1nz1ryx ms642 nciq5p hxrdzj y0qh1e psoq25 148tbgb 19eydjp lo9phi 11i99lm knji1p 1hggbcl 18fn6ir 1jd3h85 5pqb1c 1pxr0r1 1pbvswu i5cpzq 1usagd5 12h9oil 46xdoq 15rgl6b 1wulr2k 9te1k4'.split(' ')),plain=s=>s.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').trim(),hash=s=>{let h=2166136261;for(const c of plain(s))h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(36)};
let au,done=null;const stop=()=>{au?.pause();const f=done;done=null;f?.(true)},ready=()=>{if(au||!window.Audio)return;au=new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');au.play()?.catch(()=>{})};
// 끝까지 들려주면 true, 파일이 없거나 안 열리면 false
const clip=(s,slow)=>{const h=hash(s);if(!ME||!CLIPS.has(h))return Promise.resolve(false);stop();ready();return new Promise(go=>{let t;const f=done=v=>{if(done===f)done=null;clearTimeout(t);au.onended=au.onerror=null;go(v)};au.onended=()=>f(true);au.onerror=()=>f(false);au.src=new URL('esther-voice/'+h+'.mp3?v=2',ME).href;au.defaultPlaybackRate=au.playbackRate=slow?.78:1;au.preservesPitch=true;t=setTimeout(()=>f(au.currentTime>0),30000);au.play().catch(()=>done===f&&f(false))})};
// 기기 목소리: 기기 안의 목소리를 먼저 쓴다(글이 밖으로 나가지 않는다)
const NICE=/samantha|ava|allison|aria|jenny|zira|google us|female/i;
function voice(l){const L=speechSynthesis.getVoices().filter(v=>l==='en'?/^en[-_]us/i.test(v.lang):/^ko/i.test(v.lang)),A=L.filter(v=>v.localService),P=A.length?A:L;return P.find(v=>NICE.test(v.name))||P[0]}
function speak(s,l='ko',dev){stop();if(!dev&&l==='en'&&CLIPS.has(hash(s))){window.speechSynthesis?.cancel();clip(s).then(ok=>ok||speak(s,l,1));return true}if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return false;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s),v=voice(l);u.lang=l==='en'?'en-US':'ko-KR';if(v)u.voice=v;u.rate=l==='en'?.92:.95;u.pitch=1.04;speechSynthesis.speak(u);return true}
if(window.speechSynthesis)speechSynthesis.getVoices();
return {lines:D,phrases,t,text,clock,fill,speak,clip,stop,ready,hash,has:s=>CLIPS.has(hash(s))}})();
