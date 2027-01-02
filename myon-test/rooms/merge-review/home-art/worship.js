// 나의 집 오늘의 예배: 찬양, 말씀(온이와 교독), 기도, 신양교회 예배를 한자리에서 잇는다.
// 기록은 이 기기에만 남는다. 마음에 담은 말씀은 원래 기도실의 말씀 책갈피에도 담긴다. 이 파일을 빼면 성경책은 앞 모습으로 열린다.
window.MyonWorship=(()=>{'use strict';
const SC=window.MyonScenes||[],here=new URL('.',document.currentScript.src).href,KEY='myon-worship-v1',TTS=window.speechSynthesis;
// 교회가 올린 재생목록. 새 영상이 맨 앞에 오므로 날마다 가장 새 예배가 나온다(2027-01-02 확인)
const CH='https://www.youtube.com/channel/UCYPhvP_pcTg1WXCD-ksQIWQ',PL={dawn:['새벽기도회','PLv4j2wRxIDjRrx3TJGogc6ZgiR2v7INHx'],lord:['주일낮예배','PLv4j2wRxIDjQ6vwJWZ9jjYjbDD9I_ADcl'],wed:['수요낮예배','PLv4j2wRxIDjRqCWVVMTaKS4gtr1MQBPh_'],zion:['시온찬양대','PLv4j2wRxIDjTr_fjTiGOnupqdt8Ta3WaO'],sharon:['샤론찬양대','PLv4j2wRxIDjSaN6PJos__GCXlplqn76KE']};
const LORD=['하늘에 계신 우리 아버지여\n이름이 거룩히 여김을 받으시오며','나라이 임하옵시며\n뜻이 하늘에서 이룬 것 같이\n땅에서도 이루어지이다','오늘날 우리에게\n일용할 양식을 주옵시고','우리가 우리에게 죄 지은 자를\n사하여 준 것 같이\n우리 죄를 사하여 주옵시고','우리를 시험에 들게 하지 마옵시고\n다만 악에서 구하옵소서','나라와 권세와 영광이\n아버지께 영원히 있사옵나이다\n아멘'];
const store=window.MYON30Storage||localStorage,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),seoul=()=>new Date(Date.now()+324e5),day=()=>seoul().toISOString().slice(0,10),calm=matchMedia('(prefers-reduced-motion:reduce)');
let D;try{D=JSON.parse(store.getItem(KEY))}catch{}if(!D||typeof D!=='object')D={};for(const k of ['done','kept'])D[k]=(Array.isArray(D[k])?D[k]:[]).filter(x=>x?.d).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);D.done=D.done.filter(x=>SC[x.i]);
const keep=()=>{try{store.setItem(KEY,JSON.stringify(D));return true}catch{return false}};
/* 오늘의 장면: 읽은 다음 날에 다음 장면으로 간다. 며칠 쉬어도 그 자리에서 기다린다 */
const now=()=>{const l=D.done.at(-1);return l?l.d===day()?l.i:(l.i+1)%SC.length:0},next=()=>(now()+1)%SC.length,readToday=()=>D.done.at(-1)?.d===day();
const ref=s=>s.b+' '+s.c+(s.b==='시편'?'편 ':'장 ')+s.a+'–'+(s.a+s.v.length-1)+'절',vref=(s,v)=>s.b+' '+s.c+':'+v,bare=t=>t.replace(/^\[[^\]]*\]\s*/,'');
let root,body,page='',shut=[],scr,from,lock,hist=false,over=null;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const $=s=>root.querySelector(s),clean=()=>{shut.splice(0).forEach(f=>f());TTS?.cancel();if(scr){scr.remove();scr=null}};
/* 목소리: 성경 본문만 읽는다. 기기에 있는 우리말 목소리 가운데 부드러운 것부터 */
const voice=()=>{const L=(TTS?.getVoices()||[]).filter(v=>/^ko/i.test(v.lang));return L.find(v=>/natural|neural|premium|enhanced|고급|향상/i.test(v.name))||L.find(v=>/google/i.test(v.name))||L[0]};
TTS?.getVoices();
function speak(t,done){TTS.cancel();const u=new SpeechSynthesisUtterance(bare(t).replace(/[()]/g,' '));u.lang='ko-KR';u.voice=voice()||null;u.rate=D.slow?.74:.88;u.pitch=1.02;let end=0;const f=ok=>{if(end)return;end=1;clearTimeout(w);done(ok)},w=setTimeout(()=>f(true),5000+t.length*380);u.onend=()=>f(true);u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))f(false);else end=1};speak.u=u;TTS.speak(u)}
/* 틀 */
const STEP=[['praise','찬양'],['word','말씀'],['pray','기도'],['church','예배']];
function draw(key,html,{step='',title='',back}={}){clean();page=key;root.dataset.page=key;
 $('.mw-steps').innerHTML=step?STEP.map(([k,n])=>'<li'+(k===step?' aria-current="step"':'')+'>'+n+'</li>').join(''):'';
 $('.mw-name').textContent=title;from=back||home;const b=$('.mw-back');b.setAttribute('aria-label',key==='home'?'기도실로 돌아가기':'앞으로 돌아가기');
 body.innerHTML=html;body.scrollTop=0;body.classList.remove('in');void body.offsetWidth;body.classList.add('in');(body.querySelector('[data-f]')||b).focus({preventScroll:true})}
