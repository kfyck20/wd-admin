/* 주민번호와 계좌·카드 전체 번호가 기록, 파일 이력, 복사한 글에 남지 않게 하는 한 곳.
   적는 것 자체는 정해진 번호 칸에서만 되고(대표님 2026-12-25), 전체 번호는 저장소가 아닌 이 탭의 보관함(IEHUB.vault)에만 있다.
   이음온, 원본 화면, 청구 프로그램이 모두 이 파일을 쓴다. */
const NOFULL=(()=>{
const luhn=s=>{let n=0;[...s].reverse().forEach((c,i)=>{let d=+c;if(i%2&&(d*=2)>9)d-=9;n+=d});return n%10===0},only=s=>String(s).replace(/\D/g,''),tail=s=>only(s).slice(-4);
/* 모양만 바꾼 숫자: 전각 숫자와 다른 나라 숫자, %31처럼 풀어 쓴 숫자, 사이에 낀 안 보이는 글자를 보통 숫자로 읽는다.
   읽은 글에 가릴 번호가 없으면 원래 글을 그대로 돌려준다(as) */
const nd=c=>{const n=c.normalize('NFKC');if(/^\d+$/.test(n))return n;const p=c.codePointAt(0),l=p&15;return String(/\p{Nd}/u.test(String.fromCodePoint(p-l))?l:l-6)};
const plain=t=>{let s=t;if(/%(?:25)*(?:3\d|EF%(?:25)*BC%(?:25)*9\d)/i.test(s))s=s.replace(/%(?:25)+(?=[0-9A-F]{2})/gi,'%').replace(/%EF%BC%9(\d)/gi,'$1').replace(/%3(\d)/g,'$1').replace(/%EF%BC%8D|%E2%80%9[0-5]|%E2%88%92/gi,'-');
 if(/[^\x00-\x7f]/.test(s)){s=s.replace(/(?![0-9])[\p{Nd}①-⑨⓪]/gu,nd);if(/\d/.test(s))s=s.replace(/(?<=\d[-\s]?)[\u00ad\u200b-\u200f\u2060\ufeff]+(?=[-\s]?\d)/g,'').replace(/(?<=\d)[‐‑‒–—―−－](?=\d)/g,'-').replace(/(?<=\d)[\u00a0\u2000-\u200a\u202f\u3000](?=\d)/g,' ')}
 return s};
/* 자료마다 붙는 고유번호(UUID, 32·64자리 지문, 시각 번호표)는 사람 번호가 아니다. 바꾸면 저장한 설계의뢰를 다시 찾지 못한다.
   모양이나 칸 이름(id, hash)만 보고 봐주지 않는다. 봐주는 값은 두 가지뿐이다(노아 20차~22차 검수).
   ① 이 프로그램이 방금 만든 값: 만드는 일 자체를 아래 MINT 안에서 하고, 나온 값만 장부에 적는다. 장부는 이 함수 안에만 있어
      밖에서는 읽지도 고치지도 못한다. 밖에 내놓는 것은 ‘새로 만들기’와 ‘장부에 있는지 묻기’뿐이고, 값을 골라 올리는 길은 없다.
      이음온, 원본 화면, 청구 프로그램은 맨 바깥 창의 MINT 하나를 함께 쓴다
   ② 저장소에서 다시 읽은 기록의 번호표 칸에 있던 값(SEEN): 새로고침한 뒤에도 기존 고객·계약·파일을 잇는다. reader를 받은 저장소 코드만 올린다 */
const call=Function.prototype.call,sHas=call.bind(Set.prototype.has),sAdd=call.bind(Set.prototype.add),bone=s=>String(s).toLowerCase().replace(/-/g,'');
const TOP=(()=>{let w=window;try{while(w.parent&&w.parent!==w&&w.parent.document)w=w.parent}catch{}return w})();
const hexs=b=>[...new Uint8Array(b.buffer||b,b.byteOffset||0,b.byteLength)].map(x=>x.toString(16).padStart(2,'0')).join('');
const makeMint=()=>{const book=new Set,c=globalThis.crypto,u=c?.randomUUID?.bind(c),d=c?.subtle?.digest?.bind(c.subtle),g=c?.getRandomValues?.bind(c),clock=Date.now.bind(Date),T0=clock();let tick=new Set,old=new Set;const add=s=>sAdd(book,bone(s));
 /* 원본 화면이 지문 앞자리로 만드는 15~16자리 번호. 지문이 만들어지는 순간 같은 셈으로 함께 올린다:
    앞 13자(보장분석 계약, 전사본), 앞 12자에 4천조(청구 서류), 앞 12자에 400조(영업계획의 계약·후속·안내서) */
 const no=h=>{add('no'+(parseInt(h.slice(0,13),16)||1));const n=parseInt(h.slice(0,12),16);add('no'+(4e15+n));add('no'+(4e14+n));/* 메가 업무는 앞 16바이트를 UUID 모양으로 다듬어 쓴다 */const x=i=>parseInt(h.slice(i,i+2),16);add(h.slice(0,12)+(x(12)&15|64).toString(16)+h.slice(14,16)+(x(16)&63|128).toString(16)+h.slice(18,32))};
 return Object.freeze({uuid:()=>{const v=u();add(v);return v},random:n=>{const a=g(new Uint8Array(n));add(hexs(a));return a},
  digest:async(...a)=>{const b=await d(...a);if(b.byteLength===32){const h=hexs(b);add(h);add(h.slice(0,32));no(h)}return b},
  /* 시각 번호표도 모양이 아니라 실제로 내준 시각인지 본다 */
  now:()=>{const t=clock();if(!sHas(tick,t)){if(tick.size>2e5){old=tick;tick=new Set}sAdd(tick,t)}return t},ticked:t=>sHas(tick,t)||sHas(old,t),has:v=>sHas(book,v),near:t=>t>T0-6e8&&t<clock()+6e8})};
const MINT=(()=>{const put=w=>Object.defineProperty(w,'__ieMint',{value:makeMint(),writable:false,configurable:false,enumerable:false});try{if(!TOP.__ieMint)put(TOP);return TOP.__ieMint}catch{if(!window.__ieMint)put(window);return window.__ieMint}})();
const SEEN=new Set,madeNo=v=>/^\d{1,16}$/.test(String(v))&&(MINT.has('no'+v)||sHas(SEEN,'no'+v));
/* 시각으로 만든 번호표: 13자리 시각, 또는 그 뒤에 세 자리까지 덧붙인 것 */
const ticket=s=>{const t=String(s);return /^\d{13,16}$/.test(t)&&MINT.ticked(+t.slice(0,13))},mine=m=>/^\d+$/.test(m)?madeNo(m)||ticket(m):/~/.test(m)?ticket(m.split('~')[1])||sHas(SEEN,m):MINT.has(bone(m))||sHas(SEEN,bone(m));
{const c=globalThis.crypto;if(c&&!c.__ie)try{const g=c.getRandomValues?.bind(c),fix=(o,k,v)=>Object.defineProperty(o,k,{value:v,writable:false,configurable:false});fix(c,'__ie',1);if(c.randomUUID)fix(c,'randomUUID',()=>MINT.uuid());
 if(g)fix(c,'getRandomValues',a=>{if(a.byteLength!==16&&a.byteLength!==32||!/^(Uint8|Uint8Clamped|Int8|Uint16|Int16|Uint32|Int32|BigInt64|BigUint64)Array$/.test(a.constructor?.name))return g(a);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(MINT.random(a.byteLength));return a});
 if(c.subtle?.digest)fix(c.subtle,'digest',async(...a)=>new Uint8Array(new Uint8Array(await MINT.digest(...a))).buffer);Date.now=()=>MINT.now()}catch{}}
const TAG=/(?<![0-9a-z])[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}(?![0-9a-z])|(?<![0-9a-z])(?:[0-9a-f]{64}|[0-9a-f]{32})(?![0-9a-z])|(?<!\d)20\d\d-\d\d-\d\d~1[6-9]\d{11}(?!\d)|(?<![0-9a-z])\d{10,16}(?![0-9a-z])/gi;
const as=f=>(t,...a)=>{t=String(t);const k=[],s=t.replace(TAG,m=>k.length<6000&&mine(m)?String.fromCharCode(0xE000+k.push(m)-1):m),p=plain(s),r=f(p,...a);return r===p?t:k.length?r.replace(/[\uE000-\uF8FF]/g,c=>k[c.charCodeAt(0)-0xE000]??c):r};
const RRN=/(?<!\d)(\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01]))[-–—.\s]{0,3}([0-9])\d{6}(?!\d)/g,stamp=s=>/^1[5-9]\d{8}(\d{3})?$/.test(s)||/^20\d\d(0[1-9]|1[0-2])([0-2]\d|3[01])([01]\d|2[0-3])?([0-5]\d){0,2}$/.test(s);
/* 틀림없는 전체 번호: 주민번호 모양, 카드 모양, 계좌라고 적힌 번호 */
const hard=as(t=>t.replace(RRN,'$1-*******')
 .replace(/(?<!\d)\d{4}([- ])\d{4}\1\d{4}\1\d{3,4}(?!\d)/g,m=>'끝 '+tail(m)).replace(/(?<!\d)[3-69]\d{14,15}(?!\d)/g,m=>luhn(m)?'끝 '+tail(m):m)
 .replace(/((?:계좌|통장|은행|농협|신협|수협|새마을금고|뱅크|우체국|입금)[^\d\n]{0,12})(\d[\d -]{8,22}\d)(?!\d)/g,(m,a,b)=>{const d=only(b);return d.length<10||d.length>16||/^01\d/.test(d)||/^\d{4}-\d\d-\d\d/.test(b)?m:a+'끝 '+d.slice(-4)}));
