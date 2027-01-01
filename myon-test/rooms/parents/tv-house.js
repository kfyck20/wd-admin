/* 부모님 집 텔레비전. 나의 집 거실 TV의 유튜브 화면(tv-screen.html)과 주소 읽기(MyonTV.read)를 그대로 쓰고, 어르신용으로 크고 단출하게 보인다.
   채널은 이 집 기록(ParentsHouse.d.tv)에만 남아 나의 집 채널과 섞이지 않는다. 유튜브로는 찾을 말과 영상 주소만 간다. */
window.ParentsTV=(()=>{'use strict';const H=window.ParentsHouse,read=v=>window.MyonTV.read(v),YT='https://www.youtube.com/';
// 늘 찾으시는 것: 영상은 사라질 수 있어 정해 두지 않고 찾는 말만 둔다
const FIND=[['트로트','가요무대 트로트'],['찬송가','찬송가 모음'],['건강 체조','국민체력100 어르신 체조'],['고향 풍경','한국기행'],['뉴스','오늘 뉴스']];
const find=w=>YT+'results?search_query='+encodeURIComponent(w),link=c=>c.kind==='list'?YT+'playlist?list='+c.id:YT+'watch?v='+c.id;
const CAST='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V5h18v14h-7M3 11.500a7.500 7.500 0 017.500 7.500M3 15a4 4 0 014 4M3 18.800h.01"/></svg>';
let scr=null,hear=null,wait,rec=null;
addEventListener('message',e=>{if(scr&&e.source===scr.contentWindow&&e.origin===location.origin)hear?.(e.data||{})});
function off(){clearTimeout(wait);scr?.remove();scr=hear=null;const r=rec;rec=null;try{r?.abort()}catch{}}
addEventListener('hashchange',off);
function mount({VIEW,el,btn,esc,page,go,say,hush,ico,sheet,Ear}){const out=u=>{off();hush();location.href=u};
document.querySelector('#tv').onclick=()=>go('tv');
VIEW.tv=()=>{const L=H.d.tv,b=page('무엇을 보실래요?','',{spoken:'무엇을 보실래요? 보고 싶은 것을 눌러 주세요.'});sheet.className='tvv';
 if(L.length){const box=el('div','tvset','<p>아래에서 고르시면 여기서 나와요</p>'),msg=el('p','tvmsg'),bar=el('div','tvbar'),ch=el('div','list chs');msg.setAttribute('role','status');bar.hidden=true;let now=null;
  const stop=()=>{off();now=null;box.replaceChildren(el('p','','아래에서 고르시면 여기서 나와요'));msg.textContent='';bar.hidden=true;mark()},mark=()=>[...ch.children].forEach((x,i)=>x.setAttribute('aria-pressed',L[i]===now));
  const play=c=>{off();now=c;hush();const f=scr=el('iframe');f.title='텔레비전 화면';f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.src='../merge-review/home-art/tv-screen.html?v=tv1-261231';msg.textContent=c.t+', 틀고 있어요.';bar.hidden=false;
   hear=({tv,info})=>{if(tv==='here')f.contentWindow.postMessage({cmd:'on',kind:c.kind,id:c.id},location.origin);else if(tv==='state'&&info===1){clearTimeout(wait);msg.textContent=c.t}else if(tv==='blocked'){clearTimeout(wait);msg.textContent='화면 가운데를 한 번 눌러 주세요.'}else if(tv==='error'){clearTimeout(wait);msg.textContent='여기서는 볼 수 없는 영상이에요. "유튜브에서 보기"를 눌러 주세요.'}};
   wait=setTimeout(()=>{msg.textContent='화면이 멈춰 있으면 가운데를 한 번 눌러 주세요.'},7000);box.replaceChildren(f);mark();box.scrollIntoView({block:'nearest'})};
  bar.append(btn('끄기',()=>{stop();say('텔레비전을 껐어요.')}),btn('유튜브에서 보기',()=>out(link(now))));
  for(const c of L)ch.append(btn('<b>'+esc(c.t)+'</b>',()=>play(c)));mark();b.append(box,msg,bar,ch)}
 const g=el('div','list finds');for(const [t,w] of FIND)g.append(btn('<b>'+t+'</b>',()=>out(find(w))));b.append(el('h3','','유튜브에서 찾기'),g);
 const f=el('form','tvfind','<input name="w" maxlength="60" enterkeyhint="search" aria-label="찾을 말" placeholder="가수나 노래 이름"><button>찾기</button>');f.onsubmit=e=>{e.preventDefault();const w=f.elements.w.value.trim();if(w)out(find(w));else say('찾으실 것을 적어 주세요.')};
 if(Ear){const m=btn(ico('mic')+'<span>말로 찾기</span>',()=>{const lab=m.querySelector('span'),done=t=>{rec=null;m.classList.remove('on');lab.textContent='말로 찾기';if(t)say(t)};if(rec){const r=rec;done();return r.abort()}off();hush();try{const r=rec=new Ear();r.lang='ko-KR';r.onresult=e=>{if(rec!==r)return;const w=e.results[0][0].transcript.trim();done();f.elements.w.value=w;if(w)out(find(w))};r.onerror=()=>{if(rec===r)done('잘 못 들었어요. 아래에 적으셔도 돼요.')};r.onend=()=>{if(rec===r)done('잘 못 들었어요. 한 번 더 말씀해 주세요.')};r.start();m.classList.add('on');lab.textContent='듣고 있어요'}catch{done('지금은 들을 수 없어요. 아래에 적어 주세요.')}},'go mic');b.append(m)}
 b.append(f,btn(CAST+'<span>큰 텔레비전으로 보는 법</span>',()=>go('bigtv'),'no cast'))};
// 2027-01-01 유튜브 고객센터(support.google.com/youtube/answer/7640706)에서 확인한 차례
VIEW.bigtv=()=>{const b=page('큰 텔레비전으로 보기','',{back:'tv',spoken:'휴대폰과 텔레비전을 같은 와이파이에 잇고, 유튜브 앱에서 전송 단추를 눌러 주세요.'});b.append(el('ol','doctor steps','<li>휴대폰과 텔레비전을 같은 와이파이에 이어요.</li><li>휴대폰에서 유튜브 앱을 열어요.</li><li>이 모양을 눌러요. <i>'+CAST+'</i></li><li>우리 집 텔레비전을 골라요.</li>'),el('p','sub2','텔레비전이 안 보이면, 텔레비전의 유튜브 앱에서 설정, 기기 추가를 차례로 누르세요. 거기 나온 번호를 휴대폰에 적으면 이어져요.'),btn('유튜브 열기',()=>out(YT),'go'))}}
// 가족이 채우는 곳의 채널 칸
function fields({sec,form,row,esc,keep,note,id}){const L=H.d.tv;sec('텔레비전 채널',...L.map(c=>row(esc(c.t),()=>keep({tv:H.d.tv.filter(x=>x.id2!==c.id2)},'채널을 뺐어요.',1))),form('<label>채널 이름<input name="t" maxlength="20" placeholder="예: 엄마가 좋아하는 노래" required></label><label>유튜브에서 복사한 주소<input name="u" inputmode="url" maxlength="300" placeholder="영상의 공유, 링크 복사" required></label>','더하기',e=>{const t=e.t.value.trim(),r=read(e.u.value);if(!t)return note('채널 이름을 적어 주세요.');if(r?.home)return note('채널 첫 화면 주소는 바로 틀 수 없어요. 그 채널의 영상이나 재생목록 주소를 넣어 주세요.');if(!r?.id)return note('유튜브에서 복사한 주소가 아니에요. 다시 봐 주세요.');if(H.d.tv.length>=8)return note('여덟 개까지 넣을 수 있어요. 안 보시는 것을 먼저 빼 주세요.');keep({tv:[...H.d.tv,{id2:id(),t,kind:r.kind,id:r.id}]},'넣었어요. 텔레비전에 바로 나와요.',1)}))}
return {mount,fields,off,find,link}})();
