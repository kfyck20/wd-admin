/* 이음온 알림 종: 업무센터의 업무 알림함(미확인·읽은 알림, 모두 읽음, 누르면 그 업무로)을 같은 방식으로 옮겼다.
   새로 모으는 자료는 없다. 이미 있는 할 일, 설계 회신, 총무님·메가 회신을 읽어 보여 줄 뿐이다.
   읽음 표시만 이 브라우저에 남긴다. 이름과 내용은 남기지 않고 알아볼 수 없는 번호로만 적는다. 읽어도 할 일이 마친 것이 되지는 않는다 */
const NOTICE=({$,esc,C,S,X,win,shut,KEEP,wk,jr,home})=>{
const code=s=>{let a=5381,b=52711;for(const c of s){const n=c.codePointAt(0);a=(a*33^n)>>>0;b=(b*31+n)>>>0}return a.toString(36)+b.toString(36)};
/* 연습 화면에서는 설계사와 지점장이 한 브라우저를 같이 쓰므로 읽음 표시를 나눠 둔다 */
const NK=()=>document.body.classList.contains('role-fc')?'ntcf':'ntc',nm=k=>k&&C[k]?C[k].n+'님 ':'',KN=[['reply','회신'],['jr','업무일지'],['now','오늘'],['past','지난 일']];let tab='new',kind='',known=null,born=0,pop='',busy=0;
const list=()=>{let a;try{a=wk()?.news?.()}catch{}if(!a)return [];const o=[];
 for(const x of a.reply)if(x.q.st===2)o.push({k:'reply',id:'q'+x.q.id+'|'+x.q.at,l:'설계 회신이 왔습니다',t:nm(x.q.who)+(x.q.co||'')+' '+(x.q.job||''),s:x.d||'',a:x.q.rp?'rqv:'+x.q.id:`cust:${x.q.who}:설계`});
 for(const e of S().extra||[])if(e.ok&&e.an)o.push({k:'reply',id:'e'+e.id,l:`${e.to||'담당자'} 답이 왔습니다`,t:e.t,s:e.an,a:'mvmg'});
 for(const x of jr?.()?.news()||[])o.push({k:'jr',...x,id:'j'+x.id});
 for(const x of a.now)o.push({k:'now',id:'n|'+(x.k||'')+'|'+x.t+'|'+(x.d||''),l:x.d?'오늘 하실 일':'날짜를 정하지 않은 일',t:nm(x.k)+x.t,s:x.h||'',a:x.k&&C[x.k]?`cust:${x.k}:기록`:x.go||'wk:now'});
 for(const x of a.past)o.push({k:'past',id:'p|'+(x.k||'')+'|'+x.t+'|'+x.d,l:'날짜가 지난 일',t:nm(x.k)+x.t,s:x.d,a:x.k&&C[x.k]?`cust:${x.k}:기록`:'wk:past'});
 const seen={};return o.map(x=>{const c=code(x.id),n=seen[c]=(seen[c]||0)+1;return {...x,c:n>1?c+'.'+n:c}})};
const reads=()=>{const a=KEEP.get(NK());return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]},isNew=(x,r)=>!r.includes(x.c);
const mark=cs=>{const r=reads();KEEP.set(NK(),[...r.filter(x=>!cs.includes(x)),...cs].slice(-600))};
const count=()=>{const r=reads();return list().filter(x=>isNew(x,r)).length},num=n=>n>99?'99+':String(n);
const say=n=>n?`알림, 확인하지 않은 것 ${n}건`:'알림, 모두 확인했습니다';
const bell=()=>{const n=count();return `<button type="button" class="ntb" data-a="ntc" aria-label="${say(n)}" title="알림"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 5-2 6-2 8h16c0-2-2-3-2-8M10 20q2 3 4 0"/></svg><i ${n?'':'hidden'}>${num(n)}</i></button>`};
const paint=()=>{const n=count();for(const b of document.querySelectorAll('.ntb')){b.setAttribute('aria-label',say(n));const i=b.querySelector('i');i.hidden=!n;i.textContent=num(n)}};
const box=()=>{const r=reads(),all=list(),nw=all.filter(x=>isNew(x,r)),old=all.filter(x=>!isNew(x,r)),src=tab==='new'?nw:old,has=KN.filter(k=>src.some(x=>x.k===k[0])),a=src.filter(x=>!kind||x.k===kind);
 win('알림',nw.length?`확인하지 않은 것 ${nw.length}건`:'모두 확인했습니다',`<div class="ntt" role="group" aria-label="알림 상태"><button data-a="ntct:new" aria-pressed="${tab==='new'}">미확인 <b>${nw.length}</b></button><button data-a="ntct:old" aria-pressed="${tab==='old'}">읽은 알림 <b>${old.length}</b></button></div>${has.length>1?`<div class="ch cw">${[['','모두'],...has].map(([k,n])=>`<button data-a="ntck:${k}" aria-pressed="${kind===k}">${n} ${k?src.filter(x=>x.k===k).length:src.length}</button>`).join('')}</div>`:''}<div class="ntl">${a.slice(0,60).map(x=>`<button class="ntr ${isNew(x,r)?'n':''}" data-a="ntco:${x.c}"><span class="ntd" aria-hidden="true"></span><span><b>${esc(x.l)}</b><span>${esc(x.t)}</span>${x.s?`<small>${esc(x.s)}</small>`:''}</span><em>${isNew(x,r)?'미확인':'읽음'} ›</em></button>`).join('')||`<p class="aw">${tab==='new'?'새로 확인하실 것이 없습니다.':'읽은 알림이 없습니다.'}</p>`}${a.length>60?`<p class="mt">${a.length-60}건이 더 있습니다. 챙길 일 목록에서 모두 보실 수 있습니다.</p>`:''}</div><p class="mt">읽음으로 바꾸셔도 할 일이 마친 것이 되지는 않습니다. 이음온을 닫아 두면 휴대폰으로 알림이 가지 않습니다.</p><div class="ac"><button data-a="ntca"${nw.length?'':' disabled'}>모두 읽음</button><button class="go" data-a="wk:">챙길 일 모두</button></div>`)};
