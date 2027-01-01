"use strict";
/* F31-FIELD01 ⑤ 사진 형식 확인. 파일 이름이 아니라 파일 앞부분의 실제 값으로 형식을 본다. 사진은 밖으로 보내지 않는다 */
const F31Photo=(()=>{
const NAMES={jpeg:"JPEG",png:"PNG",webp:"WebP",heic:"HEIC(아이폰 사진)",avif:"AVIF",gif:"GIF",bmp:"BMP",tiff:"TIFF",pdf:"PDF",empty:"빈 파일",unknown:"알 수 없는 형식"};
const SLOTS=[["plate","차량번호판","번호 네 자리와 글자가 다 보이게, 차 앞이나 뒤에서 반듯하게 찍어 주세요."],["odometer","계기판","시동을 켜고 총 주행거리(ODO) 숫자가 또렷하게 나오게 찍어 주세요."],["blackbox","블랙박스","차 안에서 앞유리에 달린 블랙박스와 켜진 불빛이 같이 보이게 찍어 주세요."]];
const at=(b,i,s)=>[...s].every((c,k)=>b[i+k]===c.charCodeAt(0));
function kind(b){
 if(!b||!b.length)return "empty";
 if(b[0]===0xFF&&b[1]===0xD8&&b[2]===0xFF)return "jpeg";
 if(b[0]===0x89&&at(b,1,"PNG\r\n\x1a\n"))return "png";
 if(at(b,0,"RIFF")&&at(b,8,"WEBP"))return "webp";
 if(at(b,4,"ftyp")){const n=Math.min(b.length,((b[0]<<24|b[1]<<16|b[2]<<8|b[3])>>>0)||32,64);let brands="";for(let i=8;i+4<=n;i+=4)if(i!==12)brands+=String.fromCharCode(...b.subarray(i,i+4))+" ";if(/avif|avis/.test(brands))return "avif";if(/hei[cxms]|hev[cxms]|mif1|msf1/.test(brands))return "heic";}
 if(at(b,0,"GIF8"))return "gif";if(at(b,0,"BM"))return "bmp";if(at(b,0,"%PDF"))return "pdf";
 if(at(b,0,"II*\0")||at(b,0,"MM\0*"))return "tiff";
 return "unknown";
}
const named=n=>{const m=/\.([a-z0-9]+)$/i.exec(String(n||"").trim()),e=m?m[1].toLowerCase():"";return {jpg:"jpeg",jpeg:"jpeg",jfif:"jpeg",png:"png",webp:"webp",heic:"heic",heif:"heic",avif:"avif",gif:"gif",bmp:"bmp",tif:"tiff",tiff:"tiff",pdf:"pdf"}[e]||(e?"other":"none")};
/* JPEG 끝 표시(FFD9)가 없으면 받다가 끊긴 파일일 수 있다 */
function complete(b){if(kind(b)!=="jpeg")return true;for(let i=b.length-2;i>=Math.max(2,b.length-65536);i--)if(b[i]===0xFF&&b[i+1]===0xD9)return true;return false}
/* 촬영일시, 위치정보 유무만 읽는다. 위치 값 자체는 읽지 않는다 */
function exif(b){
 const none={taken:"",gps:false};
 try{let p=-1;
  if(kind(b)==="jpeg"){let i=2;while(i+4<b.length&&b[i]===0xFF){const m=b[i+1],n=b[i+2]<<8|b[i+3];if(m===0xDA)break;if(m===0xE1&&at(b,i+4,"Exif\0\0")){p=i+10;break}i+=2+n}}
  else if(kind(b)==="webp"){let i=12;while(i+8<b.length){const n=b[i+4]|b[i+5]<<8|b[i+6]<<16|b[i+7]<<24;if(at(b,i,"EXIF")){p=i+8;if(at(b,p,"Exif\0\0"))p+=6;break}if(n<0)break;i+=8+n+(n&1)}}
  if(p<0)return none;
  const v=new DataView(b.buffer,b.byteOffset+p,b.length-p),L=v.getUint16(0)===0x4949,u2=o=>v.getUint16(o,L),u4=o=>v.getUint32(o,L);
  const read=o=>{const r={};const n=u2(o);for(let k=0;k<n&&k<200;k++){const e=o+2+k*12;r[u2(e)]=[u4(e+4),e+8]}return r};
  const text=([n,o])=>{const s=n>4?u4(o):o;let t="";for(let k=0;k<Math.min(n,30);k++){const c=v.getUint8(s+k);if(!c)break;t+=String.fromCharCode(c)}return t};
  const a=read(u4(4)),x=a[0x8769]?read(u4(a[0x8769][1])):{},t=x[0x9003]?text(x[0x9003]):"";
  const m=/^(\d{4}):(\d\d):(\d\d) (\d\d:\d\d)/.exec(t);return {taken:m&&m[1]!=="0000"?m[1]+"-"+m[2]+"-"+m[3]+" "+m[4]:"",gps:!!a[0x8825]};
 }catch{return none}
}
const size=n=>n>=1048576?(n/1048576).toFixed(1)+"MB":Math.max(1,Math.round(n/1024))+"KB";
function check(name,b,limit){
 const real=kind(b),said=named(name),out={real,said,label:NAMES[real],mismatch:said!==real&&said!=="none"&&!(real==="unknown"||real==="empty"),over:b.length>limit,cut:!complete(b),...exif(b)};
 if(real==="empty")out.verdict="stop",out.why="빈 파일이에요. 사진을 다시 골라 주세요.";
 else if(real==="pdf"||real==="unknown")out.verdict="stop",out.why=real==="pdf"?"사진이 아니라 PDF예요. 사진 파일을 골라 주세요.":"사진 파일로 보이지 않아요. 다시 찍거나 다른 파일을 골라 주세요.";
 else if(real!=="jpeg")out.verdict="convert",out.why=said==="jpeg"?"이름은 JPG인데 실제로는 "+NAMES[real]+"예요. 이대로 올리면 거절될 수 있어요.":NAMES[real]+" 사진이에요. JPEG로 바꿔 드릴게요.";
 else if(out.cut)out.verdict="stop",out.why="파일 끝이 잘려 있어요. 받다가 끊긴 파일일 수 있으니 다시 받아 주세요.";
 else if(out.over)out.verdict="convert",out.why="JPEG가 맞지만 "+size(b.length)+"라서 기준보다 커요. 줄여 드릴게요.";
 else if(out.mismatch||said==="none")out.verdict="rename",out.why="내용은 JPEG인데 파일 이름이 달라요. 이름만 바로잡아 드릴게요.";
 else out.verdict="ok",out.why="실제 JPEG가 맞아요. 원본 그대로 쓰면 돼요.";
 return out;
}
/* 한글 이름을 못 받는 첨부 화면이 있을 수 있어 영문으로 준다 */
const fileName=(slot,day)=>({plate:"plate",odometer:"odometer",blackbox:"blackbox"}[slot]||"photo")+"_"+String(day||"").replace(/-/g,"")+".jpg";
/* 흐림, 어두움은 참고만 한다. 글자가 읽히는지는 사람이 본다 */
function quality(px,w,h){let n=0,sum=0,s=0,s2=0;const g=new Float32Array(w*h);for(let i=0;i<w*h;i++){g[i]=px[i*4]*.299+px[i*4+1]*.587+px[i*4+2]*.114;sum+=g[i]}
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,l=4*g[i]-g[i-1]-g[i+1]-g[i-w]-g[i+w];s+=l;s2+=l*l;n++}
 return {light:sum/(w*h),sharp:n?s2/n-(s/n)**2:0}}
const hints=(q,w,h)=>[Math.max(w,h)<1000?"사진이 작아요. 원본 사진이 있으면 그것으로 다시 골라 주세요.":"",q.sharp<25?"흐리게 보일 수 있어요.":"",q.light<45?"많이 어두워요.":q.light>225?"너무 밝아요.":""].filter(Boolean);
return {NAMES,SLOTS,kind,named,complete,exif,size,check,fileName,quality,hints};
})();
if(typeof module!=="undefined")module.exports=F31Photo;
