/* 통화 글 넣기: 플라우드, 클로바노트, 카카오톡에서 내보낸 녹취 글이나 요약을 읽어 고객 상담기록과 다음 연락에 남긴다.
   문장 나누기 규칙은 hub2의 sortTalk, 날짜 말은 side의 when을 그대로 쓴다. 자동으로 가져오지 않는다. */
const TALK=({$,esc,win,copy,dbox,S,C,X,side,toast,render,who,go,D0,SAMP})=>{
const {sortTalk,mkMsg,pd,iso}=HUB2.t,MAX=300000,SRC=['플라우드','클로바노트','카카오톡','직접 넣음'],pad=n=>String(n).padStart(2,'0');
const TM='\\(?\\[?(\\d{1,2}:\\d{2}(?::\\d{2})?)(?:[.,]\\d{1,3})?\\]?\\)?',SP='((?:Speaker|참석자|화자|발화자|발언자)\\s*\\d+|고객님?|설계사님?|담당자|상담사|지점장|[가-힣A-Za-z][가-힣A-Za-z .]{0,14})';
const sec=t=>t.split(':').reduce((a,b)=>a*60+ +b,0),hms=n=>`${n>=3600?(n/3600|0)+':'+pad((n%3600)/60|0):(n/60|0)}:${pad(n%60)}`;
const mask=t=>NOFULL.clean(t);
/* 한 줄씩 보며 말한 사람과 시각을 떼어 낸다. 못 읽은 줄도 버리지 않고 앞말에 붙인다 */
const parse=raw=>{raw=raw.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');const L=raw.split('\n'),seg=[],head=[];let cur=null,t0=null;
 const R=[[RegExp('^'+SP+'\\s*[|·,]?\\s*'+TM+'\\s*[:：]?\\s*(.*)$','i'),[1,2,3]],[RegExp('^'+TM+'\\s*(?:-->\\s*'+TM.replace('(\\d','(?:\\d')+')?\\s*'+SP+'\\s*[:：]\\s*(.*)$','i'),[2,1,3]],[RegExp('^'+TM+'\\s+((?:Speaker|참석자|화자|발화자)\\s*\\d+)\\s*(.*)$','i'),[2,1,3]],[/^\[([^\]\n]{1,20})\]\s*\[((?:오전|오후)\s*\d{1,2}:\d{2})\]\s*(.*)$/,[1,2,3]],[RegExp('^((?:Speaker|참석자|화자|발화자|발언자)\\s*\\d+|고객님?|설계사님?|담당자|상담사|지점장)\\s*[:：]\\s*(.*)$','i'),[1,0,2]]],
 ONLY=RegExp('^'+TM+'$'),ARR=/^(\d{1,2}:\d{2}:\d{2})[.,]\d{1,3}\s*-->/;
 for(let i=0;i<L.length;i++){const l=L[i].trim();if(!l||/^WEBVTT/.test(l)||/^\d+$/.test(l)&&ARR.test((L[i+1]||'').trim()))continue;let m=ARR.exec(l)||ONLY.exec(l);if(m){t0=m[1];continue}
  let hit=0;for(const [r,[a,b,c]] of R){m=r.exec(l);if(!m)continue;if(r===R[0][0]&&!m[3]&&!/^(Speaker|참석자|화자|고객|설계사)/i.test(m[1])&&/오전|오후|월|일|분|시/.test(m[1]))continue;seg.push(cur={sp:m[a].trim().replace(/\s+/g,' '),t:b?m[b]:t0||'',x:(m[c]||'').trim()});hit=1;break}
  if(hit){t0=null;continue}
  if(m=RegExp('^'+TM+'\\s+(\\S.*)$').exec(l)){seg.push(cur={sp:'',t:m[1],x:m[2]});t0=null;continue}
  if(t0){seg.push(cur={sp:cur?.sp||'',t:t0,x:l,n:1});t0=null;continue}
  if(cur)cur.x+=(cur.x?'\n':'')+l;else head.push(l)}
 for(let i=seg.length-1;i>0;i--)if(seg[i].sp===seg[i-1].sp&&seg[i].n){seg[i-1].x+=(seg[i-1].x?'\n':'')+seg[i].x;seg.splice(i,1)}
 const h=head.join('\n'),sps=[...new Set(seg.map(s=>s.sp).filter(Boolean))],kk=/^\[[^\]]+\]\s*\[(오전|오후)/m.test(raw),
 src=/plaud|플라우드/i.test(raw.slice(0,400))||/^\s*(?:\S+\s+)?speaker\s*\d/im.test(raw)?0:/clova|클로바/i.test(raw.slice(0,400))||/참석자\s*\d/.test(raw)?1:kk?2:3,
 d=/(20\d\d)\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})/.exec(h||raw.slice(0,300)),day=d&&pd(`${d[1]}-${pad(d[2])}-${pad(d[3])}`),
 full=seg.length>1&&(seg.some(s=>s.t)||sps.length>1),last=seg.map(s=>/^\d/.test(s.t)?sec(s.t):0).reduce((a,b)=>Math.max(a,b),0);
 return {src,kind:full?0:1,head,seg:full?seg:[],sps,day:day?iso(day):'',len:kk?0:last,raw}};
