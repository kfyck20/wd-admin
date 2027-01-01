(() => {
  const porch = document.querySelector('[data-page="door"] .porch');
  const enter = document.querySelector('[data-page="door"] .open-door');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let timer;

  function reset() {
    clearTimeout(timer);
    porch.classList.remove('open');
    porch.disabled = enter.disabled = false;
  }

  function openDoor() {
    if (enter.disabled) return;
    porch.disabled = enter.disabled = true;
    porch.classList.add('open');
    timer = setTimeout(() => {
      if (location.hash === '#door') location.hash = 'inside';
    }, motion.matches ? 0 : 640);
  }

  porch.addEventListener('click', openDoor);
  enter.addEventListener('click', openDoor);
  window.addEventListener('hashchange', () => {
    if (location.hash !== '#door') reset();
  });
  window.addEventListener('pagehide', reset);
})();
