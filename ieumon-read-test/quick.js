/* 어느 방에서나 누르는 바로가기(대표님 "각자 본래의 로고로 만들어져서 어 메일 봐야지 어 문자열어야지 바로 바로 알아차리게", 2026-12-31).
   로고는 각 회사가 공개한 모양과 색 그대로(구글 fonts.gstatic.com, U+ webfax.uplus.co.kr, 카카오톡과 네이버는 simple-icons, 나머지는 본진 업무 링크의 그림)이고 img/q에 둔다.
   여기에는 주소만 둔다. 계정, 비밀번호, 고객 정보는 적지 않는다. 그리는 곳은 side.js */
(()=>{
const a=(k,n,h,t,c='')=>`<a class="q-${k}${c}" href="${h}"${/^https/.test(h)?' target="_blank" rel="noopener noreferrer"':''} title="${t}" aria-label="${t}"><img src="img/q/${k}" width="30" height="30" alt="" decoding="async"><span>${n}</span></a>`.replace(`class="q-${k}`,`class="q-${k.split('.')[0]}`);
/* 줄에 늘 보이는 것 */
const DAY=[['kakaotalk.svg','카톡','kakaotalk://','카카오톡 열기'],['gmsg.svg','문자','https://messages.google.com/web/','Google 메시지 열기'],['uplus.webp','웹팩스','https://webfax.uplus.co.kr/','LG U+ 웹팩스 열기'],['gmail.svg','Gmail','https://mail.google.com/','Gmail 이메일 열기'],['gcal.svg','캘린더','https://calendar.google.com/','구글 캘린더 열기'],['drive.svg','Drive','https://drive.google.com/','구글 드라이브 열기'],['google.svg','구글','https://www.google.com/','구글 열기'],['naver.svg','네이버','https://www.naver.com/','네이버 열기'],['silson.webp','실손24','https://www.silson24.or.kr/claim/web/main','실손24 공식 홈페이지 열기']];
/* "더 보기"를 누르면 이름과 함께 나오는 것: 본진 업무 링크와 같은 주소 */
const MORE=[['phonelink.webp','휴대폰과 연결','ms-phone://','Windows 휴대폰과 연결 열기',' ie39-pc'],['kakaoch.webp','카카오채널','https://business.kakao.com/space/938799/dashboard','카카오채널 열기'],['nblog.webp','네이버 블로그','https://blog.naver.com/wdwave','네이버 블로그 열기'],['insta.webp','인스타그램','https://www.instagram.com/wdwave_official','인스타그램 열기'],['youtube.webp','유튜브','https://www.youtube.com/@%EC%82%AC%EB%9D%BC%EC%9D%98%EC%9E%91%EC%97%85%EC%8B%A4','유튜브 열기'],['inshome.webp','보험 홈페이지','https://insurance.wdwave.kr/','보험 홈페이지 열기'],['brand.webp','브랜딩 홈페이지','https://wdwave.kr/#home','브랜딩 홈페이지 열기'],['github.webp','GitHub','https://github.com/','GitHub 열기'],['supabase.webp','Supabase','https://supabase.com/dashboard/','Supabase 열기'],['kakaotalk.svg','카톡 설치 안내','https://www.kakaocorp.com/page/service/service/KakaoTalk','카카오톡 PC 설치 안내 열기',' ie39-pc']];
window.IEQUICK=DAY.map(x=>a(...x)).join('')+`<details class="ie7-mo"><summary aria-label="바로가기 더 보기"><i aria-hidden="true">•••</i><span>더 보기</span></summary><div>${MORE.map(x=>a(...x)).join('')}</div></details>`;
document.addEventListener('click',e=>{for(const d of document.querySelectorAll('.ie7-mo[open]'))if(!d.contains(e.target)||e.target.closest('.ie7-mo>div>a'))d.open=false;
 /* 카톡은 이 컴퓨터에 깔린 프로그램을 부른다. 화면이 그대로면 안 열린 것일 수 있어 안내한다 */
 if(e.target.closest('a.q-kakaotalk[href^="kakaotalk:"]')){let left=!document.hasFocus();const f=()=>{left=true};addEventListener('blur',f,{once:true});setTimeout(()=>{removeEventListener('blur',f);if(!left&&!document.hidden)window.IENOTE?.('카톡이 안 열렸으면 "더 보기"의 카톡 설치 안내를 눌러 주세요.')},3000)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of document.querySelectorAll('.ie7-mo[open]'))d.open=false});
})();
