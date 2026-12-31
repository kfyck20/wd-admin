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
/* 화면 전체에 쓰는 한 벌의 작은 그림표: 같은 굵기의 선과 수국 빛깔 */
const ln='fill="none" stroke="#6a6399" stroke-width="2.3"',P1='#f3c9d3',B1='#bcd3f0',G1='#dcd6ef',Y1='#f6dfe6',V1='#d9cdf0';
Object.assign(pictures,{
home:`<path d="M9 22 24 9l15 13v17H9z" fill="${G1}"/><path d="M6 24 24 8l18 16M10 21v18h28V21" ${ln}/><path d="M20 39V29h8v10" ${ln}/>`,
book:`<path d="M24 14c-5-4-11-4-17-3v25c6-1 12 0 17 3 5-3 11-4 17-3V11c-6-1-12-1-17 3z" fill="${B1}"/><path d="M24 14c-5-4-11-4-17-3v25c6-1 12 0 17 3 5-3 11-4 17-3V11c-6-1-12-1-17 3zM24 14v25M12 18c3 0 5 .4 7 1.4M12 25c3 0 5 .4 7 1.4M36 18c-3 0-5 .4-7 1.4" ${ln}/>`,
prayer:`<path d="M24 7c-2 0-3 1.500-3 3v9l-7 9v6l7 6 3-4 3 4 7-6v-6l-7-9v-9c0-1.500-1-3-3-3z" fill="${P1}"/><path d="M24 8v27M24 8c-1.800-1-3.500.3-3.500 2.500V19L14 28v6l7 6 3-5 3 5 7-6v-6l-6.500-9v-8.500C27.500 8.300 25.800 7 24 8zM10 32v8l5 3M38 32v8l-5 3" ${ln}/>`,
cal:`<rect x="8" y="11" width="32" height="29" rx="6" fill="${G1}"/><rect x="8" y="11" width="32" height="29" rx="6" ${ln}/><path d="M8 20h32M16 7v7M32 7v7" ${ln}/><path d="M24 34c-5-3-6-5-4.500-7.200 1.500-1.800 3.500-1 4.500.7 1-1.700 3-2.500 4.500-.7C30 29 29 31 24 34z" fill="#e79aac"/>`,
megaphone:`<path d="M9 13h30v20H23l-8 7v-7H9z" fill="${Y1}"/><path d="M12 12h24a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H23l-8 7v-7h-3a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" ${ln}/><path d="M16 20h16M16 26h10" ${ln}/>`,
people:`<circle cx="18" cy="17" r="6.500" fill="${V1}"/><path d="M7 38c0-8 5-12 11-12s11 4 11 12z" fill="${V1}"/><circle cx="18" cy="17" r="6.500" ${ln}/><path d="M7 38c0-8 5-12 11-12s11 4 11 12zM30 11.500a6 6 0 0 1 0 11.500M33 27c5 1 8 5 8 11h-5" ${ln}/>`,
candle:`<path d="M17 23h14v17H17z" fill="${Y1}"/><path d="M24 6c4 4 5 6 5 8a5 5 0 0 1-10 0c0-2 1-4 5-8z" fill="#f2b88a"/><path d="M24 6c4 4 5 6 5 8a5 5 0 0 1-10 0c0-2 1-4 5-8zM24 19v4M17 23h14v17H17zM11 41h26" ${ln}/>`,
music:`<circle cx="15" cy="35" r="5" fill="${P1}"/><circle cx="34" cy="31" r="5" fill="${P1}"/><path d="M20 35V14l19-5v22M20 21l19-5" ${ln}/><circle cx="15" cy="35" r="5" ${ln}/><circle cx="34" cy="31" r="5" ${ln}/>`,
video:`<rect x="7" y="11" width="34" height="24" rx="6" fill="${B1}"/><rect x="7" y="11" width="34" height="24" rx="6" ${ln}/><path d="M21 18v10l8-5zM17 41h14" ${ln}/>`,
chat:`<path d="M24 38C8 27 7 19 12 14c5-4 10-1 12 4 2-5 7-8 12-4 5 5 4 13-12 24z" fill="${P1}"/><path d="M24 39C8 28 6 19 12 13c5-4 10-1 12 4 2-5 7-8 12-4 6 6 4 15-12 26z" ${ln}/>`,
sprout:`<g fill="${B1}"><circle cx="18" cy="15" r="6"/><circle cx="30" cy="15" r="6"/><circle cx="24" cy="22" r="6"/></g><g ${ln}><circle cx="18" cy="15" r="6"/><circle cx="30" cy="15" r="6"/><circle cx="24" cy="22" r="6"/><path d="M24 28v13M24 37c-6 0-9-3-10-7 6 0 9 2 10 7zM24 39c5 0 8-2 9-6-5 0-8 1-9 6z"/></g>`,
woman:`<path d="M12 40c0-14 1-31 12-31s12 17 12 31z" fill="${V1}"/><circle cx="24" cy="20" r="6.500" fill="#fdeee0"/><path d="M11 40c0-14 2-32 13-32s13 18 13 32zM18 29c2 4 10 4 12 0" ${ln}/><circle cx="24" cy="20" r="6.500" ${ln}/>`,
paper:`<path d="M12 7h18l7 7v27H12z" fill="${Y1}"/><path d="M12 7h18l7 7v27H12zM30 7v7h7M18 21h13M18 27h13M18 33h8" ${ln}/>`,
album:`<rect x="7" y="11" width="34" height="27" rx="5" fill="${G1}"/><path d="M8 34l10-10 7 7 5-4 10 8" ${ln}/><rect x="7" y="11" width="34" height="27" rx="5" ${ln}/><circle cx="31" cy="19" r="3" fill="#e79aac"/>`,
badge:`<rect x="8" y="12" width="32" height="26" rx="5" fill="${B1}"/><rect x="8" y="12" width="32" height="26" rx="5" ${ln}/><circle cx="18" cy="22" r="4" ${ln}/><path d="M12 33c1-4 3-5 6-5s5 1 6 5M29 21h6M29 27h6" ${ln}/>`,
lamp:`<path d="M15 20h18v18H15z" fill="${Y1}"/><path d="M15 20h18v18H15zM18 20c0-9 12-9 12 0M12 38h24M24 25c3 3 2 7 0 7s-3-4 0-7z" ${ln}/>`});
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
const listen=v=>'<p class="gmAct"><button type="button" onclick="gmListen()">소리로 듣기</button><button type="button" onclick="openBible('+v.b+','+v.c+','+v.v+')">이어서 읽기</button></p>';
const leaf=(body,c='')=>'<section class="gmLeaf '+c+'"><div class="gmBind" aria-hidden="true"></div>'+body+'</section>';
const yn=(e,three)=>{const r=e.reply?.[myReplyIdx()];return '<p class="gmYn">'+(three?['참석해요','어려워요','미정']:['참석해요','어려워요']).map(v=>'<button type="button" aria-pressed="'+(r===v)+'" onclick="gmReply('+e.i+',\''+v+'\')">'+v+'</button>').join('')+'</p>'};
const go1={word:"go('read','m-word')",pray:"go('rooms','m-pray')",meet:"go('meet','m-meet')",note:"go('share','m-note')"};
const row=(icon,t,sub,act)=>btn('<span class="grow"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><svg class="gmGo" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',act,'gmRow');
/* 첫 화면: 오늘 한 장 + 기도, 모임, 공지 */
const home0=home;home=function(){if(inside)return home0();const v=verse(off),e=next(),n=notes()[0],D0=dayAt(off),[y,m,d]=D0.split('-').map(Number),w=new Date(D0+'T12:00:00Z').getUTCDay(),prayed=s.prayerDay===dayKR();
 return '<div class="gmWall">'+leaf('<div class="gmDate'+(w===0?' sun':'')+'"><p>'+y+'년<br>'+m+'월</p><strong>'+d+'</strong><p>'+WD[w]+'</p></div><div class="gmV">'+verseBox(v)+'</div>'+listen(v)+'<p class="gmTurn"><button type="button" onclick="gmDay(-1)">‹ 전날</button>'+(off?'<button type="button" onclick="gmDay(1)">다음 날 ›</button>':'')+'</p>')
 +'<section class="gmSheet"><article><h3>오늘의 기도</h3><p class="gmT">'+PRAY+'</p>'+btn(prayed?'오늘 함께 기도했어요':'함께 기도하기','pray()','gmBtn'+(prayed?' done':''))+'</article>'
 +'<article class="gmNext">'+(e?'<div class="gmMini"><small>'+(+e.date.slice(5,7))+'월</small><b>'+(+e.date.slice(8))+'</b><small>'+WD[new Date(e.date+'T12:00:00Z').getUTCDay()]+'</small></div><div><h3>다음 모임</h3><p class="gmT">'+esc(e.title)+'</p><p>'+clock(e.time)+', '+esc(e.place)+'</p>'+yn(e)+'</div>'+cal(e.date.slice(0,7)):'<div><h3>다음 모임</h3><p class="gmT">새 모임이 정해지면 알려 드릴게요.</p></div>'+cal(dayKR().slice(0,7)))+'</article>'
 +'<article><h3>공지</h3><button type="button" class="gmNews" onclick="'+go1.note+'"><span class="gmT">'+(n?esc(n.title):'새 소식이 오면 여기에 보여 드릴게요.')+'</span>'+(n?'<span class="gmLine">'+esc(n.body.split('\n').filter(Boolean).slice(0,2).join(' '))+'</span>':'')+'</button></article></section></div>'};
