(()=>{
const mina='../13/mina47/test73.html?from=village&v=67&room=',mj='./minju/test73.html?v=67#',jh='./mill/delivery.html?v=73#';
const homes={
myhome:['나의 집','#1d584a',['현관으로 들어가기','#door'],['서재','나의 오늘','#study/today'],['현관','우편함','#door/mail'],['테라스','가족 앨범','#terrace']],
minju:['민주의 집','#705477',['집 안 둘러보기',mj+'inside'],['서재','오늘의 책상',mj+'room-1'],['침실','하루 마무리',mj+'room-2'],['테라스','앨범 보기',mj+'terrace']],
mina:['민아의 집','#934c64',['집 안 둘러보기',mina+'inside'],['미래의 나','독립비 계산',mina+'money'],['꿈 정원','AI 연습',mina+'studio54'],['서재','공부하기',mina+'study']],
mill:['종훈의 아지트','#405575',['아지트 둘러보기','./mill/test73.html?v=67#inside'],['운행 기록','오늘의 배달',jh+'day'],['작전실','주간 실적',jh+'week'],['차고','오토바이 관리',jh+'bike']]};
const box=document.createElement('dialog');box.id='family67';box.setAttribute('aria-labelledby','title67');document.body.append(box);
const css=document.createElement('style');css.textContent=`
#family67{box-sizing:border-box;width:min(390px,93vw);max-height:90dvh;padding:22px;border:none;border-radius:24px;background:#fffcf7;color:#223832;box-shadow:0 25px 80px #08202d50;margin:auto}
#family67::backdrop{background:#132c3659;backdrop-filter:blur(4px)}
#family67 h2{font:700 23px system-ui;color:var(--accent);margin:3px 0 18px}
#family67 button{float:right;padding:8px 12px;background:#eeeae3;border:0;border-radius:15px;color:#314644;cursor:pointer}
#family67 a{display:flex;align-items:center;gap:12px;color:#283f40;text-decoration:none;padding:16px 12px;border-bottom:1px solid #e9e5df;font:600 16px system-ui}
#family67 a:first-of-type{background:var(--accent);border-radius:14px;color:white;padding:15px}
#family67 a:hover{background:#efede7;color:#253741}
#family67 a:after{content:'›';margin-left:auto}
#family67 span{min-width:76px;font:14px system-ui;color:var(--accent)}
#family67 small{display:block;margin-top:15px;color:#636962;font-size:12px}
`;document.head.append(css);
for(const [id,[title,color,front,...rooms]] of Object.entries(homes)){
const pin=document.querySelector('[data-bldg="'+id+'"]');pin.setAttribute('aria-haspopup','dialog');
pin.onclick=()=>{box.style.setProperty('--accent',color);box.innerHTML='<button type="button">닫기</button><h2 id="title67">'+title+'</h2><a href="'+front[1]+'">'+front[0]+'</a>'+rooms.map(([room,what,url])=>'<a href="'+url+'"><span>'+room+'</span>'+what+'</a>').join('')+'<small>비공개 체험용입니다. 가상 자료만 입력해 주세요.</small>';box.showModal()}
}
box.onclick=e=>{if(e.target.closest('button,a'))box.close()};
addEventListener('pageshow',()=>{try{window.MYON30Session.setItem('village62','73')}catch{}});
})();