const B=(a,t,c='')=>'<button type="button" class="'+c+'" data-a="'+a+'">'+t+'</button>';
function home(){over=null;const s=SC[now()],r=readToday(),k=D.kept.at(-1),sun=seoul().getUTCDay()===0;
 draw('home','<div class="mw-hero"><p class="mw-eye">'+(r?'오늘 읽으신 장면':D.done.length?'오늘의 장면':'첫 번째 장면')+'</p><h1>'+esc(s.t)+'</h1><p class="mw-hook">'+esc(s.h)+'</p><p class="mw-ref">'+ref(s)+'</p></div>'
 +B('praise',r?'한 번 더 예배드리기':'예배 시작하기','mw-main" data-f="')
 +'<div class="mw-four">'+[['praise','찬양','교회 찬양대'],['word','교독','온이와 한 절씩'],['pray','기도','주기도문까지'],['church',sun?'주일예배':'새벽예배','신양교회']].map(([a,t,n])=>B(a,'<b>'+t+'</b><small>'+n+'</small>')).join('')+'</div>'
 +(k?'<blockquote class="mw-kept"><small>마음에 담은 말씀</small><p>'+esc(bare(k.t))+'</p><cite>'+esc(k.r)+'</cite></blockquote>':'')
 +'<div class="mw-foot">'+B('list','장면 차례')+B('bible','성경 전체 읽기')+(r?B('more','다음 장면 더 읽기'):'')+'</div>')}
/* 1 찬양, 4 예배: 영상은 거실 TV와 같은 작은 화면 안에서만 열린다 */
function film(box,id){scr?.remove();const f=scr=el('iframe');f.title='신양교회 영상';f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.src=here+'tv-screen.html?v=tv1-261231';
 const note=t=>{const n=$('.mw-note');if(n)n.textContent=t},go=e=>{if(!scr||e.source!==scr.contentWindow||e.origin!==location.origin)return;const d=e.data||{};if(d.tv==='here')scr.contentWindow.postMessage({cmd:'on',kind:'list',id},location.origin);else if(d.tv==='ready')scr.contentWindow.postMessage({cmd:'vol',vol:80},location.origin);else if(d.tv==='blocked')note('화면 가운데 재생 단추를 한 번 눌러 주세요.');else if(d.tv==='state'&&d.info===1)note('');else if(d.tv==='error')note('여기서 열리지 않으면 아래 "유튜브에서 보기"를 눌러 주세요.')};
 addEventListener('message',go);const t=setTimeout(()=>note('멈춰 있으면 화면 가운데를 한 번 눌러 주세요.'),7000);shut.push(()=>{removeEventListener('message',go);clearTimeout(t)});box.replaceChildren(f);window.MyonBedroom?.radio?.stop?.()}
