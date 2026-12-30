(()=>{
const map=document.getElementById('map'),bar=document.getElementById('coast65'),names={day:'낮',evening:'저녁',night:'밤'};
const spots={tower:[176,96,189,330],minju:[573,194,331,220],mill:[25,435,345,157],hq:[572,421,357,161],myhome:[179,593,567,236],mina:[754,573,345,329],church:[0,820,357,273],health:[650,902,406,161],oni:[383,1030,204,184]};
for(const [id,[x,y,w,h]] of Object.entries(spots)){
const el=map.querySelector(id==='tower'?'#tower-open':id==='oni'?'#cottage59':'[data-bldg="'+id+'"]');
for(const [k,v] of Object.entries({left:x/12.07,top:(y+125)/14.28,width:w/12.07,height:h/14.28}))el.style.setProperty(k,v+'%','important')
}
let mode='auto';
function show(){
const hour=(new Date().getUTCHours()+9)%24;
const sky=mode==='auto'?(hour<6||hour>=20?'night':hour>=17?'evening':'day'):mode;
map.dataset.coast=sky;
bar.querySelector('small').textContent=mode==='auto'?'서울 · '+names[sky]:'미리보기';
for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.value===mode))
}
bar.onclick=e=>{if(e.target.tagName==='BUTTON'){mode=e.target.value;show()}};
show();setInterval(show,15000);document.addEventListener('visibilitychange',show);
try{window.MYON30Session.setItem('village62','65')}catch{}
})();