/* 누가 설계사인지: 약속하는 말이 많은 쪽을 먼저 고른다. 화면에서 바꿀 수 있다 */
const mineOf=p=>{const n=p.sps.map(s=>[s,/설계사|담당자|상담사|지점장/.test(s)?99:p.seg.filter(g=>g.sp===s).reduce((a,g)=>a+(g.x.match(/드릴게|드리겠|고객님|보내드|안내해|확인해\s*(드|보)/g)||[]).length,0)]).sort((a,b)=>b[1]-a[1]);return n[0]?.[1]?n[0][0]:p.sps.length===2&&/고객/.test(p.sps[0])?p.sps[1]:''};
const flat=t=>t.replace(/^WEBVTT.*$|\d{1,2}:\d{2}(:\d{2})?([.,]\d{1,3})?|-->|(Speaker|참석자|화자|발화자)\s*\d+/gim,'').replace(/[^가-힣a-z0-9]/gi,'').toLowerCase();
const body=p=>p.seg.length?p.seg.map(s=>s.x).join(''):p.raw;
/* 같은 통화인지: 글자가 같거나, 짧은 쪽의 열에 여덟 넘게 겹치면 같은 것으로 본다.
   다시 전사하면 낱말이 조금씩 달라지므로, 같은 날이고 길이가 거의 같거나 짧은 토막이 절반 넘게 겹쳐도 알려 드린다 */
const over=(a,b,n)=>{const g=t=>{const s=new Set;for(let i=0;i+n<=t.length;i++)s.add(t.slice(i,i+n));return s},x=g(a),y=g(b),[s,o]=x.size<y.size?[x,y]:[y,x];if(s.size<=20)return 0;let c=0;for(const v of s)if(o.has(v))c++;return c/s.size};
const twin=p=>{const a=flat(body(p));if(a.length<12)return null;for(const k of Object.keys(C))for(const l of S().logs[k]||[])for(const q of l[4]?.tk?.it||[]){if(q.kind!==p.kind)continue;const o=parse(q.raw),b=flat(body(o));if(a===b)return {k,l,same:1};if(!b)continue;
 if(over(a,b,12)>.8)return {k,l,same:0};const day=p.day&&o.day&&p.day===o.day,near=p.len>60&&o.len>60&&Math.abs(p.len-o.len)<=Math.max(5,p.len*.02),r=over(a,b,5);if(r>.6||day&&near&&r>.25)return {k,l,same:0}}return null};
