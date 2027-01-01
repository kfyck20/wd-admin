/* 청구서의 동의, 작성일, 성명, 서명(대표님, 2027-01-01 "동의랑 이름 서명도 되게", "전보험사 모두 봐줘", "사인동의서까지 다 만들어져서 팩스 보낼 수 있도록").
   - 동의는 미리 골라 두지 않는다. 고객님이 항목마다 직접 누르신다
   - 서명은 고객님이 손가락으로 쓰신 것만, 고객님이 자리마다 눌러 넣는다. 다른 청구에 다시 쓰지 않는다
   - 서명은 이 창 안에만 있다가 저장한 청구 PDF 안에만 남는다. 따로 저장하지 않는다
   - 자리(좌표)는 보험사 원본의 pt. 왼쪽 위가 0
   청구 창 안에서 돌며 el, button, selected, layoutData 같은 이름은 원래 프로그램의 것이다 */
window.IESIGN=(()=>{
const FORM={
'메리츠화재':{
 ask:[['내 정보를 모으고 쓰는 것',1,356,483.2,[['고유식별정보 수집·이용',283],['민감정보 수집·이용',354],['개인(신용)정보 수집·이용',445]]],
  ['국내 다른 곳에 주는 것',2,352,491.8,[['고유식별정보 제공',75],['민감정보 제공',141],['개인(신용)정보 제공',222]]],
  ['해외 재보험사에 주는 것',2,352,491.8,[['민감정보 제공',616],['개인(신용)정보 제공',714]]],
  ['다른 곳에 조회하는 것',3,352,491.8,[['고유식별정보 조회',229.5],['민감정보 조회',282],['개인(신용)정보 조회',364]]]],
 sign:[{t:'보험금 청구서',p:0,adult:19,date:[764,[152,'Y4'],[191,'M'],[221,'D']],me:[[368,764,76],[476,764,78]],g1:[[368,764,76],[476,764,78]],minor:[277,757.5,58]},
  {t:'개인정보 동의서',p:3,adult:14,date:[427.5,[74,'Y4'],[136,'M'],[197,'D']],me:[[388,427.5,84],[480,427.5,86]],g1:[[388,484,84],[480,484,86]],g2:[[388,518,84],[480,518,86]],joint:[160,501,132]}],
 agent:{p:4,yes:[339.8,462.2],no:[407.5,462.2],all:[73.9,520.2],some:[73.9,540.2],list:[96,560,440],date:[669.5,[455,'Y4'],[501,'M'],[534,'D']],me:[[436,694,40],[478,694,38]]}},
'KB손해보험':{
 ask:[['내 정보를 모으고 쓰는 것',1,436,532.2,[['고유식별정보 수집·이용',328.3],['민감정보 수집·이용',404.8],['개인(신용)정보 수집·이용',491.3]]],
  ['국내 다른 곳에 주는 것',2,434.8,530.6,[['고유식별정보 제공',139.5],['민감정보 제공',218.2],['개인(신용)정보 제공',305.7]]],
  ['해외 재보험사에 주는 것',2,434.8,530.6,[['민감정보 제공',641.3],['개인(신용)정보 제공',717.2]]],
  ['다른 곳에 조회하는 것',3,432.5,528.2,[['고유식별정보 조회',252.8],['민감정보 조회',280],['개인(신용)정보 조회',391.5]]]],
 sign:[{t:'보험금 청구서',p:0,adult:19,date:[764.3,[51,'Y4'],[93,'M'],[130,'D']],me:[[186,764.3,54],[243,764.3,62]],g1:[[436,764.3,42],[480,764.3,52]],minor:[186,764.3,54]},
  {t:'개인정보 동의서',p:3,adult:14,date:[610.8,[428,'Y2'],[483,'M'],[543,'D']],me:[[26,517,92],[130,517,92]],g1:[[263,524,42],[307,524,49]],g2:[[441,537,42],[485,537,42]]}]},
'삼성화재':{
 ask:[['내 정보를 모으고 쓰는 것',1,373.96,496.39,'S0'],['다른 곳에 주는 것',3,373.96,496.39,'S1'],['다른 곳에 조회하는 것',4,373.96,496.39,'S2']],
 opt:{t:'병원 진료비가 맞는지 병원에 물어보는 것',p:5,no:371.65,yes:488.72,q:'S3',sign:{t:'선택 동의서',p:5,adult:14,date:[507,[120,'Y2'],[162,'M'],[203,'D']],me:[[405,507,58],[465,507,52]],g1:[[405,527,58],[465,527,52]],ben:[[405,547,58],[465,547,52]]}},
 sign:[{t:'보험금 청구서',p:0,adult:19,date:[663,[90,'Y4'],[123,'M'],[150,'D']],me:[[436,663,42],[480,663,42]],g1:[[436,677,42],[480,677,42]],ben:[[436,691,42],[480,691,42]],row:13},
  {t:'개인정보 동의서',p:4,adult:14,date:[399,[122,'Y2'],[160,'M'],[197,'D']],me:[[408,399,55],[465,399,52]],g1:[[408,419,55],[465,419,52]],ben:[[408,439,55],[465,439,52]],row:18}],
 agent:{p:6,yes:[94,508.5],no:[136,508.5],all:[94,562.5],some:[94,580.5],list:[205,580.5,300],date:[639.5,[124,'Y2'],[161,'M'],[198,'D']],me:[[397,639.5,56],[456,639.5,60]],g1:[[406,659.5,48],[456,659.5,60]]}}};
const CSS=`
#samsungSigning{border:0}
#samsungSigning .sgrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid #dce2ed;padding:12px 0;font-size:17px}
#samsungSigning .sgrow b{flex:1 1 150px;font-size:18px}#samsungSigning .sgrow p{flex:1 1 100%;margin:0;font-size:16px;color:#4e3500}
.sgt{border-radius:20px;padding:4px 12px;font-size:15px;font-weight:750;background:#fdf0cf;color:#6a4700}.sgt.ok{background:#dff3e7;color:#14573a}
#iesg{width:min(720px,100vw);max-width:none;height:100dvh;max-height:none;margin:0 auto;padding:0;border:0;background:#eaecf0;color:#1c2433;font-size:18px;line-height:1.5;overflow:hidden}
#iesg[open]{display:flex;flex-direction:column}#iesg::backdrop{background:#10182899}
#iesg *{box-sizing:border-box}#iesg header{background:#fff;padding:12px 16px;display:flex;align-items:center;gap:10px;box-shadow:0 1px 4px #0002}
#iesg header h2{flex:1;margin:0;font-size:22px!important}#iesg header button{min-height:46px;padding:0 16px;font-size:16px}
#iesg ol{list-style:none;display:flex;gap:8px;margin:0;padding:12px 16px 0}#iesg ol li{flex:1;text-align:center;border-radius:20px;background:#dde2ea;color:#414b60;font-size:16px;font-weight:750;padding:6px 4px}
#iesg ol li.now{background:var(--iep);color:#fff}#iesg ol li.ok{background:#d9efe2;color:#17573f}
#iesg main{flex:1;overflow:auto;padding:14px 16px 24px;max-width:none;margin:0;-webkit-overflow-scrolling:touch}
#iesg .cd{background:#fff;border-radius:16px;padding:16px;margin:0 0 12px}#iesg h3{margin:0 0 6px;font-size:20px!important}#iesg p{margin:0 0 8px}
#iesg .co{font-size:22px;font-weight:800;margin:14px 2px 8px}#iesg .co:first-child{margin-top:0}
#iesg .q{border-top:1px solid #dce2ed;padding:12px 0}#iesg .q>b{display:block;font-size:18px;margin-bottom:8px}
#iesg .yn{display:grid;grid-template-columns:1.3fr 1fr;gap:10px}#iesg .yn button{min-height:54px;border-radius:12px;border:2px solid #aab3c2;background:#fff;color:#1c2433;font-size:18px;font-weight:750;padding:4px}
#iesg .yn button[aria-pressed=true]{background:#e3f4ea;border-color:#1f7a4d;color:#12492e}#iesg .yn button.no[aria-pressed=true]{background:#fdebe6;border-color:#b3402b;color:#7c2414}
#iesg footer{background:#fff;padding:12px 16px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -1px 4px #0002}#iesg footer p{margin:0 0 8px;font-size:17px;font-weight:700}
#iesg .go{width:100%;min-height:58px;border:0;border-radius:14px;background:var(--iep);color:#fff;font-size:20px;font-weight:800}#iesg .go:disabled{background:#c9ced8;color:#4a5364;opacity:1}
#iesg .so{min-height:48px;border-radius:12px;border:1px solid #aab3c2;background:#fff;color:#1c2433;font-size:17px;font-weight:700;padding:4px 14px}
#iesg input[type=text]{width:100%;min-height:52px;border:1px solid #aab3c2;border-radius:12px;padding:8px 12px;font-size:19px;background:#fff;color:#1c2433}
#iesg label{display:block;font-weight:700;margin:0 0 10px}#iesg canvas.ink{display:block;width:100%;height:170px;background:#fff;border:2px dashed #7b8496;border-radius:14px;touch-action:none;margin:4px 0 8px}
#iesg .put{display:flex;align-items:center;gap:10px;width:100%;min-height:58px;text-align:left;border:2px solid #5b2a86;border-radius:14px;background:#fff;color:#3d1a5e;font-size:18px;font-weight:750;padding:8px 14px;margin-top:8px}#iesg .put span{flex:1}
#iesg .put.on{border-color:#1f7a4d;background:#e3f4ea;color:#12492e}#iesg .put:disabled{border-color:#c9ced8;color:#5a6376}
#iesg .pg{background:#fff;border-radius:14px;padding:10px;margin:0 0 12px}#iesg .pg canvas{width:100%;height:auto;display:block;border:1px solid #dce2ed}
#iesg .er{color:#8c2a18;font-weight:750}
.sgmiss{background:#fdebe6;color:#6e2012;border-radius:12px;padding:12px 14px;margin:10px 0;font-size:16.5px;line-height:1.6}.sgmiss b{display:block}.sgmiss button{margin-top:8px}
.sgmiss.ok{background:#e8f6ee;color:#123f2c}
@media print{#iesg{display:none}}`;
const run=FORM=>{try{
const mk=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e},btn=(t,f,c)=>{const b=mk('button',t,c);b.type='button';b.onclick=f;return b};
for(const c of Object.values(FORM))for(const g of [...c.ask,...(c.opt?[c.opt]:[])]){const k=Array.isArray(g)?g[4]:g.q;if(typeof k==='string'){const q=samsungConsentGroups[+k[1]][2].map(([t,y])=>[t,y]);if(Array.isArray(g))g[4]=q;else g.q=q}}
const S={rev:-1,ver:0,sealed:false,ans:new Map,ink:{},name:{},put:new Map,rep:null,two:false,agent:new Map};
const wipe=()=>{S.ans.clear();S.put.clear();S.agent.clear();S.ink={};S.name={};S.rep=null;S.two=false};
const fresh=()=>{if(S.rev!==identityRevision){if(S.rev>=0)S.ver++;wipe();S.sealed=false;S.rev=identityRevision}};
/* 직접 자리를 찍은 빈 청구서(그 밖의 보험사)도 같은 길로 간다 */
const TAP={ie_yes:'동의함 칸 (고객님이 누를 곳)',ie_date:'작성일 (서명하신 날)',ie_name:'서명하는 분 성명',ie_sign:'서명 자리'};
const own=x=>{const r=manualForms.get(editKey(x));if(!r)return null;const f=r.fields.filter(a=>TAP[a.key]);if(!f.some(a=>a.key==='ie_sign'))return null;const ps=[...new Set(f.map(a=>a.page))].sort((a,b)=>a-b);
 return {own:true,ask:ps.map(p=>[`${p+1}쪽에 있는 동의`,p,0,0,f.filter(a=>a.page===p&&a.key==='ie_yes').sort((a,b)=>a.y-b.y||a.x-b.x).map((a,i)=>[`${i+1}번째 동의`,a.y,a.x])]).filter(g=>g[4].length),
  sign:ps.flatMap(p=>{const at=k=>f.filter(a=>a.page===p&&a.key===k),s=at('ie_sign'),n=at('ie_name');return s.map((a,i)=>({t:`${p+1}쪽 서명`,p,adult:19,text:i?[]:at('ie_date').map(d=>[d.x,d.y,d.w]),me:[n[i]?[n[i].x,n[i].y,n[i].w]:null,[a.x,a.y,a.w]]}))})}};
const conf=x=>forms.has(x.name)?null:correctKind(x)==='보험금청구서'&&availableLayout(x)?FORM[x.name]||null:own(x);
const list=()=>selected.filter(x=>conf(x));
const age=()=>{const f=$val('rrnFront'),b=$val('rrnBack');if(!/^\d{6}$/.test(f)||!/^\d/.test(b))return 99;const y=(/[3478]/.test(b[0])?2000:/[90]/.test(b[0])?1800:1900)+ +f.slice(0,2),n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Seoul'}));let a=n.getFullYear()-y;if((n.getMonth()+1)*100+n.getDate()<+f.slice(2))a--;return a};
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const rep=()=>S.rep??age()<14;
/* 이 자리에 누가 서명하나 */
const who=s=>{const a=age(),g=rep()||a<s.adult;if(!g||!s.g1)return ['me'];return S.two&&s.g2?['g1','g2']:s.joint?['g1','joint']:['g1']};
const people=()=>{const u=new Set;for(const x of list())for(const s of signs(x))for(const w of who(s))u.add(w==='joint'?'g1':w);return [...u].sort((a,b)=>'me g1 g2'.indexOf(a)-'me g1 g2'.indexOf(b))};
const LBL=w=>({me:rep()||age()>=14?'고객님':'서명하는 분',g1:age()<19?'부모님(법정대리인)':'법정대리인',g2:'다른 부모님',ben:'보험수익자'})[w];
const ak=(x,p,y,i)=>x.name+'|'+p+'|'+y+'|'+(i??'');
const optOn=x=>{const o=conf(x)?.opt;return !!o&&o.q.some(([,y])=>S.ans.has(ak(x,o.p,y)))};
const agent=x=>S.agent.get(x.name);
const signs=x=>{const c=conf(x);if(!c)return [];const l=[...c.sign];if(optOn(x))l.push(c.opt.sign);if(agent(x)?.v==='yes')l.push({t:'접수대행 신청서',adult:19,...c.agent});return l};
const ben=()=>{const b=$val('beneficiary');return b&&b!==$val('person')?b:''};
const slots=x=>signs(x).flatMap(s=>[...who(s),...(s.ben&&ben()?['ben']:[])].map(w=>({x,s,w,k:x.name+'|'+s.p+'|'+(s.me?.[1]?.join()||'')+'|'+w,free:w==='ben'})));
const miss=x=>{const c=conf(x);if(!c)return [];if(S.sealed)return ['저장한 뒤에는 서명을 다시 받아야 고칠 수 있습니다.'];if(S.rev!==identityRevision)return ['고객님 동의와 서명을 받아 주세요.'];const m=[];
 for(const [t,p,,,q] of c.ask){const n=q.filter(([,y,xx])=>!S.ans.has(ak(x,p,y,xx))).length,no=q.filter(([,y,xx])=>S.ans.get(ak(x,p,y,xx))==='no').length;if(n)m.push(`${p+1}쪽 동의 ${n}칸이 비어 있습니다. (${t})`);if(no)m.push(`${p+1}쪽에 동의하지 않으신 칸이 ${no}곳 있습니다. 필수 동의라 보험사가 심사하지 못할 수 있습니다.`)}
 if(optOn(x)&&c.opt.q.some(([,y])=>!S.ans.has(ak(x,c.opt.p,y))))m.push(`${c.opt.p+1}쪽 선택 동의를 하나만 고르셨습니다.`);
 const a=agent(x);if(a?.v==='yes'&&!(a.to==='all'||a.to==='some'&&a.list))m.push(`${c.agent.p+1}쪽 접수대행을 보낼 회사를 골라 주세요.`);
 for(const s of slots(x))if(!s.free&&!S.put.has(s.k))m.push(`${s.s.p+1}쪽 ${s.s.t}에 ${s.w==='joint'?'부모님 공동 친권 동의':LBL(s.w)} 서명이 없습니다.`);return m};
const touch=()=>{S.ver++;S.sealed=false};
/* 원본 위에 그리기. 흑백 팩스에서도 남도록 선은 1.1pt보다 가늘지 않게 */
const inkAt=(g,ink,x,y,w,h)=>{const P=ink.flat();if(!P.length)return;const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),l=Math.min(...xs),t=Math.min(...ys),W=Math.max(1,Math.max(...xs)-l),H=Math.max(1,Math.max(...ys)-t),k=Math.min(w/W,h/H);g.save();g.lineWidth=h<14?.95:1.25;g.lineCap=g.lineJoin='round';g.strokeStyle='#000';const ox=x+(w-W*k)/2,oy=y-H*k/2;for(const s of ink){g.beginPath();s.forEach((p,i)=>{const a=ox+(p[0]-l)*k,b=oy+(p[1]-t)*k;i?g.lineTo(a,b):g.moveTo(a,b)});if(s.length===1)g.lineTo(ox+(s[0][0]-l)*k+.1,oy+(s[0][1]-t)*k);g.stroke()}g.restore()};
const word=(g,t,x,y,w,c)=>{let z=10.5;g.fillStyle='#000';g.textBaseline='middle';g.textAlign=c?'center':'left';do{g.font=`bold ${z}px "Malgun Gothic","Noto Sans CJK KR","Noto Sans KR",sans-serif`;z-=.5}while(w&&z>6&&g.measureText(t).width>w);g.fillText(t,c&&w?x+w/2:x,y,w||undefined)};
const tick=(g,x,y)=>{g.save();g.lineWidth=2.1;g.lineCap=g.lineJoin='round';g.strokeStyle='#000';g.beginPath();g.moveTo(x-5,y-.5);g.lineTo(x-1.3,y+4);g.lineTo(x+6,y-6);g.stroke();g.restore()};
const day=(g,s,d)=>{const [Y,M,D]=d.split('-'),v={Y4:Y,Y2:Y.slice(2),M:+M+'',D:+D+''};if(s.date){const [y,...l]=s.date;for(const [x,k] of l)word(g,v[k],x,y,0,1)}for(const [x,y,w] of s.text||[])word(g,`${Y}. ${+M}. ${+D}.`,x,y,w)};
const marks=(x,p,g)=>{const c=conf(x);if(!c||S.rev!==identityRevision)return;
 for(const [,q,no,yes,l] of c.ask)if(q===p)for(const [,y,xx] of l){const a=S.ans.get(ak(x,p,y,xx));if(a==='yes')tick(g,xx??yes,y);else if(a==='no'&&xx==null)tick(g,no,y)}
 if(c.opt?.p===p)for(const [,y] of c.opt.q){const a=S.ans.get(ak(x,p,y));if(a)tick(g,a==='yes'?c.opt.yes:c.opt.no,y)}
 const a=agent(x);if(c.agent?.p===p&&a?.v==='yes'){tick(g,...c.agent.yes);if(a.to==='all')tick(g,...c.agent.all);if(a.to==='some'){tick(g,...c.agent.some);word(g,a.list||'',...c.agent.list)}}
 for(const {s,w,k} of slots(x)){const d=S.put.get(k);if(!d||s.p!==p)continue;day(g,s,d.at);if(w==='joint'){inkAt(g,d.ink,s.joint[0],s.joint[1],s.joint[2],24);continue}const [n,i]=s[w];if(n)word(g,d.name,...n,1);inkAt(g,d.ink,i[0],i[1],i[2],s.row||24);if(w==='g1'&&s.minor&&age()<19)word(g,$val('person'),...s.minor,1)}};
/* 한 쪽에 원래 글자와 표시를 함께 */
const paint=(lines,w,h,f)=>{const c=document.createElement('canvas'),k=f?3.6:2.5,g=c.getContext('2d');if(!f)return paintOverlay(lines,w,h);c.width=Math.round(w*k);c.height=Math.round(h*k);g.scale(c.width/w,c.height/h);f(g);return lines.length?loadPicture(paintOverlay(lines,w,h)).then(i=>{g.drawImage(i,0,0,w,h);return c.toDataURL('image/png')}):c.toDataURL('image/png')};
const over=(x,w,h,p,lines)=>paintOverlay(lines,w,h,g=>marks(x,p,g));
const pagesOf=(x,n)=>{const c=conf(x),skip=new Set;if(c?.agent&&agent(x)?.v!=='yes')skip.add(c.agent.p);if(c?.opt&&!optOn(x))skip.add(c.opt.p);return skip.size?Array.from({length:n},(_,i)=>({i,scan:false,turn:0})).filter(p=>!skip.has(p.i)):null};
const orgV=verifiedOriginal,orgC=customOriginal,orgVal=officialValues,orgKey=recordKey;
officialValues=(x,full)=>{const v=orgVal(x,full);return document.getElementById('fieldEditor').open||opening?{...v,ie_yes:'✓',ie_date:'작성일',ie_name:'성명',ie_sign:'(서명)'}:v};
verifiedOriginal=(x,full)=>{const c=availableLayout(x);if(!c||!conf(x))return orgV(x,full);const r=orgV(x,full),v=orgVal(x,full),ps=new Set([0,...FORM[x.name].ask.map(g=>g[1]),...signs(x).map(s=>s.p)]);r.overlays={};
 for(const p of ps)r.overlays[p]=over(x,c.width,c.height,p,p?[]:layerCommands(printedLayouts[x.name],v));const pg=full&&pagesOf(x,c.pages);if(pg)r.pages=pg;return r};
customOriginal=(x,full)=>{const c=conf(x);if(!c?.own)return orgC(x,full);const r=manualForms.get(editKey(x)),v=orgVal(x,full),o={};r.sizes.forEach((z,p)=>{if(z)o[p]=over(x,z.width,z.height,p,layerCommands(r.fields.filter(f=>f.page===p&&!TAP[f.key]).map(f=>[f.key,f.x,f.y,f.w,0]),v))});return {...r.file,overlays:o,entryMode:'placed'}};
recordKey=x=>orgKey(x)+(conf(x)?'|'+S.ver:'');
samsungOriginal=x=>!!conf(x);samsungPending=x=>miss(x)[0]?x.name+' '+miss(x)[0]:'';
clearSamsungDocument=()=>{S.ver++;wipe();S.rev=-1};
/* 직접 찍는 창에 동의와 서명 칸 */
let opening=false;Object.assign(fieldLabels,TAP);const orgOpen=openEditor;openEditor=async x=>{opening=true;try{await orgOpen(x)}finally{opening=false}};
{const c=$('editCanvas'),f=c.onclick;c.onclick=e=>{f(e);const l=editor?.fields.at(-1);if(l?.key==='ie_yes'){l.w=0;editorPage().catch(reportEditorError)}}}
document.querySelector('#fieldEditor>p.hint').textContent='빈 청구서 PDF를 넣고, 항목을 고른 뒤 서류의 그 칸을 눌러 주세요. 동의함 칸, 작성일, 성명, 서명 자리도 찍어 두시면 고객님이 누르고 서명하신 것이 그 자리에 들어갑니다.';
/* 빈 서식 주소가 지워진 자리는 누르면 아무 데도 가지 않았다. 보험사 공식 안내로 바꾼다 */
for(const a of sourceIndex)if(/example\.invalid/.test(a.url)){a.found=false}
/* ---- 고객님께 보여 드리는 창 ---- */
const dlg=mk('dialog');dlg.id='iesg';dlg.setAttribute('aria-label','고객님 동의와 서명');document.body.append(dlg);let at=1,agree;
const total=()=>list().flatMap(x=>conf(x).ask.flatMap(([,p,,,q])=>q.map(([,y,xx])=>ak(x,p,y,xx))));
const need=()=>list().flatMap(slots).filter(s=>!s.free);
const see=(x,p)=>btn('원문 보기',()=>{const f=preparedSet(x,false).form;const l=flatSheets([{...f,pages:null}].map(a=>({...a,pages:undefined})));openSheets(x.name+' 동의서 원문',l,p)},'so');
const unput=(x,p)=>{for(const s of slots(x))if(s.s.p>=p&&s.s.t!=='보험금 청구서'||conf(x).own)S.put.delete(s.k)};
const yn=(cur,set,a='동의함',b='동의하지 않음')=>{const w=mk('div',null,'yn');for(const [v,t] of [['yes',a],['no',b]]){const q=btn(t,()=>{for(const z of w.children)z.setAttribute('aria-pressed',z===q);set(v,w)},v==='no'?'no':'');q.setAttribute('aria-pressed',cur===v);w.append(q)}return w};
const foot=(t,b,f,off)=>{const e=dlg.querySelector('footer');e.replaceChildren();if(t)e.append(mk('p',t));const g=btn(b,f,'go');g.disabled=!!off;e.append(g)};
const draw=(top=true)=>{fresh();const m=dlg.querySelector('main');dlg.querySelectorAll('ol li').forEach((l,i)=>l.className=i+1===at?'now':i+1<at?'ok':'');m.replaceChildren();({1:ask,2:sign,3:done})[at](m);if(top)m.scrollTop=0};
const footAsk=()=>{const T=total(),n=T.filter(k=>S.ans.has(k)).length,no=T.filter(k=>S.ans.get(k)==='no').length;foot(n<T.length?`${T.length}가지 가운데 ${n}가지를 고르셨습니다.`:no?`동의하지 않으신 것이 ${no}가지 있습니다. 보험사가 심사하지 못할 수 있습니다.`:'모두 고르셨습니다.','서명하러 가기',()=>{at=2;draw()},n<T.length||no)};
const ask=m=>{const c0=mk('section',null,'cd');c0.append(mk('h3',$val('person')+' 고객님, 읽어 보시고 직접 눌러 주세요.'),mk('p','보험사가 보험금을 심사하려면 필요한 동의입니다. 동의하지 않으실 수도 있습니다.'));m.append(c0);
 for(const x of list()){const c=conf(x);m.append(mk('div',x.name,'co'));for(const [t,p,,,q] of c.ask){const b=mk('section',null,'cd'),h=mk('div');h.style.cssText='display:flex;gap:10px;align-items:center;margin-bottom:8px';const h3=mk('h3',t);h3.style.flex=1;h.append(h3,see(x,p));b.append(h);
   for(const [n,y,xx] of q){const k=ak(x,p,y,xx),r=mk('div',null,'q');r.append(mk('b',n),yn(S.ans.get(k),v=>{if(S.ans.get(k)===v)return;S.ans.set(k,v);touch();unput(x,p);footAsk();const nx=[...m.querySelectorAll('.q:not(.op)')].find(e=>!e.querySelector('[aria-pressed=true]'));nx?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}));b.append(r)}m.append(b)}
  if(c.opt||c.agent){const d=mk('details',null,'cd');d.append(mk('summary','안 하셔도 되는 것'));d.open=optOn(x)||!!agent(x);
   if(c.opt){d.append(mk('h3',c.opt.t),see(x,c.opt.p));for(const [n,y] of c.opt.q){const k=ak(x,c.opt.p,y),r=mk('div',null,'q op');r.append(mk('b',n),yn(S.ans.get(k),v=>{S.ans.set(k,v);touch();unput(x,c.opt.p)}));d.append(r)}d.append(btn('고른 것 지우기',()=>{for(const [,y] of c.opt.q)S.ans.delete(ak(x,c.opt.p,y));touch();draw(false)},'so'))}
   if(c.agent){const a=agent(x),r=mk('div',null,'q op');r.append(mk('b','실손보험이 다른 보험사에도 있으면, 이 서류를 대신 보내 달라고 신청할까요?'),see(x,c.agent.p),yn(a?.v,v=>{v==='yes'?S.agent.set(x.name,{v,to:'all'}):S.agent.delete(x.name);touch();draw(false)},'신청함','신청 안 함'));if(a?.v==='yes'){const i=mk('input');i.type='text';i.maxLength=50;i.placeholder='보낼 회사 이름 (비워 두면 모든 회사)';i.value=a.list||'';i.setAttribute('aria-label','대신 보낼 회사');i.style.marginTop='10px';i.oninput=()=>{a.list=i.value.trim();a.to=a.list?'some':'all';touch()};r.append(i)}d.append(r)}
   m.append(d)}}footAsk()};
const pad=w=>{const c=mk('canvas',null,'ink');c.setAttribute('aria-label',LBL(w)+' 서명 쓰는 곳');let s=null;const g=c.getContext('2d'),red=()=>{const r=c.getBoundingClientRect(),k=devicePixelRatio||1;if(!r.width)return;c.width=r.width*k;c.height=r.height*k;g.setTransform(k,0,0,k,0,0);g.lineWidth=3.4;g.lineCap=g.lineJoin='round';g.strokeStyle='#111827';for(const l of S.ink[w]||[]){g.beginPath();l.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}};
 const pt=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};c.onpointerdown=e=>{if(s||e.button)return;e.preventDefault();c.setPointerCapture(e.pointerId);s={id:e.pointerId,l:[pt(e)]};(S.ink[w]??=[]).push(s.l);for(const [k,d] of S.put)if(d.w===w)S.put.delete(k);touch()};
 c.onpointermove=e=>{if(s?.id!==e.pointerId)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])s.l.push(pt(q));red()};c.onpointerup=c.onpointercancel=e=>{if(s?.id!==e.pointerId)return;s=null;spots()};requestAnimationFrame(red);return c};
