// 방마다 움직임 하나: 커튼, 잎, 꽃, 그네, 덩굴이 바람에 조금 흔들린다. 새 그림 없이 지금 그림의 그 자리만 움직인다.
// 자리: [종류, 왼쪽, 위, 너비, 높이, 세기] (그림의 %). 잎과 꽃은 breeze/ 의 표시 그림에서 밝은 곳만 움직인다(벽과 책은 가만히). 세기를 적은 자리는 표시 그림을 쓰지 않는다.
// c 커튼(위가 고정) p 화분과 꽃(아래가 고정) h 매달린 것(위가 고정) t 나뭇가지 k 샹들리에 빛 f 등불
(()=>{'use strict';
const M={
'v12/front-pc':[['t',78,-5,26,30],['t',89,30,14,45]],'v12/front-phone':[['t',80,19,26,18]],
'v12/living-pc':[['c',20.5,15,9.5,52],['c',-2,-4,11,76]],'v12/living-phone':[['c',17.5,31,8.5,27],['c',-3,29,9,30]],
'v12/study-pc':[['h',76,17,11,30],['p',38,44,14,21]],'v12/study-phone':[['h',73,20.5,14,14],['p',18,40.5,20,12]],
'v12/bed-pc':[['c',20.5,12,10,56],['c',-2,-4,11,78],['p',29,34,12,17]],'v12/bed-phone':[['c',17.5,17,9,37],['p',22,36,15,9]],
'v12/hobby-pc':[['p',86,46,13,20],['h',79.5,20,8,16],['c',20.5,15,9.5,46]],'v12/hobby-phone':[['p',84,42.5,17,11],['h',78,25,14,11],['c',17,20,9,34]],
'v12/prayer-pc':[['p',68,36,22,28],['f',81,54,8,21,1]],'v12/prayer-phone':[['p',59,39.5,32,15],['f',81,49,16,11]],
'v12/table-pc':[['p',61,28,19,31],['k',52,3,25,24]],'v12/table-phone':[['p',51,38.5,26,13],['k',31,12,48,14]],
'v12/foyer-pc':[['k',42.5,1,15,19],['p',12.5,38,12,20,1]],'v12/foyer-phone':[['k',40,34,21,8],['p',8,47,15,9,1]],
'v12/terrace-pc':[['h',11,16,24,50,1.5],['t',-2,-5,50,27],['p',47,50,50,18]],'v12/terrace-phone':[['h',12,41,25,14.5,1.5],['t',-2,34.5,54,9]],
'minju/live/inside-wide':[['t',23,-5,28,16],['t',64,-5,13,24]],'minju/live/inside':[['t',-3,-5,48,18],['t',77,-5,26,24]],
'minju/live/living-pc':[['k',42,0,27,29],['c',-2,-3,8.4,79],['c',25,14,8.4,44],['p',42,49.5,15,16]],'minju/live/living-phone':[['k',29,21,46,18],['c',-3,25,8.5,37],['c',20.5,36,7.5,19],['p',29,52,22,7.6]],'minju/live/dining-pc':[['k',42,0,27,29],['c',-2,-3,8.4,79],['c',25,14,8.4,44],['p',48.6,47.5,13,13.5]],'minju/live/dining-phone':[['k',30,30,40,15],['c',-3,32,8.5,31],['c',19.5,39,7.5,19],['p',41,52.6,18,6]],'minju/live/bed-pc':[['k',42,0,27,29],['c',-2,-3,8.4,79],['c',24.6,15,6,57],['p',28.6,45,9.4,9]],'minju/live/bed-phone':[['k',35.5,28,35.5,15],['c',-3,31,8.5,30],['c',20.6,38,6.4,20],['p',23.6,49,10,4]],'minju/live/study-pc':[['k',42,0,27,29],['c',-2,-3,8.4,79],['c',25,14,8.4,38],['p',43.6,49.5,13,15]],'minju/live/study-phone':[['k',34,30,37,14],['c',-3,31,8.5,33],['c',21.6,39,7.5,16],['p',38.4,53.5,15.6,6.4]],'minju/live/terrace-pc':[['h',59.5,20.5,21,38,1.1],['t',25,-5,78,22],['t',44,17,9,24],['t',80,7,7,31],['p',34.6,35.5,10.4,13],['p',41.4,52,13,15],['c',-2,-3,8.4,76],['k',46,0,20,31]],'minju/live/terrace-phone':[['h',55,38,23,17,1.1],['t',21,26.5,81,9.5],['t',41,37,10,8.4],['t',76,34,10,12],['p',31.4,45.4,14,5.4],['p',31,53.6,17,6.4],['c',-3,23.5,9,38],['k',42,27,27,15]],'minju/live/front-pc':[['t',23,5,17,22],['t',23.4,36,23.6,17],['t',66,36,27,17],['t',69.5,12,27,17],['p',17.5,57,11,28],['p',28,70,19,15],['p',65,71,33,15],['p',62.6,60.6,7,9]],'minju/live/front-phone':[['t',3,31,23,9],['t',3,42.6,34,7.4],['t',63,42.6,34,7.4],['t',67,33,33,7.6],['p',-2,51,13,10],['p',2,56.6,35,6],['p',61.6,56.6,37,6],['p',89,51,13,9]],
'mill/live/closed':[['t',-3,-5,50,32],['p',15,53,14,20]],'mill/live/garage':[['h',20,4,11,19,1.2],['h',39,4,11,19,1.2],['h',54,4,11,19,1.2],['h',-1,7,15,44],['t',82,8,19,24]],
'mill/live/room':[['h',40,-2,13,23,1.3],['h',85,10,11,27],['p',19,46,12,17],['p',67,46,11,19]],
'mina47/live/closed':[['c',29,28,8.5,20,1.4],['c',24.5,54,12.5,19,1.4],['t',-3,-5,36,52]],'mina47/live/inside':[['t',-3,-5,20,34],['t',85,6,16,36],['p',-2,62,14,38]],
'mina47/live/terrace-pc':[['c',13.3,10,5.4,42],['c',26,16.5,9.6,45],['t',23,-5,58,22],['t',37.5,16,9.6,54],['p',80,45,13.5,19],['p',64,51,10,11.5]],'mina47/live/terrace-phone':[['c',10.2,31.4,3.6,16],['c',22,34,10.5,19],['t',11,20.5,78,9.5],['t',32.5,29,16,27.5],['p',80,46.5,18,7.6],['p',58.5,49.8,15,5.6]],'mina47/live/garden-pc':[['t',-3,-5,33,36],['t',1,29,23,22],['t',33,25,42,29],['p',17,70,19,27],['p',77,72,23,27],['c',29.6,23.4,6.4,12.2],['c',26.4,44.5,8,14.4]],'mina47/live/garden-phone':[['t',-3,25,30,21],['t',25,39.8,46,8],['t',62,37.4,23,13],['p',4,56,26,9],['p',83,56.5,18,8.5],['c',20,38,8.4,5],['c',16,46,12,5.6]],
'mina47/live/bed':[['c',49,-3,20,50,1.2],['h',-2,-3,18,38]],'mina47/live/cook':[['c',38,19,27,44,1.2],['p',88,49,10,13]],'mina47/live/live':[['c',-2,15,28,42,1.2],['c',75,16,9,45],['p',-3,33,20,22]],
'mina47/live/study-pc':[['c',4.5,2,11,33,.7],['c',38.4,2,10.4,33,.7],['p',10,41,9,17],['p',36,41,8,16],['p',52,40.4,6.4,7.6],['p',89,8,6.2,7]],'mina47/live/study-phone':[['c',1,14,9,20,.7],['c',20.4,14,8,20,.7],['p',6.5,38.4,6.4,8],['p',17,37,7.6,9.4],['p',38,37.4,9,3.9],['p',85.6,19,8,3.9]],'mina47/live/closet':[['c',28,14,17,52,1.2],['c',57,14,12,50],['h',4,13,25,54,.6]],
'grace/live/gate':[['t',25,12,45,32],['t',-3,10,30,42],['p',62,50,18,17]],'grace/live/garden':[['p',70,30,34,72],['p',-3,22,22,50],['t',54,-6,50,26]],
'clock/live/front-pc':[['p',24,69,20,21],['p',60.6,69,20.4,21],['p',41.4,72,6.4,7],['p',57,72,6.4,7],['t',-3,55,9,16]],'clock/live/front-phone':[['p',0,63,33,11.6],['p',67,63,33,11.6],['p',27,63.6,12,4.4],['p',61,63.6,12,4.4]],
'brand/live/front':[['t',-3,-5,40,36],['p',29,52,11,16],['p',60.5,52,11,16]],'brand/live/studio':[['h',48,7,22,42],['c',65,3,14,48],['p',26,41,23,20]],
'health25/live/front-pc':[['t',-3,-5,42,40],['t',78,-4,26,28],['p',9,63,19,16],['p',55,62,26,17],['p',80,68,24,24]],'health25/live/front-phone':[['t',-4,24,54,24],['p',8,55.5,22,6],['p',55,55.5,27,5.5],['p',80,57,24,9]],'health25/live/inside-pc':[['k',37,0,26,18],['p',19,41,11,16]],'health25/live/inside-phone':[['k',30,13,38,8],['p',17,34,14,7]],'health25/live/front':[['t',-3,-5,42,36],['p',28.5,54,12,17],['p',58,54,12,17]],'health25/live/inside':[['p',44,20,16,32],['p',-3,50,24,56],['p',83,56,20,50]],
'learn/live/class-pc':[['p',15,20,20,32],['c',15,-2,7,66]],'learn/live/class-phone':[['p',11,40,20,10],['c',12,34,8,22]],'learn/live/desk':[['p',-3,27,27,30],['c',39,-3,15,40],['h',46,-5,36,30]],
'chaeon/live/board-pc':[['p',88,25,13,18],['c',19,6,10,58],['p',54,45,11,14]],'chaeon/live/board-phone':[['p',86,41,14,9],['c',21,33,8,26],['p',50,48,14,6]],'chaeon/live/house':[['t',-4,-5,36,28],['p',32,76,18,18],['p',67,77,20,19]],
'church/live/v2/front':[['t',-4,12,38,64],['t',66,15,38,60],['p',-3,74,38,30],['p',66,74,38,30]],'church/live/v2/chapel':[['p',17,49,23,22],['p',61,49,23,22]]};
const NO=8,KIND={c:0,p:1,h:2,t:3,k:4,f:5},AMP=[.0064,.0042,.0046,.003,1.2,1],calm=matchMedia('(prefers-reduced-motion: reduce)');
const VS='attribute vec2 p;varying vec2 c;uniform vec4 B;void main(){c=B.xy+(p*.5+.5)*vec2(B.z,-B.w)+vec2(0.,B.w);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 c;uniform sampler2D T,Q;uniform vec4 R[8];uniform vec3 K[8];uniform float t,a;
float e(float v){return smoothstep(0.,.24,v)*smoothstep(0.,.24,1.-v);}
void main(){vec2 d=vec2(0.);float L=1.,on=0.;
for(int i=0;i<8;i++){vec4 r=R[i];vec3 k=K[i];if(r.z<=0.)break;vec2 q=(c-r.xy)/r.zw;if(q.x<=0.||q.y<=0.||q.x>=1.||q.y>=1.)continue;on=1.;float w=mix(1.,texture2D(Q,c).g,k.z);float s=float(i)*1.7,x=e(q.x),g=.62+.38*sin(t*.31+s);
if(k.x<.5){float v=q.y*q.y*smoothstep(0.,.2,1.-q.y)*1.4,f=sin(q.x*11.-t*1.15+s+q.y*2.4)*.75+sin(q.x*5.+t*.62)*.45;d+=vec2(k.y*v*x*f*g,k.y*.22*v*x*cos(q.x*11.-t*1.15));}
else if(k.x<1.5){float v=w*pow(1.-q.y,1.1)*smoothstep(0.,.14,q.y)*1.25;d.x+=k.y*v*x*(sin(t*1.05+s+q.x*1.8)*.8+sin(t*2.3+q.x*7.+q.y*5.)*.28)*g;d.y+=k.y*.3*v*x*sin(t*1.7+q.x*6.+s);}
else if(k.x<2.5){float v=w*q.y*smoothstep(0.,.16,1.-q.y);d.x+=k.y*v*x*sin(t*.92+s)*1.5*g;}
else if(k.x<3.5){float v=w*x*e(q.y);d+=k.y*v*g*vec2(sin(t*.95+q.x*5.+s)+.45*sin(t*2.1+q.y*9.+q.x*4.),.6*sin(t*1.25+q.x*7.+s)+.3*sin(t*2.6+q.y*11.));}
else if(k.x<4.5){float n=sin(q.x*61.+floor(q.y*9.)*2.1+t*1.3)*sin(q.x*37.-t*.9+q.y*23.);L+=.26*x*e(q.y)*smoothstep(.45,1.,n)*k.y;}
else{L+=x*e(q.y)*(.05*sin(t*5.3)+.04*sin(t*8.1+1.)+.03*sin(t*2.2))*k.y;}}
if(on<.5)discard;vec2 u=c-vec2(d.x,d.y*a);vec3 o=texture2D(T,u).rgb;gl_FragColor=vec4(min(o*mix(1.,L,smoothstep(.45,.8,max(o.r,o.g))),1.),1.);}`;
const base=new URL('.',document.currentScript.src).href;let leaf,shown='',gl,cv,U={},pic,regs=null,raf=0,last=0,t=0,tex,world,stamp='',box,push=[0,0,0,0,0,0,0,0],want=[0,0,0,0,0,0,0,0],dead=false;
const name=s=>{const m=decodeURIComponent(s.split(/[?#]/)[0]).replace(/\.webp$/,'').replace(/-(eve|night|sunset|set)$/,'');return Object.keys(M).find(k=>m.endsWith('/'+k))};
function make(){cv=document.createElement('canvas');cv.className='st-breeze';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:absolute;pointer-events:none;display:block';
 gl=cv.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});if(!gl)return dead=true;
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.remove();cv=gl=null;stamp=shown='';stop()});
 const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(h));return dead=true}gl.attachShader(P,h)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return dead=true;gl.useProgram(P);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const p=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 for(const n of ['B','R','K','t','a','T','Q'])U[n]=gl.getUniformLocation(P,n);tex=gl.createTexture();leaf=gl.createTexture();gl.uniform1i(U.Q,1);for(const [n,x] of [[1,leaf],[0,tex]]){gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,x);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)}}
const dark=()=>{gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(3));gl.activeTexture(gl.TEXTURE0)};
function leaves(k){if(shown===k)return;shown=k;dark();if(!M[k].some(r=>r.length<6&&'pht'.includes(r[0])))return;const i=new Image;i.onload=()=>{if(shown!==k||!gl)return;gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);gl.activeTexture(gl.TEXTURE0)};i.src=base+'breeze/'+k.replace('/live','').replaceAll('/','_')+'.webp?v=1'}
// 그림 위에 겹친 저녁 그림이 있으면(시계탑) 지금 보이는 대로 겹쳐서 쓴다
const layers=()=>{const l=[pic];let n=pic.nextElementSibling;while(n&&(n===cv||n.tagName==='IMG'&&n.naturalWidth===pic.naturalWidth)){if(n!==cv)l.push(n);n=n.nextElementSibling}return l};
const mark=l=>l.map(i=>i.src+(l.length>1?Math.round(getComputedStyle(i).opacity*50):'')).join('|');
function fill(l){let s=pic;if(l.length>1){s=document.createElement('canvas');s.width=pic.naturalWidth;s.height=pic.naturalHeight;const x=s.getContext('2d');for(const i of l)if(i.complete&&i.naturalWidth){x.globalAlpha=+getComputedStyle(i).opacity;x.drawImage(i,0,0,s.width,s.height)}}gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s)}
function size(){const w=world.clientWidth,h=world.clientHeight,d=Math.min(devicePixelRatio||1,2,2400/w,pic.naturalWidth/w*1.05)*(slow?.75:1);const W=Math.round(w*box[2]*d),H=Math.round(h*box[3]*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}return w/h}
function set(){const s=document.getElementById('stage');world=s?.querySelector('.st-world');pic=world?.querySelector('.st-pic');const k=!dead&&!calm.matches&&pic&&name(pic.src);if(!k){regs=null;cv?.remove();return stop()}
 if(!pic.complete||!pic.naturalWidth){pic.addEventListener('load',set,{once:true});return}
 const r=pic.getBoundingClientRect(),q=r.width/r.height/(pic.naturalWidth/pic.naturalHeight);if(!r.width)return setTimeout(set,400);if(getComputedStyle(pic).objectFit!=='fill'&&Math.abs(q-1)>.02){regs=null;cv?.remove();return stop()}
 if(!cv)make();if(dead||!gl)return;
 regs=M[k].slice(0,NO);const x0=Math.max(0,Math.min(...regs.map(r=>r[1])))/100,y0=Math.max(0,Math.min(...regs.map(r=>r[2])))/100,x1=Math.min(100,Math.max(...regs.map(r=>r[1]+r[3])))/100,y1=Math.min(100,Math.max(...regs.map(r=>r[2]+r[4])))/100;box=[x0,y0,x1-x0,y1-y0];
 cv.style.left=x0*100+'%';cv.style.top=y0*100+'%';cv.style.width=box[2]*100+'%';cv.style.height=box[3]*100+'%';const l=layers();if(cv.parentNode!==world||cv.previousElementSibling!==l[l.length-1])l[l.length-1].after(cv);
 stamp=mark(l);fill(l);const R=new Float32Array(NO*4);regs.forEach((r,i)=>R.set([r[1]/100,r[2]/100,r[3]/100,r[4]/100],i*4));gl.uniform4fv(U.R,R);gl.uniform4f(U.B,...box);push.fill(0);want.fill(0);leaves(k);look=sum=cnt=0;cv.dataset.k=k;go()}
const ok=()=>regs&&!document.hidden&&cv?.isConnected&&!document.getElementById('stage')?.hidden;
let seen=0,look=0;function draw(n){raf=0;if(!ok())return;raf=requestAnimationFrame(draw);if(n-last<30)return;const d=Math.min(.08,(n-last)/1000);last=n;t+=d;
 if(n-seen>1500){seen=n;const l=layers();if(mark(l)!==stamp){stamp=mark(l);if(l.every(i=>i.complete))fill(l);else stamp=''}}
 if(n-look>180){look=n;visible()}gl.uniform1f(U.a,size());gl.uniform1f(U.t,t);const K=new Float32Array(NO*3);regs.forEach((r,i)=>{want[i]*=Math.pow(.42,d);push[i]+=(want[i]-push[i])*Math.min(1,d*3);const c=KIND[r[0]];K.set([c,AMP[c]*(r[5]||1)*(1+push[i]*1.7),r.length<6&&'pht'.includes(r[0])?1:0],i*3)});gl.uniform3fv(U.K,K);gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);const W=cv.width,H=cv.height;for(const [x,y,w,h] of parts)gl.scissor(Math.floor(x*W),Math.floor((1-y-h)*H),Math.ceil(w*W)+1,Math.ceil(h*H)+1),gl.drawArrays(gl.TRIANGLE_STRIP,0,4);tempo(d)}
// 지금 화면에 보이는 자리(그림 밖으로 나간 자리는 쉰다)
let parts=[],slow=0,sum=0,cnt=0;function visible(){const b=world.getBoundingClientRect(),L=-b.left/b.width,T=-b.top/b.height,Rr=(innerWidth-b.left)/b.width,Bb=(innerHeight-b.top)/b.height;parts=[];for(const r of regs){const x0=Math.max(r[1]/100,box[0],L),y0=Math.max(r[2]/100,box[1],T),x1=Math.min((r[1]+r[3])/100,box[0]+box[2],Rr),y1=Math.min((r[2]+r[4])/100,box[1]+box[3],Bb);if(x1>x0&&y1>y0)parts.push([(x0-box[0])/box[2],(y0-box[1])/box[3],(x1-x0)/box[2],(y1-y0)/box[3]])}}
// 느린 기기에서는 움직임이 스스로 가벼워지고, 그래도 느리면 쉰다. 그림은 그대로 선명하다.
function tempo(d){sum+=d;if(++cnt<30)return;const m=sum/cnt;sum=cnt=0;if(m<.052)return;if(!slow){slow=1;return}dead=true;stop();cv?.remove()}
const go=()=>{if(!raf&&ok()){last=performance.now();raf=requestAnimationFrame(draw)}},stop=()=>{cancelAnimationFrame(raf);raf=0};
// 손이나 마우스가 스치면 그 자리가, 커튼·바람·꽃을 누르면 모두가 조금 더 흔들린다
addEventListener('pointermove',e=>{if(!raf||!e.isPrimary||e.pointerType==='touch'&&!e.pressure)return;const b=world.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*100,y=(e.clientY-b.top)/b.height*100;regs.forEach((r,i)=>{if(x>r[1]&&x<r[1]+r[3]&&y>r[2]&&y<r[2]+r[4])want[i]=Math.min(1,want[i]+.06)})},{passive:true});
addEventListener('click',e=>{const h=e.target.closest?.('#stage .st-hit');if(h&&raf&&/커튼|바람|나무|꽃|창|하늘|잎|덩굴|장미|수국|그네|화분|아치/.test(h.getAttribute('aria-label')||h.dataset.n||''))want.fill(1)},true);
let w=0;const later=()=>{clearTimeout(w);w=setTimeout(set,60)};
function watch(){const s=document.getElementById('stage');if(!s)return setTimeout(watch,300);new MutationObserver(l=>{for(const m of l){if(m.type==='attributes'?m.target===s||m.target.classList?.contains('st-pic'):[...m.addedNodes].some(n=>n!==cv&&n.nodeType===1&&(n.classList.contains('st-world')||n.classList.contains('st-pic')||n.querySelector?.('.st-pic'))))return later()}}).observe(s,{subtree:true,childList:true,attributes:true,attributeFilter:['src','hidden']});set()}
document.addEventListener('visibilitychange',()=>document.hidden?stop():go());calm.addEventListener('change',set);addEventListener('pageshow',go);
window.MyonBreeze={set,at:()=>cv?.isConnected&&raf?cv.dataset.k:'',fast:v=>want.fill(v??1)};watch()})();
