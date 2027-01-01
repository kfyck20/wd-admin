(()=>{
const $=s=>document.querySelector(s),portrait='family-assets/minju-guide-test34.webp';
const rooms={
door:['현관','민주야, 어서 와. 말씀 한 구절로 쉬어 갈까?','우편함','#mail'],
inside:['집 안','민주야, 오늘 네 마음은 어때?','마음 나누기','heart'],
'room-0':['거실','에이든에게 오늘 어떤 말을 건네고 싶어? 마음에 드는 표현을 골라 봐.','한마디 고르기','words'],
dining:['우리 식탁','에이든과 오늘 고마웠던 일 하나씩 나눠 볼까?','데이트 정하기','date'],
terrace:['테라스','꽃그늘 아래 그네가 비어 있어. 잠시 앉아 갈까?','그네에 앉기','[data-seat]'],
'room-1':['서재','AI에게 부탁할 때 원하는 결과를 어떻게 말하면 좋을까?','AI 연습','ai'],
'room-2':['침실','오늘 하루도 수고했어. 잠깐 조용히 쉴까?','잠시 쉬기','rest'],
'room-3':['나의 기록','잊고 싶지 않은 장면이 있어? 첫 문장을 같이 골라 보자.','글감 보기','note'],
mail:['우편함','천천히 읽어도 좋아. 여기서 기다릴게.','첫 편지','[data-letter]'],
clock:['시계탑','서울과 코틀랜드의 시간을 보고 가족에게 안부를 전해 볼까?','안부 문구','hello'],
prayer:['기도실','마음이 내킬 때 편히 머물러도 좋아.','짧은 기도','pray'],
'guide-world':['에스더','나는 에스더야. 네가 원하는 만큼만 곁에서 도울게.','함께하기','choose'],
village:['민주의 마을','집으로 돌아갈까?','현관으로','#door']};
const dock=document.createElement('aside'),dia=document.createElement('dialog');
dock.id='e57';dia.id='sheet57';dia.setAttribute('aria-label','에스더와 함께');document.body.append(dock,dia);
let quiet=false,key;
const img='<img src="'+portrait+'" alt="">';
function btn(t,f){return '<button type="button" data-act="'+f+'">'+t+'</button>'}
function sheet(title,copy,options=[]){
dia.classList.remove('map60');dia.innerHTML='<div class="top57">'+img+'에스더 · 체험판'+btn('닫기','close')+'</div><h2>'+title+'</h2><p>'+copy+'</p>'+options.map(x=>btn(...x)).join('');
if(!dia.open)dia.showModal();dia.scrollTop=0}
const panels={
choose:['오늘은 뭐가 좋을까?','민주야, 네가 고른 것부터 함께하자.',[['그네에서 쉬고 싶어','#terrace'],['에이든이랑 시간을 보내고 싶어','#dining'],['선택이 고민돼','think'],['AI로 여행 계획 짜기','#room-1'],['기도하고 싶어','#prayer']]],
think:['지금 지키고 싶은 건 뭘까?','바로 답을 정하지 않아도 돼.',[['내 시간','time'],['우리 생활비','money']]],
time:['답을 잠시 미뤄도 괜찮아','“일정 확인하고 내일 알려 줄게.” 이렇게 말하면 생각할 여유가 생겨.',[['다시 고르기','choose']]],
money:['둘이 편한 예산부터','이번 주에 꼭 쓸 돈을 먼저 빼고, 남은 범위에서 둘이 즐길 일을 골라 볼까?', [['집에서 데이트','date']]],
words:['에이든에게 건네는 한마디','지금 마음과 가까운 표현을 골라 봐.',[['고마워','thanks'],['오늘 하루가 궁금해','day'],['잠깐 혼자 쉬고 싶어','space']]],
thanks:['고마워','I love the little things you do for us.\n\n우리를 위해 해 주는 작은 일들이 참 좋아.',['다른 표현']],
day:['오늘은 어땠어?','What was the best part of your day?\n\n오늘 제일 좋았던 순간은 언제였어?',['다른 표현']],
space:['잠깐 쉬고 싶어','I need a little quiet time. Can we talk after dinner?\n\n잠깐 조용히 쉬고 싶어. 저녁 먹고 얘기할까?',['다른 표현']],
date:['민주와 에이든의 시간','둘이 편한 만큼만 골라 봐.',[['10분 · 차 한 잔','tea'],['30분 · 산책','walk'],['한 시간 · 저녁 만들기','cook']]],
tea:['차 한 잔과 사진 한 장','차를 마시며 둘이 웃고 있는 사진을 한 장씩 골라 봐. 그날 사진 밖에선 무슨 일이 있었어?'],
walk:['같은 길, 다른 시선','나란히 걷다가 서로에게 보여 주고 싶은 풍경을 하나씩 찾아볼까? 돌아오는 길에 그 이유도 들려줘.'],
cook:['둘만의 작은 식당','한 사람은 냉장고 재료로 요리를, 한 사람은 음악과 식탁을 준비해 봐. 오늘의 메뉴에 둘만의 이름을 붙여도 좋아.',[['엄마의 레시피','[data-leaf="recipe"]']]],
ai:['둘을 위한 여행 계획','“여행을 추천해 줘”에 조건을 더해 볼까? 원하는 하루를 골라 봐.',[['여유로운 산책','slow'],['비 오는 날 실내 데이트','rain']]],
rest:['오늘은 여기까지','어깨에 힘을 풀고 편하게 숨을 쉬어 봐. 오늘 다 해내지 못한 일은 내일 생각해도 돼.',[['조용히 쉬기','quiet']]],
note:['오늘의 첫 문장','“오늘 내가 나답다고 느낀 순간은…”\n\n“둘이 눈을 마주치고 웃었던 이유는…”\n\n검수본에서는 가상 이야기로만 연습해 봐.'],
hello:['엄마에게 안부 한 줄','엄마, 오늘 걷다가 예쁜 나무를 봤는데 같이 걸으면 좋겠더라. 이번 주 언제 통화할까?\n\n예시 문구야. 전송되지는 않아.'],
pray:['오늘의 기도','하나님, 오늘 저에게 필요한 지혜와 용기를 주세요. 저와 에이든이 서로의 이야기를 귀 기울여 듣게 해 주세요. 아멘.']};
for(const k of ['thanks','day','space'])panels[k][2]=[['다른 표현','words']];
for(const k of ['tea','walk','cook'])(panels[k][2]||(panels[k][2]=[])).push(['다른 시간 고르기','date']);
for(const k of ['slow','rain'])panels[k]=['AI에게 이렇게 물어봐','“두 사람이 '+(k==='slow'?'쉬엄쉬엄 산책할':'비 오는 날 실내에서 보낼')+' 반나절 일정을 짜 줘. 예산은 총 40달러야. 출발 도시를 먼저 묻고, 시간과 예상 비용을 표로 보여 줘.”\n\n인원과 예산, 답변 형식까지 알려 주면 비교하기 쉬워져. 실제 영업시간은 따로 확인해 줘.',[['다른 상황','ai']]];
const bar=document.createElement('nav');
bar.id='bar62';
document.body.insertBefore(bar,document.querySelector('main'));
const pointMap={
'room-0':[['소파에서 대화',35,57,'words'],['음악',81,35,'[data-leaf="playlist"]'],['가족 앨범',65,78,'[data-leaf="album"]']],
dining:[['레시피',27,41,'[data-leaf="recipe"]'],['식탁 기도',55,64,'[data-leaf="mealprayer"]'],['데이트',78,32,'date']],
'room-1':[['독서',15,37,'[data-leaf="read"]'],['AI 연습',81,68,'ai']]};
for(const [k,points] of Object.entries(pointMap)){
const art=$('section[data-page="'+k+'"] .life-art');
for(const [label,x,y,a] of points){
const b=document.createElement('button');b.type='button';b.className='point62';b.textContent=label;b.style.left=x+'%';b.style.top=y+'%';b.onclick=()=>act(a);art.append(b)
}}
function arrange62(){
const section=$('section[data-page="'+key+'"]');
bar.hidden=!rooms[key];
if(bar.hidden)return;
bar.innerHTML=btn('☰ 모든 방','menu')+'<a href="https://admin.wdwave.kr/myon-test/village/">‹ 마을</a><span>'+rooms[key][0]+'</span>'+btn(quiet?'안내 켜기':'조용히','quiet')+btn('에스더','guide');
bar.onclick=e=>{if(e.target.dataset.act)act(e.target.dataset.act)};
const col=section.querySelector('.hero-copy,.life-copy');
if(key==='prayer'){section.after(dock)}else if(col){const h=col.querySelector('h2');if(h)h.after(dock);else col.prepend(dock)}
else if(key==='mail')section.querySelector('.sender').after(dock);else if(section.querySelector('.panel h2'))section.querySelector('.panel h2').after(dock);
else section.after(dock);
if(!section.querySelector('.steps62')){
const steps=document.createElement('nav');steps.className='steps62';
steps.innerHTML=btn('‹ '+(key==='inside'?'현관':'집 안'),key==='inside'?'#door':'#inside')+btn('모든 방','menu')+btn('뭐 할까?','choose')+btn('에스더 안내','guide');
steps.onclick=e=>{if(e.target.dataset.act)act(e.target.dataset.act)};section.append(steps)
}
}

function render(){
key=location.hash.slice(1)||'welcome';if(dia.open)dia.close();
const r=rooms[key];dock.hidden=!r;document.body.classList.toggle('est57',!!r);arrange62();if(!r)return;
dock.innerHTML=btn('☰<br>모든 방','menu')+(quiet?btn('안내 켜기','quiet'):'<div>'+'<span><b>에스더</b>'+r[1]+'</span></div>'+btn(r[2],r[3]))+btn(img+'에스더','guide');
document.body.classList.toggle('still58',quiet);
if(moments[key]&&!quiet){
 const place=dock.querySelector('span');
 place.insertAdjacentHTML('beforeend',btn('✧ '+moments[key][0],key==='room-2'?'prayer58':key==='dining'?'reflect':'faith'))
}
}
const moments={
door:['말씀 한 구절','시편 121편 8절','집을 나설 때도 돌아올 때도 주님이 늘 지켜 주신다는 약속이야.','오늘 문밖에 두고 들어오고 싶은 걱정이 있어?','주님, 집으로 돌아온 제 마음도 편히 쉬게 해 주세요.'],
inside:['쉼을 위한 말씀','마태복음 11장 28절','예수님은 지치고 무거운 짐을 진 사람들을 쉼으로 초대하셔.','지금 잠시 내려놓아도 괜찮은 일은 뭘까?','예수님, 애쓰던 마음을 내려놓고 주님 안에서 쉬게 해 주세요.'],
'room-0':['마음 듣기','야고보서 1장 19절','먼저 귀를 기울이고 말과 화는 천천히 하라는 권면이야.','에이든에게 물어볼까? “Do you want me to listen, or should we think it through together?”\n그냥 들어 줄까, 같이 방법을 찾아볼까?','하나님, 대답을 준비하기 전에 사랑하는 사람의 말을 끝까지 듣게 해 주세요.'],
dining:['함께 감사','골로새서 3장 15절','그리스도의 평화가 마음을 이끌게 하고 감사하는 사람이 되라는 말씀이야.','What’s one little thing you’re grateful for today?\n에이든, 오늘 고마웠던 작은 일 하나씩 나눠 볼까?','하나님, 오늘도 한 식탁에 앉을 수 있어 감사합니다. 서로에게 받은 작은 친절을 알아보게 해 주세요.'],
'room-1':['지혜 구하기','야고보서 1장 5절','지혜가 부족할 때 아낌없이 주시는 하나님께 구해도 된다는 말씀이야.','오늘 결정할 일에서 내가 아는 사실과 아직 모르는 건 뭘까?','하나님, 서두르지 않고 분별할 지혜와 모르는 것을 물어볼 용기를 주세요.'],
terrace:['가족을 위한 기도','빌립보서 1장 3절','바울은 사랑하는 이들을 생각할 때마다 하나님께 감사했어.','그네에서 잠깐 눈을 감고 떠오르는 사람의 이름을 불러 볼까?','하나님, 멀리 있는 엄마와 민아의 하루를 지켜 주세요. 서로 다른 시간 속에서도 사랑을 표현하게 해 주세요.'],
'room-2':['밤 기도','시편 4편 8절','평안히 누워 잠드는 것은 주님이 안전하게 살게 하시기 때문이라는 고백이야.','오늘 다 해결하지 못한 일 하나를 주님께 맡겨 볼까?','주님, 오늘도 제 곁에 계셔서 감사합니다. 저와 에이든에게 평안한 밤을 주세요. 아멘.']};
function faith(k,step){
const [name,ref,verse,thought,prayer]=moments[k];
sheet(step===0?ref:step===1?name:'잠시 드리는 기도',step===0?'말씀을 쉽게 풀어봤어.\n\n'+verse:step===1?thought:prayer,
[...(step===0?[['묵상 질문','reflect']]:[]),...(step<2?[['짧은 기도','prayer58']]:[]),['은혜의 기도실로','#prayer'],['이대로 쉬기','close']])}

const paths59={
heart:['민주야, 오늘 마음은 어때?','한마디만 골라도 돼. 이 선택은 저장하거나 전송하지 않아.',[['좋은 일이 있었어','glad'],['오늘은 좀 지쳤어','tired'],['누군가 보고 싶어','miss'],['마음이 복잡해','mixed'],['그냥 집을 둘러볼래','close']]],
glad:['같이 기뻐하고 싶어','오늘 장면 중 딱 한 순간을 사진처럼 남긴다면 어떤 순간일까?', [['에이든이랑 기쁨 나누기','shareJoy'],['감사 기도','thanks59'],['다른 마음 고르기','heart']]],
shareJoy:['오늘 내 얘기 좀 들어볼래?','Something made me smile today. Can I tell you about it?\n\n오늘 웃음이 나는 일이 있었어. 얘기해 줘도 돼?', [['둘만의 시간 고르기','date'],['다른 마음 고르기','heart']]],
tired:['오늘도 애썼어, 민주야','이유를 다 설명하지 않아도 괜찮아. 지금은 뭐가 편할까?', [['테라스에서 조용히 쉬기','pause59'],['에이든에게 부탁하고 싶어','ask59'],['잠들기 전 기도','sleep59'],['다른 마음 고르기','heart']]],
ask59:['오늘은 내 얘기를 들어 줘','Could you just listen for a bit? I don’t need advice right now.\n\n잠깐 내 얘기만 들어 줄래? 지금은 조언보다 그게 더 좋을 것 같아.', [['혼자 쉴 시간이 필요할 때','space'],['다른 마음 고르기','heart']]],
miss:['어떤 시간이 그리워?','목소리를 듣고 싶은 날도 있고, 잠깐 그 시절을 떠올리는 것만으로 좋은 날도 있지.', [['서울과 코틀랜드 시간 보기','#clock'],['엄마에게 건넬 한마디','hello'],['가족을 위한 기도','family59'],['다른 마음 고르기','heart']]],
mixed:['한 번에 하나씩 생각해 보자','지금 바로 정해야 하는 일과 내일까지 기다려도 되는 일을 나눠 볼까?', [['거절하기 어려운 부탁이 있어','time'],['지혜를 구하는 기도','wisdom59'],['잠시 쉬어 갈래','pause59'],['다른 마음 고르기','heart']]],
thanks59:['감사 기도','하나님, 오늘 제 마음에 웃음을 주셔서 감사합니다. 이 기쁨을 사랑하는 사람과 나누게 해 주세요. 아멘.'],
sleep59:['밤 기도',moments['room-2'][4]],
family59:['가족을 위한 기도',moments.terrace[4]+' 아멘.'],
wisdom59:['지혜를 구하는 기도',moments['room-1'][4]+' 아멘.']
};
for(const k of ['thanks59','sleep59','family59','wisdom59'])paths59[k].push([['은혜의 기도실로','#prayer'],['다른 마음 고르기','heart'],['기도 마치기','close']]);
Object.assign(panels,paths59);
function pause59(){
sheet('잠시, 꽃그늘에서','여기선 아무것도 하지 않아도 돼.',[['그네가 있는 테라스로','#terrace'],['다른 마음 고르기','heart'],['이대로 닫기','close']]);
const view=document.createElement('img');view.src='house-assets/lilac-view26.webp';view.alt='햇살 드는 테라스의 그네와 장미';view.style.cssText='display:block;width:100%;height:auto;border-radius:18px;margin:0 auto 12px';dia.querySelector('p').before(view)
}

function guide(){
sheet('민주야, 어디로 갈까?','방 이름이나 하고 싶은 일을 찾아볼 수 있어.',[['오늘 내 마음 이야기','heart'],...(moments[key]?[[moments[key][0],'faith']]:[]),['집 둘러보기 · 6단계','tour0'],['은혜의 기도실','#prayer'],['함께 할 일 고르기','choose'],[quiet?'다시 안내받기':'조용히 쉬기','quiet']]);
const input=document.createElement('input'),results=document.createElement('div');
input.type='search';input.placeholder='편지, 에이든, AI, 기도…';input.setAttribute('aria-label','에스더에게 기능 찾기');
dia.querySelector('p').after(input,results);
const tags={door:'문 입구',inside:'지도 집안',mail:'우편함 편지',dining:'에이든 식탁 요리 데이트 레시피',terrace:'그네 엄마 추억 가족 사진 앨범',clock:'시차 서울 시간 코틀랜드',prayer:'기도 신앙 말씀','room-0':'영어 대화 에이든 음악','room-1':'ai 일정 여행 공부 책','room-2':'휴식 잠 마음','room-3':'일기 기록 추억'};
input.oninput=()=>{const q=input.value.trim().toLowerCase().replace(/\s/g,'');results.innerHTML=q?Object.entries(tags).filter(([k,t])=>(rooms[k][0]+t).replace(/\s/g,'').includes(q)).map(([k,t])=>btn(rooms[k][0]+' · '+t,'#'+k)).join('')||'한 단어로 찾아볼까? 예를 들면 ‘사진’처럼.':''};
}
const tour=[['mail','우편함에서 내 첫 편지를 읽을 수 있어.'],['room-0','에이든에게 건네고 싶은 말을 한국어와 영어로 골라 봐.'],['dining','둘이 보낼 시간에 따라 작은 데이트를 골라 볼까?'],['room-1','여행 계획으로 AI에게 부탁하는 법을 연습해 보자.'],['terrace','꽃그늘 그네에서 잠깐 쉬면서 가족의 추억을 둘러봐.'],['room-2','마음을 내려놓고 쉬어도 좋아. 다시 만나고 싶을 땐 오른쪽 아래 나를 눌러 줘.']];
function menu60(){
const map={
door:['porch-minju','현관문 열기와 우편함'],
inside:['lilac-prayer-plan','집 전체 그림에서 방 고르기'],
'room-0':['lilac-living','에이든과 대화 · 음악'],
dining:['lilac-dining','둘만의 시간 · 엄마의 레시피'],
terrace:['lilac-view26','그네에서 쉬기 · 가족 앨범'],
'room-1':['lilac-study','AI 연습 · 독서와 일정'],
'room-2':['lilac-bed','휴식 · 잠들기 전 기도'],
prayer:['prayer-8f35d08a451fd5be','말씀 묵상과 기도'],
mail:['@minju-mail','에스더의 첫 편지'],
clock:['@clock','서울과 코틀랜드 시간'],
'room-3':['lilac-terrace','나의 이야기 남기기'],
'guide-world':['@minju-study-test34','별빛 서재에서 만나기'],
village:['@minju-guide-test34','시계탑과 집 둘러보기'],
welcome:['porch-minju','엄마의 선물 다시 보기']};
const groups={'집 안':['door','inside','room-0','dining','terrace','room-1','room-2','prayer'],'소식과 추억':['mail','clock','room-3','guide-world','village','welcome']};
sheet('민주의 집','방 그림을 누르면 바로 갈 수 있어.');
dia.classList.add('map60');
dia.innerHTML='<div class="head60"><div><b>민주의 집</b>'+btn('닫기','close')+'</div><input aria-label="공간과 기능 검색" placeholder="방이나 할 일 찾기 · 기도, 에이든, 음악" type="search"><nav>'+['전체',...Object.keys(groups)].map((g,i)=>'<button type="button" aria-pressed="'+(!i)+'">'+g+'</button>').join('')+'</nav></div><div class="list60"></div>';
const input=dia.querySelector('input'),list=dia.querySelector('.list60'),tabs=[...dia.querySelectorAll('nav button')];
let active=0;
const clean=s=>s.toLowerCase().replace(/\s/g,'');
function draw(){
list.innerHTML='';
for(const [group,keys] of Object.entries(groups)){
if(active&&tabs[active].textContent!==group)continue;
for(const k of keys){
 const [pic,desc]=map[k],title=k==='welcome'?'처음으로':rooms[k][0];
 if(!clean(title+desc+(rooms[k]||[]).join('')).includes(clean(input.value)))continue;
 const url=pic[0]==='@'?'family-assets/'+pic.slice(1):'house-assets/'+pic;
 list.insertAdjacentHTML('beforeend','<button type="button" data-act="#'+k+'" '+(k===key?'aria-current="location"':'')+'><img alt="" src="'+url+'.webp"><span><b>'+title+'</b><small>'+desc+'</small></span><em>'+(k===key?'현재':'›')+'</em></button>')
}}
if(!list.children.length)list.innerHTML='<p>다른 단어로 찾아볼까?</p>'+btn('전체 다시 보기','menu');
if(!active&&!input.value)list.insertAdjacentHTML('beforeend','<footer>'+btn('오늘 내 마음 이야기','heart')+btn('함께 할 일 고르기','choose')+btn(quiet?'에스더 안내 켜기':'조용히 쉬기','quiet')+'</footer>');
dia.scrollTop=0
}
tabs.forEach((b,i)=>b.onclick=()=>{active=i;input.value='';tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));draw()});
input.oninput=()=>{active=0;tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(!i)));draw()};
input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&list.firstElementChild.tagName==='BUTTON')list.firstElementChild.click()};
draw();dia.querySelector('button').focus()
}

