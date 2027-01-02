/* 자료실 화면과 화법 책장. 이 방의 모습은 이 파일과 room/lib.css에서만 고친다.
   책 내용(book.js), 문구, 책 펼친 창, 온이는 함께 쓰는 것이라 여기 두지 않고 app.js에서 받아 쓴다 */
(window.IEROOM=window.IEROOM||{}).lib=({esc,C,view,bossIcon,svi,fi,pv,sky,SHELF,BOOK,PHRASES,TKP,job,bookBody})=>{
/* 화법 책장: 한 책장에 열두 권 */
const SVL=[['화법 책장','M4 6h17v11H11l-5 4v-4H4zM24 12h4v10h-2v4l-5-4h-7'],['보내는 글','M4 7h24v18H4zM4 8l12 9 12-9'],['이달 소식','M6 5h16v22H6zM22 10h4v14a3 3 0 0 1-3 3M10 10h8M10 15h8M10 20h5'],['약관 찾기','M7 4h13l5 5v10M7 4v24h9M11 11h8M11 16h6M21.500 27a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM25 26l4 3'],['업무 매뉴얼','M16 8c-3-3-7-3-11-3v20c4 0 8 0 11 3 3-3 7-3 11-3V5c-4 0-8 0-11 3zM16 8v20']];
const talkHit=(b,q)=>!q||(b.t+b.k+b.say).replace(/\s/g,'').includes(q)||b.k.split(' ').some(k=>k.length>1&&q.includes(k));
const tkN=(n,q)=>BOOK.slice(n*12,n*12+12).filter(b=>talkHit(b,q)).length;
const tkTabs=()=>{const q=view.talk.replace(/\s/g,'');return SHELF.map((x,n)=>`<button data-a="ts:${n}" aria-pressed="${n===view.ts}"${q&&!tkN(n,q)?' class="no"':''}>${x[0]}${q?`<em>${tkN(n,q)}</em>`:''}</button>`).join('')};
const tkBooks=()=>{const q=view.talk.replace(/\s/g,''),s=SHELF[view.ts];return TKP.map((p,k)=>{const i=view.ts*12+k,b=BOOK[i];return `<button class="bkb tk ${s[k<6?2:3]}${talkHit(b,q)?'':' dimb'}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%" data-a="tk:${i}" aria-label="${esc(b.t)} 책"><span class="nm">${esc(b.t)}</span></button>`}).join('')};
const sfImg=()=>view.ts%2?`<img src="img/sf_talk2.webp" width="1800" height="640" alt="${SHELF[view.ts][0]} 책장. 책 열두 권이 두 줄로 꽂혀 있습니다">`:`<img src="img/sf_talk.webp" width="1800" height="640" alt="${SHELF[view.ts][0]} 책장. 책 열두 권이 두 줄로 꽂혀 있습니다">`;
const talkPic=()=>`<div class="tkt ie14-fit-tabs" role="group" aria-label="책장 고르기">${tkTabs()}</div><div class="lou shf ie14-shelf-fit"><div class="lp">${sfImg()}<div class="ie14-shelf-quarters" aria-hidden="true">${Array.from({length:4},()=>`<div class="ie14-shelf-quarter">${sfImg()}</div>`).join('')}</div><div id="tkb">${tkBooks()}</div></div></div><div class="shb"><button data-a="lb:">‹ 방으로</button><span class="tkc">${SHELF[view.ts][1]}</span><input id="lq" type="search" placeholder="모든 책장에서 찾기. 예: 비싸요, 갑상선" aria-label="화법 찾기" value="${esc(view.talk)}" autocomplete="off"></div>`;
function talk(){if(view.open!=null)return `<button data-a="book:x">‹ 책 목록</button><h2 style="margin:12px 0 6px">${esc(BOOK[view.open].t)}</h2>${bookBody(view.open)}`;
 const q=view.talk.replace(/\s/g,''),l=BOOK.map((b,i)=>[b,i]).filter(([b])=>talkHit(b,q)),bt=([b,i])=>{const s=SHELF[i/12|0];return `<button class="${s[i%12<6?2:3]}" data-a="book:${i}">${esc(b.t)}</button>`};return q?`<div class="bk">${l.map(bt).join('')||'아직 책이 없습니다.'}</div>`:`<div class="tkt sm" role="group" aria-label="책장 고르기">${tkTabs()}</div><div class="bk">${l.slice(view.ts*12,view.ts*12+12).map(bt).join('')}</div>`}
function scene(){
 const k=sky()||'day',act=['lb:1','tophr',fi('월별 소식지'),fi('약관'),fi('업무 매뉴얼')],bar=`<nav class="svc" aria-label="자료실 바로가기">${SVL.map((x,q)=>`<button data-a="${act[q]}">${svi(x)}<span>${x[0]}</span></button>`).join('')}</nav>`;
 if(view.lb)return talkPic()+bar;
 return `<div class="lou in lb"><div class="lp"><img src="img/bk.webp" width="1800" height="640" alt="자료실. 바다 창 옆으로 책이 가득한 책장 두 개와 이달 소식 게시판, 긴 열람 탁자가 있습니다">${k==='evening'?'':pv('kw_'+k,235,90,150,410)}<span class="np a">화법 책장</span><span class="np b">약관과 매뉴얼</span><b class="nt">이달 소식과 시책</b></div><button class="hs" style="left:26.8%;top:9%;width:20.2%;height:72%" data-a="lb:1" aria-label="화법 책장 펼치기"></button><button class="hs" style="left:48.8%;top:22%;width:14%;height:32%" data-a="${act[2]}" aria-label="이달 소식과 시책"></button><button class="hs" style="left:64.6%;top:9%;width:20.4%;height:72%" data-a="${act[3]}" aria-label="약관과 매뉴얼"></button><button class="o3" data-a="oni" aria-label="온이에게 문의"></button></div>`+bar}
/* 책장을 펼쳤을 때 아래쪽: 상담 화법과 보내는 글 */
const shelf=()=>`<div class="two"><div><div class="box" id="talk"><h2>상담 화법 <small>나온 작성 초안</small></h2><input id="tq" type="search" placeholder="고객님이 하신 말을 적어 보세요. 예: 비싸요" aria-label="화법 찾기" value="${esc(view.talk)}" autocomplete="off"><div id="tl" style="margin-top:12px">${talk()}</div></div><div class="box" id="phr"><h2>보내는 글</h2>${PHRASES.map((p,i)=>job(p[0],p[1]+'께',`<button class="soft" data-a="phrase:${i}">복사</button>`)).join('')}<button class="soft" style="margin-top:10px" data-a="hphr">업무 문구 모두 보기</button></div></div></div>`;
/* 자료실 첫 화면. 자료만 두고, 옮긴 기능은 원래 자리에 그대로 있다 */
const groups=[
 ['화법 책장','11개 분야, 132개 항목','pcnav:mgr',[
  ['lb:1','상담 화법 책장 펼치기','고객님 말씀에 답하는 법','pcnav:mgr'],['htop','자주 하는 상담','자주 나오는 질문과 답','pcnav:mgr'],['libshow:phr','보내는 글','고객님께 보내는 문구 복사','eng:diary'],['eng:copy','내 문구와 즐겨찾기','','eng:diary']]],
 ['보험 전문자료','약관, 질병, 청구','pcnav:anal',[
  ['mvyk','약관과 인수기준 찾기','약관 원문, 보험사 공시실','pcnav:anal'],['eng:flow','질병과 치료 상담북','담보별 책장','room:lib'],['hcg','청구 길잡이','','menu:3']]],
 ['월별 영업자료','이번 달 소식','menu:0',[
  ...(window.IENEWS?[['mno:','이달의 소식','지난달과 달라진 것만','menu:0','신상품새로나온바뀐판매중지변경개정종료새상품'],['mno:c','보험료 비교','조건이 같은 것끼리','menu:0','가격견적싼']]:[]),['eng:news','월별 소식지','','menu:0'],['eng:deal','월별 시책','','menu:0']]],
 ['업무 자료','매뉴얼, 양식, 링크','x:folder',[
  ['hmb:전체','업무 매뉴얼','','eng:diary'],['hlk','공식 링크와 내 바로가기','','oall'],['libdrive','보험 드라이브','','oall'],['eng:manual','업무 매뉴얼북','','eng:diary'],['eng:skill','교안, 양식, AI 스킬','','oall'],['eng:links','공식 확인 링크','','oall'],['eng:tools','내 업무도구','','oall']]]
];
/* 대표님 화면에서만 업무 자료 맨 위에 한 줄 더 보인다(room/dg.js). 원래 자료는 그대로 둔다 */
const DG=['dgo','드라이브·수파베이스 사용법','온이가 그림으로 알려 드려요','eng:diary','무료유료차이저장공간용량백업사용설명서'],grp=()=>window.IEDG?.mine()?groups.map((g,i)=>i===3?[g[0],g[1],g[2],[DG,...g[3]]]:g):groups;
const ret=()=>view.fr&&view.who&&C[view.who]?view.fr:null;
const tile=([a,t,d,k])=>`<button class="ie12-lib-item" data-a="${a}">${bossIcon(k)}<span><b>${t}</b>${d?'<small>'+d+'</small>':''}</span><span aria-hidden="true">›</span></button>`;
/* 살아 움직이는 자료실: 책장 넷이 곧 단추다. 찾으면 온이가 그 책장으로 가서 책을 가져와 펼친다.
   걷는 동안에 결과를 미리 "찾았다"고 하지 않고, 없으면 없다고 말한다. 화면을 누르면 바로 결과로 간다. 새로 남기는 기록은 없다 */
const SN=['화법','전문자료','영업자료','업무자료'],AT=['화법','전문자료','영업자료','업무자료'].map(x=>x+' 책장'),fl=s=>String(s||'').replace(/\s/g,'').toLowerCase();
let st={s:null,q:'',r:null,ph:'',t:0},$=null,X=null,calm=()=>true;
/* 오늘의 화법: 날짜로 한 권씩. 나이, 직업, 담보, 고객님 말씀 책장에서 고른다 */
const today=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%Math.min(48,BOOK.length)};
function find(raw){const q=fl(raw);if(!q)return null;
 const it=[...grp().flatMap((g,s)=>g[3].map(x=>({s,a:x[0],t:x[1],w:x[4]}))),...(window.IECLASS?[{s:0,a:'tco:',t:'강의실',w:'화법교실과외교육수업연습'},...IECLASS.docs.map(t=>({s:0,a:'tco:'+t,t,w:''}))]:[])].filter(x=>fl(x.t).replace('·','').includes(q.replace('·',''))||fl(x.t).includes(q)||x.w&&q.length>1&&(x.w.includes(q)||/수파베이스/.test(q)&&!/^(mno|tco)/.test(x.a))),
  bs=BOOK.map((b,i)=>({i,p:fl(b.t)===q?4:fl(b.t).includes(q)?3:b.k.split(' ').some(k=>fl(k)===q)?2:talkHit(b,q)||talkHit(b,raw.trim())?1:0})).filter(x=>x.p).sort((a,b)=>b.p-a.p||a.i-b.i);
 return {q:raw.trim(),it,bs:bs.map(x=>x.i),s:bs.length&&(!it.length||bs[0].p>2)?0:it.length?it[0].s:null,i:bs.length&&(!it.length||bs[0].p>2)?bs[0].i:null}}