/* 무엇인지 적지 않은 긴 번호(11~16자리)도 가린다. 전화, 날짜와 시각, 사업자번호, 증권·계약·접수번호는 그대로 둔다 */
const KEEP=/(증권|계약|접수|사업자|등록|문서|관리|승인|상품|코드|차대|청구|약관|심의|필|신청|조회|예약|영수증|일련|송장|사건|고객번호|전화|연락|팩스|번호표)[^\d\n]{0,14}$/;
/* 말로 부른 번호: ‘다시’나 줄바꿈으로 나뉘었거나, 말한 사람 표시가 끼었거나, 한글로 읽은 주민번호와 계좌·카드 번호 */
const HN={공:0,영:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9},HEAD=/^[ \t]*(?:\d{1,5}[ \t]*(?=\n[ \t]*\d{1,2}:\d\d:\d\d[.,]\d+[ \t]*-->)|\[[^\]\n]{1,20}\][ \t]*\[(?:오전|오후)[^\]\n]*\]|\d{1,2}:\d\d(?::\d\d)?(?:[.,]\d{1,3})?(?:[ \t]*-->[ \t]*[\d:.,]+)?[ \t]*(?:[가-힣A-Za-z]{2,10}[ \t]*\d*[ \t]*(?::|$))?|(?:Speaker|참석자|화자|발화자|발언자)[ \t]*\d+(?:[ \t]*[|·,]?[ \t]*\d{1,2}:\d\d(?::\d\d)?)?[ \t]*:?|[가-힣]{2,6}[ \t]+\d{1,2}:\d\d(?::\d\d)?[ \t]*$|(?:고객|설계사|담당자|상담사|지점장)님?[ \t]*:)/gim;
const JOIN=/^(?:[\s\-–—.,·~/*#]|다시|대시|하이픈|빼기|그리고|그다음|네|예|음|어|에)*$/;
const spoken=t=>{if(!/(?:\d\D*){7}|[공영일이삼사오육륙칠팔구](?:\s?[공영일이삼사오육륙칠팔구]){5}/.test(t))return t;const hs=[];let m;HEAD.lastIndex=0;while(m=HEAD.exec(t)){if(!m[0]){HEAD.lastIndex++;continue}hs.push([m.index,m.index+m[0].length])}
 const G=[],re=/\d+|[공영일이삼사오육륙칠팔구](?:[ ]?[공영일이삼사오육륙칠팔구]){2,}/g;let h=0;while(m=re.exec(t)){while(h<hs.length&&hs[h][1]<=m.index)h++;if(h<hs.length&&hs[h][0]<=m.index)continue;const at=[];for(let i=0;i<m[0].length;i++)if(m[0][i]!==' ')at.push(m.index+i);G.push({at,d:at.map(i=>HN[t[i]]??t[i]).join(''),e:m.index+m[0].length,i:m.index,k:!/\d/.test(m[0])})}
 if(!G.length)return t;const bare=(a,b)=>{let s='',p=a;for(const [x,y] of hs){if(y<=a)continue;if(x>=b)break;s+=t.slice(p,Math.max(p,x));p=Math.max(p,y)}return s+t.slice(p,b)};
 const hide=new Set,won=i=>/^\s*(원|만|천|억|%|개월|건|명)/.test(t.slice(i,i+6)),birth=d=>/^\d\d(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/.test(d);
 /* 한글 끝의 ‘이’는 번호일 수도, ‘이에요’의 이일 수도 있어 둘 다 본다 */
 const V=g=>g.k&&/이$/.test(t.slice(g.i,g.e))?[g.at,g.at.slice(0,-1)]:[g.at],dig=a=>a.map(i=>HN[t[i]]??t[i]).join('');
 for(let i=0;i<G.length;i++){let L=[[[],0]];for(let j=i;j<G.length&&j<i+14;j++){if(j>i&&!JOIN.test(bare(G[j-1].e,G[j].i).trim()))break;const N=[];for(const [a,six] of L)for(const v of V(G[j])){const b=a.concat(v);if(b.length>13)continue;const s=six||b.length===6||v.length===13&&!a.length;if(b.length===13&&s){const d=dig(b);if(birth(d.slice(0,6))&&/[1-8]/.test(d[6])&&!won(G[j].e))b.slice(7).forEach(x=>hide.add(x))}else if(b.length<13)N.push([b,s])}L=N;if(!L.length)break}
  /* 뒷자리만 따로 부른 것 */
  {let a=[],j=i;for(;j<G.length&&a.length<7;j++){if(j>i&&!JOIN.test(bare(G[j-1].e,G[j].i).trim()))break;a=a.concat(G[j].at)}const q=[a,G[j-1]?.k&&a.length===8?a.slice(0,-1):a].find(x=>x.length===7);if(q&&t[G[j-1].e]!=='*'&&/[1-8]/.test(dig(q)[0])&&!won(G[j-1].e)&&/(주민|뒷\s*자리|뒤\s*자리|뒷\s*번호)/.test(bare(Math.max(0,G[i].i-90),G[i].i)))q.slice(1).forEach(x=>hide.add(x))}
  /* 계좌와 카드 */
  if([...G[i].at].some(x=>hide.has(x))||G[i+1]?.at.some(x=>hide.has(x)))continue;
  {let a=[],j=i,W=bare(Math.max(0,G[i].i-60),G[i].i),w=/(계좌|통장|은행|농협|신협|수협|뱅크|우체국|입금|카드)[^\d]{0,40}$/.test(W);if(w||G[i].k&&!G[i].at.some(x=>hide.has(x))&&!hide.has(G[i].at[0]-1)){for(;j<G.length;j++){if(j>i&&!/^(?:[\s\-]|다시|대시|네|예)*$/.test(bare(G[j-1].e,G[j].i)))break;a=a.concat(G[j].at)}const d=dig(a);if(t[G[j-1]?.e]!=='*'&&t[G[i].i-1]!=='*'&&(w?d.length>=10:d.length>=14)&&d.length<=17&&!/^0(1[016-9]|2|[3-6]\d|70)\d{7,8}$/.test(d)&&!/^20\d\d(0[1-9]|1[0-2])/.test(d)&&!won(G[j-1].e))a.slice(0,-4).forEach(x=>hide.add(x))}}}
 if(!hide.size)return t;let o='',p=0;for(const i of [...hide].sort((a,b)=>a-b)){o+=t.slice(p,i)+'*';p=i+1}return o+t.slice(p)};
/* 앞에 아무 말이 없는 긴 번호. 전화, 날짜와 시각, 사업자번호, 금액은 먼저 골라 그대로 둔다 */
const SAFE='(?:\\+?82[- ]?|0)\\d{1,3}[- .]?\\d{3,4}[- .]?\\d{4}(?!\\d)|0\\d{9,10}(?!\\d)|20\\d\\d-\\d\\d-\\d\\d(?:[ T_-]?\\d\\d:?\\d\\d(?::?\\d\\d)?)?(?!\\d)|\\d{3}-\\d\\d-\\d{5}(?!\\d)';
const LONG=new RegExp('(?<![A-Za-z0-9.:,])(?:('+SAFE+')|(\\d(?:[ -]?\\d){9,18}))(?![A-Za-z0-9]|[.:]\\d)','g');
const bareNo=(m,i,s)=>{const d=only(m);return /^0/.test(d)&&d.length<=11||stamp(d)||d.length===10&&/ /.test(m)||/^\s*원/.test(s.slice(i+m.length,i+m.length+3))||KEEP.test(s.slice(Math.max(0,i-22),i))};
/* 주소(링크): 풀어 쓴 글자(%2D 따위)까지 보고, 길, 물음표 뒤, 파일 이름에 든 긴 번호를 가린다. 글 번호로 쓰는 이름(logNo 따위)과 파일 고유번호는 둔다 */
const UU=/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/gi,DOCNO=/[?&#](?:logNo|newsId|articleId|article_?no|nttId|postId|[a-z]*Seq)=$/i,SEP='(?:%2D|%20|%2E|%5F|[-_.+ ])?';
const URLNO=new RegExp('(?:(?<![A-Za-z0-9])|(?<=%[0-9A-F]{2}))(?<!%[0-9A-F]?)\\d(?:'+SEP+'\\d){9,18}(?![A-Za-z0-9])','gi');
const cutNo=(t,url)=>{const keep=[];return t.replace(UU,m=>mine(m)?'\u0001'+(keep.push(m)-1)+'\u0002':m).replace(URLNO,(m,i,s)=>{const d=only(m.replace(/%[0-9A-F]{2}/gi,''));if(d.length<10||/^0/.test(d)&&d.length<=11||stamp(d)||/^20\d\d(0[1-9]|1[0-2])([0-2]\d|3[01])/.test(d)||/^\d{3}-\d\d-\d{5}$/.test(m)||(url?DOCNO:KEEP).test(s.slice(Math.max(0,i-22),i)))return m;return '끝'+d.slice(-4)}).replace(/\u0001(\d+)\u0002/g,(m,n)=>keep[n])};
const WEB=/(?:https?:\/\/|www\.)[^\s<>"']+/gi;
const clean=as(t=>{const U=[];let s=t.replace(WEB,m=>'\u0003'+(U.push(inUrl(m))-1)+'\u0004');s=spoken(hard(s)).replace(LONG,(m,safe,no,i,all)=>safe||bareNo(m,i,all)?m:'끝 '+only(m).slice(-4));
 s=s.replace(/[^\s\/\\]{1,120}\.(?:pdf|jpe?g|png|gif|webp|heic|tiff?|docx?|xlsx?|pptx?|hwpx?|txt|csv|zip|mp3|m4a|wav)\b/gi,m=>cutNo(m));return s.replace(/\u0003(\d+)\u0004/g,(m,n)=>U[n])});
/* 파일 이름: 밑줄이나 점으로 나눈 번호까지 본다 */
const name=as(t=>cutNo(clean(t)).replace(/끝 끝/g,'끝 '));
const inUrl=as(t=>cutNo(t.replace(/(?:(?<![A-Za-z0-9])|(?<=%[0-9A-F]{2}))(?<!%[0-9A-F]?)(\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01]))(-|%2D|%20|_)?[1-8]\d{6}(?![A-Za-z0-9])/gi,'$1-*******').replace(/((?:account|acc|card|bank|계좌|카드)\w*=)(\d[\d-]{7,20})/gi,(m,a,b)=>a+tail(b)),1));
/* 저장 직전: 칸 이름이 무엇이든, 숫자든 글이든 모두 훑는다. 번호표(id)와 시각은 건드리지 않는다 */
const flat=k=>String(k||'').replace(/[_\-\s]/g,'').toLowerCase(),DROP=/^(rrnfull|rrnback|rrnfullraw|accountnumber|cardnumber)$/,ID=/(^|_)ids?$|Ids?$|digest|hash|etag|revision/i,WHEN=/(at|time|date|stamp|created|updated|expires|ts)$/i,AMT=/(fee|premium|amount|amt|price|paid|total|sum|cost|balance|won|size|bytes|금액|보험료|목표|합계)$/i,POL=/(policy|contract|cert|증권|계약|receipt|접수)/i;
const isR=k=>/^(.*(rrn|jumin|resident(registration)?|ssn)(no|num|number|id)?|주민(등록)?번호|holderid)$/.test(k),isN=k=>/^((bank)?(account|acct)(no|num|number)|card(no|num|number)|계좌(번호)?|카드(번호)?)$/.test(k),masked=v=>/^\d{6}-?[\d?]?[*?]{6,7}$/.test(v)||/^\d{0,6}$/.test(v)||v==='';
/* 번호표 칸(id, hash)도 이름만 보고 봐주지 않는다. 시각으로 만든 번호표와 지문에서 만든 번호만 그대로 두고 나머지는 글처럼 훑는다 */
const one=(v,k)=>{const f=flat(k);if(isR(f)){const s=plain(String(v??''));return masked(s)?v:only(s).length>=7?only(s).slice(0,6)+'-'+only(s).slice(6,7)+'******':clean(s)}
 if(isN(f)){const d=only(plain(String(v)));return d.length>4&&d.length>=8?'끝 '+d.slice(-4):v}
 if(typeof v==='number'){const s=String(v);if(!Number.isSafeInteger(v)||v<1e9||ticket(v)||madeNo(v))return v;/* 주민번호·카드 모양이면 칸 이름과 상관없이 가린다. 시각 칸은 앞뒤 며칠의 시각만 봐준다 */if(hard(s)!==s)return WHEN.test(k||'')&&MINT.near(v)?v:'끝 '+tail(v);return WHEN.test(k||'')||AMT.test(k||'')||stamp(s)||POL.test(k||'')?v:'끝 '+tail(v)}
 if(/^data:/.test(v))return v;if(/^(https?|blob):/i.test(v)||/url$|link$|href$/i.test(k||''))return inUrl(v);if(ID.test(k||''))return ticket(v)?v:clean(v);return POL.test(k||'')?hard(v):/file_?name$|^name$/i.test(k||'')&&/\.[a-z0-9]{2,4}$/i.test(v)?name(v):clean(v)};
const deep=(v,k)=>typeof v==='string'||typeof v==='number'?one(v,k):Array.isArray(v)?v.map(x=>deep(x,k)):v&&typeof v==='object'&&Object.getPrototypeOf(v)===Object.prototype?Object.fromEntries(Object.entries(v).filter(([n])=>!DROP.test(flat(n))).map(([n,x])=>[n,deep(x,n)])):v;
/* 저장소에서 읽은 기록의 번호표 칸(id, …Id, 지문)에 있던 값만 SEEN에 올린다. 사람 번호를 담는 칸, 주민번호 모양, 프로그램이 만들 수 있는 크기를 넘는 번호(카드 대부분)는 올리지 않는다 */
const MAN=/account|acct|card|bank|pay(ment)?number|holder|rrn|jumin|resident|ssn|phone|계좌|카드|주민/i,learn=(v,k,n=0)=>{if(v==null||n>12)return;if(typeof v==='object'){if(Array.isArray(v))for(const x of v)learn(x,k,n+1);else if(!(v instanceof ArrayBuffer)&&!ArrayBuffer.isView(v)){/* 기록의 번호표(id)가 속 자료의 번호표와 똑같은 숫자면 저장소가 매긴 번호다. 3만 건에 한 번쯤 주민번호 모양과 겹쳐도 잇는다 */if(typeof v.id==='number'&&v.id>1e12&&v.id<=4503599627370496&&v.data?.id===v.id)sAdd(SEEN,'no'+v.id);for(const q in v)learn(v[q],q,n+1)}return}
 if(typeof v==='boolean'||!k||!ID.test(k)||MAN.test(k))return;const s=String(v);if(s.length<10||s.length>300)return;for(const m of s.match(TAG)||[]){if(!/^\d+$/.test(m))sAdd(SEEN,/~/.test(m)?m:bone(m));else if(+m<=4503599627370496&&!/^0/.test(m)&&(m.replace(RRN,'')===m||/* 2027년부터는 시각 번호표가 주민번호 모양과 겹친다. 지난 시각만 받는다 */m.length===13&&+m>1.8e12&&+m<=Date.now()))sAdd(SEEN,'no'+m)}};
/* 저장소 코드에게만, 화면을 여는 동안 이름마다 한 번 준다. 그 뒤에 부르면 아무 일도 하지 않는 함수를 받는다 */
const GIVEN=new Set,reader=n=>{if(document.readyState&&document.readyState!=='loading'||!/^(db|drive|local|bridge)$/.test(n)||sHas(GIVEN,n))return ()=>{};sAdd(GIVEN,n);return v=>{try{learn(v)}catch{}}};
/* 글로 저장하는 칸(localStorage 따위): 속이 자료면 자료로 풀어 훑는다 */
const text=t=>{t=String(t);if(/^\s*[[{]/.test(t))try{return JSON.stringify(deep(JSON.parse(t)))}catch{}return clean(t)};
/* 전체 번호를 적기로 정해 둔 칸 */
const OWN='#ci-rrn1,#ci-rrn2,.cfr-rrn1,.cfr-rrn2,#rrnFront,#rrnBack,#holderId,#account,#wd-pay-rows [name="number"],#wd35 [name^="last4"],[data-nofull]',near=t=>[t.getAttribute?.('aria-label'),t.placeholder,t.name,t.id,t.closest?.('label')?.textContent?.slice(0,40),t.id&&t.getRootNode?.().querySelector?.('label[for="'+CSS.escape(t.id)+'"]')?.textContent].join(' ');
/* 적는 순간: 번호 칸이 아닌 글 칸에서 전체 번호가 되면 바로 가린다 */
/* 한 글자씩 치는 동안에는 아직 덜 친 번호를 미리 줄이지 않는다. 미리 줄이면 그 뒤에 친 숫자가 그대로 남는다(23차).
   주민번호 열세 자리가 다 되면 바로, 그 밖의 번호는 다음 글자를 치거나 칸을 떠날 때 끝자리만 남긴다. 붙여 넣은 것은 곧바로 가린다 */
const RUN=/(?<![\dA-Za-z.:,])\d(?:[ -]?\d){0,17}[ -]?$/;
const growing=(e,t,a)=>{if(!/^(insertText|deleteContent)/.test(e.inputType||'')||(e.data||'').length>1)return 0;let p=a.length;try{p=t.selectionStart??p}catch{}if(/^\d/.test(a.slice(p)))return 0;const m=RUN.exec(a.slice(0,p));if(!m)return 0;const n=only(m[0]).length;return n===13&&hard(a)!==a?0:{i:m.index,p}};
const watch=(doc,say)=>{const run=e=>{const t=e.composedPath?.()[0]||e.target;if(!t||e.isComposing||t.matches?.(OWN))return;const ed=t.isContentEditable&&t.tagName!=='INPUT';if(!ed&&!(t.tagName==='TEXTAREA'||t.tagName==='INPUT'&&/^(text|search|tel|password|url|)$/.test(t.type||'')))return;const a=ed?t.textContent:t.value,f=!ed&&t.tagName==='INPUT'&&/^\d{0,16}$/.test(a)&&(a.length<10||t.inputMode==='numeric'||/증권|계약|접수|번호표|policy|contract/i.test(near(t)))?hard:clean,g=!ed&&growing(e,t,a),b=g?f(a.slice(0,g.i))+a.slice(g.i,g.p)+f(a.slice(g.p)):f(a);if(a===b)return;if(ed)t.textContent=b;else{let r=null;try{r=a.length-t.selectionStart}catch{}t.value=b;if(r!==null&&doc.activeElement===t)try{t.setSelectionRange(b.length-r,b.length-r)}catch{}}say?.('전체 번호는 정해진 번호 칸에만 적습니다. 끝자리만 남겼습니다.');if(e.type==='focusout')t.dispatchEvent(new (doc.defaultView.Event)('input',{bubbles:true}))};doc.addEventListener('input',run,true);doc.addEventListener('focusout',run,true)};
/* 고른 파일의 이름에 긴 번호가 있으면 끝자리만 남긴 이름으로 바꿔 넣는다. 파일 속은 바꾸지 않는다 */
const files=(doc,say)=>doc.addEventListener('change',e=>{const t=e.composedPath?.()[0]||e.target;if(t?.type!=='file'||!t.files?.length||![...t.files].some(f=>name(f.name)!==f.name))return;const W=doc.defaultView,d=new W.DataTransfer();for(const f of t.files){const n=name(f.name);d.items.add(n===f.name?f:new W.File([f],n,{type:f.type,lastModified:f.lastModified}))}t.files=d.files;say?.('파일 이름에 있던 긴 번호는 끝자리만 남겼습니다.')},true);
return Object.freeze({clean,hard,deep,text,name,reader,watch:(d,s)=>{watch(d,s);files(d,s)},has:t=>hard(t)!==String(t),any:t=>clean(t)!==String(t),OWN})})();
