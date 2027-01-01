/* 경아를 부모님 휴대폰에 드리기. 서버 없이, 카카오톡으로 보내는 주소의 # 뒤에 이 집에 적은 것을 담는다(# 뒤는 서버로 가지 않는다).
   보내는 쪽: 부르는 말, 번호, 집 주소만 적으면 주소가 만들어진다. 받는 쪽: 한 번 누르면 채워지고, 다음 주소는 바뀐 것만 고친다(드신 약, 사진, 녹음은 그대로).
   사진과 녹음과 얼굴은 커서 주소에 담기지 않는다. 처음 받은 열쇠(k)와 다른 주소가 오면 바로 넣지 않고 진짜 경아에게 먼저 묻게 한다. */
window.ParentsGift=(()=>{'use strict';const H=window.ParentsHouse,V=window.ParentsSelf,S=window.MYON30Storage,KEY='myon-test50-parents-gift-'+H.house,ua=navigator.userAgent;
const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),talk=/KAKAOTALK/i.test(ua),app=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
let meta={};try{meta=JSON.parse(S.getItem(KEY)||'{}')||{}}catch{}
const mark=o=>{const n={...meta,...o};try{S.setItem(KEY,JSON.stringify(n))}catch{return false}meta=n;return true},inn=()=>!H.grand&&meta.role==='in';
/* 주소에 담고 꺼내기 */
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function pack(o){const u=new TextEncoder().encode(JSON.stringify(o));try{return 'z'+b64(new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()))}catch{return 'j'+b64(u)}}
async function open(s){try{if(s.length>24000)return null;let u=un(s.slice(1));if(s[0]==='z'){const r=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),L=[];let n=0;for(;;){const {done,value}=await r.read();if(done)break;if((n+=value.length)>2e5){r.cancel();return null}L.push(value)}u=new Uint8Array(await new Blob(L).arrayBuffer())}else if(s[0]!=='j')return null;return clean(JSON.parse(new TextDecoder().decode(u)))}catch{return null}}
// 밖에서 온 글이라 모양이 맞는 것만 받는다
function clean(o){const t=(v,n)=>typeof v==='string'?v.slice(0,n):'',d=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v:'',tel=v=>/^[0-9+][0-9 \-]{2,18}$/.test(v||'')?v:'',L=(v,n,f)=>Array.isArray(v)?v.slice(0,n).filter(x=>x&&typeof x==='object').map(f).filter(Boolean):null,ID=/^[\w-]{1,40}$/;if(!o||o.v!==1||!ID.test(o.k)||!ID.test(o.i)||!o.d||typeof o.d!=='object')return null;
 const s=o.d,r={plate:t(s.plate,12),home:t(s.home,80),taxi:tel(s.taxi),self:t(s.self,8),call:t(s.call,12),selfId:t(s.selfId,40),people:L(s.people,20,p=>ID.test(p.id)&&t(p.name,10)&&tel(p.phone)&&{id:p.id,name:t(p.name,10),phone:tel(p.phone)})||[]};
 const c=L(s.clinic,60,c=>ID.test(c.id)&&d(c.date)&&t(c.place,40)&&{id:c.id,person:'챙길 사람',of:t(c.of,6),place:t(c.place,40),date:d(c.date),time:/^\d\d:\d\d$/.test(c.time)?c.time:'',phone:tel(c.phone),ride:t(c.ride,10),with:t(c.with,10)}),m=L(s.meds,40,m=>ID.test(m.id)&&t(m.name,30)&&d(m.from)&&Array.isArray(m.when)&&{id:m.id,name:t(m.name,30),of:t(m.of,6),when:m.when.filter(w=>['am','noon','pm','bed'].includes(w)),from:d(m.from),until:d(m.until)}),a=L(s.asks,20,a=>ID.test(a.id)&&t(a.text,100)&&{id:a.id,text:t(a.text,100)}),v=L(s.tv,8,c=>/^[\w-]{5,60}$/.test(c.id)&&['list','video'].includes(c.kind)&&t(c.t,20)&&{id2:t(c.id2,40),t:t(c.t,20),kind:c.kind,id:c.id});
 if(c)r.clinic=c;if(m)r.meds=m;if(a)r.asks=a;if(v)r.tv=v;return {k:o.k,i:o.i,d:r}}