const ILL=/(진단(?!비|금|서)|수술(?!비|확인)|입원(?!비|일당)|투약|복용|병력|고혈압|당뇨|종양|암\s*(판정|치료)|우울|치료\s*(중|받))/;
const NEXT=[[/보장\s*분석|증권|가입\s*내역|부족한\s*보장/,'보장분석','cuba:'],[/설계|견적|비교|새로\s*가입/,'설계 요청','design:'],[/청구|보험금|진단서|영수증|구비\s*서류/,'보험금 청구','eng:claimnew.']];
/* 받을 서류: 말에 나온 서류 이름만 고른다. 짐작해서 보태지 않는다 */
const DOC=[['진료비 영수증',/영수증/],['진료비 세부내역서',/세부\s*내역/],['진단서',/진단서/],['입퇴원확인서',/입\s*·?\s*퇴원\s*확인|퇴원\s*확인/],['수술확인서',/수술\s*확인/],['통원확인서',/통원\s*확인/],['소견서',/소견서/],['처방전',/처방전/],['보험증권',/증권/],['신분증',/신분증|주민등록증|면허증\s*사본/],['통장 사본',/통장/],['가족관계증명서',/가족관계/],['자동차등록증',/자동차\s*등록증/],['교통사고 사실확인원',/사실\s*확인원/]];
const docsIn=t=>{const L=t.split(/\n|(?<=[.?!])\s+/);return DOC.flatMap(([n,r])=>{const l=L.filter(l=>r.test(l));if(!l.length)return [];/* 필요 없다고 했거나 이미 받은 것은 골라 두지 않는다 */const no=l.every(l=>/(필요\s*없|안\s*내셔도|안\s*주셔도|이미\s*(받|주)|받았|드렸|보내드릴|보내\s*드릴)/.test(l));return [{n,on:!no,q:l[0].replace(/^(설계사|고객|참석자 1):\s*/,'').slice(0,70)}]})};
let T={tx:'',p:null},done=null,busy=0;
const cn=k=>esc(C[k].n)+'님',md=d=>{const x=pd(d);return `${x.getMonth()+1}/${x.getDate()}`},opt=(a,k,c)=>a.map(([v,t])=>`<button data-a="${k}:${v}" aria-pressed="${String(v)===String(c)}">${t}</button>`).join('');
/* 읽은 글을 요점, 약속, 날짜로. 날짜 말은 통화한 날부터 센다 */
const work=()=>{const p=T.p,m=T.mine,txt=p.kind?p.raw:p.seg.map(s=>s.x.split('\n').map(x=>`${!m?'참석자 1':s.sp===m?'설계사':'고객'}: ${x}`).join('\n')).join('\n');const r=sortTalk(txt,1);T.r=r;const cut=a=>{const n=a.filter(x=>!ILL.test(x));T.ill=(T.ill||0)+a.length-n.length;return n};T.ill=p.seg.filter(s=>ILL.test(s.x)).length;const il=T.ill;T.ask=cut(r.ask);T.task=cut(r.task);T.ill=il;
 const base=pd(T.day)||new Date(D0);T.nd=r.day||'';T.dw='';if(!T.nd)for(const l of r.date){const d=side().when(l,base);if(d&&/전화|연락|뵙|방문|만나|약속/.test(l)){T.nd=d[0];T.dw=l;break}}
 T.nx=(T.dw||T.task.find(x=>/드릴게|드리겠|하기로|전화|연락|보내드/.test(x))||'').replace(/^\s*(네|예|그럼|그러면)[,\s]+/,'').replace(/[.\s]+$/,'').slice(0,120);
 if(ILL.test(T.nx))T.nx='';T.nt=HUB.rule?.tmOf(T.dw||T.nx||'')||/오전|오후/.exec(T.dw||'')?.[0]||'';T.docs=docsIn(txt);T.sum=p.kind?p.raw.split('\n').filter(l=>!ILL.test(l)).join('\n').trim():'';if(p.kind)T.ill=p.raw.split('\n').filter(l=>ILL.test(l)).length;T.msg='';T.touch=0};
