(()=>{
const who=document.currentScript.dataset.person,j=who==='mill',m=who==='mina',name=j?'조이':m?'한나':'에스더',person=j?'종훈':m?'민아':'민주',D=document,$=s=>D.querySelector(s),body=D.body;
body.dataset.guide32=who;
const rows=(j?[
['village','홈','집과 일터 중 하나를 골라요.','처음 안내'],
['shared-door','현관','집으로 들어가 오늘의 안부를 확인해요.','나의 집'],
['shared-0','거실','집에서 잠깐 쉬어 가요.','나의 집'],
['shared-1','식탁','둘이 함께 쓸 생활 기록을 둘러봐요.','나의 집'],
['rates','단가 비교','배민과 쿠팡 단가를 눌러 기록해요. 실시간 시세는 아니에요.','단가·정산'],
['paste','복사한 글 붙이기','앱에서 복사한 내용을 붙여 보세요.','조이와 AI'],
['ask','ChatGPT에 물어보기','질문을 고르고 복사한 뒤 ChatGPT에 붙여넣어요.','조이와 AI'],
['shared-home','집 안','방을 골라 들어가요.','나의 집'],['mailbox','우편함','도착한 편지를 확인해요.','나의 집'],['shared-2','침실','오늘 하루를 마무리해요.','나의 집'],['shared-3','기도실','말씀을 읽고 기도해요.','나의 집'],
['inside','나의 일터','배달 일과를 한눈에 봐요.','일터'],['start','출근 준비','출발 전에 확인해요.','일터'],['report','오늘의 성적표','일한 결과를 돌아봐요.','단가·정산'],['day','배달 기록','하루 수입과 건수를 확인해요.','단가·정산'],['room-2','퇴근','오늘 일을 정리해요.','일터'],['safety','안전 점검','출발 전에 살펴봐요.','일터'],['listen','컬투쇼 듣기','SBS에서 들어요.','일터']
]:[
['village','홈','우리 집과 시계탑이 있는 마을이에요.','처음 안내'],
['door','현관','문을 열고 내 공간을 만나세요.','우리 집'],
['mail','우편함','엄마가 남긴 편지를 확인해요.','가족·편지'],
['talk','가족 TALK','대화 연습은 이 브라우저에만 남아요.','가족·편지'],
['clock','시계탑',m?'서울 시간을 확인해요.':'코틀랜드와 서울 시간을 비교해요.','시간·기록'],
['terrace','테라스','가족의 집을 바라보며 쉬어 가요.','우리 집'],
['prayer','은혜의 기도실','말씀을 읽고 기도를 기록해요.','시간·기록'],
['inside','집 안','내 방을 골라요.','우리 집'],['room-0','거실','가족과의 시간을 돌아봐요.','우리 집'],['dining','식탁','식탁에 둘러앉아 안부를 나눠요.','가족·편지'],['room-1','서재','생각과 자료를 모아 둬요.','시간·기록'],['room-2','침실','편안하게 하루를 마쳐요.','우리 집'],['room-3','나의 기록','내 이야기를 모아 봐요.','시간·기록'],
...(m&&$('[data-page=growth]')?[['growth','성장 기록','내가 해낸 일들을 돌아봐요.','시간·기록']]:[])
]);
const dock=D.createElement('nav'),box=D.createElement('dialog'),head=$('body>header'),face=$('.figure32').src;
head.insertAdjacentHTML('beforeend','<button class="top32" style="margin-left:auto">'+name+' 도움</button><button class="top32" aria-label="전체 메뉴">☰</button>');
dock.className='dock32';dock.ariaLabel='바로가기';box.className='guide32';box.setAttribute('aria-labelledby','title32');body.append(dock,box);
const links=j?['shared-door','rates','village','inside','paste']:['mail','room-1','village','clock','terrace'];
const pictures={lamp:'<path d="M23 2C23 10 10 14 17 23Q24 31 31 22C35 15 28 12 23 2" fill="#e8a235"/><path d="M24 12c-3 6-7 9 0 13 6-3 3-7 0-13" fill="#fff2ae"/><path d="M5 27h38Q40 42 24 40T5 27m12 14h14" fill="#c4944d" stroke="#986934" stroke-width="2"/>',
book:'<path fill="#755038" d="M4 11Q13 6 24 12 35 6 44 11l3 28Q36 35 24 41 12 35 1 39Z"/><path fill="#e9c992" d="M5 10Q14 5 24 11 34 5 43 10l2 26q-11-4-21 2Q14 32 3 36Z"/><path fill="#fff2cf" d="M7 8q9-3 17 3v26Q15 31 5 33zm34 0q-9-3-17 3v26q9-6 19-4z"/><path d="M24 12v25" stroke="#c39f68" stroke-width="2"/><path d="M32 7v32l3-4 3 3-1-31" fill="#aa4739"/>',
cal:'<rect x="4" y="9" width="40" height="34" rx="5" fill="#a9834c"/><path d="M7 13h35v27H3Z" fill="#f5e8c7"/><path d="M5 19 7 9q1-3 5-3h26q4 0 4 4v9Z" fill="#385571"/><path d="M14 4v8m10-8v8M34 4v8" stroke="#d6b477" stroke-width="4"/><path d="M12 26h22m-23 6h15" stroke="#d2ba8b" stroke-width="2"/>',
chat:'<path d="M23 6C-1 6-4 32 14 37l-3 7 12-5C51 40 52 6 23 6" fill="#49765c"/><path d="M14 23h.1m9 0h.1m9 0h.1" stroke="#fff2cc" stroke-width="5"/>',
paper:'<rect x="5" y="5" width="31" height="39" rx="4" fill="#526d50"/><rect x="10" y="5" width="28" height="38" rx="2" fill="#f9e8c6"/><path d="M15 14h17M15 20h17M15 26h13" stroke="#d3b889" stroke-width="2"/><path d="M25 37 42 12" stroke="#c57232" stroke-width="5"/><path d="m23 36-1 6 5-3" fill="#65412d"/>',
people:'<circle cx="33" cy="15" r="8" fill="#bc8d65"/><path fill="#9a8062" d="M20 40V30a13 10 0 0126 0v10Z"/><circle cx="16" cy="14" r="10" fill="#8792b0"/><path d="M1 41V31a15 12 0 0130 0v10Z" fill="#596787"/>',
music:'<path d="M14 35V12L38 5v24M14 19l24-7" stroke="#425775" stroke-width="5" fill="none"/><g fill="#425775"><ellipse cx="9" cy="35" rx="8" ry="6"/><ellipse cx="33" cy="29" rx="8" ry="6"/></g>',
heart:'<path d="M24 42 6 24C-7 8 14-2 24 13 34-2 55 8 42 24Z" fill="#be6957"/><path d="M8 17q1-7 8-6" stroke="#ffe4b3" stroke-width="2" fill="none"/>',
prayer:'<path d="M23 6c-2-3-5-1-5 2l-2 12-7 8-4 4 8 9 10-9z" fill="#e9c89a" stroke="#b98f66" stroke-width="1.3"/><path d="M25 6c2-3 5-1 5 2l2 12 7 8 4 4-8 9-10-9z" fill="#f6dfbc" stroke="#b98f66" stroke-width="1.3"/><path d="m5 32 9 9-4 4-9-9zm38 0-9 9 4 4 9-9z" fill="#5c7d6b"/><path d="M24 9v22" stroke="#a67e58" stroke-width="1.3"/>',
sprout:'<path d="M24 42V22" stroke="#4f7a5a" stroke-width="3.2"/><path d="M24 25C13 25 8 17 9 9c8 0 15 6 15 16Z" fill="#6d9b71"/><path d="M24 22c11 0 16-7 15-14-8 0-15 5-15 14Z" fill="#92bc87"/><path d="M13 42h22" stroke="#b59461" stroke-width="3"/>',
gift:'<rect x="6" y="13" width="36" height="26" rx="5" fill="#f5e7c9" stroke="#c7a974" stroke-width="1.6"/><path d="M7 15l17 13 17-13" fill="none" stroke="#c7a974" stroke-width="2"/><path d="M24 31c-3-4-7-2-7 1 0 4 7 7 7 7s7-3 7-7c0-3-4-5-7-1Z" fill="#c76959"/>',
bell:'<path d="M15 18c0-8 4-12 9-12s9 4 9 12v10l6 7H9l6-7z" fill="#d9b26f" stroke="#b08645" stroke-width="1.4"/><path d="M18 18c0-5 2-8 5-9" stroke="#faecc7" stroke-width="2.2" fill="none"/><path d="M20 37h8a4 4 0 0 1-8 0" fill="#a27b40"/><path d="M24 3v3" stroke="#a27b40" stroke-width="3"/><circle cx="37" cy="9" r="4.5" fill="#b85b4c" stroke="#fffaf0" stroke-width="1.5"/>',
key:'<circle cx="17" cy="24" r="9" fill="#d9b26f" stroke="#a88142" stroke-width="1.6"/><circle cx="17" cy="24" r="3.5" fill="#fffaf0"/><path d="M26 24h16m-5 0v6m5-6v5" stroke="#a88142" stroke-width="3.6" fill="none"/>',
ledger:'<rect x="8" y="6" width="32" height="36" rx="4" fill="#6c7d91"/><rect x="13" y="6" width="25" height="36" rx="2" fill="#f7ecd4"/><path d="M18 15h14M18 22h14M18 29h10" stroke="#9e8e74" stroke-width="2.2"/><path d="M7 13h5M7 22h5M7 31h5" stroke="#d4aa62" stroke-width="3"/>',
coin:'<circle cx="24" cy="24" r="18" fill="#e5c16c" stroke="#b58d3c" stroke-width="1.8"/><circle cx="24" cy="24" r="13" fill="none" stroke="#fff2c2" stroke-width="1.5"/><path d="M17 19l3.5 11 3.5-8 3.5 8 3.5-11M16 24h16" fill="none" stroke="#7d5c20" stroke-width="2.3"/>',
};function pic(n){return '<svg class="pic" viewBox="0 0 48 48" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+pictures[n]+'</svg>'}
Object.assign(pictures,{
house:'<path fill="#f7e6bd" d="M8 21h32v22H8z"/><path fill="#bd6450" d="M2 22L24 3l22 19-4 4L24 11 6 26Z"/><path fill="#80523c" d="M19 43V31a5 5 0 0110 0v12Z"/><circle cx="24" cy="20" r="3" fill="#e9ad47"/><path stroke="#70968d" stroke-width="5" d="M13 29v5m22-5v5"/>',
letter:'<rect x="3" y="9" width="42" height="31" rx="5" fill="#f6deb1" stroke="#bc8744" stroke-width="2"/><path d="M4 12l20 16 20-16M4 38l14-15m26 15L30 23" fill="none" stroke="#b88248" stroke-width="2"/><circle cx="24" cy="26" r="5" fill="#c76358"/>',
clock:'<circle cx="24" cy="24" r="21" fill="#bc8b4d"/><circle cx="24" cy="24" r="17" fill="#fff3d6"/><path d="M24 12v13l9 5" fill="none" stroke="#345854" stroke-width="3.5"/><circle cx="24" cy="24" r="2.7" fill="#bb6249"/>',
work:'<rect x="16" y="5" width="16" height="13" rx="4" fill="none" stroke="#654830" stroke-width="4"/><rect x="3" y="13" width="42" height="29" rx="5" fill="#956047"/><path fill="#dca067" d="M3 16q0-4 4-4h34q4 0 4 4v9Q24 32 3 25Z"/><rect x="20" y="24" width="8" height="9" rx="2" fill="#ffe399"/>'
});
const glyph={village:'house',door:'key','shared-door':'key',mail:'letter',mailbox:'letter',talk:'chat',clock:'clock',terrace:'sprout',prayer:'prayer',inside:j?'work':'house','room-0':'people',dining:'heart','room-1':'book','room-2':j?'clock':'lamp','room-3':'paper',growth:'sprout','shared-home':'house','shared-0':'people','shared-1':'heart','shared-2':'lamp','shared-3':'prayer',rates:'coin',paste:'paper',ask:'chat',start:'key',report:'ledger',day:'cal',safety:'bell',listen:'music','guide-world':'gift'};
const art=k=>pic(glyph[k]||'book');
const item=k=>btn(k,art(k)+'<span>'+label(k)+'</span>');
const sections=j?[['나의 집','shared-door','shared-home','shared-0','shared-1','shared-2','shared-3','mailbox','guide-world'],['일터와 정산','inside','start','rates','day','report','safety','room-2','listen'],['조이와 AI','paste','ask']]:[['우리 집','door','inside','room-0','dining','room-1','room-2','terrace','prayer'],['가족과 시간','mail','talk','clock','guide-world'],['나의 기록','room-3',...(m?['growth']:[])]];
const here=()=>({ 'shared-0':'shared-door','shared-1':'shared-door','shared-2':'shared-door','shared-home':'shared-door',mailbox:'shared-door',start:'inside',report:'inside',safety:'inside','room-2':j?'inside':'room-1','room-3':'room-1',growth:'room-1'})[route()]||route();
function full(){
return '<button class="house33" data-do="'+(j?'shared-door':'door')+'"><img alt="" src="'+$('.porch32').src+'"><span>'+person+'의 집<small>현관으로 들어가기</small></span><b>›</b></button><div class="menu32 quick33">'+btn('village','홈')+btn('welcome','표지로')+btn('font',body.classList.contains('large32')?'Aa 기본 글씨':'Aa 큰 글씨')+btn('help','사용법')+'</div>'+sections.map(([title,...ids])=>'<h3>'+title+'</h3><div class="menu32">'+ids.map(item).join('')+'</div>').join('')
}
const label=k=>k==="guide-world"?name+" 소개":rows.find(r=>r[0]===k)?.[1]||'홈',route=()=>location.hash.slice(1)||'welcome';
const btn=(k,t)=>'<button type="button" data-do="'+k+'">'+t+'</button>';
dock.innerHTML=links.map((k,i)=>btn(k,'<span class="mark33">'+art(k)+'</span><span>'+(j?['집','단가','홈','일터','복붙'][i]:label(k))+'</span>')).join('');
let step=-1,cat=0,hidden=false;
const groups=[...new Set(rows.map(r=>r[3]))],buddy=$('#joy-float,.trio-mascot');
function render(menu=false){
 const cur=route(),tour=step>=0&&!menu;
 box.classList.toggle('full33',menu);
 box.style.setProperty('--scene33','url("'+$('.scene31').src+'")');
 box.innerHTML='<div class="bar32"><strong id="title32">'+(menu?'전체 메뉴':name+' 도우미')+'</strong>'+btn('close','×')+'</div><div class="inner32">'+(menu?full():'<div class="hi32"><img src="'+face+'" alt=""><div><strong>'+person+'님, '+name+'예요.</strong><br>'+label(cur)+'에서 어디로 갈까요?</div></div>'+(tour?'<h3>처음 안내 · '+(step+1)+' / 6</h3><div id="list32"></div><div class="cats32">'+(step?btn('prev','이전'):'')+btn('next',step===5?'안내 마치기':'다음 단계 ›')+btn('stop','그만 보기')+'</div>':'<button class="primary32" data-do="tour">'+name+'와 함께 둘러보기 · 6단계　›</button><input type="search" placeholder="'+(j?'단가, 복붙, 컬투쇼':'편지, 기도, 테라스')+'" aria-label="메뉴 찾기"><div class="cats32">'+groups.map((g,i)=>btn('cat'+i,g)).join('')+'</div><div id="list32"></div>'))+'</div><div class="end32">'+btn(menu?'help':'menu',menu?name+' 도움':'전체 메뉴')+btn('font',body.classList.contains('large32')?'보통 글씨':'큰 글씨')+btn('hide',hidden?'다시 보이기':'잠시 숨기기')+'</div>';
 if(menu){box.querySelector('.end32').remove();for(const b of box.querySelectorAll('[data-do]'))if(b.dataset.do===cur)b.setAttribute('aria-current','page')}
 box.querySelector('[data-do=close]').ariaLabel='닫기';
 if(!menu){
 const list=()=>{const q=(box.querySelector('input')?.value||'').replace(/\s/g,'').toLowerCase().replace('복붙','붙이').replace('챗지피티','chatgpt').replace('톡','talk');
 const match=tour?[rows[step+1]]:rows.filter((r,i)=>q?r.join('').replace(/\s/g,'').toLowerCase().includes(q):cat?r[3]===groups[cat]:i>=1&&i<=6&&r[0]!==cur);
 $('#list32').innerHTML=match.map(r=>'<div class="item32"><div><strong>'+r[1]+'</strong><small>'+r[2]+'</small></div>'+btn(r[0],'데려다주기 ›')+'</div>').join('')||'<p>다른 단어로 찾거나 전체 메뉴를 열어 보세요.</p>';
 box.querySelectorAll('[data-do^=cat]').forEach((b,i)=>b.setAttribute('aria-pressed',!q&&cat===i))};
 if(!tour)box.querySelector('input').oninput=list;list()
 }
 if(!box.open)box.showModal();box.scrollTop=0
}
function act(k){
 if(k==='close')return box.close();
 if(['menu','help'].includes(k))return render(k==='menu');
 if(k.startsWith('cat')){cat=+k.slice(3);return render()}
 if(k==='font'){body.classList.toggle('large32');return render($('#title32').textContent==='전체 메뉴')}
 if(k==='hide'){hidden=!hidden;body.classList.toggle('hide32',hidden);return box.close()}
 if(['prev','next','tour','stop'].includes(k)){step=k==='tour'?0:k==='prev'?step-1:k==='stop'||step===5?-1:step+1;return render()}
 if(step>=0&&rows[step+1][0]===k)step=step===5?-1:step+1;
 box.close();
 if(k==='rates'||k==='paste'||k==='ask'||k==='talk'){
 const dialog=$(k==='talk'?'.trio-room':'#radar31');
 if(dialog){for(const b of dock.children)b.setAttribute('aria-current',b.dataset.do===k?'page':'false');dialog.addEventListener('close',sync,{once:true})}
 }
 if(k==='talk')return $('[data-trio]')?.click();
 if(k==='listen')return $('a.listen31,.listen31 a')?.click();
 if(k==='day')return location.href='./delivery.html#day';
 if(['paste','ask','rates'].includes(k))return $('[data-open31="'+k+'"]').click();
 location.hash=k
}
for(const el of [box,dock])el.onclick=e=>{const b=e.target.closest('[data-do]');if(b)act(b.dataset.do)};
head.querySelector('.top32').onclick=()=>render();head.lastElementChild.onclick=()=>render(true);
for(const b of D.querySelectorAll('#joy-float,[data-joy-trigger],.trio-mascot')){b.onclick=e=>{e.preventDefault();render()};b.ariaLabel=name+' 도우미'}
if($('.trio-tag'))$('.trio-tag').textContent=name;
function sync(){box.close();for(const b of dock.children)b.setAttribute('aria-current',b.dataset.do===here()?'page':'false')}
addEventListener('hashchange',sync);sync()
})();
if(document.body.dataset.guide32==='mill'){
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const apps=[['배민커넥트','com.woowahan.bros','1551766749'],['쿠팡이츠','com.coupang.mobile.eats.courier','1478213978'],['배달판','com.baedalpan.www.twa','6772001937']];
 const links='<section class="riders32"><strong>배달 앱</strong><div>'+apps.map(([name,pkg,id])=>'<a target="_blank" rel="noopener noreferrer" href="'+(ios?'https://apps.apple.com/kr/app/id'+id:'https://play.google.com/store/apps/details?id='+pkg)+'">'+name+' ↗</a>').join('')+'</div><small>정차 후 '+(ios?'App Store':'Google Play')+'에서 열어 주세요. 기록은 자동으로 가져오지 않아요.</small></section>';
 document.querySelector('.quick31').insertAdjacentHTML('afterend',links);
 document.querySelector('[data-page="inside"] .hero').insertAdjacentHTML('beforebegin',links);
}
