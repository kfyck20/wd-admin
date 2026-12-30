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
 ['화법 책장','상담 화법 · 고객에게 보내는 글','pcnav:mgr',[
  ['lb:1','상담 화법','기존 그림책장','pcnav:mgr'],['htop','자주 하는 상담','','pcnav:mgr'],['libshow:phr','보내는 글 · 업무 문구','','eng:diary'],['eng:copy','내 문구 · 즐겨찾기','원본 확인 중','eng:diary']]],
 ['보험 전문자료','약관 · 인수기준 · 질병 · 청구','pcnav:anal',[
  ['mvyk','약관 · 인수기준 찾기','','pcnav:anal'],['eng:flow','질병 · 치료 상담북','화법 책장 담보별','room:lib'],['hcg','청구 길잡이','','menu:3']]],
 ['월별 영업자료','소식지 · 시책','menu:0',[
  ['eng:news','월별 소식지','원본 확인 중','menu:0'],['eng:deal','월별 시책','원본 확인 중','menu:0']]],
 ['업무 자료','매뉴얼 · 양식 · 공식 자료','x:folder',[
  ['hmb:전체','업무 매뉴얼','','eng:diary'],['eng:manual','업무 매뉴얼북','원본 확인 중','eng:diary'],['eng:skill','교안 · 양식 · AI 스킬','원본 확인 중','oall'],['hlk','공식 링크와 내 바로가기','','oall'],['eng:links','공식 확인 링크','원본 확인 중','oall'],['eng:tools','내 업무도구 · 바로가기','원본 확인 중','oall'],['libdrive','보험 드라이브','원본 확인 중','oall']]]
];
const ret=()=>view.fr&&view.who&&C[view.who]?view.fr:null;
const tile=([a,t,d,k])=>`<button class="ie12-lib-item" data-a="${a}">${bossIcon(k)}<span><b>${t}</b>${d?'<small>'+d+'</small>':''}</span><span aria-hidden="true">›</span></button>`;
const art=()=>`<div class="ie11-lib-art"><img class="ie11-lib-bg" src="img/lib-room-final6.png" width="1800" height="640" alt="자료실 책장과 온이"><button class="ie13-shelf-hit" data-a="lb:1" aria-label="그림 속 화법 책장 열기"></button><button class="ie11-lib-hit" data-a="oni" aria-label="온이에게 묻기"></button>${ret()?'<button class="go ie11-lib-return" data-a="'+ret()+'">상담으로 돌아가기</button>':''}</div>`;
function room(){
 const search=`<section class="ie11-lib-searchcard"><form class="ie11-lib-search" id="ie11lib-search"><input id="tq" type="search" placeholder="화법 찾기 · 예: 고지의무" aria-label="화법 찾기" value="${esc(view.talk)}" autocomplete="off"><button class="go" type="button" data-a="libshow:talk">찾기</button></form></section>`;
 const group=([title,desc,icon,items],i)=>i===0?`<section class="ie12-lib-category ie13-shelf-card"><button class="ie13-shelf-open" data-a="lb:1" aria-label="화법 책장 열기">${bossIcon(icon)}<b>화법 책장</b><small>11개 분야 · 132개 항목</small><span class="ie12-lib-chevron" aria-hidden="true">›</span></button><details class="ie13-shelf-more"><summary>자주 하는 상담 · 보내는 글 <span aria-hidden="true">⌄</span></summary><div class="ie12-lib-items">${items.slice(1).map(tile).join('')}</div></details></section>`:`<details class="ie12-lib-category" name="ie12lib-category"><summary>${bossIcon(icon)}<b>${title}</b><small>${desc}</small><span class="ie12-lib-chevron" aria-hidden="true">⌄</span></summary><div class="ie12-lib-items">${items.map(tile).join('')}</div></details>`;
 const books=`<div class="ie11-lib-sections"><details id="ie11-lib-talk" class="ie11-lib-section"${view.talk?' open':''}><summary>상담 화법 <small>기존 책장 · 나온 작성 초안</small></summary><div id="talk"><div id="tl">${talk()}</div></div></details><details id="ie11-lib-phr" class="ie11-lib-section"><summary>보내는 글</summary><div id="phr">${PHRASES.map((p,i)=>job(p[0],p[1]+'께',`<button class="soft" data-a="phrase:${i}">복사</button>`)).join('')}<button class="soft" data-a="hphr">업무 문구 모두 보기</button></div></details></div>`;
 return `<div class="ie11-lib-grid ie11-lib-simple ie12-library"><div class="ie11-lib-top">${art()}${search}</div><div class="ie12-lib-categories">${groups.map(group).join('')}</div>${books}</div>`;
}
return {room,shelf,scene,talk,tkN,tkTabs,tkBooks,sfImg}};
