/* Only animate the two panels of the photographed study doors. The hash
   remains a working link when motion is disabled or the script is absent. */
(() => {
  const doorway = document.querySelector('.garden-door');
  if (!doorway) return;
  let opening;
  function reset() {
    clearTimeout(opening);
    doorway.classList.remove('sliding');
  }
  doorway.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (doorway.classList.contains('sliding')) return;
    const start = location.hash;
    doorway.classList.add('sliding');
    opening = setTimeout(() => {
      if (location.hash === start && doorway.getClientRects().length) location.hash = doorway.hash;
      else reset();
    }, 560);
  });
  window.addEventListener('hashchange', reset);
  window.addEventListener('pagehide', reset);
})();