const good=w=>{const l=(S.ink[w]||[]),n=l.reduce((a,s)=>a+s.slice(1).reduce((b,p,i)=>b+Math.hypot(p[0]-s[i][0],p[1]-s[i][1]),0),0);return n>40};
let spots=()=>{};
const sign=m=>{const a=age(),b=mk('section',null,'cd');
 if(a<19||rep()){b.append(mk('h3',a<14?'만 14세가 안 되셔서 부모님이 서명하십니다.':a<19?'미성년자라 청구서에는 부모님이, 동의서에는 본인이 서명하십니다.':'법정대리인이 서명하십니다.'));b.append(yn(S.two?'no':'yes',v=>{S.two=v==='no';S.put.clear();touch();draw(false)},'한 분이 서명','두 분 모두 서명'));m.append(b)}
 for(const w of people()){const c=mk('section',null,'cd'),l=mk('label',LBL(w)+' 성명'),i=mk('input');i.type='text';i.maxLength=40;i.autocomplete='off';const self=w==='me'&&!rep()&&age()>=14;if(self)S.name.me=$val('person');i.value=S.name[w]||'';i.readOnly=self;i.oninput=()=>{S.name[w]=i.value.trim();for(const [k,d] of S.put)if(d.w===w)S.put.delete(k);touch();spots()};l.append(i);
  c.append(mk('h3',LBL(w)+'이 직접 서명해 주세요.'),l,pad(w),btn('다시 쓰기',()=>{S.ink[w]=[];for(const [k,d] of S.put)if(d.w===w)S.put.delete(k);touch();draw(false)},'so'));m.append(c)}
 if(ben()&&list().some(x=>signs(x).some(s=>s.ben))){const c=mk('details',null,'cd');c.append(mk('summary','보험수익자 서명도 받기 (다른 분일 때)'));S.name.ben=ben();c.append(mk('p',ben()+' 님이 직접 서명해 주세요.'),pad('ben'),btn('다시 쓰기',()=>{S.ink.ben=[];for(const [k,d] of S.put)if(d.w==='ben')S.put.delete(k);touch();draw(false)},'so'));c.open=!!S.ink.ben?.length;c.ontoggle=()=>c.open&&!S.ink.ben?.length&&c.querySelector('canvas').replaceWith(pad('ben'));m.append(c)}
 const box=mk('section',null,'cd');m.append(box);spots=()=>{box.replaceChildren(mk('h3','서명을 넣을 자리를 눌러 주세요.'),mk('p','누르신 자리에만 서명과 오늘 날짜가 들어갑니다.'));const l=list().flatMap(slots);
  for(const s of l){const w=s.w==='joint'?'g1':s.w,on=S.put.has(s.k),r=good(w)&&(S.name[w]||'').length>1;if(s.free&&!r)continue;const p=btn('',()=>{if(S.put.has(s.k))S.put.delete(s.k);else S.put.set(s.k,{w,ink:S.ink[w].map(q=>q.map(z=>[...z])),name:S.name[w],at:today()});touch();spots()},'put'+(on?' on':''));p.append(mk('span',`${s.x.name} ${s.s.p+1}쪽 ${s.s.t}${s.w==='joint'?' (다른 부모님과 합의함)':''}${people().length>1||s.free?' · '+LBL(w):''}`),mk('b',on?'✓ 서명함':'여기에 서명'));p.disabled=!r;p.setAttribute('aria-pressed',on);box.append(p)}
  const N=need(),n=N.filter(s=>S.put.has(s.k)).length;foot(!people().every(w=>good(w)&&(S.name[w]||'').length>1)?'성명을 확인하고 네모 칸에 서명해 주세요.':n<N.length?`${N.length}곳 가운데 ${n}곳에 서명하셨습니다.`:'모두 서명하셨습니다.','완성된 서류 보기',()=>{at=3;draw()},n<N.length)};spots();
 if(a>=19)m.append(btn(rep()?'고객님 본인이 서명하기':'법정대리인이 대신 서명하기',()=>{S.rep=!rep();S.put.clear();touch();draw()},'so'));};