/* 안쪽 화면: 같은 벽에 걸린 한 장과 종이 한 장 */
const hub=(k,big,body)=>'<div class="gmWall" data-k="'+k+'">'+leaf(big)+'<section class="gmSheet">'+body+'</section></div>',head1=t=>'<h1>'+t+'</h1>';
const read0=read;read=function(){if(tab!=='m-word')return read0();off=0;const v=verse();return hub('word',head1('오늘의 말씀')+'<div class="gmV">'+verseBox(v)+'</div>'+listen(v),'<div class="gmList">'+row('book','성경책','66권을 모두 읽을 수 있어요',"go('read','book')")+row('music','찬송가','번호로 찾아요',"go('worship','song')")+row('video','예배 방송','새벽기도회와 주일예배',"go('worship','tv')")+row('paper','예배지','함께 드리는 예배 순서',"go('worship','sheet')")+'</div>')};
const dev0=devotional;devotional=function(){if(tab!=='m-pray')return dev0();const n=posts().filter(p=>p.cat==='기도').length,prayed=s.prayerDay===dayKR();return hub('pray',head1('함께 드리는 기도')+'<div class="gmV"><p class="gmText">'+PRAY+'</p></div>'+btn(prayed?'한 번 더 함께 기도하기':'함께 기도하기','pray()','gmBtn')+(prayed?'<p class="gmRef">오늘 함께 기도했어요</p>':''),'<div class="gmList">'+row('people','서로를 위한 기도',n?'기도 제목 '+n+'개':'기도 제목을 나눠요',"go('share','기도')")+row('candle','나의 기도','나만 보는 기록이에요',"go('rooms','prayer')")+row('sprout','감사 한 줄','오늘 고마웠던 일을 적어요','t41OpenGratitudeGarden()')+'</div>')};
const meet0=meet;meet=function(){if(tab!=='m-meet')return meet0();const L=visible().filter(e=>!e.off&&e.date>=dayKR());ym=ym||(L[0]?.date||dayKR()).slice(0,7);return hub('meet',head1('모임')+cal(ym,true),(L.map(e=>'<article><h3>'+md(e.date)+'</h3><p class="gmT">'+esc(e.title)+'</p><p>'+clock(e.time)+', '+esc(e.place)+'</p><p>'+esc(e.msg)+'</p>'+yn(e,true)+'</article>').join('')||'<article><p class="gmT">새 모임이 정해지면 알려 드릴게요.</p></article>')+'<div class="gmList">'+row('people','회원 찾기','이름으로 찾아요',"go('meet','members')")+row('album','모임 사진','함께한 날을 모아요',"go('archive','photos')")+'</div>')};
window.gmReply=(i,v)=>{s.ev[i].reply[myReplyIdx()]=v;commit(v==='참석해요'?'참석으로 표시했어요. 그날 뵐게요.':v==='어려워요'?'알겠습니다. 다음에 뵐게요.':'정해지면 다시 눌러 주세요.')};
const share0=share;share=function(){if(tab!=='m-note')return share0();const N=notes(),f=N[0];return hub('note',head1('공지')+(f?'<div class="gmV note"><p class="gmText">'+esc(f.title)+'</p><p class="gmBody">'+esc(f.body)+'</p></div>':'<div class="gmV"><p class="gmText">새 소식이 오면 여기에 보여 드릴게요.</p></div>'),N.slice(1).map(p=>'<article><h3>지난 공지</h3><p class="gmT">'+esc(p.title)+'</p><p class="pre">'+esc(p.body)+'</p></article>').join('')+'<div class="gmList">'+row('chat','은혜 나눔','감사와 이야기를 나눠요',"go('share','all')")+'</div>')};
/* 메뉴: 글씨로만 */
const at=()=>page==='home'?'home':page==='read'||page==='worship'?'word':page==='rooms'?(tab==='team'?'':'pray'):page==='meet'?'meet':page==='share'?(tab==='기도'?'pray':'note'):'';
navBar=()=>[['home','오늘','home',"go('home')"],['word','말씀','book',go1.word],['pray','기도','prayer',go1.pray],['meet','모임','cal',go1.meet],['note','공지','megaphone',go1.note]].map(([k,t,i,f])=>'<button type="button" class="gmNav'+(at()===k?' on':'')+'"'+(at()===k?' aria-current="page"':'')+' onclick="'+f+'">'+t+'</button>').join('');
/* 더 보기: 나머지 기능. 임원 입장은 맨 아래 작게 */
window.gmMore=()=>{pop('더 보기','<div class="gmList">'+row('sprout','감사 한 줄','','D.close();t41OpenGratitudeGarden()')+row('woman','성경 속 여인들','',"go('read','women')")+row('paper','예배지','',"go('worship','sheet')")+row('album','사진과 자료','',"go('archive','photos')")+(signedMember?row('badge','내 정보','','D.close();openSelfSignup(true)'):'')+row('lamp','루디아에게 묻기','','D.close();gmAsk()')+'</div><div class="gmTwo">'+btn(s.big?'글씨 보통으로':'글씨 크게','toggleBig();gmMore()','btn outline')+btn('모든 메뉴','D.close();allMenu()','btn outline')+'</div>'+btn(officer?'임원실':'임원 입장','D.close();modes()','text gmOffice'))};
window.gmAsk=()=>{const pick=[['성경을 읽고 싶어요',"go('read','book')"],['찬송가를 찾고 싶어요',"go('worship','song')"],['다음 모임이 언제예요?',go1.meet],['기도를 부탁하고 싶어요',"go('share','기도')"]];pop('무엇을 도와드릴까요?','<div class="gmHelp"><img src="'+A.lydia+'" alt="루디아"><p>찾으시는 것을 눌러 주세요.</p></div><div class="gmList">'+pick.map(([t,f])=>row('',t,'','D.close();'+f)).join('')+row('','다른 것을 물어볼게요','','D.close();openLydia()')+'</div>')};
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