const mates=()=>T.w?(S().logs[T.w]||[]).filter(l=>l[4]?.tk&&!l[4].tk.it.some(q=>q.kind===T.p.kind)&&(!T.day||l[4].tk.day===T.day)).slice(0,3):[];
const note=()=>[T.ask.length?'고객님 말씀\n'+T.ask.map(x=>'- '+x).join('\n'):'',T.task.length?'약속한 일과 요청\n'+T.task.map(x=>'- '+x).join('\n'):''].filter(Boolean).join('\n\n');
const pull=()=>{const v=i=>$('#'+i)?.value;if(v('ka')!=null){T.ask=v('ka').split('\n').map(x=>x.trim()).filter(Boolean);T.task=v('kb').split('\n').map(x=>x.trim()).filter(Boolean)}if(v('ks')!=null)T.sum=v('ks');if(v('kn')!=null)T.nx=v('kn').trim();if($('#kd'))T.nd=$('#kd').value;if(v('kh')!=null)T.nt=v('kh').trim();if($('#kc'))T.ok=$('#kc').checked};
const back=()=>{pull();const y=$('#sheet .nbb')?.scrollTop||0;V2();const e=$('#sheet .nbb');if(e)e.scrollTop=y};
const V1=()=>win('통화 글 넣기','플라우드, 클로바노트, 카카오톡',`<p class="mt">녹취 글이나 요약을 붙여 넣거나 파일을 고르세요. 온이가 말한 사람과 시각을 읽고, 남기기 전에 먼저 보여 드립니다. 이음온이 통화를 자동으로 가져오지는 않습니다.</p><label for="tx">통화 글</label><textarea id="tx" rows="10" placeholder="여기에 붙여 넣으세요">${esc(T.tx)}</textarea><p class="er" id="tw" role="alert"></p><div class="ac"><button data-a="hts">가상 통화 넣기</button><button data-a="htf">파일 고르기</button><button class="go" data-a="htg">읽어 보기</button></div><p class="mt">받는 파일: TXT, MD, SRT, VTT, DOCX. PDF는 글을 복사해 붙여 넣어 주세요.</p><input id="tf" type="file" accept=".txt,.md,.vtt,.srt,.docx,text/plain" hidden>`);
const V2=()=>{const p=T.p,ks=Object.keys(C),m=mates(),tw=T.tw,n=p.raw.length,on=T.docs.filter(d=>d.on),oth=(T.hn||[]).filter(k=>k!==T.w);win('통화 글 확인','남기기 전에 살펴봐 주세요',`
 ${tw&&!T.go?`<p class="wt" id="tkw"><b>${tw.same?'이미 넣은 통화입니다.':'이미 넣은 통화와 거의 같습니다.'}</b><br>${cn(tw.k)} ${esc(tw.l[2])} 기록에 있습니다.<br><button class="soft" data-a="tksee">그 기록 보기</button> <button class="tx" data-a="tkgo">그래도 새로 넣기</button></p>`:''}
 <div class="tkc1"><div class="tkf"><span>누구</span><div class="ch cw">${ks.length<=4?opt(ks.map(k=>[k,cn(k)]),'tkwho',T.w):`<select id="kw" aria-label="고객 고르기"><option value="">고객을 골라 주세요</option>${ks.map(k=>`<option value="${k}"${k===T.w?' selected':''}>${cn(k)}</option>`).join('')}</select>`}</div></div>
 ${!T.w?`<p class="wt" id="tkn">${T.mv?'넣던 글이 남아 있습니다. ':''}${oth.length?`글에 ${oth.slice(0,3).map(cn).join(', ')} 이름이 나옵니다. `:''}어느 고객님의 통화인지 골라 주세요.</p>`:oth.length?`<p class="mt">글에 ${oth.slice(0,3).map(cn).join(', ')} 이름도 나옵니다. ${cn(T.w)} 통화가 맞는지 확인해 주세요.</p>`:''}
 ${m.length?`<div class="tkf"><span>이어서</span><div class="ch cw">${opt([['','새 기록'],...m.map((l,i)=>[i,`${l[2]} 통화에 더하기`])],'tkon',T.on?m.indexOf(T.on):'')}</div></div>`:''}</div>
 <section class="tkc1"><h3>요약</h3>${p.kind?`<label for="ks">상담기록에 보일 요약</label><textarea id="ks" rows="6">${esc(T.sum)}</textarea>`:`<label for="ka">고객님 말씀</label><textarea id="ka" rows="4">${esc(T.ask.join('\n'))}</textarea>${T.r.more[0]||T.r.more[1]?`<p class="mt">많아서 앞의 것부터 골랐습니다. 더 있는 것은 원문에서 보실 수 있습니다: 말씀 ${T.r.more[0]}개, 약속 ${T.r.more[1]}개</p>`:''}<label for="kb">약속한 일과 요청</label><textarea id="kb" rows="3">${esc(T.task.join('\n'))}</textarea>`}
 ${T.ill?`<p class="wt">병력으로 보이는 말이 ${T.ill}곳 있어 요점에는 넣지 않았습니다. 원문에는 그대로 있습니다. 필요하시면 동의를 받은 뒤 건강 이력에 따로 적어 주세요.</p>`:''}</section>
 <section class="tkc1"><h3>다음 약속</h3><label for="kn">다음 할 일</label><input id="kn" value="${esc(T.nx)}" placeholder="없으면 비워 두세요"><div class="tkdt"><div><label for="kd_y">다음 연락일</label>${dbox('kd',T.nd)}</div><div><label for="kh">시간</label><input id="kh" maxlength="20" value="${esc(T.nt||'')}" placeholder="예: 오후 3시"></div></div>${T.dw&&T.nd?`<p class="mt">대화에서 찾은 말: ${esc(T.dw)}</p>`:T.r.date.length?`<p class="mt">대화에서 찾은 말: ${esc(T.r.date.slice(0,2).join(' / '))}. 날짜는 직접 골라 주세요.</p>`:''}</section>
 <section class="tkc1"><h3>받을 서류</h3>${T.docs.length?`<div class="ch cw">${T.docs.map((d,i)=>`<button data-a="tkdoc:${i}" aria-pressed="${d.on}" title="${esc(d.q)}">${esc(d.n)}</button>`).join('')}</div>${T.docs.some(d=>d.q)?`<p class="mt">대화에서 찾은 말: ${esc(T.docs.find(d=>d.q).q)}</p>`:''}`:'<p class="mt">통화에 나온 서류가 없습니다.</p>'}<div class="of tkx"><input id="kx" maxlength="30" aria-label="받을 서류 더하기" placeholder="서류 이름 더하기"><button data-a="tkda">더하기</button></div></section>
 <details class="tkd"><summary>통화 원문과 글 종류 <small>${SRC[p.src]}${p.seg.length?`, 말 ${p.seg.length}번`:''}</small></summary><div class="tkd2">
 <div class="tkf"><span>어디서</span><div class="ch cw">${opt(SRC.map((t,i)=>[i,t]),'tksrc',p.src)}</div></div>
 <div class="tkf"><span>글 종류</span><div class="ch cw">${opt([[0,'통화 원문'],[1,'요약']],'tkkind',p.kind)}</div></div>
 ${p.kind?'':`<div class="tkf"><span>설계사</span><div class="ch cw">${p.sps.length?opt(p.sps.slice(0,6).map((s,i)=>[i,esc(s)]),'tkme',p.sps.indexOf(T.mine)):'말한 사람 표시가 없는 글입니다'}</div></div>`}
 <label for="ky_y">통화한 날</label>${dbox('ky',T.day)}
 <p class="mt">글 ${n.toLocaleString()}자를 모두 읽었습니다${p.seg.length?`. 말 ${p.seg.length}번${p.len?', '+hms(p.len)+' 분량':''}`:''}. 원문은 줄이지 않고 그대로 보관합니다.</p>
 <div class="tkr">${full(p,T.mine)}</div></div></details>
 <label class="tkc"><input type="checkbox" id="kc"${T.ok?' checked':''}> 고객님께 녹음과 내용 보관 동의를 받았습니다</label>
 <p class="ost" id="ost" role="status" data-st="${T.job.st}">누르시기 전에는 저장하지 않습니다</p>
 <p class="er" id="tw" role="alert"></p><div class="ac"><button data-a="htb">‹ 글 고치기</button><button class="go" data-a="tksave">${T.w?(T.on?`${cn(T.w)} ${T.on[2]} 통화에 더하기`:`${cn(T.w)} 상담기록에 남기기`):'고객을 골라 주세요'}</button></div>
 <details class="tkd"><summary>고객님께 보낼 글 만들기</summary><textarea id="td" rows="10" aria-label="고객님께 보낼 글">${esc(T.msg||mkMsg(p.kind?T.sum.split('\n').filter(x=>/드릴|하기로|주세요|연락/.test(x)):T.task,T.r.cus,T.nd))}</textarea><div class="ac"><button data-a="htq">보낼 글 복사</button><button data-a="htp">정리한 내용 복사</button></div></details>`)};