function act(a){
if(a==='pause59')return pause59();
if(['faith','reflect','prayer58'].includes(a))return faith(key,['faith','reflect','prayer58'].indexOf(a));
if(a==='guide')return guide();
if(a.startsWith('tour')){
 const i=Number(a.slice(4)),[k,t]=tour[i];
 if(location.hash!=='#'+k){dia.close();addEventListener('hashchange',()=>act(a),{once:true});location.hash=k;return}
 sheet((i+1)+' / 6 · '+rooms[k][0],t,[[rooms[k][2],rooms[k][3]],i<5?['다음 · '+rooms[tour[i+1][0]][0],'tour'+(i+1)]:['안내 마치기','close'],...(i?[['이전','tour'+(i-1)]]:[])]);return
}

if(a==='menu')return menu60();
if(panels[a])return sheet(...panels[a]);
dia.close();if(a==='quiet'){quiet=!quiet;render()}else if(a.startsWith('#'))location.hash=a;else if(a.startsWith('[')){const el=$('section[data-page="'+key+'"] '+a);if(el){el.scrollIntoView({block:'center'});if(a==='[data-letter]'&&!$('.letter').hidden)return;el.click()}}}
for(const n of [dock,dia])n.onclick=e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act)};
window.MyonEsther={act,moments};
addEventListener('hashchange',render);render()
})();