const go=x=>{mark([x.c]);pop='';draw();shut();paint();const [k,...v]=x.a.split(':');X[k]?.(v.length?v.join(':'):undefined)};
/* 새 회신이 온 때만 작은 창을 띄운다. 처음 읽어 들이는 동안과 다른 창을 보시는 동안에는 띄우지 않는다 */
const draw=()=>{let h=$('#ntp');const x=pop&&list().find(x=>x.c===pop),r=reads();if(!x||!isNew(x,r)||!home()||!$('#sheet').hidden){h?.remove();return}if(!h){h=document.createElement('div');h.id='ntp';h.setAttribute('role','status');document.body.append(h)}if(h.dataset.c===x.c)return;h.dataset.c=x.c;h.innerHTML=`<b>${esc(x.l)}</b><span>${esc(x.t)}</span><div><button data-a="ntcl">나중에 보기</button><button class="go" data-a="ntco:${x.c}">지금 열기</button></div>`};
const tick=()=>{if(busy)return;busy=1;setTimeout(()=>{busy=0;const a=list().filter(x=>x.k==='reply'||x.k==='jr');if(!Object.keys(C).length){known=null;pop='';draw();return}if(!known){known=new Set(a.map(x=>x.c));born=Date.now()}else{const f=a.find(x=>!known.has(x.c));for(const x of a)known.add(x.c);if(f&&(!window.IELINK||Date.now()-born>3e4))pop=f.c}draw();paint()},0)};
return {bell,tick,count,X:{ntc(){tab='new';kind='';pop='';draw();box()},ntct(t){tab=t==='old'?'old':'new';kind='';box()},ntck(k){kind=k||'';box()},ntco(c){const x=list().find(x=>x.c===c);x?go(x):box()},ntca(){const r=reads();mark(list().filter(x=>isNew(x,r)).map(x=>x.c));pop='';draw();paint();box()},ntcl(){pop='';draw()}}}};