const tabs=(l,on)=>'<div class="mw-tabs">'+l.map(k=>'<button type="button" data-a="tab:'+k+'" aria-pressed="'+(k===on)+'">'+PL[k][0]+'</button>').join('')+'</div>';
const out=(u,t)=>'<a class="mw-out" href="'+u+'" target="_blank" rel="noopener noreferrer">'+t+'</a>',list=k=>'https://www.youtube.com/playlist?list='+PL[k][1];
function praise(k=D.song||'zion'){D.song=k;keep();draw('praise','<h2>찬양으로 마음을 엽니다</h2>'+tabs(['zion','sharon'],k)+'<div class="mw-film"></div><p class="mw-note" role="status"></p><div class="mw-foot">'+out(list(k),'유튜브에서 보기')+'</div>'+B('word','말씀 읽기로','mw-main" data-f="'),{step:'praise'});film($('.mw-film'),PL[k][1])}
function church(k){const t=seoul(),w=t.getUTCDay(),m=t.getUTCHours()*60+t.getUTCMinutes(),live=w&&m>=325&&m<380||!w&&(m>=445&&m<525||m>=565&&m<645||m>=685&&m<765);k||=w?'dawn':'lord';
 draw('church','<h2>신양교회 예배</h2>'+tabs(['dawn','lord','wed'],k)+'<div class="mw-film"></div><p class="mw-note" role="status"></p><div class="mw-foot">'+(live?out(CH+'/live','지금 드리는 예배 바로가기'):'')+out(list(k),'유튜브에서 보기')+'</div>'+B('end','오늘 예배 마치기','mw-main" data-f="'),{step:'church'});film($('.mw-film'),PL[k][1])}
/* 2 말씀 */
const scene=()=>over??now();
function word(){const s=SC[scene()];draw('word','<p class="mw-eye">'+ref(s)+'</p><h2>'+esc(s.t)+'</h2><p class="mw-hook">'+esc(s.h)+'</p><div class="mw-ways">'
 +B('duet:oni','<img alt="" src="'+here+'oni-face.webp"><span><b>온이와 교독</b><small>온이가 한 절, 대표님이 한 절</small></span>','big" data-f="')
 +B('duet:family','<span><b>가족과 교독</b><small>인도자와 회중으로 나누어 한 절씩</small></span>')
 +B('solo','<span><b>혼자 조용히 읽기</b><small>온이가 읽어 드릴 수도 있어요</small></span>')+'</div>',{step:'word'})}
function solo(){const s=SC[scene()],say=!!TTS&&!!window.SpeechSynthesisUtterance;let on=false;draw('solo','<h2>'+esc(s.t)+'</h2><ol class="mw-text">'+s.v.map((t,i)=>'<li value="'+(s.a+i)+'"><sup>'+(s.a+i)+'</sup>'+esc(t)+'</li>').join('')+'</ol><p class="mw-src">'+ref(s)+' · 성경전서 개역한글판</p><div class="mw-bar">'+(say?B('hear','읽어 주세요'):'')+B('choose','다 읽었어요','mw-main" data-f="')+'</div>',{step:'word',back:word});
 const L=[...root.querySelectorAll('.mw-text li')],mark=i=>L.forEach((x,j)=>x.classList.toggle('on',j===i)),b=root.querySelector('[data-a=hear]');
 const stop=()=>{on=false;TTS.cancel();mark(-1);b.textContent='읽어 주세요'},play=i=>{if(!on)return;if(i>=L.length)return stop();mark(i);L[i].scrollIntoView({block:'center',behavior:calm.matches?'auto':'smooth'});speak(s.v[i],ok=>{if(!on||page!=='solo')return;if(ok)play(i+1);else{stop();b.textContent='이 기기에는 목소리가 없어요'}})};
 solo.hear=()=>{if(on)return stop();on=true;b.textContent='그만 읽기';play(0)}}
