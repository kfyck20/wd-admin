/* 부모님 집의 문. 테스트실에서는 늘 열려 있다. 실제 마이온(/new/)에서는 로그인한 분, 대표님이 보내신 주소를 누른 휴대폰, 이미 받은 휴대폰만 들어온다.
   이 집에만 쓰는 문이라 다른 집은 여전히 로그인해야 열린다. 할머니 집(?who=grand)도 로그인해야 열린다. */
(()=>{'use strict';if(!location.pathname.startsWith('/new/'))return;const q=new URLSearchParams(location.search),h=q.get('house'),house=/^[a-z0-9]{1,12}$/.test(h||'')?h:'one';let ok=0;
try{ok=!!sessionStorage.getItem('myon125.session')}catch{}
if(!ok&&q.get('who')!=='grand'){ok=/^#gift\/./.test(location.hash)||navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;if(!ok)try{ok=JSON.parse(localStorage.getItem('WD:MYON:TEST30:myon-test50-parents-gift-'+house)||'{}').role==='in'}catch{}}
if(!ok){document.documentElement.style.display='none';(top===self?location:top.location).replace('/')}})();
