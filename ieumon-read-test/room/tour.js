/* 둘러보기: 테스트실 첫 화면에서 온 경우(?see=이름)에만 연습 화면의 그 자리를 바로 연다. design-test.html에서만 부른다.
   보장이 비어 보이지 않게 가상 고객 별하의 연습 보험에 가상 보장내역을 붙인다. 모두 지어낸 값이고 저장하지 않는다 */
(()=>{'use strict';
const SEE={home:'home',cust:'room:cust',one:'cust:b:보험',need:'nd:b',age:'ag:b',talk:'yg:b',prem:'ygi:b',tell:'nf:b',later:'oy:b',sil:'hcalc:b',claim:'eng:claim.@all',ins:'room:ins',lib:'room:lib',class:'tco:',news:'mno:',tel:'tel:',diary:'eng:diary',card:'eng:card',boss:'room:boss',pay:'eng:pay',book:'eng:maker',car:'eng:auto',prop:'eng:proposal',note:'cust:b:기본',anal:'eng:anal'},id=new URLSearchParams(location.search).get('see');
if(!Object.hasOwn(SEE,id))return;
const c=(insurer,product,start,fee,pay,end,coverage)=>({insurer,product,start,fee,pay,period:start+' ~ '+end,coverage}),d=new Date(Date.now()-5*864e5),day=d.toISOString().slice(0,10),L=[
 c('삼성화재','실손의료보험','2019-05-10',21000,'전기납','2085-05-10','[실손의료비]\n1. 질병입원의료비 · 5,000만원 (2쪽)\n2. 질병통원의료비 · 20만원 (2쪽)'),
 c('메리츠화재','종합건강보험','2015-06-01',82000,'20년납','2065-06-01','[진단]\n1. 암진단비 · 3,000만원 (3쪽)\n2. 뇌졸중진단비 · 1,000만원 (3쪽)\n3. 급성심근경색증진단비 · 1,000만원 (3쪽)\n[수술]\n4. 질병수술비 · 50만원 (4쪽)\n[입원]\n5. 질병입원일당 · 3만원 (4쪽)\n[장해]\n6. 상해후유장해 · 1억원 (4쪽)'),
 c('KB손해보험','운전자보험','2022-03-14',25000,'20년납','2065-03-14','[운전]\n1. 교통사고처리지원금 · 2억원 (2쪽)\n2. 변호사선임비용 · 5,000만원 (2쪽)')];
window.IETOUR=[{digest:'tour',issued:day,created_at:day+'T01:00:00Z',snapshot:{issued:day,total:128000,contracts:L}}];
const press=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;document.body.append(b);b.click();b.remove()},dt=document.getElementById('dt');
if(dt){const a=document.createElement('a');a.href='../ieumon-test/';a.textContent='‹ 둘러보기';a.className='dt-back';dt.prepend(a);const s=document.createElement('style');s.textContent=(id==='home'?'':'#oday,#odhi{display:none!important}')+'#dt .dt-back{display:inline-flex;align-items:center;min-height:32px;padding:0 12px;border-radius:999px;background:linear-gradient(100deg,#34206f,#7b3191);color:#fff;font-weight:700;text-decoration:none;white-space:nowrap}#dt button{display:none}#dt b{padding-right:8px}body:has(#sheet:not([hidden])) #dt{display:none}@media(max-width:560px){#dt{padding:3px}#dt b{display:none}}';document.head.append(s)}
addEventListener('load',()=>setTimeout(()=>{if(document.querySelector('#app .ie38-login'))press('enter');if(id!=='home')setTimeout(()=>{document.querySelector('#oday button')?.click();press(SEE[id])},600)},200));
})();
