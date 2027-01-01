// 안내하는 이와 묻고 답하기: 안내를 누르면 기능 목록 대신 그 사람의 한마디와 물을 말 셋이 나온다. 모든 기능은 "할 수 있는 일 모두 보기"에 그대로 있다.
// AI가 아니다. 집마다 적어 둔 말(minju/esther-talk.js, mina47/oni-talk.js)에서 고르고, 이 기기의 기록은 개수와 오늘 할 일만 읽는다. 적은 말은 저장하거나 보내지 않는다.
window.MyonGuideTalk=(()=>{'use strict';const base=document.currentScript.src;
return function start(K){const S=window.MyonFamily,stage=document.querySelector('#stage');if(!S||!stage||window.MyonGuide)return;
{const c=document.createElement('link');c.rel='stylesheet';c.href=new URL('guide-talk.css?v=1',base).href;document.head.append(c)}
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>',GO='M5 12h14M13 6l6 6-6 6',EAR='M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11',ASK='M12 19V5M6 11l6-6 6 6';
const EN=K.english,store=window.MYON30Storage,KEY='myon-guide-'+S.C.id+'-v1';let set={lang:'ko',voice:false};try{set={...set,...JSON.parse(store.getItem(KEY)||'{}')}}catch{}if(!EN)set.lang='ko';
const keep=()=>{try{store.setItem(KEY,JSON.stringify(set))}catch{}},en=()=>set.lang==='en',fill=(s,v)=>v?s.replace(/\{(\w)\}/g,(_,k)=>v[k]):s,T=(s,v)=>en()?EN.t(s,v)??fill(s,v):fill(s,v).replace(/(\d분)야/g,'$1이야'),name=s=>en()?EN.text(s):s;
/* 이미 있던 말: 방에서 하는 한마디(family-stage의 say)와 이야기 창의 글을 고른 말로 */
if(EN)Object.defineProperty(S.C,'words',{get:()=>en()?EN.lines:undefined});
const was=new WeakMap(),swap=(o,k,get,put)=>{const m=was.get(o)||{},now=get(),ko=m[k]&&m[k].en===now?m[k].ko:now;if(!ko)return;if(en()){const e=EN.text(ko);if(e!==ko){m[k]={ko,en:e};was.set(o,m);if(now!==e)put(e)}}else if(now!==ko)put(ko)};
function dress(r){if(!r||r.matches('.map60'))return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(!n.parentElement.closest('.st-todo,.cap,[data-gt-ko]')){const x=n;swap(x,'t',()=>x.data,v=>{x.data=v})}for(const i of r.querySelectorAll('input[placeholder],[aria-label]'))for(const a of ['placeholder','aria-label'])if(i.hasAttribute(a))swap(i,a,()=>i.getAttribute(a),v=>i.setAttribute(a,v))}
const DRESS=EN?[stage.querySelector('.st-card'),...document.querySelectorAll(K.sheets)]:[];for(const r of DRESS){new MutationObserver(()=>dress(r)).observe(r,{childList:true,subtree:true});dress(r)}
/* 집의 기능으로 데려가기 */
const nest=()=>window.MyonNest,shut=()=>window.MyonLens.close(),run=t=>{shut();nest().run(t)};
// 그 방으로 가서 물건을 대신 눌러 준다
function thing(room,label){shut();const from=S.room();if(from!==room)S.go(room);let n=0;const look=()=>{if(S.room()!==room||++n>40)return;const b=[...S.world().querySelectorAll('.st-hit')].find(b=>b.dataset.n===label);if(!b||stage.dataset.lens||stage.classList.contains('ln-walk'))return setTimeout(look,150);b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))};setTimeout(look,from===room?480:900)}
const X={S,T,en,run,thing,shut,go:h=>{shut();S.go(h)},call:n=>()=>{location.href='tel:'+n},speak,hour:S.hour,day:S.day,
 clock:z=>{const a=S.at(z);return say12(a.h,a.m)},at:S.at,say12:(h,m=0)=>say12(h,m)};
const say12=(h,m)=>en()?(h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM'):(h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'');
function speak(t,l=set.lang){return EN?EN.speak(t,l):S.speak(t,'ko-KR')}
/* 먼저 건네는 말: 집에 들어와 처음 한 번만. 말풍선을 누르면 그 이야기로 이어진다 */
let offer=null,told=false,tellT;
function tell(){clearTimeout(tellT);if(told||!S.room())return;tellT=setTimeout(()=>{if(told||stage.hidden||stage.dataset.lens||stage.dataset.swing||stage.dataset.sleep||!stage.querySelector('.st-card').hidden||document.querySelector('dialog[open]'))return tell();const o=K.first(X);if(!o)return;told=true;offer=o;S.say(T(o.t,o.v));S.wave()},5200)}
{const b=stage.querySelector('.st-say'),e=en()&&EN.t(b.textContent);if(e)b.textContent=e}
new MutationObserver(tell).observe(stage,{attributes:true,attributeFilter:['data-room','hidden']});tell();
/* 묻고 답하는 창 */
let last=null;
function answer(q){const s=q.toLowerCase().replace(/[‘’]/g,"'"),k=s.replace(/[\s.,!?~…"'“”]/g,'');if(/^(응|어|네|그래|좋아|그러자|할래|yes|yeah|yep|sure|ok|okay)$/.test(k)&&last?.a?.length)return {run:last.a[0][1]};if(/^(아니|아니야|아니요|괜찮아|됐어|안할래|싫어|no|nope|nothanks|notnow)$/.test(k)&&last?.a?.length)return {t:K.no};for(const [r,f] of K.know)if(r.test(k)||r.test(s)){const a=typeof f==='function'?f(X,k,s):f;if(a)return a}return null}
function panel(body){body.classList.add('gt');const top=el('div','gt-top'),pic=el('span','gt-face '+S.C.id),line=el('p','gt-line'),sub=el('p','gt-sub'),acts=el('div','gt-acts'),f=el('form','ln-find gt-ask'),i=el('input'),go=el('button','gt-go'),ul=el('div','ln-do gt-do'),all=el('button','gt-all'),note=el('p','gt-note');
 {const m=el('img');m.src=S.C.guide.src;m.alt='';pic.append(m)}line.setAttribute('role','status');i.type='text';i.maxLength=200;i.autocomplete='off';i.enterKeyHint='send';go.type='submit';all.type='button';go.innerHTML=svg(ASK);top.append(pic);
 const ear=el('button','gt-ear');ear.type='button';ear.innerHTML=svg(EAR);ear.onclick=()=>{set.voice=!set.voice;keep();mark();set.voice?speak(line.textContent):S.hush()};
 if(EN){const g=el('button','gt-lang');g.type='button';g.onclick=()=>{set.lang=en()?'ko':'en';keep();DRESS.forEach(dress);last=null;S.hush();put({t:en()?'이제 영어로 말할게.':'이제 한국어로 말할게.'});words();list('')};top.append(g)}
 top.append(ear);f.append(i,go);body.append(top,line,sub,acts,f,ul,all,note);
 const mark=()=>{ear.setAttribute('aria-pressed',set.voice);ear.setAttribute('aria-label',T('소리 내어 읽기'))};let open=false;
 const words=()=>{i.placeholder=T('말을 걸거나 찾아봐');i.setAttribute('aria-label',i.placeholder);go.setAttribute('aria-label',T('물어보기'));note.textContent=T('정해 둔 말로 답해. 여기 적은 말은 남지 않아.')+(en()?' '+T('방을 열면 화면의 글은 아직 한국어야.'):'');const g=top.querySelector('.gt-lang');if(g){g.textContent=en()?'한국어로':'English';g.lang=en()?'ko':'en'}line.lang=set.lang;all.textContent=T(open?'접기':'할 수 있는 일 모두 보기');all.setAttribute('aria-expanded',open);mark()};
 const put=a=>{if(a.run)return a.run();if(a.lang&&EN){set.lang=a.lang;keep();DRESS.forEach(dress);words()}last=a;const s=T(a.t,a.v);line.textContent=s;sub.replaceChildren();sub.hidden=!a.p;if(a.p){const b=el('b','',a.p[0]);b.lang=a.p[1];sub.append(b);if(a.p[2])sub.append(el('small','',a.p[2]))}acts.replaceChildren(...(a.a||[]).slice(0,2).map(([t,g])=>{const b=el('button','',T(t));b.type='button';b.onclick=g;return b}));line.animate?.([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:380,easing:'ease-out'});if(set.voice)speak(s);body.scrollTop=0};
 const src=nest().source(),can=[...src.list.map(x=>x[0]),K.call[0]].filter((t,n,L)=>L.indexOf(t)===n),sound=src.sound&&'소리 '+(src.sound.getAttribute('aria-pressed')==='true'?'끄기':'켜기'),DO={[K.call[0]]:()=>{shut();K.call[1](X)},...(sound?{[sound]:()=>{shut();nest().source().sound.click()}}:{}),...(src.plain?{'예전 화면으로 보기':()=>{shut();nest().source().plain.click()}}:{})},every=[...can,...Object.keys(DO).filter(t=>!can.includes(t))];
 const row=(t,g)=>{const b=el('button');b.type='button';b.append(el('span','',t));b.insertAdjacentHTML('beforeend',svg(GO));b.onclick=g;return b},flat=s=>s.toLowerCase().replace(/\s/g,''),feat=L=>L.map(t=>row(name(t),DO[t]||(()=>run(t)))),ask=q=>{i.value='';const a=answer(q);if(a){put(a);list('')}else{put({t:'그건 내가 아직 모르는 말이야. 지어내지 않을게. 이 중에 비슷한 게 있어?'});const w=q.toLowerCase().split(/\s+/).map(flat).filter(x=>x.length>1),g=every.filter(t=>w.some(x=>flat(t).includes(x.slice(0,2))||en()&&x.length>3&&flat(name(t)).includes(x)));g.length?ul.replaceChildren(...feat(g.slice(0,3))):list('')}};
 const list=v=>{const k=flat(v);if(k){const g=every.filter(t=>flat(t).includes(k)||flat(name(t)).includes(k));ul.replaceChildren(...feat(g.slice(0,4)))}else ul.replaceChildren(...(open?feat(every):K.chips(X).slice(0,3).map(q=>row(T(q),()=>{const a=answer(q);a&&put(a)}))));ul.classList.toggle('ask',!k&&!open)};
 i.oninput=()=>list(i.value.trim());f.onsubmit=e=>{e.preventDefault();const q=i.value.trim();q?ask(q):i.focus()};all.onclick=()=>{open=!open;i.value='';list('');words()};
 words();list('');put(offer||K.hello(X));offer=null;const ob=new MutationObserver(()=>{if(!body.isConnected){ob.disconnect();S.hush();last=null}});ob.observe(stage,{childList:true})}
// 안내를 누르면 이 창을 연다(lens.js의 기능 목록보다 먼저 받는다)
addEventListener('click',e=>{if(!e.target.closest?.('.st-oni')||!window.MyonLens||!nest()?.source||!stage.classList.contains('lens')||stage.dataset.pray||stage.dataset.sleep||stage.dataset.swing||stage.dataset.tv)return;e.stopImmediatePropagation();e.preventDefault();if(stage.dataset.lens)return;told=true;S.chime(659,784);stage.classList.add('gt-on');window.MyonLens.show(stage.querySelector('.st-oni'),{title:K.title,pc:[.2,.7],ph:[.5,.3],zpc:1,zph:1,cls:'ask gt-panel'},panel)},true);
window.MyonGuide={answer,ctx:X,lang:l=>{if(EN&&l){set.lang=l;keep();DRESS.forEach(dress)}return set.lang}}}})();
