// 은혜의 뜰 회원용: 원래 은혜의 뜰 앱(TEST 41) 위에 회원이 쓰기 쉬운 첫 화면을 얹는다. 원래 화면과 기능은 지우지 않고 '더 보기'에서 모두 열린다.
(()=>{'use strict';
const SEED=true; // 시험용 예시 모임과 공지. 실제로 나눠 드릴 때는 false
const art=n=>new URL('art/'+n,document.currentScript?.src||location.href).href,A={flower:art('flower.jpg'),lydia:art('lydia.webp')};
const root=document.documentElement,WD=['주일','월요일','화요일','수요일','목요일','금요일','토요일'];
document.body.classList.add('gm');
root.style.setProperty('--gmPic','url("'+A.flower+'")');
/* 글씨는 처음부터 크게. 회원이 끄면 그대로 따른다 */
if(s.big===undefined){s.big=true;applyBig()}
if(SEED&&!s.gmSeed){s.gmSeed=true;const d=new Date(Date.parse(dayKR())+6048e5);while(d.getUTCDay()!==6)d.setUTCDate(d.getUTCDate()+1);
 s.ev.push({title:'새해 첫 월례회 (예시)',date:d.toISOString().slice(0,10),time:'13:30',place:'교육관',msg:'함께 말씀을 나누고 새해 섬김을 의논합니다.',off:false,reply:{},att:{},notes:''});
 s.posts.unshift({cat:'공지',title:'월례회에 함께해 주세요 (예시)',body:'샬롬, 사랑하는 회원 여러분.\n새해 첫 모임을 교육관에서 갖습니다.\n편한 마음으로 오세요.',off:false},{cat:'공지',title:'성경 읽기를 함께 시작해요 (예시)',body:'요한복음 13장부터 하루 한 장씩 읽습니다.\n늦게 시작하셔도 괜찮습니다.',off:false})}
/* 이모지처럼 다정한 색 그림(Microsoft Fluent Emoji, MIT). 글자가 아니라 그림 파일이라 어느 기기에서나 같다 */
const em=n=>art('em/'+n+'.webp').replace('/art/em/','/em/'),ic=(n,c='gmI')=>'<img class="'+c+'" src="'+EM[n]+'" alt="" width="48" height="48">',EM={};
for(const n of ['word', 'pray', 'meet', 'note', 'today', 'bible', 'song', 'tv', 'sheet', 'share', 'mine', 'thanks', 'members', 'photo', 'talk', 'listen', 'yes', 'maybe', 'church', 'woman', 'news', 'card', 'heart', 'tea', 'key', 'gear', 'pencil'])EM[n]=em(n);
for(const [k,n] of Object.entries({home:'today',book:'bible',prayer:'pray',cal:'meet',megaphone:'note',people:'members',candle:'mine',music:'song',video:'tv',chat:'talk',sprout:'thanks',woman:'woman',paper:'sheet',album:'photo',badge:'card',lamp:'heart'}))pictures[k]='<image href="'+EM[n]+'" width="48" height="48"/>';
document.fonts?.load('500 40px "Noto Serif CJK KR"','말씀 카드');
const md=d=>{const x=new Date(d+'T12:00:00');return (x.getMonth()+1)+'월 '+x.getDate()+'일 '+WD[x.getDay()]};
const clock=t=>{const [h,m]=t.split(':').map(Number);return (h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'')};
const next=()=>visible().filter(e=>!e.off&&e.date>=dayKR())[0],notes=()=>posts().filter(p=>p.cat==='공지');
/* 일력은 지난 장도 넘겨 볼 수 있다. 0이 오늘 */
let off=0;const dayAt=n=>{const d=new Date(dayKR()+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const verse=(n=0)=>{const L=meditations.length,i=((Math.floor(Date.parse(dayAt(n))/864e5)%L)+L)%L,[b,c,v]=meditations[i];return {b,c,v,text:bible[b].chapters[c-1][v-1],ref:bible[b].book+' '+c+'장 '+v+'절'}};
const vcls=t=>t.length>95?' xs':t.length>58?' sm':'';
const PRAY='주님, 오늘도 제 생각보다 주님의 뜻을 먼저 구하게 해 주세요.';
/* 달력 */
let ym='';const shift=(m,n)=>{const d=new Date(m+'-01T12:00:00Z');d.setUTCMonth(d.getUTCMonth()+n);return d.toISOString().slice(0,7)};
const cal=(m,nav)=>{const [y,mo]=m.split('-').map(Number),f=new Date(Date.UTC(y,mo-1,1)).getUTCDay(),n=new Date(Date.UTC(y,mo,0)).getUTCDate(),ev=new Set(visible().filter(e=>!e.off).map(e=>e.date)),t=dayKR();let r='';for(let w=0;w*7<f+n;w++)r+='<tr>'+[0,1,2,3,4,5,6].map(d=>{const k=w*7+d-f+1,x=m+'-'+String(k).padStart(2,'0');return '<td>'+(k>0&&k<=n?'<span class="'+(ev.has(x)?'ev':'')+(x===t?' now':'')+'"'+(ev.has(x)?' title="모임"':'')+'>'+k+'</span>':'')+'</td>'}).join('')+'</tr>';
 return '<div class="gmCal"><div class="gmMonth">'+(nav?'<button type="button" onclick="gmMonth(-1)" aria-label="지난달">‹</button>':'')+'<b>'+y+'년 '+mo+'월</b>'+(nav?'<button type="button" onclick="gmMonth(1)" aria-label="다음 달">›</button>':'')+'</div><table><tr>'+[...'일월화수목금토'].map(d=>'<th>'+d+'</th>').join('')+'</tr>'+r+'</table></div>'};
window.gmMonth=n=>{ym=shift(ym,n);render()};
window.gmDay=n=>{off=Math.min(0,off+n);render();const l=document.querySelector('.gmLeaf');l?.classList.add(n<0?'back':'turn')};
window.gmListen=()=>{const v=verse(off);speakText(v.ref+'. '+v.text,'오늘의 말씀')};
const verseBox=v=>'<p class="gmText'+vcls(v.text)+'">'+esc(v.text)+'</p><p class="gmRef">'+v.ref+'<small>개역한글</small></p>';
const listen=v=>'<p class="gmAct"><button type="button" onclick="gmListen()">'+ic('listen')+'소리로 듣기</button><button type="button" onclick="openBible('+v.b+','+v.c+','+v.v+')">'+ic('word')+'이어서 읽기</button></p>';
const leaf=(body,c='')=>'<section class="gmLeaf '+c+'"><div class="gmBind" aria-hidden="true"></div>'+body+'</section>';
const yn=(e,three)=>{const r=e.reply?.[myReplyIdx()];return '<p class="gmYn">'+(three?['참석해요','어려워요','미정']:['참석해요','어려워요']).map(v=>'<button type="button" aria-pressed="'+(r===v)+'" onclick="gmReply('+e.i+',\''+v+'\')">'+ic({'참석해요':'yes','어려워요':'tea','미정':'maybe'}[v])+v+'</button>').join('')+'</p>'};
const go1={word:"go('read','m-word')",pray:"go('rooms','m-pray')",meet:"go('meet','m-meet')",note:"go('share','m-note')"};
const RI={book:'bible',music:'song',video:'tv',paper:'sheet',people:'members',candle:'mine',sprout:'thanks',album:'photo',chat:'talk',woman:'woman',badge:'card',lamp:'heart'},row=(icon,t,sub,act)=>btn((icon?ic(RI[icon]||icon):'')+'<span class="grow"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><svg class="gmGo" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',act,'gmRow');
/* 첫 화면: 오늘 한 장 + 기도, 모임, 공지 */
const home0=home;home=function(){if(inside)return home0();const v=verse(off),e=next(),n=notes()[0],D0=dayAt(off),[y,m,d]=D0.split('-').map(Number),w=new Date(D0+'T12:00:00Z').getUTCDay(),prayed=s.prayerDay===dayKR();
 return '<div class="gmWall">'+leaf('<div class="gmDate'+(w===0?' sun':'')+'"><p>'+y+'년<br>'+m+'월</p><strong>'+d+'</strong><p>'+WD[w]+'</p></div><div class="gmV">'+verseBox(v)+'</div>'+listen(v)+'<p class="gmTurn"><button type="button" onclick="gmDay(-1)">‹ 전날</button>'+(off?'<button type="button" onclick="gmDay(1)">다음 날 ›</button>':'')+'</p>')
 +'<section class="gmSheet"><article><h3>'+ic('pray')+'오늘의 기도</h3><p class="gmT">'+PRAY+'</p>'+btn(prayed?'오늘 함께 기도했어요':'함께 기도하기','pray()','gmBtn'+(prayed?' done':''))+'</article>'
 +'<article class="gmNext">'+(e?'<div class="gmMini"><small>'+(+e.date.slice(5,7))+'월</small><b>'+(+e.date.slice(8))+'</b><small>'+WD[new Date(e.date+'T12:00:00Z').getUTCDay()]+'</small></div><div><h3>'+ic('meet')+'다음 모임</h3><p class="gmT">'+esc(e.title)+'</p><p>'+clock(e.time)+', '+esc(e.place)+'</p>'+yn(e)+'</div>'+cal(e.date.slice(0,7)):'<div><h3>'+ic('meet')+'다음 모임</h3><p class="gmT">새 모임이 정해지면 알려 드릴게요.</p></div>'+cal(dayKR().slice(0,7)))+'</article>'
 +'<article><h3>'+ic('note')+'공지</h3><button type="button" class="gmNews" onclick="'+go1.note+'"><span class="gmT">'+(n?esc(n.title):'새 소식이 오면 여기에 보여 드릴게요.')+'</span>'+(n?'<span class="gmLine">'+esc(n.body.split('\n').filter(Boolean).slice(0,2).join(' '))+'</span>':'')+'</button></article></section></div>'};
/* 안쪽 화면: 같은 벽에 걸린 한 장과 종이 한 장 */
const hub=(k,big,body)=>'<div class="gmWall" data-k="'+k+'">'+leaf(big)+'<section class="gmSheet">'+body+'</section></div>',head1=(t,i)=>'<h1>'+ic(i)+t+'</h1>';
const read0=read;read=function(){if(tab!=='m-word')return read0();off=0;const v=verse();return hub('word',head1('오늘의 말씀','word')+'<div class="gmV">'+verseBox(v)+'</div>'+listen(v),'<div class="gmList">'+row('book','성경책','66권을 모두 읽을 수 있어요',"go('read','book')")+row('music','찬송가','번호로 찾아요',"go('worship','song')")+row('video','예배 방송','새벽기도회와 주일예배',"go('worship','tv')")+row('paper','예배지','함께 드리는 예배 순서',"go('worship','sheet')")+'</div>')};
const dev0=devotional;devotional=function(){if(tab!=='m-pray')return dev0();const n=posts().filter(p=>p.cat==='기도').length,prayed=s.prayerDay===dayKR();return hub('pray',head1('함께 드리는 기도','pray')+'<div class="gmV"><p class="gmText">'+PRAY+'</p></div>'+btn(prayed?'한 번 더 함께 기도하기':'함께 기도하기','pray()','gmBtn')+(prayed?'<p class="gmRef">오늘 함께 기도했어요</p>':''),'<div class="gmList">'+row('share','서로를 위한 기도',n?'기도 제목 '+n+'개':'기도 제목을 나눠요',"go('share','기도')")+row('candle','나의 기도','나만 보는 기록이에요',"go('rooms','prayer')")+row('sprout','감사 한 줄','오늘 고마웠던 일을 적어요','t41OpenGratitudeGarden()')+'</div>')};
const meet0=meet;meet=function(){if(tab!=='m-meet')return meet0();const L=visible().filter(e=>!e.off&&e.date>=dayKR());ym=ym||(L[0]?.date||dayKR()).slice(0,7);return hub('meet',head1('모임','meet')+cal(ym,true),(L.map(e=>'<article><h3>'+ic('meet')+md(e.date)+'</h3><p class="gmT">'+esc(e.title)+'</p><p>'+clock(e.time)+', '+esc(e.place)+'</p><p>'+esc(e.msg)+'</p>'+yn(e,true)+'</article>').join('')||'<article><p class="gmT">새 모임이 정해지면 알려 드릴게요.</p></article>')+'<div class="gmList">'+row('people','회원 찾기','이름으로 찾아요',"go('meet','members')")+row('album','모임 사진','함께한 날을 모아요',"go('archive','photos')")+'</div>')};
window.gmReply=(i,v)=>{s.ev[i].reply[myReplyIdx()]=v;commit(v==='참석해요'?'참석으로 표시했어요. 그날 뵐게요.':v==='어려워요'?'알겠습니다. 다음에 뵐게요.':'정해지면 다시 눌러 주세요.')};
const share0=share;share=function(){if(tab!=='m-note')return share0();const N=notes(),f=N[0];return hub('note',head1('공지','note')+(f?'<div class="gmV note"><p class="gmText">'+esc(f.title)+'</p><p class="gmBody">'+esc(f.body)+'</p></div>':'<div class="gmV"><p class="gmText">새 소식이 오면 여기에 보여 드릴게요.</p></div>'),N.slice(1).map(p=>'<article><h3>'+ic('news')+'지난 공지</h3><p class="gmT">'+esc(p.title)+'</p><p class="pre">'+esc(p.body)+'</p></article>').join('')+'<div class="gmList">'+row('chat','은혜 나눔','감사와 이야기를 나눠요',"go('share','all')")+'</div>')};
/* 메뉴: 색 그림과 글씨 */
const at=()=>page==='home'?'home':page==='read'||page==='worship'?'word':page==='rooms'?(tab==='team'?'':'pray'):page==='meet'?'meet':page==='share'?(tab==='기도'?'pray':'note'):'';
navBar=()=>[['home','오늘','home',"go('home')"],['word','말씀','book',go1.word],['pray','기도','prayer',go1.pray],['meet','모임','cal',go1.meet],['note','공지','megaphone',go1.note]].map(([k,t,i,f])=>'<button type="button" class="gmNav'+(at()===k?' on':'')+'"'+(at()===k?' aria-current="page"':'')+' onclick="'+f+'">'+ic({home:'today'}[k]||k)+'<span>'+t+'</span></button>').join('');
/* 더 보기: 나머지 기능. 임원 입장은 맨 아래 작게 */
window.gmMore=()=>{pop('더 보기','<div class="gmList">'+row('sprout','감사 한 줄','','D.close();t41OpenGratitudeGarden()')+row('woman','성경 속 여인들','',"go('read','women')")+row('paper','예배지','',"go('worship','sheet')")+row('album','사진과 자료','',"go('archive','photos')")+(signedMember?row('badge','내 정보','','D.close();openSelfSignup(true)'):'')+row('lamp','루디아에게 묻기','','D.close();gmAsk()')+'</div><div class="gmTwo">'+btn(s.big?'글씨 보통으로':'글씨 크게','toggleBig();gmMore()','btn outline')+btn('모든 메뉴','D.close();allMenu()','btn outline')+'</div>'+btn(officer?'임원실':'임원 입장','D.close();modes()','text gmOffice'))};
window.gmAsk=()=>{const pick=[['성경을 읽고 싶어요',"go('read','book')",'book'],['찬송가를 찾고 싶어요',"go('worship','song')",'music'],['다음 모임이 언제예요?',go1.meet,'meet'],['기도를 부탁하고 싶어요',"go('share','기도')",'share']];pop('무엇을 도와드릴까요?','<div class="gmHelp"><img src="'+A.lydia+'" alt="루디아"><p>찾으시는 것을 눌러 주세요.</p></div><div class="gmList">'+pick.map(([t,f,i])=>row(i,t,'','D.close();'+f)).join('')+row('talk','다른 것을 물어볼게요','','D.close();openLydia()')+'</div>')};
/* 위쪽 줄 */
const bar=document.createElement('div');bar.id='gmBar';bar.innerHTML='<button type="button" class="gmBack" onclick="gardenBack()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>뒤로</button><button type="button" class="gmName" onclick="go(\'home\')"><b>은혜의 뜰</b><small>신양교회 7여전도회</small></button><button type="button" class="gmMenu" onclick="gmMore()">더 보기</button>';document.querySelector('header').prepend(bar);
const render0=render;render=function(){if(page!=='home')off=0;render0();document.body.dataset.gm=page==='home'&&!inside?'home':tab.startsWith('m-')?'hub':'deep';document.body.dataset.at=at()||'home';if(!officer)$('main').querySelectorAll('button').forEach(b=>{if(/마스터/.test(b.textContent))b.hidden=true,b.style.display='none'});$('footer').textContent='시험용이에요. 적으신 내용은 이 기기에만 남아요.'};
/* 입장 화면: 일력 표지 + 이름과 비밀번호. 나머지는 도움말 안에 */
const gate0=gateScreen;gateScreen=function(c){gate0(c);quiet=true;const w=entrance.querySelector('.gateWrap'),f=$('gateForm'),j=$('gateJoin')||$('gateChange'),lab=(id,t)=>{const i=$(id);if(!i)return;i.placeholder='';i.insertAdjacentHTML('beforebegin','<span class="gmLab" aria-hidden="true">'+t+'</span>')};
 entrance.insertAdjacentHTML('afterbegin',leaf('<div class="gmPhoto"></div><div class="gmTitle"><p>신양교회 7여전도회</p><h1>은혜의 뜰</h1><p class="sub">하루 한 장, 말씀 일력</p></div>','gmCover'));
 lab('gateMid','이름');lab('gateSecret','비밀번호');$('gateSubmit').textContent='들어가기';const k=$('gateRemember')?.closest('label');if(k){k.lastChild.data='이 기기에서 이름 기억하기';$('gateSubmit').before(k)}
 if(j.id==='gateJoin')j.innerHTML='처음 오셨나요? <b>가입하기</b>';
 const row=document.createElement('div');row.className='gmFoot';row.append(j);const h=document.createElement('button');h.type='button';h.id='gateHelp';h.textContent='도움말';h.setAttribute('aria-expanded','false');row.append(h);f.after(row);
 const box=document.createElement('div');box.className='gmHelpBox';box.hidden=true;box.innerHTML='<p>비밀번호를 잊으셨으면 임원에게 말씀해 주세요.</p>';$('gateTestMember').textContent='시험 회원으로 둘러보기';$('gateAdmin').textContent='임원 입장';box.append($('gateTestMember'),$('gateAdmin'));const t=document.createElement('small');t.textContent='시험용이에요. 실제 이름과 비밀번호는 넣지 마세요.';box.append(t);row.after(box);h.onclick=()=>{box.hidden=!box.hidden;h.setAttribute('aria-expanded',String(!box.hidden));if(!box.hidden)box.scrollIntoView({block:'nearest'})}};
const lydia0=lydiaAt;lydiaAt=function(){quiet=true;return lydia0.apply(this,arguments)};
/* 기기마다 다르게 보이는 그림 글자는 화면에서 뺀다 */
const PIC=/(?![©®™])\p{Extended_Pictographic}[\uFE0F\u200D\p{Emoji_Modifier}]*\s?|💠\s?/gu,skip=/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/;
const clean=n=>{if(n.nodeType===3){if(n.parentNode&&!skip.test(n.parentNode.nodeName)&&n.data.search(PIC)>-1){PIC.lastIndex=0;const t=n.data.replace(PIC,'');if(t!==n.data)n.data=t}}else if(n.nodeType===1&&!skip.test(n.nodeName)){const w=document.createTreeWalker(n,4);while(w.nextNode())clean(w.currentNode)}};
clean(document.body);new MutationObserver(m=>m.forEach(x=>x.type==='characterData'?clean(x.target):x.addedNodes.forEach(clean))).observe(document.body,{subtree:true,childList:true,characterData:true});
if(!entrance.hidden)gateScreen();render();
})();
