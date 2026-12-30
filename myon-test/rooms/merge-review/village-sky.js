// Use the same Seoul and Cortland time calculations as the clock tower.
(() => {
  const light={
    dawn:'saturate(1.06) brightness(.98)',
    morning:'brightness(1.035) saturate(1.02)',
    day:'none',
    evening:'saturate(1.1) hue-rotate(-6deg) brightness(.98)',
    night:'brightness(.86) saturate(1.12) contrast(1.05)'
  };
  const map=document.getElementById('map');
  window.villageSun=(place,phase,label)=>{
    if(place==='seoul'){
      if(map.dataset.sun===phase)return;
      map.dataset.sun=phase;
      document.documentElement.style.setProperty('--garden-filter',light[phase]||'none');
      document.getElementById('seoul-light').textContent=label;
    }else if(map.dataset.abroad!==phase)map.dataset.abroad=phase;
  };
  updateClocks();
})();