/* 교독: 한 절씩 번갈아, 마지막 절은 다 같이 */
function duet(mode,ext){const s=ext||SC[scene()],N=s.v.length,oni=mode==='oni';let i=0,first=D.first||0,mute=false,rest=false,turn=0;
 const who=j=>j===N-1?'all':(j+first)%2?'b':'a',NAME=oni?{a:'온이',b:'대표님',all:'다 같이'}:{a:'인도자',b:'회중',all:'모두 함께'};
 draw('duet','<div class="mw-prog" aria-hidden="true"><i></i></div><div class="mw-duo" aria-live="polite"></div><div class="mw-bar">'+B('prev','앞 절')+B('step','','mw-main" data-f="')+B('swap','순서 바꾸기')+'</div>'+(oni?'<div class="mw-foot">'+B('slow','')+B('rest','')+'</div>':''),{step:ext?'':'word',title:s.b+' '+s.c+(s.b==='시편'?'편':'장'),back:ext?close:word});
 const box=$('.mw-duo'),go=$('[data-a=step]');root.dataset.mode=mode;
 const show=()=>{const my=++turn,w=who(i),t=s.v[i],head=t.match(/^\[([^\]]*)\]/)?.[1],nx=s.v[i+1];TTS?.cancel();$('.mw-prog i').style.width=(i+1)/N*100+'%';$('[data-a=prev]').disabled=!i;
  box.className='mw-duo '+w;box.innerHTML='<p class="mw-who">'+(oni&&w!=='b'?'<img alt="" src="'+here+'oni-face.webp">':'')+'<b>'+NAME[w]+'</b><span></span></p>'+(head?'<p class="mw-head">'+esc(head)+'</p>':'')+'<p class="mw-verse'+(t.length>105?' long':'')+'"><sup>'+(s.a+i)+'</sup>'+esc(bare(t))+'</p>'+(nx?'<p class="mw-next"><b>'+NAME[who(i+1)]+'</b> '+esc(bare(nx))+'</p>':'');
  const tip=box.querySelector('.mw-who span'),last=i===N-1,mine=w!=='a';
  if(!oni){tip.textContent='';go.textContent=last?'다 읽었어요':'다음 절';return}
  go.textContent=w==='a'&&!mute&&!rest?'온이가 읽고 있어요':last?'다 읽었어요':mine?'읽었어요':'다음 절';go.classList.toggle('soft',w==='a'&&!mute&&!rest);
  tip.textContent=w==='a'?mute?'목소리가 없는 기기라 눈으로 읽어 주세요':rest?'쉬고 있어요':'':w==='b'?'소리 내어 읽으신 뒤 눌러 주세요':'온이와 함께 읽어요';
  $('[data-a=rest]').textContent=rest?'이어서 읽기':'잠깐 쉬기';$('[data-a=slow]').textContent=D.slow?'보통 빠르기로':'천천히 읽기';
  if(w==='b'||mute||rest)return;
  setTimeout(()=>{if(my!==turn||page!=='duet')return;speak(t,ok=>{if(my!==turn||page!=='duet')return;if(!ok){mute=true;return show()}if(w==='a'){i++;show()}})},i?450:900)};
 duet.act=a=>{if(a==='step'){if(i===N-1)return ext?close():choose();i++}else if(a==='prev')i=Math.max(0,i-1);else if(a==='swap'){first=D.first=first?0:1;keep();i=0}else if(a==='slow'){D.slow=!D.slow;keep()}else if(a==='rest')rest=!rest;show()};
 if(oni&&(!TTS||!window.SpeechSynthesisUtterance))mute=true;
 shut.push(()=>{turn++;delete root.dataset.mode});show()}
