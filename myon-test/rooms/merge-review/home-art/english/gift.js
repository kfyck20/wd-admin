// 민주 선생님의 한마디: 영어 한 줄과 뜻 한 줄을 주소의 # 뒤에 담아 카카오톡으로 보낸다(# 뒤는 서버로 가지 않는다. 주소를 받은 사람은 볼 수 있다).
// 보내는 화면 teach.html, 받는 화면 learn.html. 받은 말은 이 기기에만 남고 english.js가 하루 10분의 첫 말로 쓴다.
window.EstherGift=(()=>{'use strict';const S=window.MYON30Storage,KEYS={mom:'myon-esther-teach-mom-v1',mina:'v47.mina.esther-teach-v1'},WHO='myon-esther-teach-who-v1',SENT='myon-esther-teach-sent-v1',MAX={en:120,ko:80};
const read=(k,d)=>{try{return JSON.parse(S.getItem(k)||'null')??d}catch{return d}},write=(k,v)=>{try{S.setItem(k,JSON.stringify(v));return true}catch{return false}};
// 밖에서 온 글이라 모양이 맞는 것만 받는다: 영어 줄에는 영어와 문장 부호만
const EN=/^[A-Za-z0-9 ,.!?'"’“”:;()&$%\/-]+$/,tidy=s=>String(s??'').replace(/\s+/g,' ').trim(),okEn=s=>s.length<=MAX.en&&EN.test(s)&&/[A-Za-z]/.test(s),okKo=s=>s.length>0&&s.length<=MAX.ko;
const pack=x=>{const u=new TextEncoder().encode(JSON.stringify([1,x.i,x.en,x.ko]));return btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const open=s=>{try{if(!s||s.length>1200)return null;const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));if(!Array.isArray(a)||a[0]!==1||!/^[a-z0-9]{4,12}$/.test(a[1]))return null;const en=tidy(a[2]),ko=tidy(a[3]);return okEn(en)&&okKo(ko)?{i:a[1],en,ko}:null}catch{return null}};
const list=w=>{const L=read(KEYS[w],[]);return Array.isArray(L)?L:[]},put=(w,g)=>{const L=list(w);return L.some(x=>x.i===g.i)||write(KEYS[w],[...L,{...g,done:''}].slice(-60))};
return {MAX,tidy,okEn,okKo,pack,open,put,list,next:w=>list(w).find(x=>!x.done),done:(w,i,day)=>write(KEYS[w],list(w).map(x=>x.i===i?{...x,done:day}:x)),who:()=>read(WHO,''),iam:w=>write(WHO,w),sent:()=>read(SENT,[]),keep:x=>write(SENT,[x,...read(SENT,[]).filter(y=>y.i!==x.i)].slice(0,30)),id:()=>Math.random().toString(36).slice(2,10).padEnd(6,'0')}})();