// 이 집에 적힌 것에서 담을 것만 고른다
function pick(care){const h=H.d,T=H.today(),d={plate:h.plate,home:h.home,taxi:h.taxi,self:V.me(),call:V.call(),selfId:V.real()?.id||'',people:h.people.map(({id,name,phone})=>({id,name,phone})),tv:h.tv};if(care){d.clinic=h.clinic.filter(c=>c.date>=T&&!c.done).map(({id,of,place,date,time,phone,ride,with:w})=>({id,of,place,date,time,phone,ride,with:w}));d.meds=h.meds.filter(m=>!m.until||m.until>=T);d.asks=h.asks}return d}
function put(g,raw){const d={...g.d},old=H.d,first=meta.role!=='in';d.people=d.people.map(p=>({...p,face:old.people.find(x=>x.id===p.id)?.face||''}));if(d.clinic){const was=old.clinic.filter(c=>c.done||c.date<H.today());d.clinic=[...was.filter(c=>!d.clinic.some(x=>x.id===c.id)),...d.clinic.map(c=>{const o=old.clinic.find(x=>x.id===c.id);return o?{...c,bring:o.bring||[],done:!!o.done}:c})]}
 if(first)Object.assign(d,{big:true,voice:true});if(!H.save(d))return false;if(!mark({role:'in',k:g.k,raw,ids:[g.i,...(meta.ids||[])].slice(0,40),at:Date.now()})){return false}try{navigator.storage?.persist?.()?.catch?.(()=>{})}catch{}return true}
