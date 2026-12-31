/* 상담 전 브리핑(대표님 2026-12-25 B안). 지난 상담, 지금 할 일, 오늘 약속만 크게 보여 주고 가장 큰 단추는 하나만 둔다.
   이미 있는 고객 자료에서 읽기만 한다. 예전 브리핑에 있던 일은 하나도 빼지 않고 아이콘 여덟 개 안에 둔다. */
const BRF=({cx,$,esc,S,C,X,view,g,logs,win,next,render,toast})=>{
const I=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
/* 고객님 얼굴 자리: 등록한 사진이 있으면 작게, 없으면 어디서나 같은 기본 아이콘 */
const face=(id,c='')=>{const p=g(id).ph;return `<i class="av ${c}" aria-hidden="true">${p?`<img src="${p}" alt="">`:I('<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.6-4.3 3.6-6.5 7.5-6.5s6.9 2.2 7.5 6.5"/>')}</i>`};
const NAV=[['rec','상담기록','<path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'],['ins','가입보험','<path d="M12 3l8 3v6c0 5-3.5 8-8 9.5C7.500 20 4 17 4 12V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'],['ana','보장분석','<path d="M4 20h16M7 16v-4M12 16V6M17 16V9"/>'],['des','설계','<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9.500 16.500l5-5 1.500 1.500-5 5H9.500z"/>'],['clm','청구','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8l1.500 5L12 9l1.500 4L15 8"/>'],['mat','고객자료','<path d="M3 6h6l2 2h10v11H3z"/><path d="M3 11h18"/>'],['more','더 보기','<circle cx="5" cy="12" r="1.300"/><circle cx="12" cy="12" r="1.300"/><circle cx="19" cy="12" r="1.300"/>'],['memo','메모','<path d="M5 3h14v12l-5 6H5zM14 21v-6h5M8.500 8h7M8.500 11.500h5"/>'],['talk','토크','<path d="M4 5h16v11h-8l-4 4v-4H4zM8.500 9h7M8.500 12h4"/>'],['oni','온이','<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>']];
const n0=t=>String(t).replace(/[.。]\s*$/,''),WD='일월화수목금토',pad=n=>String(n).padStart(2,'0'),TD=()=>{const d=new Date;return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`},
 day=s=>{if(s===TD())return '오늘';const d=new Date(s+'T12:00');return `${d.getMonth()+1}월 ${d.getDate()}일 ${WD[d.getDay()]}요일`};
/* 남은 일 가운데 날짜가 가장 가까운 것 */
const todo=id=>logs(id).filter(l=>l[4]?.nx&&!l[4].ok).sort((a,b)=>(a[4].nd||'9').localeCompare(b[4].nd||'9')),
 plan=id=>{if(id==='b'&&S().appt)return {h:'오늘 2시',t:'상담',now:1};const l=todo(id).find(l=>l[4].nd&&l[4].nd>=TD());return l?{h:day(l[4].nd)+(l[4].nt?' '+l[4].nt:''),t:l[4].nx,now:l[4].nd===TD()}:null};
/* 지금 할 일: 원래 있던 다음 할 일을 그대로 쓰고, 큰 글씨에 맞게 이름만 짧게 붙인다 */
const TT=[[/^design/,'설계 요청 보내기'],[/^compare/,'도착한 회신 비교하기'],[/^rqv/,'도착한 회신 확인하기'],[/^claim$/,s=>/영수증/.test(s)?'진료비 영수증 1장 받기':'보험금 청구 접수하기'],[/^cuho|^cufo/,s=>n0(s)],[/^cuwk/,s=>/기본정보/.test(s)?'첫 상담 기록 남기기':'다음 약속 잡기']];
const main=id=>{const x=next(id),p=plan(id);
 /* 회신을 기다리거나 준비를 마쳤고 오늘 만나기로 했으면 상담이 먼저다 */
 if(p?.now&&id==='b'&&(!x[2]||/^(room|note)/.test(x[2])))return {t:`${p.h} 상담하기`,b:'상담 시작하기',a:'cron:'+id};
 /* 고객 화면, 업무 위쪽 줄과 같은 말을 한다 */const L=/^[bs]$/.test(id)?null:window.IEROOM?.line?.(id);if(L)return {t:L.a[0],b:L.a[1],a:L.a[2]};
 if(!x[2])return {t:'새로 하실 일이 없습니다',b:'상담 시작하기',a:'cron:'+id};
 const m=TT.find(r=>r[0].test(x[2]));return {t:m?typeof m[1]==='string'?m[1]:m[1](x[0]):/^room:ins/.test(x[2])?'매니저님 회신 기다리는 중':n0(x[0]),b:x[1],a:x[2]}};
const say=id=>{const q=S().rq.filter(r=>r.who===id&&r.st===2).length,n=g(id).ins.length;return g(id).hold?'연락 보류 중이에요!':q?`회신 ${q}건 왔어요!`:n?`가입보험 ${n}건 챙겼어요!`:'지금 보험부터 여쭤봐요!'};
const page=id=>{const c=C[id],l=logs(id).find(l=>l[3]&&l[0]==='고객님'),m=main(id),p=plan(id),dot=x=>`<i class="d" aria-hidden="true">${x||''}</i>`;
 return `<header class="bfh"><button data-a="brx" id="back">‹ 고객 화면</button><button class="avb" data-a="brp:${id}" aria-label="${esc(c.n)}님 프로필 사진">${face(id,'xl')}</button><h1>${esc(c.n)}<small>님</small></h1><p class="tm">${p?`${p.h}${p.now&&id==='b'?' 상담':''}`:'<span>잡힌 약속 없음</span>'}</p><button class="tg" data-a="tg">고객과 함께 보기</button></header>
<div class="body bfb"><main><section class="bs">${dot(I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'))}<p class="k">지난 ${l?esc(/통화|만남|카톡/.test(l[1])?l[1]:'기록'):'상담'}${l?` <small>${esc(l[2])}</small>`:''}</p><button class="v" data-a="brm:rec">${l?'“'+esc(n0(l[3].split('\n')[0]).slice(0,64))+'”':'아직 남긴 기록이 없습니다'}</button></section>
<section class="bs now">${dot()}<p class="k">지금 할 일</p><div class="card"><p class="say">${say(id)}</p><h2>${esc(m.t)}</h2><button class="bgo" data-a="${m.a}">${esc(m.b)}</button><button class="onb" data-a="brm:oni" aria-label="온이에게 말하기"><img src="img/of_oni.webp" alt=""></button></div></section>
${p&&!/^cron/.test(m.a)?`<section class="bs nxt1">${dot()}<p class="k">${esc(p.h)}</p>${id==='b'&&p.now?`<button class="v" data-a="cron:${id}">${esc(c.n)}님과 상담 <u>상담 시작하기</u></button>`:`<button class="v" data-a="cufo:${id}">${esc(p.t)}</button>`}</section>`:''}</main></div>
<nav class="bfn" aria-label="${esc(c.n)}님 업무">${NAV.map(x=>`<button class="ib" data-a="brm:${x[0]}">${I(x[2])}<b>${x[1]}</b></button>`).join('')}</nav>`};
/* 아이콘마다 여는 창. o:로 시작하는 것은 쓰시던 원본 브리핑의 그 자리를 펼쳐 연다 */
const o=(id,s)=>`eng:ready.${id}.${s}`;
const list=a=>`<div class="ops brl">${a.map((x,i)=>`<button data-a="${x[1]}"${x[2]?' class="pri"':''}><b>${x[0]}</b></button>`).join('')}</div>`;
const nm=id=>esc(C[id].n)+'님',won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const M={
 rec:id=>win('상담기록',nm(id),`${logs(id).slice(0,3).map(l=>`<div class="brr"><small>${esc(l[2])} ${esc(l[1])}</small><p>${esc((l[3]||'').split('\n')[0].slice(0,120))}</p></div>`).join('')||'<p class="aw">아직 남긴 기록이 없습니다.</p>'}${list([['업무기록 쓰기','cuwk:'+id,1],['통화 글 넣기','htx:'+id],['기록 모두 보기',`dro:${id}.기록`],['시간순으로 골라 보기',o(id,'고객과 함께한 기록')],['연락 결과와 다음 확인일',o(id,'연락 결과')],['지난 상담 미리보기',o(id,'지난 상담')]])}`),
 ins:id=>{const all=g(id).ins,a=cx?.().one?.(id)||all,car=x=>window.IEINS?.car(x)??x.k==='자동차보험',f=a.reduce((n,x)=>n+(car(x)?0:cx?.().due?.(id,x)??(+x.fee||0)),0);win('가입보험',nm(id),`<p class="brs"><b>${a.length}건</b><span>한 달 ${won(f)}</span></p>${a.map((x,i)=>`<button class="brr" data-a="cuid:${id}.${all.indexOf(x)}"><small>${esc(x.co||'보험사 적지 않음')}</small><p>${esc(x.pr||x.k)}<span>${x.fee?(car(x)?'연 ':'')+won(x.fee):''}</span></p></button>`).join('')}${list([['보험 등록','cuin:'+id],['갱신일 확인',o(id,'그 밖에 확인한 것')],['가입보험 모두 보기',`dro:${id}.보험`]])}`)},
 ana:id=>X.cuba(id),
 des:id=>{const a=S().rq.filter(r=>r.who===id).slice().reverse(),ST=['작성 중','회신 기다림','회신 옴','확인 마침'];win('설계',nm(id),`${a.map(r=>`<button class="brr" data-a="${r.st>1?'rqv:'+r.id:'rqe:'+r.id}"><small>${esc(r.co)}</small><p>${esc(r.job)}<span>${ST[r.st]}</span></p></button>`).join('')||'<p class="aw">아직 보낸 요청이 없습니다.</p>'}${list([['설계 요청하기',id==='b'?'design':'design:'+id,1],['진행 상태 보기','eng:progress'],['설계안과 최종 제안',`dro:${id}.설계`]])}`)},
 clm:id=>{const a=g(id).cl;win('청구',nm(id),`${a.map((x,i)=>`<button class="brr" data-a="cucl:${id}.${i}"><small>${esc(x.d||'')}</small><p>${esc(x.t)}<span>${esc(x.st)}</span></p></button>`).join('')||(id==='s'&&S().claim<2?'':'<p class="aw">등록한 청구가 없습니다.</p>')}${id==='s'&&S().claim<2?`<button class="brr" data-a="dro:s.청구"><small>실손 통원 1건</small><p>${esc(C.s.now())}</p></button>`:''}${list([['새 청구','cucl:'+id,1],['청구 현황과 지급 확인','eng:claim.'+id],['청구 자료 모두 보기',`dro:${id}.청구`]])}`)},
 mat:id=>X.dro(id+'.자료'),
 more:id=>win('더 보기',nm(id),list([['가족·소개 관계',o(id,'가족·소개 관계')],['안부 문구 여섯 가지',o(id,'안부 문구 준비')],['남은 약속, 보험나이, 건강 안내',o(id,'그 밖에 확인한 것')],['기본정보와 가족',`dro:${id}.기본`],['계약과 수납',`dro:${id}.계약`],['신계약 진행판','cunc:'+id],['프로필 사진','brp:'+id],['예전 브리핑 화면','eng:ready.'+id]])),
 memo:()=>HUB.side.show('memo'),talk:()=>HUB.side.show('talk'),oni:()=>X.sidego()};
return {page,face,on:id=>view.br&&view.br===id&&!view.dr&&!!C[id],X:{
 br(id){id=id||view.who;if(!C[id])return win('상담 전 브리핑','어느 고객님입니까?',list(Object.keys(C).map(k=>[nm(k),'br:'+k])));Object.assign(view,{iq:null,lc:null,iv:null,who:id,br:id,on:null,dr:0});X.shut();X._go()},
 brx(){const k=view.who;view.br=null;if(C[k])return X.dro(k+'.');view.dr=0;X.shut();render();$('#back')?.focus({preventScroll:true})},
 brm(k){const id=view.who;if(C[id])M[k]?.(id)},
 /* 사진은 이 탭에만 둔다. 가상 연습 화면이라 실제 고객님 사진은 넣지 않는다 */
 brp(id){const p=g(id).ph;win('프로필 사진',nm(id),`<div class="brph">${face(id,'xl')}<p>사진이 없으면 기본 아이콘을 씁니다.<br>고르신 사진은 작게 줄여 이음온 기록에 저장합니다.</p></div><input id="brpf" type="file" accept="image/png,image/jpeg,image/webp" hidden><div class="ac">${p?`<button data-a="brpx:${id}">사진 빼기</button>`:''}<button class="go" data-a="brpo:${id}">사진 고르기</button></div>`)},
 brpo(id){const f=$('#brpf');f.onchange=async()=>{const z=f.files[0];if(!z)return;try{if(!/^image\/(png|jpeg|webp)$/.test(z.type)||z.size>15e6)throw 0;const b=await createImageBitmap(z),n=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=192;c.getContext('2d').drawImage(b,(b.width-n)/2,(b.height-n)/2,n,n,0,0,192,192);b.close?.();if(!C[id])return;g(id).ph=c.toDataURL('image/jpeg',.85);X.shut();render();toast('프로필 사진을 넣었습니다.')}catch{toast('사진 파일을 읽지 못했습니다. PNG나 JPG로 골라 주세요.')}};f.click()},
 brpx(id){delete g(id).ph;X.shut();render();toast('기본 아이콘으로 바꾸었습니다.')}}}};