const live=()=>st.r&&st.q===view.talk;
const note=(k,v)=>v?`<div><small>${k}</small><p>${esc(v)}</p></div>`:'';
function panel(){const r=st.r;if(!r||!live()||st.ph==='go'||st.ph==='bring')return '';
 const al=r.bs.filter(i=>i!==r.i),chips=[...r.it.map(x=>`<button data-a="${x.a}">${esc(x.t)} <small>${SN[x.s]}</small></button>`),...al.slice(0,r.i==null?8:6).map(i=>`<button data-a="lbop:${i}">${esc(BOOK[i].t)}</button>`)].join(''),more=r.bs.length>8?`<button class="mo" data-a="libshow:talk">화법 ${r.bs.length}권 모두 보기 ›</button>`:'';
 if(r.i==null)return `<section class="lbk no" aria-label="찾은 자료"><h2 tabindex="-1">${chips?`‘${esc(r.q)}’ 자료예요`:`‘${esc(r.q)}’ 자료는 아직 없어요`}</h2>${chips?'':'<p class="s">다른 말로 찾아 보시거나 온이에게 물어보세요.</p>'}<div class="ch">${chips||'<button data-a="oni">온이에게 묻기</button>'}${more}</div><button class="cl" data-a="lbcl">닫기</button></section>`;
 const b=BOOK[r.i];return `<section class="lbk" aria-label="펼친 책"><h2 tabindex="-1">${esc(b.t)} <small>${st.td?'오늘의 화법':'화법 책장'}, ${esc(SHELF[r.i/12|0][0])}</small></h2><div class="lbg"><div>${note('이렇게 말씀드려요',b.say)}${note('여쭤보세요',b.ask)}</div><div>${note('쉽게 말하면',b.easy)}${note('확인할 것',b.chk)}</div></div><div class="ac"><button class="go" data-a="tkcopy:${r.i}">한마디 복사</button><button data-a="tk:${r.i}">책 전체 보기</button>${window.IECLASS?.of(b.t)>=0?`<button data-a="tco:${esc(b.t)}">강의실에서 해 보기</button>`:''}<button data-a="lbcl">책 덮기</button></div>${chips?`<div class="ch"><span>함께 있는 자료</span>${chips}${more}</div>`:''}</section>`}
