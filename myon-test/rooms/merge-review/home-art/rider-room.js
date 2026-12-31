// 배달 일터의 새 모습. 기록과 계산은 원래 화면 그대로이고, 이 파일을 빼면 원래 모습이 된다
(()=>{'use strict';const $=id=>document.getElementById(id),main=document.querySelector('main'),nav=main?.querySelector('nav'),P=window.MyonPage;if(!nav||!$('home')||!P)return;const B=P.base,e=P.night()?'-eve':'',g=(x,y,z)=>[new URL('../mill/live/garage'+e+'.webp',B).href,x,y,z],r=(x,y,z)=>[new URL('../mill/live/room'+e+'.webp',B).href,x,y,z];
{const l=document.createElement('link');l.rel='stylesheet';l.href=B+'rider-room.css?v=page2-261231';l.onload=()=>show();document.head.append(l)}
document.body.dataset.house='shared';function show(){const b=nav.querySelector('[aria-current=true]');if(b)nav.scrollLeft=b.offsetLeft-nav.offsetLeft-(nav.clientWidth-b.offsetWidth)/2}
const R={day:['운행 기록','오늘 달린 만큼 적어 두세요.',g(47,60,1.05)],tier:['쿠팡 등급','목표까지 얼마나 남았는지 봅니다.',g(82,42,1.7)],week:['주간','한 주를 하루씩 살펴봅니다.',r(24,60,1.15)],month:['월별 정리','한 달 수입과 지출이 모입니다.',g(100,66,1.6)],bike:['정비 수첩','고친 곳과 비용을 적어 둡니다.',g(8,40,1.5)]};
const page=P({before:main,home:()=>$('home').click()});let t=0;
const dress=()=>{t=0;const k=nav.querySelector('[aria-current=true]')?.dataset.tab||'day';document.body.dataset.tab=k;show();page.draw({key:k,title:R[k][0],line:R[k][1],art:R[k][2],next:['',()=>{}],tiles:[],ways:[]})};
new MutationObserver(()=>{if(!t)t=requestAnimationFrame(dress)}).observe($('body'),{childList:true});dress()})();