/* 마음에 한 절 담기 */
function choose(all){const s=SC[scene()];let pick=s.k;
 const paint=()=>{draw('choose','<h2>'+(all?'담고 싶은 절을 눌러 주세요':'오늘 이 말씀을 담아 갈까요?')+'</h2>'+(all?'<div class="mw-pick">'+s.v.map((t,i)=>'<button type="button" data-a="pick:'+(s.a+i)+'"><sup>'+(s.a+i)+'</sup>'+esc(bare(t))+'</button>').join('')+'</div>':'<blockquote class="mw-big"><p>'+esc(bare(s.v[pick-s.a]))+'</p><cite>'+vref(s,pick)+'</cite></blockquote><div class="mw-bar">'+B('all','다른 절 고르기')+B('keep','마음에 담기','mw-main" data-f="')+'</div><div class="mw-foot">'+B('pray','담지 않고 기도하기')+'</div>'),{step:'word',back:word})};
 finish();choose.pick=v=>{pick=v;all=false;paint()};choose.keep=()=>{const t=s.v[pick-s.a],r=vref(s,pick);D.kept=D.kept.filter(k=>k.r!==r);D.kept.push({r,t,d:day()});keep();window.MyonAttic?.keep?.(s.n+pick).catch(()=>{});pray()};paint()}