/* 온이(노아 06차): 서 있기, 책장에서 책 꺼내기, 안고 걸어와 서기. 꺼낼 책이 있을 때만 책을 꺼낸다. 왼쪽 두 책장은 오른편에 서서 뒤집은 그림으로 꺼낸다 */
function oni(){const r=live()?st.r:null,ph=st.ph,book=!!r&&r.i!=null&&!r.ty,s=ph==='go'||r&&!book?r?.s:book?null:st.s,at=s==null?'c':s,mir=(book?r.s:s)<2&&(book||s!=null),
  k=!book?'sd':ph==='go'?'pu':ph==='bring'?'ca':'hd',
  say=ph==='go'?(r.s==null?'찾고 있어요':`<span>${AT[r.s]}에서 </span>찾고 있어요`):ph==='bring'?'찾았어요':r&&!r.ty?(r.s==null?'그 자료는 아직 없어요':book?'이 책에 있어요':'이 책장에 있어요'):st.s!=null&&!r?`${AT[st.s]}이에요`:'무엇을 찾아 드릴까요?',
  al={sd:'온이에게 묻기',pu:'책을 꺼내는 온이. 온이에게 묻기',ca:'책을 안고 걸어오는 온이. 온이에게 묻기',hd:'책을 안고 있는 온이. 온이에게 묻기'}[k];
 return `<button class="lbo ${k}${mir?' mi':''}" data-a="oni" style="--x:var(--p${at});--f:var(--p${book?r.s:at})" aria-label="${al}"><i></i></button><span class="lbb${at==='c'?' c':ph==='go'?'':' lbn'}" data-k="${at}" role="status" style="--x:var(--p${at})">${say}</span>`}