const done=async m=>{m.append(mk('p','서명이 들어간 서류입니다. 이름과 서명을 확인해 주세요.'));foot('','확인했습니다. 끝',()=>{dlg.close();host();say('동의와 서명이 청구서에 들어갔습니다.')});
 for(const x of list()){const f=preparedSet(x).form,ps=[...new Set([0,...signs(x).map(s=>s.p),...conf(x).ask.map(g=>g[1])])].sort((a,b)=>a-b);for(const p of ps){const b=mk('div',null,'pg');b.append(mk('b',`${x.name} ${p+1}쪽`));m.append(b);try{const c=await displayPage(f,{i:p,turn:0,scan:false},1500);if(at!==3||!b.isConnected)return;b.append(c)}catch{b.append(mk('p','이 쪽을 화면에 그리지 못했습니다. 미리보기에서 확인해 주세요.','er'))}}}};
const open=()=>{fresh();const T=total(),y=T.every(k=>S.ans.get(k)==='yes');at=y?2:1;const h=mk('header');h.append(mk('h2','동의와 서명'),btn('닫기',()=>{dlg.close();host()}));const o=mk('ol');for(const t of ['1 동의','2 서명','3 확인'])o.append(mk('li',t));o.onclick=e=>{const i=[...o.children].indexOf(e.target)+1;if(i&&i<at){at=i;draw()}};dlg.replaceChildren(h,o,mk('main'),mk('footer'));dlg.showModal();draw()};
dlg.addEventListener('close',()=>host());
/* ---- 3단계 화면의 카드 ---- */
const host=()=>{const h=$('samsungSigning');h.hidden=!selected.length;h.setAttribute('aria-label','고객님 동의와 서명');$('signMode').value='later';$('genericSigning').hidden=true;if(!selected.length)return;fresh();h.replaceChildren(mk('h2','고객님 동의와 서명'));
 const L=list();if(L.length){h.append(mk('p','이 화면을 고객님께 보여 드리세요. 고객님이 직접 누르고 손가락으로 서명하시면 청구서와 동의서의 제자리에 들어갑니다.','hint'));const all=L.every(x=>!miss(x).length),g=btn(all?'동의와 서명 다시 보기':'고객님께 보여 드리고 서명받기',open,all?'smallbtn':'primary');g.id='iesgOpen';g.style.cssText='width:100%;min-height:56px;font-size:19px;margin:6px 0 12px';h.append(g)}
 for(const x of selected){const r=mk('div',null,'sgrow'),c=conf(x);r.append(mk('b',x.name));if(forms.has(x.name))r.append(mk('span','✓ 작성한 PDF를 넣음','sgt ok'));else if(c){const n=miss(x);r.append(mk('span',n.length?'서명 받기 전':'✓ 동의와 서명 들어감','sgt'+(n.length?'':' ok')))}else{r.append(mk('span','빈 청구서가 필요함','sgt'),mk('p','이 보험사 청구서는 아직 들어 있지 않습니다. 빈 청구서 PDF를 넣고 이름, 동의, 서명 자리를 한 번 찍어 주시면 여기서 서명받을 수 있습니다.'),btn('빈 청구서 PDF 넣기',()=>openEditor(x),'smallbtn'));const g=guide(x);if(g)r.append(g)}h.append(r)}
 h.append(mk('p','서명은 이 청구의 PDF 안에만 들어갑니다. 따로 저장하지 않고 다른 청구에 다시 쓰지 않습니다.','hint'))};
