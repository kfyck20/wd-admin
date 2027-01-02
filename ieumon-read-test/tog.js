/* 고객과 함께 보기: 설계사 화면을 통째로 가리고, 아래 목록에 있는 것만 연다.
   숨길 것을 고르는 방식이 아니라 보여 줄 것만 고르는 방식이라, 나중에 기능이 늘어도 목록에 넣기 전에는 고객에게 보이지 않는다. */
const TOG=({$,esc,win,shut,sheet,X,C,now,drop,ba})=>{
const V=HUB2.t.V,W=HUB3.t.W,HV=HUB.t.HV;
const OK=new Set('gj gji gjk gjq gjt gjm gjc gjh gjs gjp oyz oyj oyu oyx nf nfj nft nff nfo nfg nfn nfe nfx nfq nfa nfi nfy nfm nfz nfb nfk nfr nfp ndt ndp ag ags ygv ygi ygc ygt ygg ygr ygp yge tgend tgx tgb shut big hbr hbe hbc hbd hbo hbx3 hbg hbp hbq hgp hqc hqa hqp hqw hqn hqb hqb2 hqt hqcp hgi hga hgz hcm hc1 hc2 hcalc silq silg silt silh hkh hkgo hag hsg hsd hdt hdl hcg hcg1 hcg2 hcg3'.split(' '));
const BK=[['어떤 보장인가요',[24,25,26,27,28,29,30,31,32,33,34,35]],['가입하기 전에',[60,61,62,63,64,65,66,67,68,69,70,71,84,89]],['받을 때와 세금',[93,96,101,104]],['오래 준비하는 보험',[108,114,120]],['나이와 하는 일',[1,3,8,11,14,21]]],BL=new Set(BK.flatMap(x=>x[1]));
let on=0,who=null,keep=null,hold=[];
/* 가리기만 하면 글이 남아 있다. 설계사 화면을 통째로 들어냈다가 마치면 제자리에 돌려놓는다 */
const lift=()=>{hold=['#app','#win','#bot'].map($).filter(Boolean).map(e=>{const f=document.createDocumentFragment();f.append(...e.childNodes);return [e,f]});drop?.()},back=()=>{for(const [e,f] of hold)e.replaceChildren(f);hold=[]};
const can=s=>{const i=s.indexOf(':'),k=i<0?s:s.slice(0,i),a=i<0?null:s.slice(i+1);return OK.has(k)&&(k!=='big'||BL.has(+a))&&(k!=='hcm'||a==='fee')&&(!/^(nd[tp]|ags?|yg[a-z]|gj[a-z]?|oy[a-z])$/.test(k)||String(a).split('.')[0]===who)&&(!/^nf[a-z]?$/.test(k)||String(a).split('.')[0]===(who||'-'))};
const tile=x=>`<button data-a="${x[0]}"><b>${x[1]}</b><small>${x[2]}</small></button>`;
const draw=()=>{let e=$('#tg');if(!e){e=document.createElement('main');e.id='tg';document.body.prepend(e)}
 e.innerHTML=`<header><b>이음온</b><button data-a="tgx">마치기</button></header><div class="tgp"><div><h1>${who?esc(C[who].n)+'님과 ':''}함께 보는 화면</h1><p>궁금하신 것을 눌러 주세요. 결정은 고객님이 하십니다.</p></div></div>
 <section><h2>내 보험 살펴보기</h2><div class="tps">${[...(who&&W.ba.c.length&&window.IETALK?[['ygt:'+who,'차근차근 넘겨 보기','한 장에 이야기 하나씩']]:[]),...(who&&window.IEPREM&&window.IETALK?[['ygv:'+who,'보험료 이야기','왜 다른지, 무엇을 고르실지']]:[]),who&&W.ba.c.length?window.IENEED?['ndt:'+who,'보장 한눈에 보기','무엇이 있고 무엇이 모자라는지']:['hbr','보장 한눈에 보기','언제까지 얼마를 받는지']:['hbe','가입하신 보험 적어 보기','적으시면 보장을 그림으로'],...(who&&W.ba.c.length&&window.IESORT?[['gj:'+who,'가진 보험 정리하기','그대로 둘지, 줄일지, 바꿀지']]:[]),...(who&&W.ba.c.length&&window.IEAGE?[['ag:'+who+'.a','나이별 보장','언제 끝나고 줄어드는지']]:[]),['hqc','보험 방향 점검','몇 가지만 고르시면'],[window.IETELL?'nf:'+(who||'-'):'hgi','알릴 의무 확인','가입 전에 알릴 일'],['hcm:fee','보험료 비교','받으신 견적끼리']].map(tile).join('')}</div></section>
 <section><h2>계산과 서류</h2><div class="tps">${[['hcalc','실손 계산기','1세대부터 5세대까지'],['hag','보험나이','나이가 바뀌는 날까지'],['hsg','실손 세대 찾기','가입한 날만 넣으면'],['hsd','실손 세대별 차이','1세대부터 5세대까지'],['hdt','기한 계산','청구, 철회, 상속'],['hcg','청구 서류','무엇을 챙길지']].map(tile).join('')}</div></section>
 <section><h2>쉬운 설명</h2>${BK.map((g,i)=>`<details${i?'':' open'}><summary>${g[0]} <small>${g[1].length}가지</small></summary><div class="tgl">${g[1].map(k=>`<button data-a="big:${k}">${esc(BIG[k].h)}</button>`).join('')}</div></details>`).join('')}</section>`;e.scrollTop=0};
/* 창이 새로 그려질 때마다 목록에 없는 단추와 보낼 글을 지운다 */
const trim=()=>{if(!on)return;const s=$('#sheet');s.querySelectorAll('[data-a]').forEach(b=>{if(!can(b.dataset.a))b.remove()});s.querySelectorAll('.item').forEach(b=>{if(b.querySelector('small')?.textContent==='고객님께 보낼 글')b.remove()});s.querySelectorAll('.tos:empty').forEach(b=>b.remove());$('#tg').inert=!s.hidden};
new MutationObserver(trim).observe($('#sheet'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
const stop=e=>{e.stopImmediatePropagation();e.preventDefault()};
document.addEventListener('click',e=>{const b=on&&e.target.closest('[data-a]');if(b&&!can(b.dataset.a))stop(e)},true);
document.addEventListener('keydown',e=>{if(on&&e.key==='Escape'){stop(e);if(!$('#sheet').hidden)shut()}},true);
/* 함께 보는 동안에는 모든 것을 따로 떼어 낸 사본에서만 한다. 원래 자료는 그대로 두었다가 마치면 되돌린다.
   보장분석의 save와 cut은 가입보험을 고치는 길이라 사본에는 넣지 않는다 */
const part=o=>({...o}),cut=o=>{for(const k of Object.keys(o))if(o[k]&&typeof o[k]==='object'&&!(o[k] instanceof Node))o[k]=copyOf(o[k])},put=(o,v)=>{for(const k of Object.keys(o))if(!(k in v))delete o[k];Object.assign(o,v)};
const copyOf=x=>x==null?x:JSON.parse(JSON.stringify(x)),blank=()=>({q:null,gi:{},cm:{car:[],fee:[]},ck:'fee',gd:null,dt:'back'});
return {on:()=>on,
 tg(a){if(on)return;document.querySelectorAll('.sv.on+.tx').forEach(b=>b.click());const nw=now();who=a&&C[a]?a:nw;shut();$('#toast').innerHTML='';keep={V:part(V),W:part(W),HV:part(HV)};
  cut(V);cut(W);cut(HV);Object.assign(V,blank());HV.cg={s:1,t:'',a:[],c:[]};W.ba=who?copyOf(ba(who)):{n:'고객',b:'1980-01-01',c:[]};shut();on=1;lift();document.body.classList.add('tgo');draw();trim();$('#tg button').focus({preventScroll:true})},
 tgx(){win('함께 보기를 마칠까요?','설계사 화면으로 돌아갑니다',`<p>${window.IETALKQ?.has(who)?'넘겨 보며 고르신 것은 다음 화면에서 남길지 여쭙니다. 그 밖에 적으신 내용은 지워집니다.':'여기에서 고르거나 적으신 내용은 지워집니다. 남기실 것이 있으면 먼저 글을 복사해 주세요.'}${who&&window.IESORTQ?.has(who)?' 가진 보험 정리에서 고르신 것은 그대로 남아 있습니다.':''}</p><div class="ac"><button data-a="shut">계속 보기</button><button class="go" data-a="tgend">마치기</button></div>`)},
 tgend(){if(!on)return;const w=who;shut();on=0;put(V,keep.V);put(W,keep.W);put(HV,keep.HV);keep=null;who=null;$('#toast').innerHTML='';$('#tg').remove();back();document.body.classList.remove('tgo');window.IETALKQ?.done?.(w)}}};
