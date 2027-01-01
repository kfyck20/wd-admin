/* 가상 설계사 화면의 기록을 이 브라우저 안(ieumon:)에만 이어 둔다. 서버에 보내지 않는다. 실제 고객자료와 무관하다 */
window.IEDEMO=api=>{'use strict';
const OWN=!document.body.classList.contains('role-fc'),KEY=OWN?'ieumon:fc-owner-1':'ieumon:fc-sujin-1',S=api.S(),C=api.C,SKIP=new Set(['at','ono']);
const pack=()=>{const s={};for(const k of Object.keys(S))if(!SKIP.has(k))s[k]=S[k];const c={};for(const k of Object.keys(C))if(/^n\d/.test(k)){const {n,p,job}=C[k];c[k]={n,p,job}}return JSON.stringify({s,c})};
try{const v=JSON.parse(localStorage.getItem(KEY));if(v?.s){Object.assign(S,v.s);for(const [k,x] of Object.entries(v.c||{}))C[k]={...x,k:0,at:()=>0,now:()=>api.next(k),info:[],ins:[]}}}catch{}
let last=pack(),state='ready';
const keep=()=>{const t=pack();if(t===last)return true;try{localStorage.setItem(KEY,t);if(localStorage.getItem(KEY)!==t)throw 0;last=t;state='saved';return true}catch{state='failed';return false}};
setInterval(keep,800);addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>{if(document.hidden)keep()});
window.IEDEMOSTORE=Object.freeze({keep,get state(){return state},counts:()=>({todo:api.turns(),cust:Object.keys(C).length}),enter:()=>api.X.enter?.()})};
