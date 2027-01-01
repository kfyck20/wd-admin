/* 이음온 벽(wall.js) 안에서는 ieumon: 이름만 실제로 저장된다. F31 원본의 저장 이름 앞에 그것을 붙여 준다. 원본 파일은 고치지 않는다 */
"use strict";
(()=>{const s=window.localStorage,N="ieumon:";Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>s.getItem(N+k),setItem:(k,v)=>s.setItem(N+k,v),removeItem:k=>s.removeItem(N+k)}});window.F31SNAP=()=>{const a=[];for(let i=0;i<s.length;i++){const k=s.key(i);if(k.startsWith(N+"wdwave-ieumon-f31"))a.push(k)}return a.sort().map(k=>s.getItem(k)).join("|")}})();
