/* 짠 종이를 이 기기 안에서 PDF로 만든다. 밖으로 보내지 않는다.
   앞장은 종이 모양 그대로 그림으로 담고, 증권 원본 PDF는 고치지 않고 쪽째로 붙인다 */
(root=>{'use strict';
const PX=1240/794,W=794,H=1123;let css=null,lib=null;
const b64=async u=>{const r=await fetch(u);if(!r.ok)throw Error('파일을 읽지 못했어요.');const b=await r.blob();return new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)})};
const memo=new Map,data=u=>{if(!memo.has(u))memo.set(u,b64(u));return memo.get(u)};
const style=async()=>{if(css)return css;let t=await(await fetch('book.css?v=4')).text();for(const m of new Set([...t.matchAll(/url\(([^)]+\.woff2)\)/g)].map(m=>m[1])))t=t.replaceAll('url('+m+')','url('+await data(m)+')');return css=t};
const pdf=async()=>{if(!lib)try{lib=await import('../f24-04-assets/pdf-lib.mjs')}catch{throw Error('PDF 도구를 불러오지 못했어요. 인터넷을 확인하고 화면을 다시 열어 주세요.')}return lib};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function shot(pg,first){const c=pg.cloneNode(true);c.removeAttribute('style');for(const i of c.querySelectorAll('img'))i.setAttribute('src',await data(i.getAttribute('src')));
 const x=new XMLSerializer().serializeToString(c),st=(await style()).replace(/&/g,'&amp;').replace(/</g,'&lt;'),svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject width="${W}" height="${H}"><style xmlns="http://www.w3.org/1999/xhtml">${st}</style>${x}</foreignObject></svg>`;
 const im=new Image;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();const k=PX*1.25,cv=document.createElement('canvas');cv.width=Math.round(W*k);cv.height=Math.round(H*k);const g=cv.getContext('2d');
 /* 글꼴은 첫 그림에서 늦게 올 수 있어 한 번 더 그린다 */
 for(let i=0;i<(first?3:2);i++){g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);await wait(first?250:30)}
 const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));cv.width=cv.height=0;if(!b)throw Error('이 브라우저에서는 PDF를 만들지 못해요. 인쇄에서 PDF로 저장해 주세요.');return new Uint8Array(await b.arrayBuffer())}
/* 원본 확인: PDF인지, 열리는지, 잠기지 않았는지 */
async function read(file){if(file.size>20*1024*1024)throw Error('20MB보다 큰 파일이에요.');const b=new Uint8Array(await file.arrayBuffer());if(String.fromCharCode(...b.slice(0,5))!=='%PDF-')throw Error('PDF 파일이 아니에요.');const {PDFDocument}=await pdf();let d,n;try{d=await PDFDocument.load(b,{updateMetadata:false});n=d.getPageCount()}catch(e){throw Error(/encrypt/i.test(e.message)?'비밀번호가 걸린 PDF예요. 잠금을 푼 원본이 필요해요.':'열 수 없는 PDF예요.')}if(!n)throw Error('빈 PDF예요.');const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');return {name:file.name,bytes:b,pages:n,hash:h}}
/* 묶음마다 앞장(그림)과 원본 쪽을 차례로 넣는다 */
async function make(groups,title,step){const {PDFDocument}=await pdf(),d=await PDFDocument.create();d.setTitle(title,{showInWindowTitleBar:true});d.setLanguage('ko');
 const all=groups.reduce((a,g)=>a+g.pages.length,0),open=new Map;let k=0;for(const {pages,files} of groups){for(const pg of pages){step(k+1,all);const im=await d.embedJpg(await shot(pg,k++===0)),p=d.addPage([595.28,841.89]);p.drawImage(im,{x:0,y:0,width:595.28,height:841.89})}
 for(const f of files){if(!open.has(f))open.set(f,await PDFDocument.load(f.bytes,{updateMetadata:false}));const s=open.get(f);for(const p of await d.copyPages(s,s.getPageIndices()))d.addPage(p)}}
 const out=await d.save(),n=(await PDFDocument.load(out)).getPageCount(),want=groups.reduce((a,g)=>a+g.pages.length+g.files.reduce((x,f)=>x+f.pages,0),0);if(n!==want)throw Error(`PDF가 ${want}쪽이어야 하는데 ${n}쪽이에요.`);return {bytes:out,pages:n}}
root.N05PDF={make,read};
})(globalThis);