const full=(p,m)=>p.seg.length?p.head.map(h=>`<p class="hd">${esc(h)}</p>`).join('')+p.seg.map(s=>`<p class="${m&&s.sp===m?'me':''}"><small>${esc(s.sp)}${s.t?' '+esc(s.t):''}</small>${esc(s.x)}</p>`).join(''):`<p>${esc(p.raw)}</p>`;
const V3=()=>win('통화 글을 남겼습니다',`${C[done.w].n}님 ${done.l[2]} 상담기록`,`<p class="ost" data-st="COMPLETED" role="status">저장하고 다시 읽어 확인했습니다</p><div class="item"><p class="tkp">${esc(done.l[3])}</p></div>${done.nx?`<p class="aw">후속관리에도 들어갔습니다: <b>${esc(done.nx)}</b>${done.nd?`, ${md(done.nd)}${done.nt?' '+esc(done.nt):''}`:', 날짜 미정'}</p>`:''}${done.nt.length?`<p class="mt">통화에 나온 일을 이어서 하실 수 있습니다.</p><div class="ch cw">${done.nt.map(x=>`<button data-a="${x[2]}${done.w}">${x[1]}</button>`).join('')}</div>`:''}<div class="ac"><button data-a="tkundo">되돌리기</button><button data-a="tkmore">${done.k?'통화 원문도 넣기':'요약도 넣기'}</button><button class="go" data-a="tkgoto">남긴 곳 보기</button></div>`);
const err=t=>{const e=$('#tw');if(e){e.textContent=t;e.scrollIntoView({block:'center'})}};
const start=t=>{T.tx=mask(t);if(T.tx.length>MAX)return err(`글이 ${T.tx.length.toLocaleString()}자입니다. 잘라 넣지 않으려고 멈췄습니다. 30만 자까지 나누어 넣어 주세요.`);if(T.tx.trim().length<5)return err('통화 글을 먼저 넣어 주세요.');const keep={w:T.w};T.p=parse(T.tx);Object.assign(T,{go:0,on:null,ok:0,day:T.p.day||iso(new Date(D0)),mine:mineOf(T.p),...keep});
 /* 글에 나온 이름이 지금 고객님과 다르면 고르지 않고 여쭙는다 */T.hn=Object.keys(C).filter(k=>T.tx.includes(C[k].n));if(!T.w&&T.hn.length===1)T.w=T.hn[0];else if(T.w&&T.hn.length&&!T.hn.includes(T.w)){T.w=null}T.job=HUB.rule.job('call',T.w);T.job.wait();T.tw=twin(T.p);const m=mates();if(m.length===1&&T.p.day&&!T.tw)T.on=m[0];work();V2()};
