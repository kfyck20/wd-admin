/* 거실 TV와 리모컨. 채널 이름과 주소는 이 기기에만 저장한다. 공개 파일에는 채널을 적지 않는다. */
window.MyonTV=(()=>{'use strict';
const KEY='myon-test51-tv-v1',$el=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n},esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let S,box,screen,remote,ready=false,power=false,now=0,vol=60,wait,data;
try{data=JSON.parse(localStorage.getItem(KEY))}catch{}if(!data||!Array.isArray(data.list))data={list:[],last:0,vol:60};vol=data.vol??60;
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch{return false}};
// 유튜브에서 복사한 주소를 알아본다: 영상, 재생목록, 채널(UC…)
function read(v){v=v.trim();if(!v)return {};let u;try{u=new URL(/^https?:/i.test(v)?v:'https://'+v)}catch{return null}
 const h=u.hostname.replace(/^(www|m|music)\./,''),p=u.pathname.split('/').filter(Boolean),ok=(kind,id)=>/^[\w-]{6,64}$/.test(id||'')?{kind,id}:null;
 if(h==='youtu.be')return u.searchParams.get('list')?ok('list',u.searchParams.get('list')):ok('video',p[0]);if(h!=='youtube.com'&&h!=='youtube-nocookie.com')return null;
 if(u.searchParams.get('list'))return ok('list',u.searchParams.get('list'));if(p[0]==='watch')return ok('video',u.searchParams.get('v'));if(['shorts','live','embed'].includes(p[0]))return ok('video',p[1]);
 if(p[0]==='channel'&&/^UC[\w-]{22}$/.test(p[1]||''))return {kind:'list',id:'UU'+p[1].slice(2)};if(p[0]?.[0]==='@'||p[0]==='c'||p[0]==='user')return {home:true};return null}
const all=()=>[...data.list,...S.scenes.map(([t,src])=>({t,src}))],cur=()=>all()[now];
const post=m=>{if(ready)screen.contentWindow.postMessage(m,location.origin)};
function note(t){remote.querySelector('.tv-note').textContent=t||''}
function rail(){const r=remote.querySelector('.tv-rail');r.replaceChildren(...all().map((c,i)=>{const b=$el('button','',(c.src?'<img alt="" src="'+S.art(c.src)+'">':'<i>'+esc(c.t.slice(0,1))+'</i>')+'<span>'+esc(c.t)+'</span>');b.type='button';b.dataset.i=i;b.setAttribute('aria-pressed',power&&i===now);return b}));r.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}
function draw(){rail();const c=cur(),q=s=>remote.querySelector(s);q('.tv-ch b').textContent=c?c.t:'채널';q('.tv-ch small').textContent=power?now+1+'번':'꺼짐';q('.tv-vol span').textContent=vol?vol/10|0:'끔';q('.tv-power').setAttribute('aria-pressed',power);q('.tv-power').lastChild.textContent=power?'끄기':'켜기';remote.classList.toggle('off',!power)}
function tune(){clearTimeout(wait);const c=cur();box.dataset.on=power?'on':'';box.querySelector('.tv-still')?.remove();screen.hidden=true;note('');
 if(!power||!c){post({cmd:'off'});return draw()}
 data.last=now;keep();
 if(c.src||!c.id){post({cmd:'off'});const s=$el('div','tv-still',c.src?'<img alt="" src="'+S.art(c.src)+'">':'<p>'+esc(c.t)+'<small>유튜브 주소를 넣으면 여기서 나와요.</small></p>');box.append(s);S.say(c.src?c.t+' 채널이에요.':'이 채널은 주소만 넣으면 돼요.');return draw()}
 screen.hidden=false;const go=()=>{post({cmd:'on',kind:c.kind,id:c.id});S.say(c.t+' 틀었어요.');wait=setTimeout(()=>note('화면이 멈춰 있으면 가운데 재생 단추를 한 번 눌러 주세요.'),6000)};if(ready)go();else screen.dataset.go='1';screen._go=go;draw()}
