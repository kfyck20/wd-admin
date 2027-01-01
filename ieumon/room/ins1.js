/* 보험사 이름과 상품 이름 맞추기, 같은 계약 찾기(대표님, 2026-12-31).
   - "농협손보"와 "NH농협손보"처럼 적는 말만 다른 회사를 하나로 본다
   - 회사, 가입한 날, 보험료가 같고 상품 이름이 띄어쓰기와 괄호만 다르면 '같은 계약일 수 있어요'라고만 묻는다. 고르시기 전에는 하나도 빼지 않는다(노아 검수, 2026-12-31)
   - 해지, 실효, 만기된 보험은 견주지 않는다. 지난 계약 때문에 유지 중인 계약이 합계에서 빠지면 안 된다
   - 저장된 계약은 지우거나 합치지 않는다. 무엇을 쓸지는 고르신 것(tw)만 그 고객님의 이음온 기록 칸에 남긴다 */
window.IEINS=(()=>{
const N=s=>String(s??'').normalize('NFKC').replace(/\s+/g,'').replace(/\(주\)|주식회사|㈜/g,'');
const NL='(손해보험|손해|손보|화재해상보험|화재보험|화재|보험)?$',LF='(생명보험|생명|라이프|라이프생명)$',r=(a,b)=>RegExp('^(?:'+a+')'+b,'i');
const R=[[r('NH농협|농협|엔에이치농협|NH',LF),'NH농협생명','nh'],[r('NH농협|농협|엔에이치농협|NH','(손해보험|손해|손보|화재)$'),'NH농협손해보험','nh'],
[r('KB|케이비',LF),'KB라이프생명','kb'],[r('푸르덴셜',LF),'KB라이프생명','kb'],[r('KB|케이비|LIG',NL),'KB손해보험','kb'],
[r('DB|디비|동부',LF),'DB생명','db'],[r('DB|디비|동부',NL),'DB손해보험','db'],[r('KDB|케이디비|산업은행',LF),'KDB생명','kdb'],
[r('현대해상(화재)?','(보험|해상보험)?$'),'현대해상','hyundai'],[r('메리츠',NL),'메리츠화재','meritz'],[r('삼성',LF),'삼성생명','ssl'],[r('삼성',NL),'삼성화재','ssf'],
[r('한화',LF),'한화생명','hanwha'],[r('한화',NL),'한화손해보험','hanwha'],[r('롯데',NL),'롯데손해보험','lotte'],[r('흥국',LF),'흥국생명','heungkuk'],[r('흥국',NL),'흥국화재','heungkuk'],
[r('하나',LF),'하나생명','hana'],[r('하나','(손해보험|손해|손보)$'),'하나손해보험','hana'],[r('라이나','(손해보험|손해|손보)$'),'라이나손해보험',''],[r('라이나','(생명보험|생명)?$'),'라이나생명','lina'],
[r('신한|오렌지|ING',LF),'신한라이프','shinhan'],[r('미래에셋|PCA','(생명보험|생명)?$'),'미래에셋생명','mirae'],[r('메트라이프','(생명보험|생명)?$'),'메트라이프생명','metlife'],[r('동양','(생명보험|생명)?$'),'동양생명','dongyang'],
[r('ABL|에이비엘|알리안츠','(생명보험|생명)?$'),'ABL생명','abl'],[r('IM|아이엠|DGB',LF),'iM라이프','im'],[r('IBK연금|IBK','(보험)?$'),'IBK연금보험','ibk']];
const hit=s=>{const n=N(s);return R.find(q=>q[0].test(n))},co=s=>hit(s)?.[1]||String(s||'').replace(/\(주\)|주식회사/g,'').trim().replace(/손보$/,'손해보험'),logo=s=>hit(s)?.[2]||'';
const mark=s=>{const l=logo(s),n=co(s);return l?`<img class="icl" src="img/co/${l}.webp" alt="" width="112" height="112">`:`<i class="icl" aria-hidden="true">${String(n||'?').replace(/[<>&"]/g,'').replace(/(손해보험|생명보험|화재보험|보험|생명|손보)$/,'').slice(0,4)||'?'}</i>`};
window.IELOGO=mark;
/* 상품 이름: 견줄 때는 띄어쓰기, 괄호, 무배당을 빼고, 보일 때는 끝 번호와 심사 유형을 덜어 낸다. 원래 이름은 늘 함께 볼 수 있다 */
const pk=s=>N(s).replace(/무배당|유배당/g,'').replace(/[([{<〔【]\s*[무유]\s*[)\]}>〕】]/g,'').replace(/[^0-9A-Za-z가-힣ⅠⅡⅢⅣ]/g,'').toLowerCase();
const nick=s=>{const o=String(s||'').normalize('NFKC').trim();let t=o.replace(/[([]\s*(무|유|무배당|유배당)\s*[)\]]/g,' ').replace(/무배당|유배당/g,' '),q;
 do{q=t;t=t.replace(/[([][^()[\]]*(?:간편|고지|심사|표준|무해|저해|미지급|해약|해지|환급|갱신|납입|유병|건강체|만기|플랜|\d+종|\d+형|\d{3,})[^()[\]]*[)\]]/g,' ')}while(q!==t);
 t=t.replace(/[\s_\-.]*\d{4}(?:[.\-]\d+)*\s*$/,'').replace(/[\s_\-]*\d+(?:종|형)\s*$/,'').replace(/[\s_\-.]*\d{4}(?:[.\-]\d+)*\s*$/,'').replace(/\s+/g,' ').replace(/^[\s·,_-]+|[\s·,_-]+$/g,'');return t.length>2?t:o};
const tag=s=>{const n=N(s);return [/간편|유병자|고지/.test(n)?'간편심사':'',/비갱신/.test(n)?'비갱신':/갱신/.test(n)?'갱신형':''].filter(Boolean)};
const day=v=>/^\d{4}-\d\d-\d\d/.test(v||'')?String(v).slice(0,10):'',sig=x=>{const d=day(x.s),f=Math.round(+x.fee||0),p=pk(x.pr);return d&&f>0&&p&&x.co?[co(x.co),d,f,p].join('|'):''},eid=x=>String(window.IEEID?.(x)??'');
/* 같은 계약일 수 있는 묶음(유지 중인 것끼리만). ask는 아직 고르지 않으신 것이고 모두 합계에 들어간다. 고르시면 use만 넣는다. ask일 때 use는 권하는 줄(담보가 더 많은 것)일 뿐이다 */
const past=x=>/실효|해지|만기/.test(x?.st||'');
const twins=(c,rows=()=>0)=>{const m=new Map;(c.ins||[]).forEach((x,i)=>{const k=past(x)?'':sig(x);if(k)(m.get(k)||m.set(k,[]).get(k)).push(i)});const o=[];for(const [k,l] of m){if(l.length<2)continue;const w=c.tw?.[k];if(w?.d)continue;const k0=w?.k?l.find(i=>eid(c.ins[i])===w.k):null;o.push({k,l,use:k0??l.slice().sort((a,b)=>rows(c.ins[b])-rows(c.ins[a])||a-b)[0],ask:k0==null})}return o};
/* 예약카드를 만든 자동차보험(room/car.js)은 카드 한 장으로만 센다. 원래 계약은 지우지 않는다 */
const off=(c,rows)=>{const s=new Set,A=c.ins||[],cs=new Set(A.filter(x=>x.k==='자동차보험'&&x.ax?.sourceContractId).map(x=>String(x.ax.sourceContractId)));if(cs.size)A.forEach((x,i)=>{if(x.k!=='자동차보험'&&cs.has(eid(x)))s.add(i)});for(const t of twins(c,rows))if(!t.ask)for(const i of t.l)if(i!==t.use)s.add(i);return s},live=(c,rows)=>{const s=off(c,rows);return s.size?c.ins.filter((x,i)=>!s.has(i)):c.ins};
/* 보장분석에서 온 자동차보험은 종류가 '보장성보험'으로 들어온다. 상품 이름에 적힌 것만 보고 한 해 보험료로 다룬다. 저장된 종류는 고치지 않는다 */
const car=x=>x.k==='자동차보험'||/자동차(?:종합)?보험|(?:개인용|업무용|영업용|이륜)자동차/.test(N(x.pr))&&!/운전자/.test(N(x.pr)),carOn=x=>{if(x.k==='자동차보험')return true;const D=/^\d{4}-\d\d-\d\d$/,m=/보험기간\s*\d{4}-\d\d-\d\d\s*~\s*(\d{4}-\d\d-\d\d)/.exec(x.mm||''),s=String(x.s||'').slice(0,10),e=m?m[1]:D.test(x.ed||'')?x.ed:D.test(s)?(+s.slice(0,4)+1)+s.slice(4):'';return !e||e>=new Date(Date.now()+324e5).toISOString().slice(0,10)};
return {co,logo,mark,pk,nick,tag,sig,eid,twins,off,live,car,carOn}})();