/* DOCX는 압축을 풀어 글만 읽는다 */
const docx=async f=>{const b=new Uint8Array(await f.arrayBuffer()),v=new DataView(b.buffer);let e=b.length-22;while(e>=0&&v.getUint32(e,1)!==0x06054b50)e--;if(e<0)throw 0;let o=v.getUint32(e+16,1);for(let n=v.getUint16(e+10,1);n--;){const L=v.getUint16(o+28,1),nm=new TextDecoder().decode(b.subarray(o+46,o+46+L));if(nm==='word/document.xml'){const h=v.getUint32(o+42,1),s=h+30+v.getUint16(h+26,1)+v.getUint16(h+28,1),z=b.subarray(s,s+v.getUint32(o+20,1)),x=v.getUint16(o+10,1)?await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(z),d=new DOMParser().parseFromString(x,'text/xml');return [...d.getElementsByTagName('w:p')].map(p=>[...p.getElementsByTagName('*')].map(q=>q.nodeName==='w:t'?q.textContent:q.nodeName==='w:br'?'\n':q.nodeName==='w:tab'?'\t':'').join('')).join('\n')}o+=46+L+v.getUint16(o+30,1)+v.getUint16(o+32,1)}throw 0};
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='kw'){pull();T.w=t.value||null;T.mv=0;T.on=null;return back()}if(t.id==='ky'){const d=T.day;T.day=t.value;if(T.day&&T.day!==d&&T.p){pull();const a=[T.ask,T.task,T.sum,T.nx];work();[T.ask,T.task,T.sum]=a;V2()}return}
 if(t.id!=='tf'||!t.files[0])return;const f=t.files[0];t.value='';if(f.size>2e7||!/\.(txt|md|vtt|srt|docx)$/i.test(f.name))return err('20MB보다 작은 TXT, MD, SRT, VTT, DOCX 파일만 읽습니다.');
 try{let x;if(/docx$/i.test(f.name))x=await docx(f);else{const b=await f.arrayBuffer();try{x=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{x=new TextDecoder('euc-kr').decode(b)}}if(!x.trim())throw 0;if($('#tx')){$('#tx').value=x;start(x)}}catch{err('파일을 읽지 못했습니다. 글을 복사해 붙여 넣어 주세요.')}});