function heard(e){if(!screen||e.source!==screen.contentWindow||e.origin!==location.origin)return;const {tv,info}=e.data||{};
 if(tv==='here'){ready=true;if(screen.dataset.go){delete screen.dataset.go;screen._go?.()}}
 else if(tv==='ready')post({cmd:'vol',vol});
 else if(tv==='state'&&info===1){clearTimeout(wait);note('')}
 else if(tv==='blocked'){clearTimeout(wait);note('화면 가운데 재생 단추를 한 번 눌러 주세요.')}
 else if(tv==='error'){clearTimeout(wait);note([101,150].includes(info)?'이 영상은 주인이 다른 곳에서 못 보게 해 두었어요. 다음 채널로 넘겨 보세요.':info===100?'영상이 지워졌거나 비공개예요.':'이 채널을 열지 못했어요. 주소를 확인해 주세요.')}}
addEventListener('message',heard);
// TV를 보다가 돌아가기를 누르면 집 앞이 아니라 거실로 물러난다
addEventListener('click',e=>{if(S&&e.target.closest?.('.st-back')){e.stopPropagation();e.preventDefault();S.closeCard();close()}},true);addEventListener('keydown',e=>{if(e.key==='Escape'&&S&&S.card.hidden)close()});
const step=n=>{const l=all().length;now=(now+n+l)%l;S.chime(587);if(!power)power=true;tune()};
// 소파에 앉듯 TV 앞으로 다가간다
function place(){if(!S)return;const W=innerWidth,H=innerHeight,ph=W<720,land=H<480,top=land?10:ph?86:78,foot=land?74:ph?300:S.stage.classList.contains('lens')?232:146,w=Math.floor(Math.min(W-(ph?20:80),(H-top-foot)*16/9,1180)),h=Math.round(w*9/16),x=(W-w)/2,y=ph&&!land?Math.max(top,(H-foot-h)*.55):top+(H-top-foot-h)/2;
 Object.assign(box.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
 const [tx,ty,tw,th]=S.rect,g=S.world,s=Math.max(w/(tw/100*g.offsetWidth),h/(th/100*g.offsetHeight))*1.012,cx=(tx+tw/2)/100*g.offsetWidth,cy=(ty+th/2)/100*g.offsetHeight,c=g.parentElement,L=g.offsetLeft-c.scrollLeft,T=g.offsetTop-c.scrollTop;
 g.style.setProperty('--ox','0px');g.style.setProperty('--oy','0px');g.classList.remove('st-enter');void g.offsetWidth;g.style.transform=`translate(${x+w/2-L-cx*s}px,${y+h/2-T-cy*s}px) scale(${s})`}
function open(o){if(S)return;S=o;S.stage.dataset.tv='on';S.cam.style.overflowX='hidden';now=Math.min(data.last||0,all().length-1);power=false;ready=false;
 box=$el('div','tv-box');screen=$el('iframe','tv-screen');screen.title='거실 TV 화면';screen.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';screen.src=S.art('tv-screen.html')+'?v=tv1-261231';screen.hidden=true;box.append(screen);
 remote=$el('div','tv-remote','<button type="button" class="tv-power" aria-pressed="false"><i></i><span>켜기</span></button><div class="tv-ch"><button type="button" data-c="-1" aria-label="앞 채널">‹</button><p><small></small><b></b></p><button type="button" data-c="1" aria-label="다음 채널">›</button></div><div class="tv-vol"><button type="button" data-v="-10" aria-label="소리 작게">−</button><p><small>소리</small><span></span></p><button type="button" data-v="10" aria-label="소리 크게">＋</button></div><button type="button" class="tv-set">채널 정하기</button><p class="tv-note" role="status"></p>');
 remote.prepend($el('div','tv-rail'));remote.setAttribute('role','group');remote.setAttribute('aria-label','TV 리모컨');
 remote.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.tv-power')){power=!power;S.chime(power?659:392);if(power)window.MyonBedroom?.radio.stop();tune();if(!power)S.say('TV를 껐어요.')}else if(b.dataset.i){now=+b.dataset.i;if(!power){power=true;window.MyonBedroom?.radio.stop()}S.chime(659);tune()}else if(b.dataset.c)step(+b.dataset.c);else if(b.dataset.v){vol=Math.max(0,Math.min(100,vol+ +b.dataset.v));data.vol=vol;keep();post({cmd:'vol',vol});draw()}else edit()};
 S.back=S.stage.querySelector('.st-back');S.label=S.back.innerHTML;S.back.innerHTML='<small>‹ 거실</small>TV';S.stage.append(box,remote);place();draw();S.say('리모컨으로 켜 보세요.');setTimeout(()=>remote?.querySelector('.tv-power').focus({preventScroll:true}),900)}
function close(){if(!S)return;const o=S;o.say(power?'TV를 끄고 왔어요.':'편히 쉬세요.');S=null;clearTimeout(wait);box.remove();remote.remove();screen=null;power=false;delete o.stage.dataset.tv;o.back.innerHTML=o.label;if(o.world.isConnected){o.world.style.transform='';setTimeout(()=>{if(!o.stage.dataset.tv)o.size()},1300)}}
function edit(msg=''){power=false;tune();const l=data.list;S.open('채널 정하기','<div class="tv-list">'+(l.length?l.map((c,i)=>'<div><b>'+(i+1)+'</b><span>'+esc(c.t)+(c.id?'':'<small>주소를 기다려요</small>')+'</span><button type="button" data-u="'+i+'" aria-label="'+esc(c.t)+' 위로"'+(i?'':' disabled')+'>↑</button><button type="button" data-d="'+i+'" aria-label="'+esc(c.t)+' 아래로"'+(i<l.length-1?'':' disabled')+'>↓</button><button type="button" data-x="'+i+'" aria-label="'+esc(c.t)+' 삭제">삭제</button></div>').join(''):'<p class="st-note">좋아하는 채널을 넣어 보세요.</p>')+'</div><form class="tv-form"><input name="t" maxlength="30" aria-label="채널 이름" placeholder="채널 이름"><input name="u" inputmode="url" aria-label="유튜브 주소" placeholder="유튜브에서 복사한 주소"><button class="st-btn">채널 추가</button></form><p class="st-note" role="status">'+(msg||'채널은 이 기기에만 저장돼요.')+'</p>',[],'tvset');
 const card=S.card,say=t=>{card.querySelector('[role=status]').textContent=t};
 card.querySelector('.tv-list').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.x!=null){const i=+d.x,b=e.target.closest('button');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='정말 삭제';return}l.splice(i,1)}else{const i=+(d.u??d.d),j=d.u!=null?i-1:i+1;[l[i],l[j]]=[l[j],l[i]]}now=0;keep();edit('바꾼 순서대로 저장했어요.')};
 card.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target,t=f.t.value.trim(),r=read(f.u.value);if(!t)return say('채널 이름을 적어 주세요.');if(!r)return say('유튜브에서 복사한 주소가 아니에요. 다시 확인해 주세요.');if(r.home)return say('채널 첫 화면 주소는 TV가 바로 틀지 못해요. 그 채널의 재생목록이나 영상 주소를 넣어 주세요.');
  const old=l.find(c=>c.t===t);if(old)Object.assign(old,r);else{if(l.length>=30)return say('채널은 서른 개까지 넣을 수 있어요.');l.push({t,...r})}now=old?l.indexOf(old):l.length-1;data.last=now;if(!keep())return say('이 기기에 저장하지 못했어요.');draw();edit(esc(t)+', 추가했어요.')}}
// 받은 채널 묶음 주소(#tv=…): 물어본 뒤 이 기기에만 담는다. # 뒤의 글은 서버로 가지 않는다.
let gift=null;if(location.hash.startsWith('#tv=')){try{const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(4).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));gift=a.slice(0,30).map(([t,u])=>({t:String(t).slice(0,30),...read(String(u||''))})).filter(c=>c.t&&!c.home)}catch{}history.replaceState(null,'','#living')}
function welcome(api){if(!gift?.length)return;const g=gift;gift=null;api.open('TV 채널 담기','<p class="big">'+g.map(c=>esc(c.t)).join(', ')+'</p><p>이 기기의 거실 TV에 담을까요?</p>',[['담기',()=>{for(const c of g){const o=data.list.find(x=>x.t===c.t);if(o)Object.assign(o,c);else data.list.push(c)}data.last=0;keep();api.closeCard();api.say('채널을 담았어요. TV를 눌러 보세요.')}]])}
return {open,close,place,welcome,read,get on(){return !!S}}})();
