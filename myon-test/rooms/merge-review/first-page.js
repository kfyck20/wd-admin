// The owner opens the sealed first pages from a private bookmark. Never put
// the bookmark fragment into a request, the source tree, or a shared log.
(() => {
  const parts=location.hash.split('~');
  if(parts.length!==2 || !/^[a-zA-Z0-9_-]{22}$/.test(parts[1])) return;
  history.replaceState(history.state,'',location.pathname+location.search+parts[0]);
  const bytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
  const sealed=bytes('Itft2Xj_2_eyacRdmXv4XQYU1pgl1yMFGHraUw8mO60h_rGEwlSFKO4j1E592TzdJuVmE4_oFtyIbApUxggFrKx0rFR4W94JnGHKCGgl3t3UJyOtCRzZM1wYpWJbF9NyEe1xn3Gns9mthMKkJT62bhQe585fO6AaPtL2VIAdlMVe_rdZKwcNiKux9QHPVMg-lns_kmcl3ptGZ48z550');
  window.firstPages=(async()=>{
    const key=await crypto.subtle.importKey('raw',bytes(parts[1]),'AES-GCM',false,['decrypt']);
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:sealed.slice(0,12),additionalData:new TextEncoder().encode('MY ONE')},key,sealed.slice(12));
    return JSON.parse(new TextDecoder().decode(plain));
  })().catch(()=>null);
})();
