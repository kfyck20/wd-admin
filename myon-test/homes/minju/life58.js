(()=>{
const pairs=[];
for(const el of document.querySelectorAll('.porch32,.porch,.life-image,.minju-roomart,.world-landscape')){
const room=el.closest('section').dataset.page;
const outside=['welcome','door','terrace','room-3'].includes(room);
const host=el.parentElement;
if(getComputedStyle(host).position==='static')host.style.position='relative';
const air=document.createElement('div');
air.className='air58'+(outside?'':' dust58');air.setAttribute('aria-hidden','true');
const [x,y]=({'room-0':[80,31],dining:[50,18],'room-1':[87,36],'room-2':[9,46],door:[73,39]})[room]||[37,17];
air.style.cssText='--x:'+x+'%;--y:'+y+'%';
for(let i=0;i<(outside?8:15);i++)air.innerHTML+='<i style="--l:'+((i*37+5)%96)+'%;--wait:-'+(i*2.31)+'s;--d:'+(7+i%6)+'s"></i>';
if(outside)air.innerHTML+='<em></em>';
host.append(air);
function sync(){if(!el.offsetWidth)return;Object.assign(air.style,{left:el.offsetLeft+'px',top:el.offsetTop+'px',width:el.offsetWidth+'px',height:el.offsetHeight+'px'})}
pairs.push(sync);sync();if(window.ResizeObserver)new ResizeObserver(sync).observe(el)
}
function paint(){requestAnimationFrame(()=>pairs.forEach(f=>f()))}
for(const e of ['load','resize','hashchange'])addEventListener(e,paint)
})();
