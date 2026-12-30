(() => {
  'use strict';

  const key = 'myon-test27-home-mailbox-v1:welcome-read';
  const mailbox = document.getElementById('entry-mailbox');
  const lamp = document.getElementById('entry-mail-new');
  const letter = document.getElementById('entry-mail-letter');
  const status = document.getElementById('entry-mail-status');

  let read = false;
  try {
    read = window.MYON30Storage.getItem(key) === '1';
  } catch {
    // 브라우저 저장소가 꺼져 있어도 현재 검수 중의 읽음 표시는 유지한다.
  }

  function updateStatus() {
    lamp.hidden = read;
    const label = mailbox.hash === '#door' ? '우편함 닫기' : '우편함 열기';
    mailbox.setAttribute('aria-label', read ? label : label + ' · 새 시험 편지 1통');
    status.textContent = read ? '읽은 편지' : '새 시험 편지 1통';
  }

  letter.addEventListener('toggle', () => {
    if (!letter.open || read) return;
    read = true;
    updateStatus();
    try {
      window.MYON30Storage.setItem(key, '1');
    } catch {
      status.textContent = '이 화면에서 읽었어요.';
    }
  });

  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    read = event.newValue === '1';
    updateStatus();
  });

  window.MyonEntryMailbox = {
    render(scene, route) {
      const isDoor = scene === 'door';
      const inMailbox = isDoor && route === 'door/mail';
      mailbox.hidden = !isDoor;
      mailbox.setAttribute('href', inMailbox ? '#door' : '#door/mail');
      mailbox.setAttribute('aria-expanded', String(inMailbox));
      document.getElementById('entry-mail-content').hidden = !inMailbox;
      if (!inMailbox) letter.open = false;
      updateStatus();
    }
  };
})();
