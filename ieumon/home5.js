/* 최종6-1: 기존 기록의 날짜·진행 상태를 화면에서만 읽는다. 저장/네트워크 호출 없음. */
const HOME5=(()=>{
 const iso=d=>d.toISOString().slice(0,10);
 const date=v=>{const s=String(v??'').trim(),m=/^(\d{4})-(\d{2})-(\d{2})(?:$|[T ])/.exec(s);if(!m)return '';const x=m.slice(1).join('-'),d=new Date(x+'T00:00:00Z');return Number.isFinite(+d)&&iso(d)===x?x:''};
 const today=()=>iso(new Date(Date.now()+9*3600000));
 const add=(d,n)=>iso(new Date(Date.parse(d+'T00:00:00Z')+86400000*n));
 const week=t=>{const n=new Date(t+'T00:00:00Z').getUTCDay(),mon=add(t,-(n+6)%7);return Array.from({length:7},(_,i)=>add(mon,i))};
 const cls=t=>/수납|납입|미납|카드결제/.test(t)?'pay':/청구/.test(t)?'claim':/자동차|운전자/.test(t)?'auto':/설계|회신/.test(t)?'design':'consult';
 const labels={consult:'상담·연락',design:'설계',claim:'청구',auto:'자동차',pay:'수납'};
 const range=(d,w)=>d&&d>=w[0]&&d<=w[6];
 function model({S,C,calls,g,meta,t=today()}){
  const w=week(t),events=[],allRequests=[],seen=new Set,addEvent=(date0,k,text,kind,a,time='')=>{
   const d=date(date0);if(!range(d,w)||!C[k]||!text)return;const sig=[d,k,text,kind,a].join('|');if(seen.has(sig))return;seen.add(sig);
   events.push({d,name:C[k].n,text,kind,a,time})};
  if(!meta.live&&S.appt&&C.b)addEvent(t,'b','상담 약속','consult','cust:b:기록','14:00');
  for(const c of calls||[]){const k=cls(c.t+' '+(c.h||''));addEvent(c.d,c.k,c.t,k,'cust:'+c.k+':기록',c.h||'')}
  for(const k of Object.keys(C)){const x=g(k);
   for(const [i,q] of (x.cl||[]).entries()){const d=meta.live?meta.claim[String(q.eid)]||'':date(q.d);addEvent(d,k,'보험금 청구 기록','claim','cucl:'+k+'.'+i)}
   for(const x0 of x.ins||[]){if(x0.k==='자동차보험'&&!/실효|해지|만기/.test(x0.st||''))addEvent(x0.e,k,'자동차보험 만기','auto','cust:'+k+':보험')}
  }
  for(const q of S.rq||[]){if(!C[q.who]||![1,2,3].includes(q.st))continue;const d=date(meta.request[String(q.oq?.id||'')])||date(q.at);
   const done=q.st===3,got=q.st===2;
   // 작성 중인 의뢰는 보낸 요청으로 세지 않는다. 날짜 없는 미완료도 별도로 명시한다.
   const a={id:String(q.id),type:'design',to:q.co+' 매니저님'+(q.to==='sub'?' (대직)':''),customer:C[q.who].n,text:q.job||'설계 요청',d,
    sent:true,reply:got||!!q.rp,done,got,edit:q.st===1?'rqe:'+q.id:'',del:q.st===1?'rqd:'+q.id:'',
    action:q.rp&&q.st>=2?'rqv:'+q.id:'cust:'+q.who+':설계',received:date(q.rp?.received_at||q.rp?.date||'')};
   allRequests.push(a)
  }
  for(const e of S.extra||[]){if(!e||!e.t||!e.to)continue;const type=e.to==='총무님'?'admin':e.to==='메가 대표님'?'ceo':'other',d=date(e.date||e.at);
   allRequests.push({id:String(e.id),type,to:e.to,customer:'',text:e.t,d,sent:true,reply:!!e.an,done:!!e.ok,got:false,edit:'',del:'',action:'h6mega:'+e.id,received:'',answer:e.an||''})
  }
  allRequests.sort((a,b)=>Number(b.got)-Number(a.got)||Number(a.done)-Number(b.done)||String(b.d).localeCompare(String(a.d)));
  const requests=allRequests.filter(a=>range(a.d,w)||!a.d||!a.done);
  // 받은 회신은 원본의 확인 전/확인 마침 상태만 사용. 미확인 날짜와 없음은 구별한다.
  const replyRows=allRequests.map(a=>({...a,tab:a.got?'new':a.done?'done':'wait'}));
  return {w,t,events,requests,replyRows,missing:meta.missing||[]};
 }
 // 먼저 볼 것 셋. 숫자는 이미 읽은 기록에서만 센다.
 function first(m,tasks,e){const c1=window.IEROOM?.callv?.sum(),call=c1&&(c1.n||c1.done)?c1:null;const got=m.replyRows.filter(x=>x.tab==='new'),ev=m.events.filter(x=>x.d===m.t),k=tasks[0],r=got[0],v=ev[0],no=t=>m.missing.length?'읽은 자료에는 없어요':t;
  return '<section class="ie5-panel ie7-first" aria-label="먼저 볼 것">'+[['1','오늘 할 일',tasks.length,k?(k.n?e(k.n)+'님 · ':'')+k.t:no('급한 일은 없어요'),'wk:now','ic3_next'],['2','받은 회신',got.length,r?e((r.customer?r.customer+'님 · ':'')+r.to):no('새로 온 회신은 없어요'),'wk:reply','ic3_doc'],['3','오늘 일정',ev.length,v?e((v.time?v.time+' ':'')+v.name+'님 '+v.text):no('오늘 잡힌 일정은 없어요'),'h5day:'+m.t,'ic3_day']].flatMap((x,i)=>i||!call?[x]:[x,['4','연락드릴 고객님',call.n,call.t,'fwv:','ic3_msg']]).map(x=>'<button data-a="'+x[4]+'"'+' class="f'+x[0]+(x[2]?' has':'')+'"'+'><img src="img/'+x[5]+'.webp" alt="" width="46" height="46"><span class="t"><b>'+x[1]+'</b><small>'+x[3]+'</small></span><em>'+x[2]+'</em><i aria-hidden="true">›</i></button>').join('')+'</section>'}
 const LIM=6,kindName={design:'설계 요청',admin:'총무님',ceo:'대표님',other:'기타 요청'};
 function calendar(m,e){const a=m.events,days=['월','화','수','목','금'];return '<section class="ie5-panel ie5-cal"><header><h2>이번 주 보험 일정</h2><small>'+e(m.w[0].slice(5))+' ~ '+e(m.w[6].slice(5))+'</small></header><div class="ie5-week">'+m.w.slice(0,5).map((d,i)=>{const v=a.filter(x=>x.d===d);return '<div class="ie5-day"><h3'+(m.t===d?' class="today"':'')+'>'+days[i]+' '+Number(d.slice(8))+(m.t===d?'<small>오늘</small>':'')+'</h3>'+v.slice(0,3).map(x=>'<button class="ie5-event '+x.kind+'" data-a="'+e(x.a)+'">'+(x.time?'<span>'+e(x.time)+'</span>':'')+'<b>'+e(x.name)+'님</b><span>'+e(x.text)+'</span></button>').join('')+(v.length>3?'<button class="ie5-more" data-a="h5day:'+d+'">+'+(v.length-3)+'건</button>':!v.length?'<span class="ie5-empty">'+(m.missing.length?'읽은 일정 없음':'없음')+'</span>':'')+'</div>'}).join('')+'</div><footer><button data-a="h5day:weekend">주말 '+a.filter(x=>x.d===m.w[5]||x.d===m.w[6]).length+'건</button><a href="/index.html">하루 전체 일정은 본진에서 →</a></footer>' +(m.missing.length?'<p class="ie5-note">일부 자료 미조회: '+e(m.missing.join(', '))+'</p>':'')+'</section>'}
 const filterRows=(m,u)=>m.requests.filter(x=>(u.filter==='all'||x.type===u.filter)&&(!u.to||x.to===u.to)&&(!u.type||x.type===u.type));
 function jobs(m,u,e){
 const rows=filterRows(m,u),all=[...new Set(m.requests.map(x=>x.to))],opts=(arr,v,fn)=>arr.map(x=>'<option value="'+e(x)+'"'+(x===v?' selected':'')+'>'+e(fn?fn(x):x)+'</option>').join('');
 const nk=k=>m.requests.filter(x=>x.type===k).length,md=d=>d?Number(d.slice(5,7))+'.'+Number(d.slice(8,10)):'미기록';
 const day=d=>d?Math.round((Date.parse(m.t+'T00:00:00Z')-Date.parse(d+'T00:00:00Z'))/864e5):-1,late=x=>x.sent&&!x.reply&&!x.done&&day(x.d)>=7;
 const age=x=>late(x)?'<small class="ie8-late">'+day(x.d)+'일째 대기</small>':'';
 const line=(x,sub)=>'<tr class="'+(x.got?'new ':'')+(sub?'ie8-sub':'')+'"><td title="'+e(x.to)+'">'+e(x.to.replace(' 매니저님',''))+'</td><td><span class="ie6-type '+x.type+'">'+e(kindName[x.type])+'</span></td><td><button class="ie5-open" data-a="'+e(x.action)+'" title="'+e((x.customer?x.customer+'님 · ':'')+x.text)+'">'+(x.customer&&!sub?'<b>'+e(x.customer)+'님</b>':'')+'<span>'+e(x.text)+'</span></button></td><td class="ie7-d">'+e(md(x.d))+(sub?'':age(x))+'</td><td><div class="ie5-dots" aria-label="'+(x.done?'완료':x.got?'회신 옴':'보냄')+'">'+[x.sent,x.reply,x.done].map((v,i)=>'<i class="'+(v?'on':'')+'" title="'+['보냄','회신','완료'][i]+'"></i>').join('')+'</div></td><td>'+(x.got?'<button class="ie5-primary" data-a="'+e(x.action)+'">답 확인</button>':x.done?'<button data-a="'+e(x.action)+'">보기</button>':x.edit?'<button data-a="'+e(x.edit)+'">수정</button><button class="ie5-delete" data-a="'+e(x.del)+'">삭제</button>':'<span>없음</span>')+'</td></tr>';
 /* 같은 고객님에게 여러 보험사로 보낸 설계 요청은 한 줄로 묶고, 누르면 보험사별로 펼친다 */
 const gs=[],at=new Map;for(const x of rows){const k=x.type==='design'&&x.customer;if(k&&at.has(k))at.get(k).push(x);else{const g=[x];gs.push(g);if(k)at.set(k,g)}}
 const seen=u.all?gs:gs.slice(0,LIM),left=gs.slice(LIM).reduce((n,g)=>n+g.length,0);
 const group=g=>{if(g.length===1)return line(g[0]);const k=g[0].customer,o=u.open===k,r=g.filter(x=>x.reply).length,dn=g.filter(x=>x.done).length,ds=g.map(x=>x.d).filter(Boolean).sort(),l=g.filter(late).sort((a,b)=>a.d.localeCompare(b.d))[0],nw=g.some(x=>x.got);
  return '<tr class="ie8-g'+(nw?' new':'')+(o?' o':'')+'"><td title="'+e(g.map(x=>x.to.replace(' 매니저님','')).join(', '))+'">보험사 '+g.length+'곳</td><td><span class="ie6-type design">설계 요청</span></td><td><button class="ie5-open" data-a="h5grp:'+e(k)+'" aria-expanded="'+o+'"><b>'+e(k)+'님</b><span>'+e(g.map(x=>x.to.replace(' 매니저님','')).join(', '))+'</span></button></td><td class="ie7-d">'+e(md(ds[ds.length-1]||''))+(l?age(l):'')+'</td><td><div class="ie8-n">'+(dn===g.length?'모두 완료':r?'회신 '+r+'/'+g.length:'회신 없음')+'</div></td><td><button data-a="h5grp:'+e(k)+'">'+(o?'접기':'펼치기')+'</button></td></tr>'+(o?g.map(x=>line(x,1)).join(''):'')};
 return '<section class="ie5-panel ie5-jobs"><header><h2>진행 중인 업무</h2><span class="ie7-n">전체 '+rows.length+'건</span><button class="ie5-primary" data-a="h5ask">＋ 요청하기</button></header><div class="ie5-table-wrap"><table><colgroup><col style="width:15%"><col style="width:13%"><col style="width:28%"><col style="width:14%"><col style="width:17%"><col style="width:13%"></colgroup><thead><tr><th><select aria-label="받는 분 고르기" data-ie5="to"><option value="">받는 분</option>'+opts(all,u.to)+'</select></th><th><select aria-label="구분 고르기" data-ie5="type"><option value="">구분</option>'+opts(Object.keys(kindName),u.type,k=>kindName[k]+' '+nk(k)+'건')+'</select></th><th>고객과 요청 내용</th><th>보낸 날</th><th><div class="ie6-steps"><span>보냄</span><span>회신</span><span>완료</span></div></th><th><span class="ie7-sr">관리</span></th></tr></thead><tbody>'+seen.map(group).join('')+(rows.length?'':'<tr><td colspan="6" class="ie5-empty">읽은 자료에 해당 요청이 없습니다.</td></tr>')+'</tbody></table></div>'+(gs.length>LIM?'<button class="ie7-all" data-a="h5all">'+(u.all?'접기':'나머지 '+left+'건 더 보기')+'</button>':'')+'</section>'
 }
 function replies(m,u,e){const r=m.replyRows;return '<section class="ie5-panel ie5-replies"><header><h2>받은 회신·요청</h2></header><div class="ie5-filters">'+[['new','새 회신'],['wait','기다림'],['done','완료']].map(([k,n])=>'<button data-a="h5reply:'+k+'" aria-pressed="'+(u.reply===k)+'">'+n+(k==='new'?'<b class="ie5-count">'+r.filter(x=>x.tab===k).length+'</b>':'')+'</button>').join('')+'</div>'+r.filter(x=>x.tab===u.reply).map(x=>'<div class="ie5-response'+(x.got?' new':'')+'"><div><small>'+e(kindName[x.type])+'</small><b>'+e(x.to)+'</b><p>'+e((x.customer?x.customer+'님 · ':'')+x.text)+'</p><span>'+e(x.received?'받은 때 '+x.received:'받은 때 미기록')+'</span></div><button class="ie5-primary" data-a="'+e(x.action)+'">'+(x.got?'확인':'보기')+'</button></div>').join('')+(r.some(x=>x.tab===u.reply)?'':'<p class="ie5-empty">읽은 자료에 해당 회신이 없습니다.</p>')+'</section>'}
 return {model,first,calendar,jobs,replies,today,week};
})();