/* 긴 글은 브라우저가 한 글자씩 앉히느라 멈춘다. 한 번에 넣는다 */
document.addEventListener('paste',e=>{const t=e.target,x=e.clipboardData?.getData('text')||'';if(!/^(tx|sidt)$/.test(t.id)||x.length<2000)return;e.preventDefault();t.setRangeText(x,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}))});
return {parse,mask,twin,draft:()=>T.tx&&T.tx.trim()||'',reset(){T={tx:'',p:null};done=null},X:{
 /* 넣던 글이 있는데 다른 고객님 자리에서 여시면 그 글을 새 고객님께 옮기지 않는다 */htx(w){const x=w&&C[w]?w:who();if(T.p){if(x&&T.w&&x!==T.w){T.w=null;T.on=null;T.mv=1}V2()}else{T.w=x;V1()}},hts(){$('#tx').value=T.tx=SAMP},htf(){$('#tf').click()},htg(){start($('#tx').value)},htb(){pull();T.p=null;V1()},
 htq(){copy($('#td').value)},htp(){pull();copy(T.p.kind?T.sum:note()+(T.nd?'\n\n다음 연락일: '+T.nd:''))},
 tksrc(i){T.p.src=+i;back()},tkkind(i){pull();T.p.kind=+i;if(!+i&&!T.p.seg.length)T.p.sps=[];T.tw=twin(T.p);T.on=null;work();V2()},tkwho(k){pull();T.w=k;T.mv=0;T.on=null;V2()},tkme(i){pull();T.mine=T.p.sps[i];work();V2()},tkon(i){pull();T.on=i===''?null:mates()[+i];V2()},tkgo(){pull();T.go=1;V2()},
 tksee(){const {k,l}=T.tw;X.tkv(k+'.'+S().logs[k].indexOf(l))},
 tksave(){if(busy)return;pull();const p=T.p;if(!T.w)return err('어느 고객님의 통화인지 골라 주세요.');if(T.tw&&!T.go){err('이미 넣은 통화입니다. 새로 넣으시려면 위에서 ‘그래도 새로 넣기’를 눌러 주세요.');return}if(!T.ok)return err('녹음과 내용 보관 동의를 확인해 주세요.');
  const day=T.day||iso(new Date(D0)),nx=mask(T.nx),nd=nx?T.nd:'',dc=T.docs.filter(d=>d.on).map(d=>d.n),nt=nx&&nd?mask(T.nt||''):'',main=(mask(p.kind?T.sum:note())||'통화 내용은 원문에서 봅니다.')+(dc.length?'\n\n받을 서류\n'+dc.map(x=>'- '+x).join('\n'):''),it={kind:p.kind,src:SRC[p.src],raw:T.tx,mine:T.mine||''},w=T.w,txt=body(p)+T.sum;let l,undo,ok=0;busy=1;
  const J=T.job,sg=JSON.stringify([w,main,nx,nd,nt]);if(J.st!=='AWAITING_APPROVAL')J.wait();J.e.w=w;J.approve(sg);
  try{ok=J.write(sg,()=>side().put(()=>{const a=S().logs[w]??=[];if(T.on&&a.includes(T.on)){l=T.on;const m=l[4],was=[l[3],m.nx,m.nd,m.st,m.ok,m.tk.it.slice(),m.nt],old=m.nx&&nx&&m.nx!==nx;l[3]=p.kind?`${main}\n\n${l[3]}`:`${l[3]}\n\n${main}`;if(old)l[3]+=`\n(전에 적은 다음 할 일: ${m.nx}${m.nd?', '+m.nd:''})`;if(nx){m.nx=nx;m.nd=nd;m.nt=nt;m.ok=false;m.st='진행 중'}m.tk.it.push(it);const v=l[3];undo=()=>{if(l[3]!==v)return 0;[l[3],m.nx,m.nd,m.st,m.ok,m.tk.it,m.nt]=was;return 1};ok=l[3].includes(main)}
   else{l=['고객님',/청구|보험금/.test(txt)?'청구문의':'기타',md(day),main+`\n\n출처: ${it.src}${p.src===3?'':'에서 가져온'} ${p.kind?'요약':'통화 원문'}`,{k:/청구|보험금/.test(txt)?'청구문의':'기타',st:nx?'진행 중':'완료',nx,nd,nt,tk:{day,it:[it]}}];l.day=day;l[1]='통화 상담';a.unshift(l);undo=()=>{const b=S().logs[w],i=b.indexOf(l);if(i<0||b[i][3]!==v)return 0;b.splice(i,1);return 1};const v=l[3];ok=S().logs[w][0]===l}}),()=>{/* 저장한 곳에서 다시 읽어 확인하신 것과 견준다 */const r=S().logs[w].find(x=>x===l),m=r?.[4];return ok&&r&&r[3].includes(main)&&m.tk.it.some(q=>q.raw===it.raw)?JSON.stringify([w,main,nx?m.nx:'',nx?m.nd:'',nx?m.nt||'':'']):''})}catch{ok=0}finally{busy=0}
  if(!ok&&undo)try{side().put(undo)}catch{}
  if(!ok)return err('남기지 못했습니다. 넣으신 글은 그대로 두었습니다. 다시 눌러 주세요.');
  done={w,l,undo,nx,nd,nt,dc,k:p.kind,nt:NEXT.filter(x=>x[0].test(txt))};T={tx:'',p:null};V3()},
 tkundo(){if(!side().put(done.undo))return toast('그 뒤에 내용이 바뀌어 되돌리지 못했습니다.');done=null;X.shut?.();toast('되돌렸습니다.')},
 tkdoc(i){pull();T.docs[+i].on=!T.docs[+i].on;back()},tkda(){pull();const e=$('#kx'),v=mask(e?.value||'').trim().slice(0,30);if(!v)return e?.focus();if(!T.docs.some(d=>d.n===v))T.docs.push({n:v,on:true,q:''});back()},
 tkmore(){T={tx:'',p:null,w:done.w};V1()},tkgoto(){const w=done.w;X.shut();X.cust(w+':기록')},
 tkv(a){const [k,i]=a.split('.'),l=S().logs[k]?.[+i],q=l?.[4]?.tk;if(!q)return;win('통화 글',`${C[k].n}님 ${l[2]}`,q.it.map(x=>`<details class="tkd" open><summary>${x.src} ${x.kind?'요약':'통화 원문'} ${x.raw.length.toLocaleString()}자</summary><div class="tkr">${full(x.kind?{seg:[],raw:x.raw}:parse(x.raw),x.mine)}</div></details>`).join('')+`<p class="mt">고객님께 받은 말씀이 그대로 들어 있습니다. 함께 보기에는 나오지 않습니다.</p>`+(T.p?'<div class="ac"><button data-a="htx">‹ 넣던 글로</button></div>':''))}}}};
