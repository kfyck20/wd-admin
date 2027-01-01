/* 온이 그림 안내 "드라이브·수파베이스 사용법"을 여는 창. 대표님 화면에서만 열린다(설계사 화면과 로그인 전에는 없음).
   내용은 data-guide.html에서 고친다. 저장소가 공개라 고객정보, 접속 키, 프로젝트 주소는 적지 않는다 */
(()=>{let w=null,back=null;
const mine=()=>window.IEMYON?.mine?.()===true,
 close=()=>{if(w?.open)w.close()},
 open=n=>{if(!mine())return false;n=+n||1;back=document.activeElement;
  if(!w){w=document.createElement('dialog');w.id='dgw';w.setAttribute('aria-labelledby','dgt');document.body.append(w);
   w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-dg]'))close()});
   w.addEventListener('close',()=>{w.innerHTML='';if(back?.isConnected)back.focus({preventScroll:true});back=null})}
  w.innerHTML=`<header><h2 id="dgt">드라이브·수파베이스 사용법</h2><button type="button" data-dg>닫기</button></header><iframe title="온이 그림 안내 여덟 장" src="data-guide.html?v=1#${n}"></iframe>`;
  if(!w.open)w.showModal();return true};
/* 온이에게 묻기: 물으신 것에 맞는 장부터 연다. 적어 두거나 보내 달라는 말씀은 원래 길로 보낸다 */
const hear=q=>{const t=String(q||'').replace(/\s/g,'');
 if(/적어|메모|기록해|할일|일정|예약|보내|고객님|올려|등록해|저장해/.test(t))return false;
 if(!/수파베이스|슈파베이스|supabase/i.test(t)&&!(/드라이브/.test(t)&&/사용법|쓰는법|사용설명|차이|무료|유료|요금|용량|저장공간|남은공간/.test(t)))return false;
 return open(/용량|공간/.test(t)?6:/무료|유료|요금|백업|얼마/.test(t)?5:/빠르게|빨리|한꺼번에|여러개|많이/.test(t)?7:/노아/.test(t)?8:/지우|지워|삭제/.test(t)?4:/찾/.test(t)?2:1)};
window.IEDG=Object.freeze({open,close,mine});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-a="dgo"]');if(b){e.preventDefault();e.stopPropagation();open(1)}},true);
addEventListener('ielink-out',close);setInterval(()=>{if(w?.open&&!mine())close()},5000);
if(typeof HUB!=='undefined'&&HUB.say){const old=HUB.say;HUB.say=q=>hear(q)||old(q)}
})();