showSamsungSigning=host;const eu=$('editUse').onclick;$('editUse').onclick=()=>{const x=editor?.company;eu();if(x&&own(x)){go(3);$('samsungSigning').scrollIntoView({block:'start'})}};
/* ---- 팩스로 가기 전에 빠진 곳 ---- */
const gaps=x=>{const m=[...miss(x)];if(!forms.has(x.name)&&!conf(x))m.push('동의와 서명이 들어간 청구서가 없습니다.');if(!forms.has(x.name)){if($val('accountMode')!=='보험료 자동이체 계좌'&&!($val('bank')&&$val('account')&&$val('payee')))m.push('보험금 받을 계좌가 비어 있습니다. (은행, 계좌번호, 예금주)');if(!$val('phone'))m.push('고객님 연락처가 비어 있습니다.')}return m};
const orgReview=review;review=()=>{orgReview();[...$('packets').children].forEach((b,i)=>{const x=selected[i];if(!x)return;const m=gaps(x),d=mk('div',null,'sgmiss'+(m.length?'':' ok'));if(m.length){d.append(mk('b','팩스로 보내기 전에 채울 곳'));for(const t of m)d.append(mk('div','· '+t));d.append(btn('동의와 서명 채우기',()=>{go(3);$('samsungSigning').scrollIntoView({block:'start'})},'smallbtn'))}else d.append(mk('b','✓ 청구서, 동의, 서명이 모두 들어갔습니다.'));if(!matching(x).length)d.append(mk('div','· 붙인 병원 서류가 없습니다. 필요한지 확인해 주세요.'));b.querySelector('.row').after(d)})};
$('next').addEventListener('click',()=>{if(step===4&&selected.some(x=>conf(x)&&miss(x).length)&&!$('claimDialog').open){go(3);$('samsungSigning').scrollIntoView({block:'start'})}});
/* 저장이 끝나면 서명을 지운다. 저장한 PDF 말고는 남기지 않는다 */
new MutationObserver(()=>{if(document.getElementById('wd59-saved-packet')&&!S.sealed&&S.put.size){wipe();S.sealed=true}}).observe(document.body,{childList:true,subtree:true});
window.IESG={S,miss,conf,slots,gaps,age};
}catch(e){console.warn('sign',e.message)}};
const T=["'삼성화재 동의 선택과 서명을 PDF에 반영했어요. 미리보기에서 확인해 주세요.'","'동의와 서명이 PDF에 들어갔습니다. 미리보기에서 확인해 주세요.'"];
/* 청구서 쪽마다 글꼴을 다시 베껴 7쪽 청구서가 7MB로 불어나 저장되지 않던 것. 한 파일의 쪽은 한 번에 베낀다 */
const K=[["const pdf=a.kind==='pdf'?await PDFDocument.load(a.bytes):null;","const pdf=a.kind==='pdf'?await PDFDocument.load(a.bytes):null,own=pdf?filePages(a).filter(p=>!p.scan&&!p.printFields).map(p=>p.i):[],same=own.length?await doc.copyPages(pdf,own):[];"],["const [page]=await doc.copyPages(pdf,[p.i]);","const page=same.shift();"]];
const slim=h=>K.every(k=>h.split(k[0]).length===2)?K.reduce((h,k)=>h.replace(k[0],()=>k[1]),h):h;
const add=h=>h.split(T[0]).length===2&&h.includes('samsungConsentGroups')?slim(h).replace(T[0],()=>T[1]).replace(/<\/head>/i,()=>'<style>'+CSS+'<\/style><\/head>').replace(/<\/body>/i,()=>'<script>('+run+')('+JSON.stringify(FORM)+')<\/script><\/body>'):h;
return {add,FORM}})();
