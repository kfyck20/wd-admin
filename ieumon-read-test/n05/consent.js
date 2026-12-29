/* 고객 동의서 묶어 뽑기(F07). 보험사 공식 동의서 PDF를 이 기기에서만 고객 수만큼 묶는다.
   동의서 내용은 고치지 않고, 이름·서명·날짜를 대신 채우지 않으며, 보내거나 저장해 두지 않는다 */
(()=>{'use strict';
const $=s=>document.querySelector(s),B=N05BOOK,{esc}=B,LIST=N05DATA.list().filter(c=>!B.check(c).e.length),MAX=8;let forms=[],busy=false;
const mask=n=>{const p=String(n).trim().split(' '),x=[...p.pop()];return [...p,x.length<2?'*':x.length===2?x[0]+'*':x[0]+'*'.repeat(x.length-2)+x.at(-1)].join(' ')};
const say=(t,bad)=>{$('#cnm').textContent=t;$('#cnm').className=bad?'bad':''};
const picked=()=>LIST.filter(c=>$('#cnw [data-cn="'+c.id+'"]').checked),nm=c=>$('#cnk').checked?mask(c.name):c.name;
function paint(){const P=picked(),one=forms.reduce((a,f)=>a+f.pages,0);$('#cnf').innerHTML=forms.map((f,i)=>`<li><span>${esc(f.name)} · ${f.pages}쪽</span><button type="button" data-cx="${i}">빼기</button></li>`).join('');
 for(const l of $('#cnw').children)l.querySelector('span').textContent=nm(LIST.find(c=>c.id===l.querySelector('input').dataset.cn));
 $('#cns').disabled=busy||!P.length||!forms.length;$('#cnc').textContent=!P.length?'고객을 골라 주세요.':!forms.length?'동의서 PDF를 넣어 주세요.':`고객 ${P.length}명 × 동의서 ${forms.length}가지 = ${P.length*(one+1)}쪽 (이름표 ${P.length}쪽 포함)`}
async function add(list){let n=0;for(const f of list){if(forms.length>=MAX){say(`동의서는 ${MAX}가지까지 넣을 수 있어요.`,true);break}try{const r=await N05PDF.read(f);if(forms.some(x=>x.hash===r.hash))throw Error('이미 넣은 파일이에요.');forms.push(r);n++}catch(e){say(`${f.name}: ${e.message}`,true);paint();return}}paint();if(n)say(`동의서 ${n}가지를 넣었어요. 최신 양식인지 확인해 주세요.`)}
async function save(){const P=picked(),F=[...forms];if(busy||!P.length||!F.length)return;busy=true;paint();try{
 const G=P.map((c,i)=>({pages:[B.slip($('#stage'),{who:nm(c),n:i+1,of:P.length,forms:F})],files:F})),r=await N05PDF.make(G,'고객 동의서 묶음',(i,n)=>say(`만드는 중 (${i}/${n}명)`)),u=URL.createObjectURL(new Blob([r.bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=u;a.download=`동의서묶음_${P.length}명_${r.pages}쪽.pdf`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);say(`동의서 묶음 ${r.pages}쪽을 저장했어요. 그 파일을 인쇄해 주세요.`)}catch(e){say(e.message,true)}finally{$('#stage').textContent='';busy=false;paint()}}
$('#cnw').innerHTML=LIST.map(c=>`<label><input type="checkbox" data-cn="${esc(c.id)}"><span></span></label>`).join('');paint();
$('#cons').addEventListener('change',e=>{if(e.target.id==='cnp'){const l=[...e.target.files];e.target.value='';add(l)}else paint()});
$('#cons').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;if(b.dataset.cx){forms.splice(+b.dataset.cx,1);paint();say('')}else if(b.id==='cns')save()});
globalThis.N05CONSENT={mask,open(){$('#cons').open=true;$('#cons').scrollIntoView({block:'start'})}};
})();
