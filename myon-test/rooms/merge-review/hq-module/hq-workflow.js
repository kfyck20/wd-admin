(() => {
  'use strict';
  const queueKey = 'myon-hq40-ai-queue-v1';
  const roles = ['노아', '만나', '하라', '닷', '워크', '코덱스'];
  const routes = [
    [/배달|쿠팡|배민/, './mill/test73.html#inside'],
    [/온이의 방|^온이$/, '#oni/hq'],
    [/노아|하라|만나|닷|코덱스|워크|검수|업무지시/, 'aiwork'],
    [/라이브|live office|데이터센터/i, 'live'],
    [/회의/, 'meeting'],
    [/북극성|전략|성장/, 'strategy'],
    [/정산|입금|재무|비용/, 'finance'],
    [/보험|설계|상담|청구/, 'insurance'],
    [/강의|교안|교육/, 'lecture'],
    [/브랜드|브랜딩/, 'brand'],
    [/판매|상품|자산화/, 'products'],
    [/영상|이미지|홈페이지|앱 제작|제작/, 'studio'],
    [/협업/, 'collab'],
    [/메일|이메일|캘린더|주소록|문서|드라이브|자동화/, 'tools'],
    [/보고|직원|업무센터|톡|talk/i, 'staff'],
    [/업무일지|대표실/, 'office'],
    [/가방|마감/, 'bag'],
    [/연구/, 'research'],
    [/본진/, 'wave']
  ];
  function readQueue() {
    try {
      const value = JSON.parse(window.MYON30Storage.getItem(queueKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  }
  function make(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }
  function renderQueue(root) {
    const list = root.querySelector('[data-hq-queue]');
    if (!list) return;
    list.replaceChildren();
    for (const item of readQueue()) {
      const li = make('li');
      li.append(make('strong', item.title), make('p', item.role + ' · ' + item.status),
        make('p', item.result || '회수한 결과 없음'),
        make('small', '기록 비용 ' + Number(item.cost || 0).toLocaleString('ko-KR') + '원'));
      const button = make('button', '기록 열기');
      button.type = 'button';
      button.dataset.queueEdit = item.id;
      li.append(button);
      list.append(li);
    }
  }
  function section(active) {
    if (active === 'lobby') return `
      <details class="hq-section hq-card hq-assistance">
        <summary>온이에게 업무 공간 찾기</summary>
        <form data-hq-find class="hq-form">
          <label>하고 싶은 일<input name="intent" maxlength="100" placeholder="예: 강의 정산 확인하고 싶어" required></label>
          <button type="submit">공간 찾기</button>
          <p role="status"></p>
        </form>
        <a class="hq-link" href="#oni/hq">기존 온이의 방 열기</a>
        <p class="hq-small">입력한 단어로 공간을 찾습니다. AI 호출은 연결 대기입니다.</p>
      </details>`;
    if (active === 'aiwork') return `
      <section class="hq-section hq-card">
        <h2>의뢰·결과·검수 기록</h2>
        <p class="hq-small">외부 AI 실행, 결과 자동 회수, 비용 자동 조회는 연결 대기입니다. 가상 업무만 기록하세요.</p>
        <form data-hq-queue-form class="hq-form">
          <input name="record" type="hidden">
          <label>시험 업무<input name="title" maxlength="80" required></label>
          <label>담당<select name="role">${roles.map(role=>'<option>'+role+'</option>').join('')}</select></label>
          <label>상태<select name="status"><option>준비</option><option>요청 기록</option><option>결과 회수</option><option>검수 완료</option></select></label>
          <label>회수한 결과나 검수 메모<input name="result" maxlength="180"></label>
          <label>비용 (가상 원)<input name="cost" type="number" min="0" max="1000000" step="1" value="0" required></label>
          <button type="submit" class="hq-primary">시험 기록 저장</button>
          <p role="status"></p>
        </form>
        <ul data-hq-queue></ul>
      </section>`;
    return '';
  }
  function bind(root, go) {
    root.addEventListener('submit', event => {
      const form = event.target;
      if (form.matches('[data-hq-find]')) {
        event.preventDefault();
        const query = form.elements.intent.value.trim();
        const match = routes.find(([pattern]) => pattern.test(query));
        if (!match) { form.querySelector('[role=status]').textContent = '공간을 찾지 못했어요. 로비에서 층별 공간을 골라주세요.'; return; }
        const destination = match[1];
        if (destination.startsWith('#')) location.hash = destination;
        else if (destination.startsWith('./')) location.href = destination;
        else go(destination);
      }
      if (!form.matches('[data-hq-queue-form]')) return;
      event.preventDefault();
      const f = form.elements;
      const title = f.title.value.trim(), cost = Number(f.cost.value), status = f.status.value, result = f.result.value.trim();
      const feedback = form.querySelector('[role=status]');
      if (!title || !roles.includes(f.role.value) || !Number.isInteger(cost) || cost < 0 || cost > 1000000 || (['결과 회수','검수 완료'].includes(status) && !result)) {
        feedback.textContent = '업무명과 비용을 확인해 주세요. 회수·검수 단계에는 결과나 메모를 적어 주세요.';
        return;
      }
      const item = { id: f.record.value || crypto.randomUUID(), title, role: f.role.value, status, result, cost };
      try {
        const latest = readQueue();
        const next = latest.some(row => row.id === item.id) ? latest.map(row => row.id === item.id ? item : row) : [...latest,item];
        window.MYON30Storage.setItem(queueKey, JSON.stringify(next));
        form.reset();
        feedback.textContent = '이 브라우저에 시험 기록을 저장했어요.';
        renderQueue(root);
      } catch { feedback.textContent = '저장하지 못했어요. 입력한 내용이 남아 있습니다.'; }
    });
    root.addEventListener('click', event => {
      const button = event.target.closest('[data-queue-edit]');
      if (!button) return;
      const item = readQueue().find(row => row.id === button.dataset.queueEdit);
      if (!item) return;
      const form = root.querySelector('[data-hq-queue-form]');
      const f = form.elements;
      f.record.value = item.id;
      for (const name of ['title','role','status','result','cost']) f.namedItem(name).value = item[name];
      form.scrollIntoView({block:'nearest'});
      f.title.focus();
    });
    new MutationObserver(() => {
      const list = root.querySelector('[data-hq-queue]');
      if (list && !list.dataset.ready) {
        list.dataset.ready = 'true';
        renderQueue(root);
      }
    }).observe(root, {childList:true, subtree:true});
  }
  window.WDHQWorkflow = Object.freeze({ section, bind });
})();