function finish(){const i=scene();if(D.done.at(-1)?.d===day()&&D.done.at(-1).i===i)return;D.done=[...D.done.filter(x=>x.i!==i),{i,d:day()}];keep()}
/* 3 기도: 적지 않는다 */
function pray(){const s=SC[scene()],k=D.kept.at(-1),t=k&&k.d===day()?k:{t:s.v[s.k-s.a],r:vref(s,s.k)};draw('pray','<h2>이 말씀을 붙들고 기도합니다</h2><blockquote class="mw-big"><p>'+esc(bare(t.t))+'</p><cite>'+esc(t.r)+'</cite></blockquote><p class="mw-hook">눈을 감고 천천히 말씀드리세요. 아무것도 적히지 않아요.</p>'+B('lord','주기도문으로 마치기','mw-main" data-f="')+'<div class="mw-foot">'+B('church','바로 예배 영상으로')+'</div>',{step:'pray'})}
function lord(n=0){draw('lord','<p class="mw-eye">주기도문</p><p class="mw-lord">'+esc(LORD[n]).replace(/&#10;|\n/g,'<br>')+'</p><div class="mw-bar">'+(n?B('lord:'+(n-1),'앞으로'):'')+(n<LORD.length-1?B('lord:'+(n+1),'다음','mw-main" data-f="'):B('church','신양교회 예배로','mw-main" data-f="'))+'</div>'+(n===LORD.length-1?'<div class="mw-foot">'+B('end','여기서 마치기')+'</div>':''),{step:'pray',back:pray})}
function end(){const s=SC[next()],r=readToday();over=null;draw('end','<div class="mw-hero"><p class="mw-eye">오늘 예배를 드렸어요</p><h1>평안한 하루 되세요</h1>'+(r?'<div class="mw-tom"><small>내일의 장면</small><b>'+esc(s.t)+'</b><p>'+esc(s.h)+'</p></div>':'')+'</div>'+B('close','기도실로 돌아가기','mw-main" data-f="')+(r?'':'<div class="mw-foot">'+B('word','오늘 말씀 읽기')+'</div>'))}
function listAll(){const n=now(),d=new Set(D.done.map(x=>x.i));draw('list','<h2>마흔 장면</h2><div class="mw-list">'+SC.map((s,i)=>'<button type="button" data-a="scene:'+i+'" class="'+(d.has(i)?'read':'')+'"'+(i===n?' aria-current="true"':'')+'><i>'+(i+1)+'</i><span><b>'+esc(s.t)+'</b><small>'+ref(s)+(i===n?' · 오늘':d.has(i)?' · 읽음':'')+'</small></span></button>').join('')+'</div>');$('[aria-current=true]')?.scrollIntoView({block:'center'})}
function act(a){const [k,v]=a.split(':');if(k==='praise')praise();else if(k==='word')word();else if(k==='duet')duet(v);else if(k==='solo')solo();else if(k==='hear')solo.hear();else if(k==='choose')choose();else if(k==='all')choose(true);else if(k==='pick')choose.pick(+v);else if(k==='keep')choose.keep();else if(k==='pray')pray();else if(k==='lord')lord(+(v||0));else if(k==='church')church();else if(k==='tab')page==='praise'?praise(v):church(v);else if(k==='end')end();else if(k==='list')listAll();else if(k==='scene'){over=+v;word()}else if(k==='more'){over=next();word()}else if(k==='bible'){close();location.hash='prayer/read'}else if(k==='close')close();else duet.act(k)}
/* 바깥 영상 단추: 시험실의 바깥 주소 막기보다 먼저 받아, 새 창으로만 연다 */
addEventListener('click',e=>{if(root&&e.target.closest?.('.mw-out'))e.stopPropagation()},true);
const pop=()=>{if(!root)return;if(page!=='home'&&from!==close){history.pushState({mw:1},'');from()}else close(true)};
function make(){if(root)return;root=el('div','','<div class="mw-pic" aria-hidden="true"></div><header><button type="button" class="mw-back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="mw-name"></span><ol class="mw-steps"></ol><button type="button" class="mw-x" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><main></main>');
 root.id='mw';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','오늘의 예배');const h=seoul().getUTCHours(),l=document.querySelector('[data-house-light][aria-pressed=true]')?.dataset.houseLight,eve=l==='day'?false:l==='evening'?true:h>=19||h<6;root.classList.toggle('eve',eve);root.style.setProperty('--pc','url('+here+'v12/prayer-pc'+(eve?'-eve':'')+'.webp)');root.style.setProperty('--ph','url('+here+'v12/prayer-phone'+(eve?'-eve':'')+'.webp)');
 body=$('main');root.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.mw-x'))return close();if(b.matches('.mw-back'))return page==='home'?close():from();if(b.dataset.a)act(b.dataset.a)};
 root.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();close()}else if(e.key==='Tab'){const L=[...root.querySelectorAll('button:not(:disabled),a,iframe')].filter(x=>x.offsetParent);if(e.shiftKey&&document.activeElement===L[0]){e.preventDefault();L.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===L.at(-1)){e.preventDefault();L[0].focus()}}};
 make.last=document.activeElement;document.body.append(root);document.documentElement.classList.add('mw-on');history.pushState({mw:1},'');hist=true;addEventListener('popstate',pop);navigator.wakeLock?.request('screen').then(w=>{if(root)lock=w;else w.release()}).catch(()=>{})}
function close(popped){if(!root)return;clean();removeEventListener('popstate',pop);root.remove();root=null;over=null;document.documentElement.classList.remove('mw-on');lock?.release();lock=null;if(hist&&popped!==true&&history.state?.mw)history.replaceState(null,'');hist=false;make.last?.isConnected&&make.last.focus({preventScroll:true})}
const open=()=>{if(!SC.length)return false;make();home();return true};
/* 성경 전체에서 읽던 장을 교독으로: {b:책, c:장, a:첫 절, v:[절]} */
const read=s=>{if(!s?.v?.length)return;make();duet('oni',s)};
// 바로 여는 주소: #worship 이면 기도실을 열고 예배를 펼친다
if(location.hash==='#worship'){history.replaceState(null,'','#prayer');addEventListener('load',()=>setTimeout(open,600))}
addEventListener('hashchange',()=>{if(location.hash==='#worship'){history.replaceState(null,'','#prayer');open()}});
return {open,read,close,line:()=>SC.length?readToday()?'오늘 말씀, 마음에 담아 두셨지요?':'오늘의 장면은 「'+SC[now()].t+'」이에요.':''}})();
