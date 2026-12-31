// 은혜의 뜰 회원용: 원래 은혜의 뜰 앱(TEST 41) 위에 회원이 쓰기 쉬운 첫 화면을 얹는다. 원래 화면과 기능은 지우지 않고 '더 보기'에서 모두 열린다.
(()=>{'use strict';
const SEED=true; // 시험용 예시 모임과 공지. 실제로 나눠 드릴 때는 false
const art=n=>new URL('art/'+n,document.currentScript?.src||location.href).href,A=Object.fromEntries(['garden','garden-eve','gate','gate-eve','lydia'].map(n=>[n,art(n+'.webp')]));
const root=document.documentElement,WD=['주일','월요일','화요일','수요일','목요일','금요일','토요일'];
document.body.classList.add('gm');
const hourNow=()=>new Date(Date.now()+324e5).getUTCHours(),night=()=>{const h=hourNow();return h>=19||h<6};
function sky(){const n=night()?'-eve':'';root.style.setProperty('--gm-garden','url("'+A['garden'+n]+'")');root.style.setProperty('--gm-gate','url("'+A['gate'+n]+'")');document.body.classList.toggle('gmNight',night())}
sky();setInterval(sky,6e4);
/* 글씨는 처음부터 크게. 회원이 끄면 그대로 따른다 */
if(s.big===undefined){s.big=true;applyBig()}
if(SEED&&!s.gmSeed){s.gmSeed=true;const d=new Date(Date.parse(dayKR())+6048e5);while(d.getUTCDay()!==6)d.setUTCDate(d.getUTCDate()+1);
 s.ev.push({title:'새해 첫 월례회 (예시)',date:d.toISOString().slice(0,10),time:'13:30',place:'교육관',msg:'함께 말씀을 나누고 새해 섬김을 의논합니다.',off:false,reply:{},att:{},notes:''});
 s.posts.unshift({cat:'공지',title:'월례회에 함께해 주세요 (예시)',body:'샬롬, 사랑하는 회원 여러분.\n새해 첫 모임을 교육관에서 갖습니다.\n편한 마음으로 오세요.',off:false},{cat:'공지',title:'성경 읽기를 함께 시작해요 (예시)',body:'요한복음 13장부터 하루 한 장씩 읽습니다.\n늦게 시작하셔도 괜찮습니다.',off:false})}
const md=d=>{const x=new Date(d+'T12:00:00');return (x.getMonth()+1)+'월 '+x.getDate()+'일 '+WD[x.getDay()]};
const clock=t=>{const [h,m]=t.split(':').map(Number);return (h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'')};
const next=()=>visible().filter(e=>!e.off&&e.date>=dayKR())[0],notes=()=>posts().filter(p=>p.cat==='공지');
const verse=()=>{const k=keyToday(),[b,c,v]=k.split('-').map(Number);return {k,b,c,v,text:bible[b].chapters[c-1][v-1],ref:bible[b].book+' '+c+'장 '+v+'절'}};
const hello=()=>{const h=hourNow();return h<5||h>=22?'고요한 밤이에요. 평안히 쉬세요.':h<11?'샬롬, 평안한 아침이에요.':h<17?'샬롬, 잘 오셨어요.':'오늘도 애쓰셨어요.'};
const petals=()=>'<div class="gmLife" aria-hidden="true">'+[8,23,37,52,68,81,94].map((x,i)=>'<i style="left:'+x+'%;animation-delay:-'+i*2.3+'s;animation-duration:'+(13+i%3*3)+'s"></i>').join('')+'</div>';
const go1={word:"go('read','m-word')",pray:"go('rooms','m-pray')",meet:"go('meet','m-meet')",note:"go('share','m-note')"};
const row=(icon,t,sub,act)=>btn((icon?'<span class="gmIc">'+pic(icon)+'</span>':'')+'<span class="grow"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><span class="gmGo" aria-hidden="true">›</span>',act,'gmRow');
/* 첫 화면: 말씀, 기도, 모임, 공지 넷만 */
const home0=home;home=function(){if(inside)return home0();const v=verse(),e=next(),n=notes(),prayed=s.prayerDay===dayKR();
 const card=(k,icon,t,sub)=>btn('<span class="gmIc">'+pic(icon)+'</span><b>'+t+'</b><small>'+sub+'</small>',go1[k],'gmCard');
 return '<div class="gmHome"><div class="gmScene">'+petals()+'<button type="button" class="gmLydia" onclick="gmAsk()" aria-label="루디아에게 묻기"><img src="'+A.lydia+'" alt=""></button><p class="gmSay">'+hello()+'</p></div><div class="gmPanel"><p class="gmDay">'+md(dayKR())+'</p><button type="button" class="gmVerse" onclick="'+go1.word+'"><small>오늘의 말씀</small><span class="serif">'+esc(v.text)+'</span><em>'+v.ref+'</em></button><div class="gmGrid">'
 +card('word','book','말씀','성경, 찬송')+card('pray','prayer','기도',prayed?'오늘 드렸어요':'함께해요')+card('meet','cal','모임',e?md(e.date).replace(/ (.요일|주일)$/,''):'모임 일정')+card('note','megaphone','공지',n.length?'소식 '+n.length+'개':'교회 소식')+'</div></div></div>'};
const top=(t,sub)=>'<div class="gmTop"><h1>'+t+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div>';
const read0=read;read=function(){if(tab!=='m-word')return read0();const v=verse();return top('말씀')+'<section class="gmPaper"><small>오늘의 말씀</small><p class="serif">'+esc(v.text)+'</p><em>'+v.ref+'</em><div class="gmTwo">'+btn('소리로 듣기','speakTodayVerse()','btn')+btn('이어서 읽기',"openBible("+v.b+","+v.c+","+v.v+")",'btn outline')+'</div></section><div class="gmList">'+row('book','성경책','66권 모두 있어요',"go('read','book')")+row('music','찬송가','번호로 찾아요',"go('worship','song')")+row('video','예배 방송','새벽기도회와 주일예배',"go('worship','tv')")+'</div>'};
const dev0=devotional;devotional=function(){if(tab!=='m-pray')return dev0();const n=posts().filter(p=>p.cat==='기도').length;return top('기도')+'<section class="gmPaper pray"><p class="serif">주님, 오늘도 제 생각보다 주님의 뜻을 먼저 구하게 해 주세요.</p>'+btn(s.prayerDay===dayKR()?'한 번 더 함께 기도하기':'함께 기도하기','pray()','btn big')+'</section><div class="gmList">'+row('people','서로를 위한 기도',n?'기도 제목 '+n+'개':'기도 제목을 나눠요',"go('share','기도')")+row('candle','나의 기도','나만 보는 기록이에요',"go('rooms','prayer')")+'</div>'};
const meet0=meet;meet=function(){if(tab!=='m-meet')return meet0();const L=visible().filter(e=>!e.off&&e.date>=dayKR());return top('모임')+(L.map(e=>{const r=e.reply?.[myReplyIdx()],d=new Date(e.date+'T12:00:00');return '<section class="gmPaper meet"><div class="gmDate"><span>'+(d.getMonth()+1)+'월</span><b>'+d.getDate()+'</b><span>'+WD[d.getDay()]+'</span></div><h2>'+esc(e.title)+'</h2><p class="gmWhen">'+clock(e.time)+' · '+esc(e.place)+'</p><p>'+esc(e.msg)+'</p><div class="gmThree">'+['참석해요','어려워요','미정'].map(v=>'<button type="button" aria-pressed="'+(r===v)+'" onclick="gmReply('+e.i+',\''+v+'\')">'+v+'</button>').join('')+'</div></section>'}).join('')||'<section class="gmPaper"><p>새 모임이 정해지면 여기에 알려 드릴게요.</p></section>')+'<div class="gmList">'+row('people','회원 찾기','',"go('meet','members')")+'</div>'};
window.gmReply=(i,v)=>{s.ev[i].reply[myReplyIdx()]=v;commit(v==='참석해요'?'참석으로 표시했어요. 그날 뵐게요.':v==='어려워요'?'알겠습니다. 다음에 뵐게요.':'정해지면 다시 눌러 주세요.')};
const share0=share;share=function(){if(tab!=='m-note')return share0();return top('공지')+(notes().map(p=>'<article class="gmPaper note"><h2>'+esc(p.title)+'</h2><p class="pre">'+esc(p.body)+'</p></article>').join('')||'<section class="gmPaper"><p>새 소식이 오면 여기에 보여 드릴게요.</p></section>')+'<div class="gmList">'+row('chat','은혜 나눔','감사와 이야기를 나눠요',"go('share','all')")+'</div>'};
/* 아래 단추: 첫 화면 넷과 같은 말 */
const at=()=>page==='home'?'home':page==='read'||page==='worship'?'word':page==='rooms'?(tab==='team'?'':'pray'):page==='meet'?'meet':page==='share'?(tab==='기도'?'pray':'note'):'';
navBar=()=>[['home','홈','home',"go('home')"],['word','말씀','book',go1.word],['pray','기도','prayer',go1.pray],['meet','모임','cal',go1.meet],['note','공지','megaphone',go1.note]].map(([k,t,i,f])=>'<button type="button" class="gmNav'+(at()===k?' on':'')+'"'+(at()===k?' aria-current="page"':'')+' onclick="'+f+'">'+pic(i)+'<span>'+t+'</span></button>').join('');
/* 더 보기: 나머지 기능. 임원 입장은 맨 아래 작게 */
window.gmMore=()=>{pop('더 보기','<div class="gmList">'+row('sprout','감사 한 줄','','D.close();t41OpenGratitudeGarden()')+row('woman','성경 속 여인들','',"go('read','women')")+row('paper','예배지','',"go('worship','sheet')")+row('album','사진과 자료','',"go('archive','photos')")+(signedMember?row('badge','내 정보','','D.close();openSelfSignup(true)'):'')+row('lamp','루디아에게 묻기','','D.close();gmAsk()')+'</div><div class="gmTwo">'+btn(s.big?'글씨 보통으로':'글씨 크게','toggleBig();gmMore()','btn outline')+btn('모든 메뉴','D.close();allMenu()','btn outline')+'</div>'+btn(officer?'임원실':'임원 입장','D.close();modes()','text gmOffice'))};
window.gmAsk=()=>{const pick=[['성경을 읽고 싶어요',"go('read','book')"],['찬송가를 찾고 싶어요',"go('worship','song')"],['다음 모임이 언제예요?',go1.meet],['기도를 부탁하고 싶어요',"go('share','기도')"]];pop('무엇을 도와드릴까요?','<div class="gmHelp"><img src="'+A.lydia+'" alt="루디아"><p>찾으시는 것을 눌러 주세요.</p></div><div class="gmList">'+pick.map(([t,f])=>row('',t,'','D.close();'+f)).join('')+row('','다른 것을 물어볼게요','','D.close();openLydia()')+'</div>')};
/* 위쪽 줄 */
const bar=document.createElement('div');bar.id='gmBar';bar.innerHTML='<button type="button" class="gmBack" onclick="gardenBack()">‹ 뒤로</button><button type="button" class="gmName" onclick="go(\'home\')"><b>은혜의 뜰</b><small>신양교회 7여전도회</small></button><button type="button" class="gmMenu" onclick="gmMore()">더 보기</button>';document.querySelector('header').prepend(bar);
const render0=render;render=function(){render0();document.body.dataset.gm=page==='home'&&!inside?'home':'sub';if(!officer)$('main').querySelectorAll('button').forEach(b=>{if(/마스터/.test(b.textContent))b.hidden=true,b.style.display='none'});$('footer').textContent='시험용이에요. 적으신 내용은 이 기기에만 남아요.'};
/* 입장 화면 */
const gate0=gateScreen;gateScreen=function(c){gate0(c);const t=$('gateTestMember'),a=$('gateAdmin'),j=$('gateJoin'),p=entrance.querySelector('.gateWrap>p');quiet=true;if(p)p.textContent='말씀과 기도로 함께하는 7여전도회';if(t)t.textContent='시험 회원으로 들어가기';if(a)a.textContent='임원 입장';if(j)j.textContent='처음 오셨나요? 초대코드로 가입하기';$('gateSubmit').textContent='들어가기';entrance.querySelector('small:last-child').textContent='시험용 · 실제 이름과 비밀번호는 넣지 마세요';entrance.insertAdjacentHTML('afterbegin',petals())};
const lydia0=lydiaAt;lydiaAt=function(){quiet=true;return lydia0.apply(this,arguments)};
/* 기기마다 다르게 보이는 그림 글자는 화면에서 뺀다 */
const PIC=/(?![©®™])\p{Extended_Pictographic}[\uFE0F\u200D\p{Emoji_Modifier}]*\s?|💠\s?/gu,skip=/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/;
const clean=n=>{if(n.nodeType===3){if(n.parentNode&&!skip.test(n.parentNode.nodeName)&&n.data.search(PIC)>-1){PIC.lastIndex=0;const t=n.data.replace(PIC,'');if(t!==n.data)n.data=t}}else if(n.nodeType===1&&!skip.test(n.nodeName)){const w=document.createTreeWalker(n,4);while(w.nextNode())clean(w.currentNode)}};
clean(document.body);new MutationObserver(m=>m.forEach(x=>x.type==='characterData'?clean(x.target):x.addedNodes.forEach(clean))).observe(document.body,{subtree:true,childList:true,characterData:true});
if(!entrance.hidden)gateScreen();render();
})();
