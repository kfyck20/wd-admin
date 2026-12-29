/* 제작출력실(N05~N08) 셈 시험: node tools/n05/test.js */
require('../../ieumon-read-test/n05/data.js');require('../../ieumon-read-test/n05/book.js');
const A=require('assert'),B=globalThis.N05BOOK,L=globalThis.N05DATA.list(),by=id=>JSON.parse(JSON.stringify(L.find(x=>x.id===id)));let n=0;const t=(m,f)=>{f();n++;console.log('ok',m)};
t('바른 자료는 통과',()=>{for(const id of ['V1','V2'])A.deepEqual(B.check(by(id)).e,[])});
t('틀린 자료는 세 가지 모두 잡음',()=>A.equal(B.check(by('V3')).e.length,3));
t('실제 이름이나 표시 없는 자료는 막음',()=>{const c=by('V1');c.name='홍길동';A.ok(B.check(c).e.length);const d=by('V1');d.synthetic=undefined;A.ok(B.check(d).e.length)});
t('같은 계약 두 번, 계약 수 다름, 음수 금액',()=>{const c=by('V1');c.policies[1].id='V1-1';A.ok(B.check(c).e.some(x=>/두 번/.test(x)));const d=by('V1');d.policies.pop();A.ok(B.check(d).e.some(x=>/3건이어야/.test(x)));const e=by('V1');e.policies[0].cov[0].amount=-1;A.ok(B.check(e).e.some(x=>/읽을 수 없/.test(x)))});
t('모르는 보험료가 있으면 합계를 만들지 않음',()=>{const c=by('V1');c.policies[0].premium=null;c.premium=null;const r=B.check(c);A.deepEqual(r.e,[]);A.ok(r.w.some(x=>/합계를 적지 않/.test(x)))});
const T=c=>Object.fromEntries(B.totals(c).filter(x=>x.key).map(x=>[x.key+x.kind,B.total(x)]));
t('정액은 더하고 실손과 조건이 다른 담보는 가장 큰 것만',()=>{const r=T(by('V2'));A.equal(r['death정액'],'2억 6,500만원');A.equal(r['hin실손'],'최대 3,000만원');A.equal(r['surg정액'],'최대 700만원');A.equal(r['cancer정액'],'4,000만원')});
t('멈춘 보험은 더하지 않고, 모르는 금액은 표시',()=>{const r=T(by('V2'));A.equal(r['sdeath정액'],'멈춘 보험에만 있음');A.equal(r['dementia정액'],'최대 2,000만원 + 확인 필요')});
t('금액 읽기',()=>{A.equal(B.amt(123450000),'1억 2,345만원');A.equal(B.amt(100000000),'1억원');A.equal(B.amt(15000),'15,000원');A.equal(B.amt(null),'확인 필요');A.equal(B.amt(80000,'일'),'8만원/일')});
console.log(n+'개 통과');
