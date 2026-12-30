(()=>{
const $=s=>document.querySelector(s),mail=$('#entry-mail-content'),dialog=document.createElement('dialog');
dialog.id='qa-mail';dialog.setAttribute('aria-label','우편함');document.body.append(dialog);dialog.append(mail);
dialog.addEventListener('cancel',()=>location.hash='door');
const tabs=[...mail.querySelectorAll('button')].filter(b=>b.closest('#qa-tabs'));
tabs.forEach((btn,i)=>btn.onclick=()=>{
tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
$('#entry-mail-letter').hidden=i>1;$('#mail-memory').hidden=i===1||i===3;
$('#entry-mail-status').hidden=i>1;$('#qa-empty').hidden=i<2||i===2&&!!$('#mail-memory').textContent.trim()});
function sync(){
 document.body.classList.toggle('qa-today',location.hash==='#study/today');
 if(location.hash==='#door/mail'){tabs[0].click();if(!dialog.open)dialog.showModal()}else dialog.close()
}
window.addEventListener('hashchange',sync);sync();
})();
