/* 아침 인사: 가족이 켜 둔 휴대폰에서만, 하루 하나씩 안부와 성경 말씀, 쉬운 풀이, 짧은 기도를 들려 드린다. 열네 날이 한 바퀴다.
   병이 낫는다고 약속하지 않고, 믿으라고 다그치지 않는다. 성경은 성경전서 개역한글판(대한성서공회) 글을 그대로 쓴다. [안부, 말씀, 자리, 풀이, 기도] */
window.ParentsFaith=(()=>{'use strict';const H=window.ParentsHouse;
const DAY=[
['밤새 편안하셨어요? 오늘도 눈뜨자마자 생각났어요.','수고하고 무거운 짐진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라','마태복음 11장 28절','예수님은 잘하는 사람만 부르지 않으세요. 힘들고 지친 그대로 오라고 하세요.','예수님, 무거운 제 마음을 받아 주세요. 아멘.'],
['몸은 좀 어떠세요? 날마다 찾아뵙지 못해도 마음은 늘 곁에 있어요.','하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 저를 믿는 자마다 멸망치 않고 영생을 얻게 하려 하심이니라','요한복음 3장 16절','여기 세상이라는 말에 이름을 넣어 보세요. 하나님이 바로 그만큼 사랑하세요.','하나님, 저를 사랑해 주셔서 고맙습니다. 아멘.'],
['혼자 계신 것 같은 날에도 혼자가 아니에요.','내가 사망의 음침한 골짜기로 다닐지라도 해를 두려워하지 않을 것은 주께서 나와 함께 하심이라 주의 지팡이와 막대기가 나를 안위하시나이다','시편 23편 4절','어두운 길이 없다고 하지 않아요. 그 길을 주님이 함께 걸으신다고 해요.','주님, 아픈 날에도 주님의 은혜를 느끼게 해 주세요. 아멘.'],
['저를 키우시느라 애 많이 쓰셨어요. 고맙습니다.','모든 사람이 죄를 범하였으매 하나님의 영광에 이르지 못하더니','로마서 3장 23절','저도 그래요. 하나님 앞에서는 누구나 용서가 필요한 사람이에요.','하나님, 제 생각만 하느라 마음 아프게 한 사람들이 있습니다. 용서해 주세요. 아멘.'],
['오늘도 목소리 듣고 싶어요. 편하실 때 전화 주세요.','우리가 아직 죄인 되었을 때에 그리스도께서 우리를 위하여 죽으심으로 하나님께서 우리에게 대한 자기의 사랑을 확증하셨느니라','로마서 5장 8절','착해진 다음에 사랑하신 것이 아니에요. 있는 모습 그대로일 때 먼저 사랑하셨어요.','예수님, 저를 위해 돌아가신 것을 고맙습니다. 아멘.'],
['식사는 조금이라도 하셨어요? 천천히 드세요.','죄의 삯은 사망이요 하나님의 은사는 그리스도 예수 우리 주 안에 있는 영생이니라','로마서 6장 23절','은사는 선물이라는 뜻이에요. 영원한 생명은 값을 치르고 사는 것이 아니라 받는 거예요.','하나님, 그 선물을 저에게도 주세요. 아멘.'],
['잘해 드린 것보다 못해 드린 것이 자꾸 생각나요. 사랑해요.','너희가 그 은혜를 인하여 믿음으로 말미암아 구원을 얻었나니 이것이 너희에게서 난 것이 아니요 하나님의 선물이라','에베소서 2장 8절','교회에 오래 다녔는지, 좋은 일을 많이 했는지로 정해지지 않아요. 믿고 받으시면 돼요.','하나님, 제 힘이 아니라 은혜로 받겠습니다. 아멘.'],
['마음에 걸리는 일이 있으시면 이제 내려놓으셔도 돼요.','만일 우리가 우리 죄를 자백하면 저는 미쁘시고 의로우사 우리 죄를 사하시며 모든 불의에서 우리를 깨끗케 하실 것이요','요한일서 1장 9절','미쁘시다는 말은 믿을 만하시다는 뜻이에요. 말씀드리면 꼭 용서하신다는 약속이에요.','하나님, 하나님을 모르고 제 뜻대로 살았던 것을 용서해 주세요. 아멘.'],
['늦은 것은 아무것도 없어요. 오늘도 좋은 날이에요.','예수께서 이르시되 내가 진실로 네게 이르노니 오늘 네가 나와 함께 낙원에 있으리라 하시니라','누가복음 23장 43절','십자가 옆의 한 사람이 마지막 날에 예수님을 찾았어요. 예수님은 늦었다고 하지 않으셨어요.','예수님, 저를 기억해 주세요. 아멘.'],
['저를 딸로 불러 주셔서 늘 든든했어요.','영접하는 자 곧 그 이름을 믿는 자들에게는 하나님의 자녀가 되는 권세를 주셨으니','요한복음 1장 12절','영접은 문을 열고 모셔 들이는 거예요. 그러면 하나님이 내 자녀라고 불러 주세요.','예수님, 제 마음에 들어와 주세요. 아멘.'],
['오늘은 천천히, 한마디만 함께해 보고 싶어요.','네가 만일 네 입으로 예수를 주로 시인하며 또 하나님께서 그를 죽은 자 가운데서 살리신 것을 네 마음에 믿으면 구원을 얻으리니','로마서 10장 9절','어려운 말이 아니에요. 마음으로 믿고, 예수님은 저의 주님이라고 말씀드리면 돼요.','예수님은 저의 주님이십니다. 아멘.'],
['어떤 모습이셔도 저에게는 제일 소중한 분이에요.','아버지께서 내게 주시는 자는 다 내게로 올 것이요 내게 오는 자는 내가 결코 내어 쫓지 아니하리라','요한복음 6장 37절','결코라고 하셨어요. 예수님께 가면 돌려보내시는 일이 없어요.','예수님, 저를 놓지 말아 주세요. 아멘.'],
['걱정이 많은 밤이셨으면, 이 말씀을 꼭 쥐고 계세요.','내가 하나님의 아들의 이름을 믿는 너희에게 이것을 쓴 것은 너희로 하여금 너희에게 영생이 있음을 알게 하려 함이라','요한일서 5장 13절','혹시나가 아니라 알게 하려 한다고 하세요. 믿으시면 이미 받으신 거예요.','하나님, 의심이 들 때에도 믿게 도와주세요. 아멘.'],
['우리 오래오래, 그리고 영원히 함께 있어요.','예수께서 가라사대 나는 부활이요 생명이니 나를 믿는 자는 죽어도 살겠고','요한복음 11장 25절','예수님을 믿는 사람에게는 헤어짐이 끝이 아니에요. 다시 만나는 약속이 있어요.','예수님, 영원한 생명을 믿습니다. 아멘.']];
const PRAY=['하나님, 하나님을 모르고 제 뜻대로 살았습니다.','제 생각만 하느라 사람들을 마음 아프게 했습니다.','저를 용서해 주세요.','예수님이 저를 위해 돌아가시고 다시 사신 것을 믿습니다.','예수님, 제 마음에 들어와 주세요.','사는 날 동안 하나님의 은혜를 느끼게 해 주세요.','예수님 이름으로 기도합니다. 아멘.'],END=['누구든지 주의 이름을 부르는 자는 구원을 얻으리라','로마서 10장 13절'];
const on=()=>!H.grand&&/^\d{4}-/.test(H.d.faith),at=()=>Math.max(0,Math.round((Date.parse(H.today())-Date.parse(H.d.faith))/864e5))%DAY.length,today=()=>{if(!on())return null;const i=at(),d=DAY[i];return H.d.own&&(i===7||i===9)?[...d.slice(0,4),pray().join(' ')]:d},
 text=i=>{const [a,v,w,e,p]=DAY[i];return a+' 오늘의 말씀이에요. '+v+'. '+w+'이에요. '+e+' 함께 기도해요. '+p};
// 하루치를 통째로 직접 읽어 녹음할 수 있다. 있으면 그날은 그 목소리만 나온다
// 가족이 적어 둔 기도는 이 휴대폰에만 남고, 보내는 주소에도 담지 않는다
const pray=()=>{const L=String(H.d.own||'').split('\n').map(x=>x.trim()).filter(Boolean);return L.length?L:PRAY};
if(!H.grand)window.ParentsSelf.SLOT.pray=['예수님께 드리는 기도',()=>pray().join(' '),120000];
if(!H.grand)DAY.forEach((_,i)=>window.ParentsSelf.SLOT['day'+(i+1)]=['아침 인사 '+(i+1)+'일째',()=>text(i),120000]);
const name=()=>H.house==='his'?'오늘의 편지':'딸의 편지';
/* 편지: 첫 화면에서 한 번 누르면 안부, 말씀, 기도만 나온다. 켜는 곳(#love)은 주소 하나로도 열린다: #love/f 아버지, #love/m 어머니. 주소에는 이 밖에 아무것도 담지 않는다 */
function mount({VIEW,el,btn,esc,page,go,say,ico,ring,note,seg}){if(H.grand)return;const V=window.ParentsSelf;
 const tell=()=>{const p=V.real();p?ring({title:p.name+'에게 알릴까요?',num:p.phone,sms:'아멘. 오늘 편지 잘 들었다.',yes:'네, 문자 쓸래요',back:'letter',hint:'이렇게 적어 드려요',lines:['아멘. 오늘 편지 잘 들었다.']}):go('call')};
 VIEW.letter=async()=>{const h=location.hash,live=on(),a=live?today():DAY[0],k='day'+(at()+1),b=page(name(),live?'':'첫날 편지를 미리 보시는 거예요. 아직 켜지 않았어요.',{spoken:'편지를 읽어 드릴게요.'});
  await Promise.race([V.loaded,new Promise(r=>setTimeout(r,1500))]);if(location.hash!==h||!b.isConnected)return;const mine=live&&V.clips[k],c=el('div','cards one letter'),card=(x,t,L,n)=>{const e=el('article',x,'<small>'+t+'</small>'+L.map((y,i)=>'<p'+(i?'':' class="one"')+'>'+esc(y)+'</p>').join(''));if(n)e.append(n);c.append(e)};
  card('love','안부',V.clips.love&&!mine?['녹음한 목소리를 들려 드려요.']:[a[0]]);card('word','오늘의 말씀',[a[1]+'.',a[3]],el('span','src',a[2]+', 성경전서 개역한글판(대한성서공회)'));card('word','함께 드리는 기도',[a[4]]);b.append(c);
  if(live){b.append(btn(ico('ask')+'<span>아멘, 잘 들었다</span>',tell,'go'),btn('예수님께 기도하고 싶어요',()=>go('pray'),'no'),btn('조금 더 곁에 있어 줘',()=>go('rest'),'no'),btn('처음으로',()=>go(''),'no'))}else b.append(btn('이 편지 켜러 가기',()=>go('love'),'go'));
  say(mine?[seg(k)]:[V.clips.love?seg('love'):{t:a[0]},{t:'오늘의 말씀이에요.'},{raw:1,t:a[1]+'.'},{t:a[2]+'이에요. '+a[3]},{t:'함께 기도해요.'},{raw:1,t:a[4]}])};
 VIEW.love=w=>{const who={f:'아버지',m:'어머니'}[w]||'',live=on(),b=page(live?name()+'가 켜져 있어요':(who?who+', ':'')+name()+(who?'가 왔어요':'를 켤까요?'),live?'첫 화면 맨 위의 "'+name()+'"를 누르면 들으실 수 있어요.':'날마다 짧은 안부와 성경 말씀, 기도를 하나씩 읽어 드려요. 언제든 끌 수 있어요.',{back:who?'':'family'});
  if(!live)b.append(btn(ico('ear')+'<span>네, 들려주세요</span>',()=>{const s={faith:H.today(),story:''};if(who){s.of=who;const c=who==='아버지'?V.dad():V.mom();if(V.CALLS.includes(c))s.call=c}if(!H.save(s))return note('남기지 못했어요. 다시 눌러 주세요.');V.face();history.replaceState(null,'',location.pathname+location.search+'#letter');dispatchEvent(new HashChangeEvent('hashchange'))},'go'),btn(who?'지금은 괜찮아요':'첫날 편지 미리 보기',()=>go(who?'':'letter'),'no'));
  else b.append(btn('오늘 편지 듣기',()=>go('letter'),'go'),...(who?[]:[btn('편지 끄기',()=>{if(H.save({faith:''})){VIEW.love();note('껐어요.')}},'no')]));
  if(who)return;const l=el('div','list');for(const [k,t] of [['f','아버지'],['m','어머니']])l.append(btn('<b>'+t+' 휴대폰에 보내기</b><small>부모님 집을 이미 드린 휴대폰에</small>',async()=>{if(H.demo)return note('예시 화면이라 보내지 않아요.');const u=location.origin+location.pathname+(H.house==='one'?'':'?house='+H.house)+'#love/'+k,m=(k==='f'?V.dad():V.mom())+', '+name()+'가 왔어요. 아래 주소를 한 번 눌러 주세요.\n'+u;if(navigator.share)try{return await navigator.share({text:m})}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(m);note('복사했어요. 카카오톡에 붙여 넣어 보내 주세요.')}catch{const a=b.querySelector('textarea')||el('textarea','copy');a.readOnly=true;a.value=m;b.append(a);a.select();note('아래 글을 길게 눌러 복사해 주세요.')}}));l.append(btn('<b>처음 드리는 휴대폰에 보내기</b><small>바탕화면에 앱처럼 놓고, 편지도 함께 켜져요</small>',()=>go('send'),'wide'));b.append(l)}}
return {DAY,PRAY,pray,END,on,today,at,text,name,mount}})();
