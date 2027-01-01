/* 원본 업무 화면(eng.js가 여는 창)의 색을 이음온 색으로 맞춘다.
   원본 글자는 고치지 않는다(원본 속 색 글자는 다른 곳에서 찾는 표시로도 쓰인다). 화면에 그려진 뒤의 스타일만 바꾼다.
   톤은 phone.css 맨 위의 --n-on(진한 단추), --n-bg(바탕), --n-l(옅은 단추), --n-tx(글자)에서 읽는다. 그 값만 바꾸면 함께 바뀐다.
   빨강, 주황, 초록처럼 뜻이 있는 색과 고객님께 드리는 인쇄물은 그대로 둔다. */
const TINT=(w,K)=>{if(w.__tint)return;w.__tint=1;const d=w.document;
const hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const x=Math.max(r,g,b),n=Math.min(r,g,b),l=(x+n)/2,c=x-n;let h=0,s=0;if(c){s=c/(1-Math.abs(2*l-1));h=x===r?((g-b)/c+6)%6:x===g?(b-r)/c+2:(r-g)/c+4}return [h*60,s,l]};
const rgb=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return [f(0),f(8),f(4)]};
const px=v=>{const m=/#([0-9a-f]{6})/i.exec(v||'');return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):null},on=hsl(...(px(K.on)||[90,63,112])),bg=hsl(...(px(K.bg)||[243,238,247])),tx=hsl(...(px(K.tx)||[44,33,64])),lt=hsl(...(px(K.l)||[243,237,248]));
const blue=(h,s,l)=>h>=196&&h<=256&&s>=.05,warm=(h,s)=>h>=26&&h<=60&&s>.18;
/* kind: b 바탕, t 글자, 그 밖은 선. ok: 노랑 바탕을 바꿔도 되는 자리(경고 글자가 아님) */
const one=(r,g,b,kind,ok)=>{const [h,s,l]=hsl(r,g,b);
 if(blue(h,s,l)){if(l<.45)return kind==='t'?rgb(tx[0]*.4+on[0]*.6,Math.min(s,on[1])*.9,Math.max(l,tx[2]*.95)):rgb(on[0],on[1]*Math.min(1,.6+s*.5),kind==='b'?on[2]-.03+l*.14:Math.max(l,on[2]));
  if(l<.8)return rgb(on[0],Math.min(s,.34),kind==='t'?l<.6?Math.min(l,.42):l:l);return rgb(bg[0],Math.min(s*.75,.5),l)}
 if(ok&&kind!=='t'&&warm(h,s)){if(l>.9)return rgb(bg[0],bg[1],Math.min(.99,bg[2]+(l-.94)*.5));if(l>.55&&s>.4)return kind==='b'?rgb(lt[0],lt[1],lt[2]-.035):rgb(bg[0],.3,.86)}
 return null};
/* 흰 글자를 얹은 진한 초록 단추는 '먼저 누를 단추'라 진한 보라로 */
const prime=(r,g,b)=>{const [h,s,l]=hsl(r,g,b);return h>=145&&h<=185&&s>.5&&l<.34};
const COL=/#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\(\s*[\d.]+[ ,]+[\d.]+[ ,]+[\d.]+(?:\s*[,/]\s*[\d.%]+)?\s*\)/gi;
const read=c=>{if(c[0]==='#'){let x=c.slice(1);if(x.length===3)x=[...x].map(y=>y+y).join('');return [parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4,6),16),x.length===8?parseInt(x.slice(6),16)/255:1]}const a=c.match(/[\d.]+%?/g);return [+a[0],+a[1],+a[2],a[3]==null?1:/%/.test(a[3])?parseFloat(a[3])/100:+a[3]]};
const DEC=/([-\w]+)(\s*:\s*)((?:url\((?:"[^"]*"|'[^']*'|[^)]*)\)|"[^"]*"|'[^']*'|\([^()]*(?:\([^()]*\)[^()]*)*\)|[^;"'()])*)/g;
const css=t=>{if(!/#|rgb/i.test(t))return t;const m=/(?:^|;)\s*color\s*:\s*([^;]+)/i.exec(t),c=m&&m[1].match(COL);let ok=true,go=false;if(c){const [r,g,b]=read(c[0]),[h,s,l]=hsl(r,g,b);if(s>.35&&l>.12&&l<.6&&(h<50||h>330))ok=false;go=l>.9}else go=/^\s*(white|#fff)/i.test(m?.[1]||'');
 return t.replace(DEC,(q,p,z,v)=>{if(!/#|rgb/i.test(v))return q;const k=/^(color|fill|-webkit-text-fill-color|caret-color)$/.test(p)?'t':/^background|^--.*(bg|paper|surface)/.test(p)?'b':/^--/.test(p)?'v':'l';
  return p+z+v.split(/(url\((?:"[^"]*"|'[^']*'|[^)]*)\))/).map((x,i)=>i%2?x:x.replace(COL,c=>{const [r,g,b,a]=read(c),n=go&&k!=='t'&&prime(r,g,b)?rgb(on[0],on[1],on[2]):one(r,g,b,k==='v'?(hsl(r,g,b)[2]<.3?'t':'b'):k,ok);return n?a<1?`rgba(${n},${a})`:`rgb(${n})`:c})).join('')})};
/* 고객님께 드리는 인쇄물과 책자는 만든 색 그대로 */
const KEEP=/print|pdf|a4|paper|booklet|(?<!wd-)cover|namecard|notebook|jnb|receipt/i;
const rules=l=>{for(const r of l){try{if(r.cssRules?.length&&!r.selectorText){if(!/(^|,)\s*(only\s+)?print/.test(r.conditionText||r.media?.mediaText||''))rules(r.cssRules);continue}if(!r.style||KEEP.test(r.selectorText||''))continue;const a=r.style.cssText,b=css(a);if(a!==b)r.style.cssText=b}catch(e){}}};
const seen=new WeakSet(),sheet=s=>{if(!s||seen.has(s))return;let l;try{l=s.cssRules}catch(e){return}seen.add(s);rules(l)};
const el=e=>{const a=e.getAttribute?.('style');if(!a||!/#|rgb/i.test(a)||e.closest?.('[class*=print],[class*=pdf],[id*=pdf],[id*=print]'))return;const b=css(a);if(b!==a)e.setAttribute('style',b)};
const tree=r=>{if(r.nodeType===1){el(r);if(r.localName==='style')sheet(r.sheet);if(r.shadowRoot)root(r.shadowRoot)}for(const e of r.querySelectorAll?.('[style],style')||[])e.localName==='style'?sheet(e.sheet):el(e)};
const root=r=>{if(seen.has(r))return;seen.add(r);for(const s of r.styleSheets||[])sheet(s);for(const s of r.adoptedStyleSheets||[])sheet(s);tree(r);for(const e of r.querySelectorAll('*'))if(e.shadowRoot)root(e.shadowRoot);
 new w.MutationObserver(l=>{for(const m of l){if(m.type==='attributes'){el(m.target);continue}if(m.target.localName==='style')sheet(m.target.sheet);for(const n of m.addedNodes)if(n.nodeType===1){tree(n);for(const e of n.querySelectorAll('*'))if(e.shadowRoot)root(e.shadowRoot)}}}).observe(r,{subtree:true,childList:true,attributes:true,attributeFilter:['style']})};
const at=w.Element.prototype.attachShadow;w.Element.prototype.attachShadow=function(o){const r=at.call(this,o);w.queueMicrotask(()=>root(r));return r};
root(d)};
/* 격리된 칸(보장분석)에는 밖에서 손댈 수 없어 넣는 글 끝에 같은 규칙을 덧붙인다 */
TINT.tail=()=>'<script>('+TINT+')(window,'+JSON.stringify(TINT.key())+')</'+'script>';
TINT.key=()=>{const s=getComputedStyle(document.documentElement),g=k=>s.getPropertyValue(k).trim();return {on:g('--n-on'),bg:g('--n-bg'),l:g('--n-l'),tx:g('--n-tx')}};
