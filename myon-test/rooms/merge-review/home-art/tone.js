// 색의 결: 짙은 초록 단추와 띠를 그 집의 따뜻한 색으로 바꾼다. 파일마다 고치지 않고 읽힌 색만 옮기므로, 이 파일을 빼면 원래대로 돌아간다.
(()=>{'use strict';if(window.MyonTone)return;window.MyonTone=1;
const house=document.querySelector('#stage')?.dataset.house||'home',[HUE,SAT]={minju:[288,.24],mina:[342,.36],church:[336,.36]}[house]||[18,.32],TOP=house==='mina'?212:186;
const KEEP=/board7|chalk7/,SKIP=/nest\.css|house-look\.css|tv\.css/,ANY=/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|rgba?\([\d.,%\s/]+\)/gi;
function move(c){let r,g,b,a=1;if(c[0]==='#'){let h=c.slice(1);if(h.length<5)h=[...h].map(x=>x+x).join('');[r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));if(h.length===8)a=parseInt(h.slice(6),16)/255}else{const n=c.match(/[\d.]+%?/g);[r,g,b]=n.map(Number);if(n[3])a=n[3].endsWith('%')?parseFloat(n[3])/100:+n[3];if([r,g,b].some(Number.isNaN))return c}
 const M=Math.max(r,g,b)/255,m=Math.min(r,g,b)/255,d=M-m,l=(M+m)/2,s=d?d/(1-Math.abs(2*l-1)):0;if(d<.022||s<.09)return c;let h=M*255===r?((g-b)/255/d)%6:M*255===g?(b-r)/255/d+2:(r-g)/255/d+4;h=(h*60+360)%360;if(h<82||h>TOP)return c;
 let H=HUE,S=SAT,L=l;if(l<.5)L=Math.min(.5,l+(l<.3?.09:.05));else if(l>.8){H=38;S=.42}else{S*=.8}
 const f=n=>{const k=(n+H/30)%12,q=S*Math.min(L,1-L);return Math.round(255*(L-q*Math.max(-1,Math.min(k-3,9-k,1))))};return 'rgba('+f(0)+','+f(8)+','+f(4)+','+(+a.toFixed(3))+')'}
const text=t=>t.replace(ANY,move).replace(/(backdrop-filter:[^;]*?blur\()(\d+)/g,(x,a,n)=>a+Math.min(3,n));
function rules(L){for(const r of L){try{if(r.style&&!KEEP.test(r.selectorText||'')){const t=r.style.cssText,n=text(t);if(n!==t)r.style.cssText=n}if(r.cssRules?.length)rules(r.cssRules)}catch{}}}
const seen=new WeakSet;function doc(D){let go;const all=()=>{go=0;for(const s of D.styleSheets){if(seen.has(s)||SKIP.test(s.href||''))continue;try{const L=s.cssRules;seen.add(s);rules(L)}catch{}}D.querySelectorAll('iframe').forEach(frame)},soon=()=>{go=go||setTimeout(all,30)};
 all();D.addEventListener('load',e=>{if(e.target.tagName==='LINK')all();else if(e.target.tagName==='IFRAME')frame(e.target)},true);new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(/^(STYLE|LINK|IFRAME)$/.test(n.tagName)||n.querySelector?.('style,iframe')))))soon()}).observe(D.documentElement,{childList:true,subtree:true})}
const done=new WeakSet;function frame(f){try{const d=f.contentDocument;if(d&&d.documentElement&&d.readyState!=='loading'&&!done.has(d)){done.add(d);doc(d)}}catch{}}
doc(document);window.MyonTone={move}})();
