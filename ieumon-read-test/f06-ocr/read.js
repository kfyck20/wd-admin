/* F06 서류 사진 읽기. 글자 읽기는 이 기기의 브라우저 안에서만 하고, 사진을 밖으로 보내지 않는다.
   읽은 값은 모두 "확인 필요"이며 보험금 지급을 판정하지 않는다. tesseract.js 7(Apache-2.0)을 같은 폴더에서 연다 */
(function(root){'use strict';
const BASE=new URL('.',document.currentScript.src).href;
function gray(src,max=2000){const w0=src.width,h0=src.height,s=Math.min(1.6,max/Math.max(w0,h0)),w=Math.round(w0*s),h=Math.round(h0*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(src,0,0,w,h);return c}
function binary(c){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,g=new Uint8Array(w*h);for(let i=0;i<g.length;i++)g[i]=(d[i*4]*77+d[i*4+1]*150+d[i*4+2]*29)>>8;
 const S=new Float64Array((w+1)*(h+1));for(let y=0;y<h;y++){let r=0;for(let x=0;x<w;x++){r+=g[y*w+x];S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+r}}
 const R=Math.max(12,Math.round(w/50)),b=new Uint8Array(w*h);for(let y=0;y<h;y++){const y0=Math.max(0,y-R),y1=Math.min(h,y+R+1);for(let x=0;x<w;x++){const x0=Math.max(0,x-R),x1=Math.min(w,x+R+1),m=(S[y1*(w+1)+x1]-S[y0*(w+1)+x1]-S[y1*(w+1)+x0]+S[y0*(w+1)+x0])/((y1-y0)*(x1-x0));b[y*w+x]=g[y*w+x]<m*.84?1:0}}return {b,w,h}}
/* 표의 테두리처럼 크고 성긴 덩어리와 먼지를 지운다 */
function clean({b,w,h}){const seen=new Uint8Array(w*h),st=new Int32Array(w*h),L=Math.max(w,h);for(let i=0;i<b.length;i++){if(!b[i]||seen[i])continue;let n=0,p=0,x0=w,x1=0,y0=h,y1=0;st[n++]=i;seen[i]=1;while(p<n){const k=st[p++],x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const q=Y*w+X;if(b[q]&&!seen[q]){seen[q]=1;st[n++]=q}}}
  const bw=x1-x0+1,bh=y1-y0+1;if(n<5||bw>L*.12||bh>L*.12||(bw>L*.04&&bh<6)||(bh>L*.04&&bw<6))for(let j=0;j<n;j++)b[st[j]]=0}return {b,w,h}}
function skew({b,w,h}){const px=[],py=[];for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)if(b[y*w+x]){px.push(x);py.push(y)}if(px.length<200)return 0;const score=a=>{const t=Math.tan(a*Math.PI/180),H=new Float64Array(h+2*w);for(let i=0;i<px.length;i++)H[(Math.round(py[i]-px[i]*t)+w)>>2]++;let s=0;for(const v of H)s+=v*v;return s};let best=0,bs=-1;for(let a=-8;a<=8;a+=.5){const s=score(a);if(s>bs){bs=s;best=a}}const c=best;for(let a=c-.4;a<=c+.41;a+=.1){const s=score(a);if(s>bs){bs=s;best=a}}return best}
function rotate(c,a){if(Math.abs(a)<.15)return c;const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.translate(c.width/2,c.height/2);x.rotate(-a*Math.PI/180);x.drawImage(c,-c.width/2,-c.height/2);return o}
function paint({b,w,h}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h);for(let i=0;i<b.length;i++){const v=b[i]?0:255;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}x.putImageData(im,0,0);return c}
function prepare(src){let c=gray(src);const a=skew(clean(binary(c)));c=rotate(c,a);return {canvas:paint(clean(binary(c))),angle:a}}
/* 읽은 글에서 청구에 쓰는 칸만 고른다. 못 찾은 칸은 비워 둔다 */
function pick(text){const lines=String(text).split('\n').map(s=>s.trim()).filter(Boolean),after=re=>{for(const l of lines){const m=l.replace(/\s+/g,' ').match(re);if(m)return m[1].trim()}return ''};
 /* 긴 이름표는 한 글자까지 잘못 읽어도 알아본다 */
 const one=k=>k.split('').join('\\s*'),joined=k=>k.length<4?one(k):[one(k),...k.split('').map((_,i)=>one(k.slice(0,i))+(i?'\\s*':'')+'\\S'+(i<k.length-1?'\\s*':'')+one(k.slice(i+1)))].join('|'),f=(...ks)=>after(new RegExp('(?:'+ks.map(joined).join('|')+')\\s*[:：]?\\s+(.+)$'));
 const all=lines.join(' '),dm=(f('진료일자','진료일','진료기간')||'').match(/(20\d\d)\s*[-.\/년]\s*(\d{1,2})\s*[-.\/월]\s*(\d{1,2})/);
 const okDate=dm&&+dm[2]>=1&&+dm[2]<=12&&+dm[3]>=1&&+dm[3]<=31?dm[1]+'-'+dm[2].padStart(2,'0')+'-'+dm[3].padStart(2,'0'):'';
 const mm=(f('환자부담총액','환자부담금','본인부담금','진료비총액','납부할금액','영수금액')||'').match(/(\d{1,3}(?:\s?[,.]\s?\d{3})+|\d{3,9})\s*원?/);
 const kind=/세부\s*(?:산정)?\s*내역/.test(all)?'진료비 세부내역서':/영\s*수\s*증/.test(all)?'진료비 영수증':/처\s*방\s*전/.test(all)?'처방전':/진\s*단\s*서/.test(all)?'진단서':/수\s*술\s*확\s*인/.test(all)?'수술확인서':/입\s*퇴\s*원/.test(all)?'입퇴원확인서':'';
 return {kind,date:okDate,hospital:f('병원이름','의료기관명','병원명','요양기관명').slice(0,40),operation:f('수술이름','수술명').slice(0,40),amount:mm?Number(mm[1].replace(/\D/g,'')):0}}
let worker=null,queue=Promise.resolve();
async function open(){if(!root.Tesseract)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=BASE+'tesseract.min.js';s.onload=ok;s.onerror=()=>no(Error('글자 읽기를 준비하지 못했습니다.'));document.head.append(s)});
 const w=await root.Tesseract.createWorker('kor',1,{workerPath:BASE+'worker.min.js',workerBlobURL:false,corePath:BASE+'tesseract-core-'+(simd()?'simd-':'')+'lstm.wasm.js',langPath:BASE.replace(/\/$/,''),cacheMethod:'none'});await w.setParameters({tessedit_pageseg_mode:'4',preserve_interword_spaces:'1',user_defined_dpi:'300'});return w}
function simd(){try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch{return false}}
function read(blob){const job=queue.then(async()=>{const bm=await createImageBitmap(blob);let p;try{p=prepare(bm)}finally{bm.close()}worker=worker||open();let w;try{w=await worker}catch(e){worker=null;throw e}const r=await w.recognize(p.canvas),text=r.data.text.trim();return {text,sure:Math.round(r.data.confidence),angle:p.angle,fields:pick(text)}});queue=job.catch(()=>{});return job}
root.IEF06Read=Object.freeze({read,pick,prepare});
})(globalThis);
