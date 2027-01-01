(() => {
  const box = document.querySelector('[data-page="mail"]');
  const key = (document.documentElement.hasAttribute('data-gift')?'gift-':'myon-test28-') + box.dataset.house + '-mailbox-v1:welcome-read';
  const signal = document.querySelector('.signal');
  const letter = box.querySelector('.letter');
  const toggle = box.querySelector('[data-letter]');
  const seal = box.querySelector('[data-seal]');
  let read = false;
  function paint(open) {
    signal.dataset.letter = read ? 'read' : 'new';
    signal.hidden = read && signal.dataset.media !== 'new';
    signal.textContent = signal.dataset.media === 'new' ? '새 추억' : '새 편지';
    letter.hidden = !open;
    toggle.hidden = open;
    seal.hidden = !open;
    toggle.textContent = read ? '편지 다시 읽기' : '첫 편지 펼치기';
    box.querySelector('[data-status]').textContent = read ? '읽은 편지' : '새 편지';
  }
  function save(value) {
    read = value;
    try { window.MYON30Storage.setItem(key, value ? '1' : '0'); }
    catch { box.querySelector('[data-limit]').hidden = false; }
    paint(value);
    (value ? seal : toggle).focus({preventScroll:true});
  }
  function refresh() {
    try { read = window.MYON30Storage.getItem(key) === '1'; }
    catch { box.querySelector('[data-limit]').hidden = false; }
    paint(false);
  }
  toggle.onclick = () => save(true);
  seal.onclick = () => save(false);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('hashchange', refresh);
  window.addEventListener('storage', event => { if (event.key === key) refresh(); });
  refresh();
})();
