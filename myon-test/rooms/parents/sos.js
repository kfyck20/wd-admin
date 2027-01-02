/* 급할 때: 거실에서 한 번 누르면 119와 가족 전화, 구급대원께 보여 드릴 카드가 나온다.
   카드에 적은 것은 이 기기에만 남고, 보내는 주소에도 담지 않는다. 아픈 데를 알아맞히거나 치료를 권하지 않는다 */
window.ParentsSOS=(()=>{'use strict';const H=window.ParentsHouse,V=window.ParentsSelf;
const WHO={f:'아버지',m:'어머니'},keys=()=>Object.keys(WHO).filter(k=>!H.d.of||H.d.of===WHO[k]);
const F=[['n','성함',20,'예: 홍길동'],['y','태어나신 해',10,'예: 1950년'],['ill','앓으시는 병',160,'예: 고혈압'],['no','쓰면 안 되는 약이나 음식 (알레르기)',120,'예: 페니실린'],['med','드시는 약 (달력에 적은 약은 저절로 나와요)',200,'예: 혈압약 아침 한 알'],['hos','다니시는 병원',120,'예: 마을내과']];
const card=k=>{const c=H.d.card[k]||{},of=WHO[k],T=H.today(),uniq=L=>[...new Set(L.filter(Boolean))].join(', ');return {...Object.fromEntries(F.map(([x])=>[x,typeof c[x]==='string'?c[x]:''])),med:uniq([c.med,...H.d.meds.filter(m=>m.of===of&&(!m.until||m.until>=T)).map(m=>m.name)]),hos:uniq([c.hos,...H.d.clinic.filter(r=>r.of===of).map(r=>r.place)])}};
const filled=k=>F.some(([x])=>card(k)[x]);
function mount({VIEW,el,btn,esc,page,go,say,ico,note,phone}){
 const call=(n,who)=>{if(H.demo)return say('예시 화면이라 전화는 걸리지 않아요.');location.href='tel:'+String(n).replace(/[^0-9+]/g,'');say(who+' 전화 화면이 열리면 초록색 단추를 눌러 주세요.')};
 const dial=(n,t,who,c)=>phone||H.demo?btn(ico('call')+'<span>'+esc(t)+'</span>',()=>call(n,who),c):el('div','num','<small>휴대폰으로 전화하세요</small><b>'+esc(n)+'</b>');
 VIEW.sos=()=>{const p=V.real(),b=page('급할 때','119에 먼저 전화하세요.',{spoken:'급하시면 빨간 단추를 눌러 119에 전화하세요.'});
  b.append(dial('119','119에 전화','119','go red'),el('div','script','<small>전화를 받으면 이렇게 말씀하세요</small><p>아파요. 도와주세요.</p>'+(H.d.home?'<p>여기는 '+esc(H.d.home)+'입니다.</p>':'')));
  if(p)b.append(dial(p.phone,p.name+'에게 전화',p.name+'에게','go'));b.append(btn('구급대원께 보여 드리기',()=>go('card'),'no'));if(H.d.people.some(x=>x!==p))b.append(btn('다른 가족에게 전화',()=>go('call'),'no'))};
 VIEW.sick=VIEW.sos;
 VIEW.card=()=>{const p=V.real(),b=page('구급대원께 보여 드려요','',{back:'sos',spoken:'이 화면을 구급대원께 보여 드리세요.'}),K=keys().filter(filled);
  for(const k of K){const c=card(k),row=(t,v,x='')=>v?'<div class="'+x+'"><dt>'+t+'</dt><dd>'+esc(v)+'</dd></div>':'';b.append(el('article','sos','<h3>'+esc(c.n||WHO[k])+(c.y?' <small>'+esc(c.y)+'생</small>':'')+'</h3><dl>'+row('앓으시는 병',c.ill)+row('쓰면 안 되는 것',c.no,'warn')+row('드시는 약',c.med)+row('다니시는 병원',c.hos)+'</dl>'))}
  if(!K.length)b.append(el('p','sub','아직 적힌 것이 없어요. 가족이 적어 드리면 여기에 나와요.'));
  if(H.d.home)b.append(el('div','script','<small>집 주소</small><p>'+esc(H.d.home)+'</p>'));
  if(p)b.append(el('div','num','<small>보호자 '+esc(p.name)+'</small><b>'+esc(p.phone)+'</b>'),dial(p.phone,p.name+'에게 전화',p.name+'에게','go'));if(!K.length)b.append(btn('가족이 채우는 곳으로',()=>go('family'),'no'))};
 VIEW.fill=k=>{if(!keys().includes(k))return go('family');const c=H.d.card[k]||{},b=page(WHO[k]+' 카드','여기 적은 것은 이 휴대폰에만 남아요. 보내는 주소에도 담기지 않아요.',{back:'family',spoken:'가족이 적는 곳이에요.'}),s=el('section'),f=el('form','',F.map(([x,t,n,h])=>'<label>'+t+'<input name="'+x+'" maxlength="'+n+'" placeholder="'+h+'" value="'+esc(c[x]||'')+'"></label>').join('')+'<button>남기기</button>');document.querySelector('#sheet').className='fam';
  f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(F.map(([x])=>[x,f.elements[x].value.trim()]));v.y=v.y.replace(/생$/,'');note(H.save({card:{...H.d.card,[k]:v}})?'이 휴대폰에 남겼어요.':'남기지 못했어요. 다시 눌러 주세요.')};s.append(f);b.append(s,btn('어떻게 보이는지 보기',()=>go('card'),'no'))}}
function section({sec,el,btn,go}){if(H.grand)return;sec('급할 때 보여 드릴 카드',el('p','small','구급대원께 보여 드릴 병, 약, 병원이에요.'),...keys().map(k=>btn(WHO[k]+' 카드 적기',()=>go('fill/'+k),'opencal')))}
return {mount,section}})();
