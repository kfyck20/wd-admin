/* 보험료 이야기(대표님, 2027-01-02 "고객마다 보험료가 다른 걸 쉽게 말해 주고 싶거든 ... 대화하며 풀어야 하거든"). 넘겨 보는 상담(talk2.js)에 끼우는 짧은 장들.
   - 갱신과 비갱신 어느 쪽도 권하지 않는다. 차이를 보고 고객님이 고르시고, 고르신 까닭까지 적는다
   - 보험료 숫자는 만들지 않는다. 그림은 모양만, 금액은 보험사 견적에서만
   - 갱신된다고 새 치료 보장이 저절로 더해진다고 말하지 않는다
   - 가족력과 보험금 받으신 일은 고객님이 동의하셨을 때만 기록에 남긴다
   - 대표님(12:54) "글씨가 너무많지 않니?": 한 장에 물음 하나, 그림 하나, 짧은 고르기만. 풀이는 누를 때만 보인다
   근거: 갱신은 갱신 전 약관에 갱신일 보험료(실손 표준약관을 쓴 삼성화재 약관 48조, 52조), 무·저해지 fsc.go.kr 73932, 4세대 비급여 할인과 할증 eiec.kdi.re.kr 252377, 직업이 바뀌면 알리기 금감원 2024-09-29 */