const onS=()=>st.r&&live()?st.r.s:st.s;
const art=()=>{const d=today(),b=BOOK[d];return `<div class="lbs" data-ph="${st.ph}"><div class="lbi"><div class="lbd"><button class="w" data-a="lbtd"><small>오늘의 화법</small><span>${esc(b.say)}</span></button><button data-a="${window.IENEWS?'mno:':'eng:news'}"><small>이달 소식</small><span>${window.IENEWS?'달라진 것 보기':'월별 소식지'} ›</span></button><button data-a="eng:deal"><small>이달 시책</small><span>월별 시책 ›</span></button></div>${SN.map((n,i)=>`<button class="lbh h${i}" data-a="lbsh:${i}" aria-pressed="${onS()===i}" aria-label="${AT[i]} 보기"><b>${n}</b><img src="img/lib-s${i+1}.webp?v=2" width="400" height="624" alt=""></button>`).join('')}<div class="lbz">${oni()}</div>${ret()?'<button class="go lbr" data-a="'+ret()+'">상담으로 돌아가기</button>':''}</div></div>`};
function paint(){const w=$('.lbs');if(!w)return;w.dataset.ph=st.ph;$('.lbz').innerHTML=oni();const o=onS();document.querySelectorAll('.lbh').forEach((e,i)=>e.setAttribute('aria-pressed',o===i));$('#lbp').innerHTML=panel();const g=$('.ie12-lib-categories');if(g)g.dataset.s=st.s??0;document.querySelectorAll('.ie12-lib-category').forEach((e,i)=>e.classList.toggle('on',st.s===i))}
const stop=()=>{clearTimeout(st.t);st.t=0};
function done(){stop();st.ph='';paint();const p=$('#lbp .lbk');if(p){$('h2',p)?.focus({preventScroll:true});p.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}}
function go(){const v=$('#tq')?.value??view.talk;view.talk=v;stop();const r=find(v);st.td=0;if(!r){st.r=null;st.ph='';paint();return $('#tq')?.focus()}
 st.q=v;st.r=r;if(innerWidth<821)document.activeElement?.blur?.();if(r.s!=null)st.s=r.s;if(calm()||!$('.lbs'))return done();
 st.ph='go';paint();$('.lbs').scrollIntoView({block:'nearest'});st.t=setTimeout(()=>{if(!$('.lbs'))return done0();if(r.s==null||r.i==null)return done();st.ph='bring';paint();st.t=setTimeout(done,1150)},900)}
