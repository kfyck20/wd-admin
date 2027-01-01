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
Object.assign(X,{onirep(){if(document.body.classList.contains('tgo'))return;SV()?.open();sheet(html(),'rps');if(SV()){document.querySelector('#sheet .rpx')?.focus({preventScroll:true});void SV().visit()}},onirepv:html,onihelp(){shut();X.oni()}});
window.IEROOM.repv={count(){if(!live())return 0;const r=WK.report();return r.todo.length+r.got.length}};
};