/* 첫 화면에 두기. 아이폰은 지금 열린 주소를 그대로 담아 가므로(기기 안 저장이 나뉨) 받은 주소를 남겨 둔 채 더하게 한다 */
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;dispatchEvent(new Event('gift-add'))});
function app_(){if(!inn()||ios||document.querySelector('link[rel=manifest]'))return;const l=document.createElement('link');l.rel='manifest';l.href=['mine','his'].includes(H.house)?'app-'+H.house+'.webmanifest':'app-one.webmanifest';document.head.append(l)}
let U;
function mount(u){U=u;const {VIEW,el,btn,esc,page,go,say,note,ico,ring,id,ok,jo,day}=u,link=()=>decodeURIComponent(location.hash.slice(1)).split('/')[1]||'',steps=(t,L)=>el('div','script steps','<small>'+t+'</small><ol>'+L.map(x=>'<li>'+x+'</li>').join('')+'</ol>'),realBtn=()=>{const p=V.real();return btn(ico('call')+'<span>진짜 '+esc(V.me())+'에게 전화</span>',()=>p?ring({title:p.name+'에게 전화할까요?',num:p.phone,yes:'네, 전화할래요',back:''}):go('call'),'go')};
 const home=()=>{history.replaceState(null,'',location.pathname+location.search);u.route()};
 const hi=b=>{const f=el('img','giftface'),r=el('div','hi');f.src=V.ART.face;f.alt='';b.prepend(r);r.append(f,b.querySelector('h2'))};let turn=0;
 VIEW.gift=async(raw='',more)=>{const me=++turn;const g=await open(raw);if(me!==turn||link()!==raw)return;
  if(!g){const b=page('주소가 다 오지 않았어요','카카오톡에서 받은 주소를 한 번 더 눌러 주세요.');if(inn())b.append(btn('처음으로',home,'go'));return}
  if(talk&&more!=='here'){const b=page(g.d.call+', '+V.iam(g.d.self),'아래 단추를 눌러 인터넷으로 열어 주세요.');hi(b);b.append(btn(ico('next')+'<span>인터넷으로 열기</span>',()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href)},'go'),steps('안 열리면 이렇게 하세요',ios?['오른쪽 아래 공유 단추(네모에 화살표)를 누르세요','Safari(사파리)를 누르세요']:['오른쪽 아래 점 세 개를 누르세요','"다른 브라우저로 열기"를 누르세요']),btn('여기서 바로 보기',()=>go('gift/'+raw+'/here'),'no'));return}
  const mine=meta.role==='out'&&meta.k===g.k,known=(meta.ids||[]).includes(g.i);
  if(known&&(more!=='add'||app))return home();
  const busy=!inn()&&!mine&&(H.d.people.length||H.d.clinic.length||H.d.meds.length);
  if(!mine&&!known){if(inn()&&meta.k!==g.k&&more!=='yes'){const b=page('전에 받은 것과 달라요',jo(V.me(),'이','가')+' 보낸 게 맞는지 먼저 전화로 물어봐 주세요.');b.append(realBtn(),btn('아니요, 그냥 둘래요',home,'no'),btn('가족이 확인했어요, 바꿀게요',()=>go('gift/'+raw+'/yes'),'no plain'));return}
   if(busy&&more!=='yes'){const b=page('이미 적어 둔 것이 있어요','이 휴대폰에 적힌 번호와 병원 날을 받은 것으로 바꿀까요?');b.append(btn('아니요, 그냥 둘래요',home,'go'),btn('네, 바꿀게요',()=>go('gift/'+raw+'/yes'),'no'));return}
   const first=!inn();if(!put(g,raw)){page('받은 것을 적지 못했어요','휴대폰의 저장 자리가 막혀 있어요. 가족에게 보여 주세요.').append(btn('다시 해 보기',()=>u.route(),'go'));return}
   V.face();u.tools();app_();if(!first){home();u.say('새로 보내 드린 것을 적어 두었어요.');return}}
  const b=page((mine?g.d.call:V.call())+', '+V.iam(mine?g.d.self:V.me()),mine?'보내신 주소를 누르면 부모님께는 이렇게 보여요. 이 휴대폰에는 아무것도 바뀌지 않아요.':'이제 이 휴대폰에서 언제든 저를 부르세요.',{spoken:mine?'미리 보기예요.':V.call()+', '+V.iam(V.me())+'. 이제 이 휴대폰에서 언제든 저를 부르세요.'});
  hi(b);b.append(btn(ico('ear')+'<span>소리 들어 보기</span>',()=>u.read(V.call()+', '+V.iam(V.me())+'. 제 말이 잘 들리세요? 작으면 휴대폰 옆의 소리 단추를 올려 주세요.'),'go'));
  if(!app){const box=el('div','adds'),draw=()=>{box.replaceChildren();if(ask)box.append(btn('<b>첫 화면에 두기</b><small>다음부터 얼굴만 누르면 돼요</small>',async()=>{const a=ask;ask=null;a.prompt();const r=await a.userChoice.catch(()=>({}));draw();say(r.outcome==='accepted'?'첫 화면에 두었어요. 이제 얼굴 그림을 누르시면 돼요.':'괜찮아요. 나중에 하셔도 돼요.')},'no'));
    else box.append(steps('휴대폰 첫 화면에 두면 얼굴만 누르면 돼요',ios?['아래쪽 공유 단추(네모에 위로 화살표)를 누르세요. 안 보이면 점 세 개(⋯)를 먼저 누르세요','"홈 화면에 추가"를 누르세요','오른쪽 위 "추가"를 누르세요']:/SamsungBrowser/.test(ua)?['아래쪽 줄 세 개(≡)를 누르세요','"현재 페이지 추가"를 누르세요','"홈 화면"을 누르고 "추가"를 누르세요']:['오른쪽 위 점 세 개(⋮)를 누르세요','"홈 화면에 추가"를 누르세요','"추가" 또는 "설치"를 누르세요']))};draw();addEventListener('gift-add',()=>box.isConnected&&draw());b.append(box)}
  b.append(btn(mine?'다 봤어요':'시작하기',mine?()=>go('send'):home,'go'))};
 /* 보내는 화면: 꼭 필요한 셋만 묻고, 무엇이 담기는지 보여 준다 */
 VIEW.send=()=>{if(inn())return go('family');const p=V.real(),h=H.d,care=h.clinic.some(c=>c.date>=H.today()&&!c.done)||h.meds.length||h.asks.length,b=page('부모님 휴대폰에 보내기','세 가지만 적으시면 카카오톡으로 보낼 주소가 만들어져요.',{back:'family'});b.parentNode.className='fam send';
  const s=el('section'),f=el('form','','<label>부모님을 부르는 말<select name="c">'+V.CALLS.map(c=>'<option'+(c===V.call()?' selected':'')+'>'+c+'</option>').join('')+'</select></label><label>'+esc(V.me())+'의 전화번호<input name="t" type="tel" maxlength="20" placeholder="예: 010-0000-0000" required value="'+esc(H.demo?'':p?.phone||'')+'"></label><label>부모님 집 주소 (택시와 119에 말씀하실 때 보여요. 비워도 돼요)<input name="h" maxlength="80" value="'+esc(h.home)+'"></label>'+(care?'<label class="chk"><input type="checkbox" name="m" checked><span>병원 가는 날과 드시는 약도 함께 보내기</span></label>':'')+'<button>보낼 주소 만들기</button>'),out=el('section','ready');out.hidden=true;
  f.oninput=()=>{out.hidden=true};f.onsubmit=async e=>{e.preventDefault();const E=f.elements,t=E.t.value.trim();if(!ok(t))return note('전화번호를 다시 봐 주세요.');const q=V.real(),pid=q?.id||id(),people=q?H.d.people.map(x=>x.id===pid?{...x,phone:t}:x):[...H.d.people,{id:pid,name:V.me(),phone:t,face:''}];
   if(!H.save({call:E.c.value,home:E.h.value.trim(),people,selfId:pid})||!H.demo&&!mark({role:'out',k:meta.k||id()}))return note('남기지 못했어요. 저장 자리가 가득 찼을 수 있어요.');V.face();
   const d=pick(!E.m||E.m.checked),raw=await pack({v:1,k:meta.k||'demo',i:id().slice(0,8),d}),url=location.origin+location.pathname+(H.house==='one'?'':'?house='+H.house)+'#gift/'+raw,msg=d.call+', '+V.iam(d.self)+'. 아래 주소를 한 번 눌러 주세요.\n'+url;
   const has=['부르는 말: '+d.call,'전화번호: '+d.people.map(x=>x.name).join(', '),d.home?'집 주소':'',d.clinic?.length?'병원 가는 날 '+d.clinic.length+'번':'',d.meds?.length?'드시는 약 '+d.meds.length+'가지':'',d.tv.length?'텔레비전 채널 '+d.tv.length+'개':''].filter(Boolean);
   out.replaceChildren(el('h3','','보낼 준비가 됐어요'),el('ul','',has.map(x=>'<li>'+esc(x)+'</li>').join('')),el('p','small','사진과 녹음은 담기지 않아요. 찾아뵐 때 부모님 휴대폰에서 넣어 주세요. 이 주소를 받은 사람은 위의 내용을 볼 수 있으니 부모님께만 보내 주세요.'));const sent=H.demo?()=>note('예시 화면이라 보내지 않아요.'):null,copy=async()=>{try{await navigator.clipboard.writeText(msg);note('복사했어요. 카카오톡에 붙여 넣어 보내 주세요.')}catch{let a=out.querySelector('textarea');if(!a){a=el('textarea');a.readOnly=true;a.value=msg;out.append(a)}a.select();note('아래 글을 길게 눌러 복사해 주세요.')}};
   if(navigator.share)out.append(btn('카카오톡으로 보내기',sent||(()=>navigator.share({text:msg}).catch(e=>{if(e.name!=='AbortError')copy()})),'big1'));out.append(btn('글과 주소 복사하기',sent||copy,navigator.share?'soft':'big1'),btn('부모님께 보일 화면 미리 보기',()=>H.demo?note('예시 화면에서는 볼 수 없어요.'):go('gift/'+raw),'soft'));out.hidden=false;out.scrollIntoView({block:'nearest'})};
  s.append(f);b.append(s,out)};
 // 받은 휴대폰에서는 "가족이 채우는 곳"을 한 번 더 여쭙고 연다
 const fam=VIEW.family;let sure=false;VIEW.family=()=>{if(!inn()||sure)return fam();const b=page('가족이 쓰는 곳이에요','번호와 병원 날을 고치는 곳이에요.');b.append(btn('처음으로 돌아가기',()=>go(''),'go'),btn('가족이에요, 열게요',()=>{sure=true;fam()},'no'))};
 // 첫 화면에서 켤 때마다 받은 주소가 따라온다. 이미 넣은 것이면 VIEW.gift가 바로 거실로 보낸다
 const paste=()=>{const o=el('form','','<label>받은 글이나 주소 붙여 넣기<input name="u" maxlength="30000" required></label><button>넣기</button>');o.onsubmit=e=>{e.preventDefault();const m=o.elements.u.value.match(/#gift\/([\w-]+)/);if(!m)return note('보내 드린 주소가 아니에요. 다시 복사해 주세요.');go('gift/'+m[1])};return o};U.paste=paste;
 VIEW.paste=()=>{const b=page('받은 주소를 넣어 주세요','카카오톡에서 받은 글을 복사해서 아래에 붙여 넣어 주세요.');b.parentNode.className='fam';const s=el('section');s.append(paste());b.append(s)};
 app_()}
function section({sec,el,btn,go}){if(H.grand)return;if(!inn()){const s=el('section');s.append(btn('<b>부모님 휴대폰에 보내기</b><small>카카오톡으로 주소를 보내면 부모님 휴대폰에서 바로 열려요</small>',()=>go('send'),'opencal'));return s}
 const s=sec('이 휴대폰은 받은 휴대폰이에요',el('p','small','새로 보낸 주소를 누르면 여기 적힌 것이 바뀌어요. 첫 화면의 얼굴로 여는 아이폰은 주소를 복사해 아래에 붙여 넣어 주세요.'),U.paste());if(meta.raw&&!app)s.append(btn('첫 화면에 두는 법 보기',()=>go('gift/'+meta.raw+'/add'),'soft'));return null}
// 첫 화면으로 켰는데 받은 것이 없을 때(아이폰은 저장이 나뉜다) 붙여 넣을 자리를 보여 준다
const login=()=>{try{return !!sessionStorage.getItem('myon125.session')}catch{return false}},lost=()=>location.pathname.startsWith('/new/')&&app&&!login()&&!H.grand&&!meta.role&&!/^#gift\//.test(location.hash)&&!H.d.people.length;
return {mount,section,inn,lost,open,pack}})();
