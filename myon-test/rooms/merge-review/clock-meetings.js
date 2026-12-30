(() => {
  'use strict';
  const names = { owner: '대표님', minju: '민주', mina: '민아', mill: '종훈' };
  const contacts = { owner: ['minju', 'mina', 'mill'], minju: ['owner', 'mina'], mina: ['owner', 'minju'], mill: ['owner'] };
  const gift=document.documentElement.hasAttribute('data-gift');
  const view = document.querySelector('[data-meeting-role]');
  if (!view) return;
  const role = view.dataset.meetingRole;
  if (!Object.hasOwn(contacts, role)) return;

  const key=gift?'house-meetings-'+role:'myon-village-clock-meetings-test38';
  if(gift)contacts[role]=[];
  function read() {
    try {
      const items = JSON.parse(window.MYON30Storage.getItem(key) || '[]');
      return Array.isArray(items) ? items : [];
    } catch {
      return [];
    }
  }
  function canSee(item) {
    return item.owner === role || (item.recipient === role && contacts[role].includes(item.owner));
  }
  const form = view.querySelector('form');
  const list = view.querySelector('ul');
  const status = view.querySelector('[role=status]');
  const share = form.elements.namedItem('recipient');
  const zones = { 'Asia/Seoul': '서울', 'America/New_York': '코틀랜드' };
  const zoneFor = person => person === 'minju' ? 'America/New_York' : 'Asia/Seoul';
  function showTime(instant, zone) {
    return zones[zone] + ' ' + new Intl.DateTimeFormat('ko-KR', {
      timeZone: zone, month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: '2-digit'
    }).format(instant);
  }
  for (const person of contacts[role]) share.add(new Option(names[person], person));
  function draw() {
    list.replaceChildren();
    const items = read().filter(canSee).sort((a, b) => a.at - b.at);
    for (const item of items) {
      const at = new Date(item.at);
      if (!Number.isFinite(at.getTime())) continue;
      const row = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = item.title;
      const times = document.createElement('span');
      const primary = zoneFor(role);
      times.textContent = showTime(at, primary) + ' · ' + showTime(at, primary === 'Asia/Seoul' ? 'America/New_York' : 'Asia/Seoul');
      const scope = document.createElement('small');
      scope.textContent = item.owner !== role ? names[item.owner] + '님이 보낸 시험 일정' :
        item.recipient ? names[item.recipient] + '님에게 공유 중' : '나만 보기';
      row.append(title, times, scope);
      if (item.owner === role) {
        if (item.recipient) {
          const revoke = document.createElement('button');
          revoke.type = 'button';
          revoke.textContent = '공유 취소';
          revoke.addEventListener('click', () => save(items => items.map(entry => entry.id === item.id && entry.owner === role ? { ...entry, recipient: '' } : entry), '공유를 취소했어요.'));
          row.append(revoke);
        }
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '삭제';
        remove.addEventListener('click', () => save(items => items.filter(entry => entry.id !== item.id || entry.owner !== role), '일정을 삭제했어요.'));
        row.append(remove);
      }
      list.append(row);
    }
    view.querySelector('[data-meeting-empty]').hidden = list.childElementCount > 0;
  }
  function save(change, message) {
    try {
      window.MYON30Storage.setItem(key, JSON.stringify(change(read())));
    } catch {
      status.textContent = '저장할 수 없어요. 브라우저의 저장 설정을 확인해 주세요.';
      return false;
    }
    draw();
    status.textContent = message;
    return true;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const title = String(fields.get('title') || '').trim().slice(0, 80);
    const at = Date.parse(String(fields.get('when') || ''));
    const recipient = String(fields.get('recipient') || '');
    if (!title || !Number.isFinite(at) || (recipient && !contacts[role].includes(recipient))) {
      status.textContent = '일정 이름, 날짜와 시간, 공유 대상을 확인해 주세요.';
      return;
    }
    const item = { id: crypto.randomUUID(), owner: role, title, at, recipient };
    if (save(items => [...items, item], recipient ? '선택한 사람의 시험 목록에 표시했어요.' : '나만 보는 일정으로 저장했어요.')) form.reset();
  });
  addEventListener('storage', event => { if (event.key === key) draw(); });
  addEventListener('pageshow', draw);
  draw();
})();