const done0=()=>{stop();st.ph=''};
/* 적는 동안에는 이름만 바로 보여 드리고, 온이는 "찾기"를 누르셨을 때만 움직인다 */
function typed(){stop();st.ph='';const r=find(view.talk);if(!r){st.r=null;return paint()}st.q=view.talk;st.td=0;st.r={...r,i:null,s:null,bs:r.bs,ty:1};if(!$('#lbp'))return;$('#lbp').innerHTML=r.it.length||r.bs.length?panel():''}
function open(i,td){stop();i=+i;st.td=td?1:0;const r=live()&&st.r;st.q=view.talk;st.r={q:view.talk,it:r?r.it:[],bs:r?r.bs:[i],s:0,i};st.s=0;st.ph='';done()}
function wire(o){({$,X,calm}=o);Object.assign(X,{lbgo:go,tco(t){if(!window.IECLASS)return;IECLASS.open(t||'');view.tc=1;op=1;X.lb(null)},tcx(){view.tc=0;X.lb(null)},mno(t){if(!window.IENEWS)return;if($('#sheet:not([hidden])'))X.shut?.();IENEWS.open(t||'');view.mn=1;view.tc=0;om=1;X.lb(null)},mnq(){view.mn=0;X.lb(null)},lbop(i){open(i)},lbtd(){open(today(),1)},lbcl(){stop();st.r=null;st.ph='';st.td=0;view.talk='';const t=$('#tq');if(t)t.value='';paint();t?.focus({preventScroll:true})},
 lbsh(n){stop();st.s=+n;st.r=null;st.ph='';st.td=0;view.talk='';const t=$('#tq');if(t)t.value='';paint();const c=document.querySelectorAll('.ie12-lib-category')[st.s];c?.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}});
 document.addEventListener('pointerdown',e=>{if(st.ph&&!e.target.closest('#ie11lib-search'))done()})}
/* 강의실(room/class.js): 자료실 안의 방. 다른 방에 다녀오면 자료실 첫 화면부터 보인다 */
let op=0,om=0;const door=()=>window.IECLASS?'<button class="tc-door" data-a="tco:"><img src="img/class/door.webp" width="240" height="150" alt=""><span><b>강의실</b><small>고객님 만나기 전, 지점장님과 1:1</small></span><i aria-hidden="true">›</i></button>':'';
function room(){
 if(view.tc&&window.IECLASS&&(op||$?.('#tcr'))){op=0;return `<div id="tcr">${IECLASS.page()}</div>`}view.tc=0;
 if(view.mn&&window.IENEWS&&(om||$?.('#mnr'))){om=0;return `<div id="mnr">${IENEWS.page()}</div>`}view.mn=0;
 const search=`<form class="ie11-lib-search" id="ie11lib-search"><input id="tq" type="search" placeholder="자료 찾기 · 예: 고지의무" aria-label="자료 찾기" value="${esc(view.talk)}" autocomplete="off"><button class="go" type="button" data-a="lbgo">찾기</button></form>`;
 if(!$||!$('.lbs')){done0();if(!live())st.s=null}
 /* 네 묶음을 접지 않고 모두 보인다. 많은 묶음만 셋째 다음을 더 보기에 둔다. 휴대폰에서는 고른 책장의 묶음만 보인다 */
 const group=([title,desc,icon,items],k)=>{const n=items.length>4?(items[0]===DG?4:3):items.length;return `<section class="ie12-lib-category${st.s===k?' on':''}"><header>${bossIcon(icon)}<h2>${title}</h2><small>${desc}</small></header><div class="ie12-lib-items">${items.slice(0,n).map(tile).join('')}</div>${items.length>n?`<details class="ie12-lib-more"><summary>더 보기 <small>${items.length-n}가지</small></summary><div class="ie12-lib-items">${items.slice(n).map(tile).join('')}</div></details>`:''}</section>`};
 const books=`<div class="ie11-lib-sections"><details id="ie11-lib-talk" class="ie11-lib-section"><summary>상담 화법 <small>초안이니 말씀에 맞게 고쳐 쓰세요</small></summary><div id="talk"><div id="tl">${talk()}</div></div></details><details id="ie11-lib-phr" class="ie11-lib-section"><summary>보내는 글</summary><div id="phr">${PHRASES.map((p,i)=>job(p[0],p[1]+'께',`<button class="soft" data-a="phrase:${i}">복사</button>`)).join('')}<button class="soft" data-a="hphr">업무 문구 모두 보기</button></div></details></div>`;
 return `<div class="ie11-lib-grid ie11-lib-simple ie12-library"><div class="lbx">${art()}</div>${search}<div id="lbp">${panel()}</div>${door()}<div class="ie12-lib-categories" data-s="${st.s??0}">${grp().map(group).join('')}</div>${books}</div>`;
}
return {wire,typed,room,shelf,scene,talk,tkN,tkTabs,tkBooks,sfImg}};