(()=>{'use strict';
const W=[['ca','암','암'],['bh','뇌, 심장','심장'],['care','간병','치매·간병'],['life','남은 가족','사망'],['hurt','다치는 것','골절·화상'],['bill','병원비','실손']];
const YN=[['y','있어요','<img class="pi9" src="img/pi/13.webp" alt="">'],['n','없어요','<img class="pi9" src="img/pi/14.webp" alt="">']];
const S={ren:[['fix','비갱신'],['mix','나눠서'],['flo','갱신']],why:[['end','끝이 있어서','<img class="pi9" src="img/pi/07.webp" alt="">'],['now','지금 가벼워서','<img class="pi9" src="img/pi/08.webp" alt="">'],['unk','앞날을 몰라서','<img class="pi9" src="img/pi/09.webp" alt="">'],['new','치료가 바뀌어서','<img class="pi9" src="img/pi/10.webp" alt="">']],quit:[['no','끝까지 낼래요','<img class="pi9" src="img/pi/11.webp" alt="">'],['may','모르겠어요','<img class="pi9" src="img/pi/12.webp" alt="">']],fam:YN,past:YN};
const B=['5','10','20','30'],nm=(k,v)=>S[k].find(x=>x[0]===v)?.[1]||'',ws=m=>W.filter(x=>m.w?.includes(x[0])).map(x=>x[1]);
const has=m=>!!m&&(m.w?.length>0||['ren','quit','fam','past','bud'].some(k=>m[k]));
/* 첫 장: 그림과 낱말만. 누르면 한 줄 */
const WHY=[['g','정해진 것',[['age','나이','<img class="pi9" src="img/pi/01.webp" alt="">','나이가 들수록 높아지는 보장이 많아요.'],['sex','성별','<img class="pi9" src="img/pi/02.webp" alt="">','병마다 걸리는 비율이 달라서 보험료도 달라요.']]],['h','알려 주실 것',[['job','하는 일','<img class="pi9" src="img/pi/03.webp" alt="">','다칠 위험이 큰 일이면 높아요. 일이 바뀌면 꼭 알려 주세요.'],['body','건강','<img class="pi9" src="img/pi/04.webp" alt="">','치료받은 일이 있으면 높을 수 있고, 건강하면 깎아 주는 상품도 있어요.']]],['p','고르시는 것',[['ren','갱신','<img class="pi9" src="img/pi/05.webp" alt="">','때마다 바뀔지, 정한 동안 같을지 고르세요.'],['quit','해지','<img class="pi9" src="img/pi/06.webp" alt="">','해지할 때 적게 받는 상품은 보험료가 낮은 편이에요.']]]];
const PIC=`<svg class="pmv" viewBox="0 0 400 236" role="img" aria-label="비갱신은 정한 동안 같은 보험료를 내고 그 뒤에는 보장만 이어져요. 갱신은 낮게 시작해 때마다 바뀌어요."><path d="M14 196H388" stroke="#b9b2cc" stroke-width="2"/><path d="M20 98H212V192" fill="none" stroke="#4b2a86" stroke-width="10" stroke-linejoin="round"/><path d="M216 191H384" stroke="#4b2a86" stroke-width="9" stroke-dasharray="3 11"/><path d="M20 172H106V146H192V108H278V54H384" fill="none" stroke="#c98a12" stroke-width="10" stroke-linejoin="round"/><g font-size="25" font-weight="800"><text x="20" y="78" fill="#4b2a86">비갱신</text><text x="384" y="36" text-anchor="end" fill="#765000">갱신</text><text x="14" y="227" font-size="21" fill="#4f4864">지금</text><text x="388" y="227" font-size="21" text-anchor="end" fill="#4f4864">나중</text></g></svg>`;
window.IEPREM=({esc,P})=>{
const more=x=>`<details class="pmd"><summary>더 알기</summary><p>${x}</p></details>`,em=x=>`<i class="pme" aria-hidden="true">${x}</i>`;
const pick=(id,f,m,c='')=>`<div class="pmc ${c}">${S[f].map(x=>`<button data-a="ygc:${id}.${f}.${x[0]}" aria-pressed="${m[f]===x[0]}">${x[2]?em(x[2]):''}<b>${x[1]}</b></button>`).join('')}</div>`;
const pages=(id,m)=>[
 {k:'pm1',h:()=>{const o=WHY.flatMap(g=>g[2]).find(x=>x[0]===m.see);return `<h2>보험료는 왜<br>다를까요?</h2>${WHY.map(g=>`<section class="pmg ${g[0]}"><h3>${g[1]}</h3><div>${g[2].map(x=>`<button data-a="ygc:${id}.see.${x[0]}" aria-pressed="${m.see===x[0]}">${em(x[2])}<b>${x[1]}</b></button>`).join('')}</div>${g[2].includes(o)?`<p class="pms" role="status">${o[3]}</p>`:''}</section>`).join('')}`}},
 {k:'pm2',h:()=>`<h2>어느 쪽이<br>마음 편하세요?</h2><div class="pmb">${PIC}</div>${pick(id,'ren',m,'t')}${more('비갱신은 처음엔 더 내도 내는 끝이 있어요. 갱신은 처음엔 덜 내고 나중에 오를 수 있어요. 그림은 모양만 보여 드려요.')}${more('새 치료가 나와도 보장이 저절로 더해지지는 않아요. 상품마다 약관을 확인하고, 바뀔 때마다 함께 봐 드릴게요.').replace('더 알기','새 치료도 보장되나요?')}`},
 ...(m.ren?[{k:'pm3',h:()=>`<h2>왜 그쪽이<br>편하세요?</h2>${pick(id,'why',m,'b')}`}]:[]),
 {k:'pm4',h:()=>`<h2>매달 얼마가<br>편하세요?</h2><div class="pmn"><b>${m.bud?esc(m.bud)+'만 원':'<img class="pi9" src="img/pi/15.webp" alt="">'}</b></div><div class="pmc t4">${B.map(v=>`<button data-a="ygc:${id}.bud.${v}" aria-pressed="${m.bud===v}"><b>${v}만</b></button>`).join('')}</div><input data-pmb="${id}" inputmode="numeric" maxlength="4" aria-label="직접 적기, 만 원" value="${esc(m.bud&&!B.includes(m.bud)?m.bud:'')}" placeholder="직접 적기 (만 원)">`},
 {k:'pm5',h:()=>`<h2>끝까지<br>내실 수 있을까요?</h2>${pick(id,'quit',m,'b')}${more('해지할 때 못 받거나 적게 받는 상품(무해지, 저해지)은 보험료가 낮은 편이에요. 사정이 바뀔 수 있으면 돌려받는 돈이 있는 쪽도 함께 견줘요.')}`},
 {k:'pm6',h:()=>`<h2>무엇이 가장<br>걱정되세요?</h2><div class="pmc c6">${W.map(x=>`<button data-a="ygc:${id}.w.${x[0]}" aria-pressed="${!!m.w?.includes(x[0])}">${P(x[2])}<b>${x[1]}</b></button>`).join('')}</div>`},
 {k:'pm7',h:()=>`<h2>가족 중에 크게<br>아프셨던 분이 계세요?</h2>${pick(id,'fam',m,'b')}${more('가족력만으로 보험료가 오르지는 않아요. 무엇을 먼저 준비할지 정할 때 봐요.')}`},
 {k:'pm8',h:()=>`<h2>보험금을<br>받으신 적 있으세요?</h2>${pick(id,'past',m,'b')}${more('치료받으신 일은 알릴 의무 확인에서 함께 봐요. 새로 가입할 수 있는지는 회사마다 심사가 달라요. 4세대 실손은 한 해 비급여 보험금을 100만 원 이상 받으시면 다음 한 해 비급여 보험료가 오르고, 받지 않으시면 내려가요. 암처럼 산정특례를 받는 치료비는 빼고 세요.')}`}];
/* 고객님 말씀 그대로 모으기. 찾아볼 차례는 고르신 것에서만 나오고, 설계사 화면과 A4에만 보인다 */
const rows=m=>has(m)?[m.w?.length&&['걱정',ws(m).join(', ')],m.bud&&['매달',m.bud+'만 원'],m.ren&&['갱신과 비갱신',nm('ren',m.ren)],m.ren&&m.why&&['까닭',nm('why',m.why)],m.quit&&['끝까지 내기',{no:'낼 수 있음',may:'잘 모르겠음'}[m.quit]]].filter(Boolean):[];
const priv=m=>[m?.fam==='y'&&['가족력','있다고 하심'],m?.past==='y'&&['보험금 받으신 일','있다고 하심']].filter(Boolean);
const plan=m=>!has(m)?[]:[(m.w?.length||m.bud)&&`${m.w?.length?ws(m).join(', ')+'부터':'꼭 필요한 것부터'}${m.bud?` 매달 ${m.bud}만 원 안에서`:''}`,{fix:'비갱신 설계를 먼저 보고, 갱신과 견주기',flo:'갱신 설계를 먼저 보고, 오를 수 있는 때 함께 보기',mix:'비갱신과 갱신을 나눈 설계'}[m.ren],{no:'해지할 때 받는 돈이 적은 상품과 견주기',may:'해지할 때 받는 돈을 견적에서 함께 보기'}[m.quit]].filter(Boolean);
const end=(id,m)=>{const r=[m.w?.length&&[P(W.find(x=>x[0]===m.w[0])[2]),ws(m).join(', ')],m.bud&&[em('<img class="pi9" src="img/pi/15.webp" alt="">'),`매달 ${m.bud}만 원`],m.ren&&[em('<img class="pi9" src="img/pi/05.webp" alt="">'),m.ren==='mix'?'갱신, 비갱신 나눠서':nm('ren',m.ren)],m.quit&&[em(m.quit==='no'?'<img class="pi9" src="img/pi/11.webp" alt="">':'<img class="pi9" src="img/pi/12.webp" alt="">'),m.quit==='no'?'끝까지 낼 수 있어요':'끝까지 낼지 모르겠어요']].filter(Boolean);return r.length?`<div class="pmr">${r.map(x=>`<p>${x[0]}<b>${esc(x[1])}</b></p>`).join('')}</div>`:''};
const set=(m,f,v)=>{if(f==='w'){const a=m.w||[];m.w=a.includes(v)?a.filter(x=>x!==v):[...a,v]}else if(m[f]===v)delete m[f];else m[f]=v;if(f==='ren'&&!m.ren)delete m.why};
const bud=(m,v)=>{v=String(v).replace(/\D/g,'').replace(/^0+/,'').slice(0,4);if(v)m.bud=v;else delete m.bud;return v};
const at={see:'pm1',ren:'pm2',why:'pm3',bud:'pm4',quit:'pm5',w:'pm6',fam:'pm7',past:'pm8'};
return {pages,has,rows,priv,plan,end,set,bud,at}};
window.IEPREM.has=has})();
