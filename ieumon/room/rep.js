/* 사무실 그림 속 온이의 보고(대표님 "여기서 열리는거랑 여기서 열리는거랑 달라야지", 2026-12-31).
   사무실 온이는 먼저 보고하고, 오른쪽 줄 온이(side.js)는 지금 보시는 화면을 돕는다.
   이미 있는 기록에서 읽기만 한다. 기록에 없는 일은 보고하지 않고, 못 읽은 자료는 못 읽었다고 한다 */
(window.IEROOM=window.IEROOM||{}).rep=({esc,C,X,sheet,shut,WK,HUB,live})=>{
const row=(n,t,s,a)=>`<li><button data-a="${esc(a)}"><span>${n?`<b>${n}</b> `:''}${t}${s?`<small>${s}</small>`:''}</span><i aria-hidden="true">›</i></button></li>`;
const more=(n,a)=>n>0?`<button class="rpm" data-a="${a}">나머지 ${n}건 모두 보기 ›</button>`:'';
const part=(no,t,n,rows,none,m='')=>`<section><h3><span>${SV()?'':no+'. '}${t}</span><em${n?'':' class="z"'}>${n}</em></h3>${rows.length?`<ul>${rows.join('')}</ul>${m}`:`<p>${none}</p>`}</section>`;
const day=()=>{const d=new Date;return `${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`};
const SV=()=>{const v=window.IEROOM.secv;return v?.mine()?v:null};
const html=()=>{const V=SV(),call=esc(HUB.more?.call?.()||'대표님'),top=`<header class="rph"><img src="img/oni-pose/report.webp" alt="서류를 든 온이" width="92" height="104"><div><small>${day()}</small><h2>${call}, ${V&&live()?V.head():'보고드릴게요'}</h2></div><button class="rpx" data-a="shut" aria-label="닫기">×</button></header>`;
 if(!live())return `<div class="rp">${top}<p class="rpw">아직 자료를 읽지 못했어요. 다 읽은 뒤에 다시 눌러 주세요.</p></div>`;
 const r=WK.report();if(V)r.todo=r.todo.filter(x=>x.go!=='rdt');const X1=V?V.first():[],d=window.IEROOM.day?.(),done=(d?.rows||[]).slice(0,d?.done||0),no=(t,a)=>a?'읽은 자료에는 없어요.':t;
 const none=!r.lack&&!r.todo.length&&!r.got.length&&!r.stuck.length&&!X1.length&&!V;
 return `<div class="rp${V?' v':''}">${top}${V?V.chips():''}<div class="rpb">${none?'<p class="rpw">지금 챙기실 일은 없어요. 필요하시면 불러 주세요.</p>':part(1,V?'먼저 하실 일':'오늘 하실 일',r.todo.length+X1.length,[...r.todo.slice(0,3).map(x=>row('',x.t,'',x.go)),...X1],no('적어 두신 급한 일은 없어요.',r.lack),more(r.todo.length-3,'wk:now'))
 +(V?V.days():'')
 +part(2,'새로 온 회신',r.got.length,r.got.slice(0,3).map(x=>row(esc(C[x.q.who].n)+'님',esc(x.q.co)+' 회신이 왔어요','','rqv:'+x.q.id)),no('새로 온 회신은 없어요.',r.lack),more(r.got.length-3,'wk:reply'))
 +part(3,'멈춰 있는 고객님',r.stuck.length,r.stuck.slice(0,3).map(x=>row(esc(C[x.k].n)+'님','다음 할 일이 비어 있어요',`마지막 상담 ${+x.d.slice(5,7)}월 ${+x.d.slice(8,10)}일`,'cron:'+x.k)),no('다음 할 일이 비어 있는 고객님은 없어요.',r.lack),more(r.stuck.length-3,'wk:gap'))}</div>${r.lack?`<div class="rpl">${r.lack}</div>`:''}
 <p class="rpd"><b>오늘 하신 일</b> ${done.length?done.map(x=>esc(x.t)).join('. ')+'.':'아직 남은 기록이 없어요.'}</p>
 ${V?V.ask():'<footer><button data-a="onihelp">온이에게 묻기</button></footer>'}</div>`};
/* ---- 대표님의 온이는 한 창(대표님 "사무실온이 느낌표와 본래온이도 헷갈리고", "깔끔하게 정리하고싶어", 2027-01-02) ----
   어느 온이를 눌러도 이 창이 열린다. 위 세 칸(오늘 보고, 일 시키기, 바로가기)만 바뀌고 적는 칸은 늘 아래 같은 자리다 */
let tab='rep',grp='now',full=0,did=0;
const TABS=[['rep','오늘 보고'],['do','일 시키기'],['go','바로가기']];
const line=(n,t,s,a)=>`<li><button class="o1r" data-a="${esc(a)}"><span>${n?`<b>${n}</b><small>${t}${s?`, ${s}`:''}</small>`:`<b>${t}</b>${s?`<small>${s}</small>`:''}`}</span><em aria-hidden="true">열기</em></button></li>`;
const now=r=>{const a=r.todo.filter(x=>x.go!=='rdt').map(x=>({...x,s:/^오늘 하실 일입니다$/.test(x.s||'')?'':x.s})),key=x=>x.n+'|'+x.t,same=x=>a.filter(y=>key(y)===key(x)).length>1;const q=window.IENEWS?.need?.();return [...(q?[line('',q.t,q.s,'mno:')]:[]),...a.map(x=>line(x.n?esc(x.n)+'님':'',x.n?String(x.t).replace(esc(x.n)+'님 ',''):x.t,!x.n||same(x)?x.s:'',x.go)),...r.got.map(x=>line(esc(C[x.q.who].n)+'님',esc(x.q.co)+' 회신이 왔어요','','rqv:'+x.q.id))]};
const one=()=>{const V=SV(),r=WK.report(),B=V.box(),N=now(r),d=window.IEROOM.day?.(),done=(d?.rows||[]).slice(0,d?.done||0),call=esc(HUB.more?.call?.()||'대표님'),q=V.on(),at=HUB.side?.at?.()||'';
 const G={now:['먼저 하실 일',N.length,N.length?`<ul>${(full?N:N.slice(0,4)).join('')}</ul>${!full&&N.length>4?`<button class="rpm" data-a="onifull">나머지 ${N.length-4}건 보기 ›</button>`:''}`:`<p>${r.lack?'읽은 자료에는 없어요.':'적어 두신 급한 일은 없어요.'}</p>`],day:['오늘 일정',B.day.n,B.day.h],task:['할 일',B.task.n,B.task.h],mail:['새 메일과 요청',B.mail.n,B.mail.h]};
 const t=q?V.title():tab==='do'?(at?`${at} 화면을 보고 계시네요`:`${call}, 무엇을 도와드릴까요?`):tab==='go'?'어디로 가실까요?':N.length?`${call}, 먼저 하실 일이 ${N.length}건 있어요`:`${call}, ${V.head()}`;
 const body=tab==='do'?`<div class="odo">${HUB.side?.pane?.()||''}</div>`:tab==='go'?`<nav class="ie7-dock olk" aria-label="바로가기">${HUB.side?.links?.()||''}</nav>`:`${V.chips()}<div class="og4" role="group" aria-label="무엇을 보실까요">${Object.entries(G).map(([k,g])=>`<button type="button" class="g-${k}" data-a="onigrp:${k}" aria-pressed="${grp===k}"><b>${g[1]}</b><span>${g[0]}</span></button>`).join('')}</div><section class="og1"><h3>${G[grp][0]}</h3>${G[grp][2]}${grp==='now'&&r.stuck.length?`<button class="rpm l" data-a="wk:gap">다음 할 일이 비어 있는 고객님 ${r.stuck.length}분 ›</button>`:''}</section>${r.lack?`<div class="rpl">${r.lack}</div>`:''}<div class="oft">${done.length?`<button type="button" class="odn" data-a="onidid" aria-expanded="${!!did}"><b>오늘 하신 일 ${done.length}건</b><span>${did?'접기':'보기'} ›</span></button>${did?`<ul class="odl">${done.map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul>`:''}`:''}${V.places()}</div>`;
 return `<div class="rp v o1w${q?' q':''}" data-t="${tab}"><header class="rph"><img src="img/oni-pose/report.webp" alt="" width="60" height="68"><div><small>온이 · ${day()}</small><h2>${t}</h2></div><button class="rpx" data-a="shut" aria-label="닫기">×</button></header>${q?'':`<div class="o1tb" role="tablist">${TABS.map(([k,n])=>`<button type="button" role="tab" data-a="onitab:${k}" aria-selected="${tab===k}">${n}</button>`).join('')}</div><div class="rpb" role="tabpanel" aria-label="${TABS.find(x=>x[0]===tab)[1]}">${body}</div>`}${V.ask()}</div>`};
const html1=()=>SV()&&live()?one():html();
const again=top=>{SV()?.paint();if(top){const b=document.querySelector('#sheet .rpb');if(b)b.scrollTop=0}};
const can=()=>!!SV()&&!!live()&&!document.body.matches('.tgo');
const open=t=>{if(!can())return false;const s=document.querySelector('#sheet:not([hidden])');if(s&&!s.querySelector('.rp.v'))return false;HUB.side?.home?.();tab=t||(HUB.side?.at?.()?'do':'rep');X.onirep(1);return true};
document.addEventListener('click',e=>{const b=e.target.closest('#sheet .rp.o1w [data-s]');if(!b)return;e.stopPropagation();if(HUB.side.act(b.dataset.s))again(1)},true);
Object.assign(X,{onitab(k){tab=TABS.some(x=>x[0]===k)?k:'rep';full=0;again(1)},onigrp(k){grp=k;full=0;again()},onifull(){full=1;again()},onidid(){did=did?0:1;again()}});
Object.assign(X,{onirep(k){if(document.body.classList.contains('tgo'))return;if(k!==1){tab='rep';HUB.side?.home?.()}grp='now';full=did=0;SV()?.open();sheet(html1(),'rps');if(SV()){document.querySelector('#sheet .rpx')?.focus({preventScroll:true});void SV().visit()}},onirepv:html1,onihelp(){if(SV()&&live())return X.onitab('do');shut();X.oni()}});
/* 업무 화면 위에서 고객님 일을 누르시면, 업무 화면을 닫고 그 고객님으로 간다 */
document.addEventListener('click',e=>{const b=document.body.classList.contains('engo')&&e.target.closest?.('#sheet .rp.v [data-a]');if(b&&/^(cust|crw|room|dro|custlist|ins)/.test(b.dataset.a))X.engx?.()},true);
window.IEROOM.repv={can,open,count(){if(!live())return 0;const r=WK.report();return r.todo.length+r.got.length+(window.IENEWS?.need?.()?1:0)}};
};
