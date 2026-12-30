/* 본진에서 넘겨받은 돌아갈 주소를 이음온 전체로 그대로 넘기고, 본진으로 단추에도 쓴다. 같은 사이트의 본진 첫 화면 주소만 받는다 */
(()=>{'use strict';
const full=document.getElementById('full'),home=document.getElementById('home'),target=new URL('../ieumon-read-test/',location.href),q=new URLSearchParams(location.search);
for(const key of ['home','wdhqReturn']){const value=q.get(key);if(!value)continue;try{const u=new URL(value,location.origin);if(u.origin===location.origin&&['/','/index.html','/wd-hq-test.html'].includes(u.pathname)&&!u.username&&!u.password){u.search='';u.hash='';home.href=u.href;if(u.pathname!=='/wd-hq-test.html')target.searchParams.set(key,u.href)}}catch{}}
if(q.get('from')==='wdhq-test-workroom')target.searchParams.set('from','wdhq-test-workroom');
full.href=target.href;
})();
