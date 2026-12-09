function createHubDriveAutoSort() {
  const folders = {
    client: '1.고객별폴더',
    sales: '2.영업관리',
    claims: '3.보험금청구',
    resources: '6.보험자료',
    monthly: '7.월간영업자료'
  };
  const kind = {
    policy: '보험증권', terms: '보험약관', closed: '체결가입제안서',
    proposal: '가입제안서', analysis: '보장분석', consult: '상담기록', claims: '청구서류'
  };
  const folderType = 'application/vnd.google-apps.folder';
  const maxBytes = 20 * 1024 * 1024;
  const maxPages = 20;
  const base = 'https://www.googleapis.com/drive/v3/files';
  const upload = 'https://www.googleapis.com/upload/drive/v3/files';
  const fields = 'id,name,mimeType,size,parents,ownedByMe,shared,trashed,version,sha256Checksum,appProperties,isAppAuthorized,capabilities(canEdit)';
  const types = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  const validId = value => /^[-\w]{1,150}$/.test(String(value ?? ''));
  const clean = value => String(value ?? '').normalize('NFKC').replace(/[\/\\\x00-\x1f]/g, ' ').trim().slice(0, 90);
  const compact = text => text.normalize('NFKC').replace(/\s+/g, '');
  const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());

  function customerBirth(birth) {
    const digits = String(birth ?? '').replace(/[^\d]/g, '');
    return /^\d{8}$/.test(digits) ? digits : '';
  }

  function classify(text, customers) {
    const lines = text.normalize('NFKC').replace(/\r/g, '').split('\n').map(line => line.trim()).filter(Boolean);
    const heading = compact(lines.slice(0, 14).join('\n'));
    const textCompact = compact(lines.join('\n'));
    if (textCompact.length < 18) return { reason: '문서 글자를 읽기 어려워요.' };
    const nameFields = /(?:^|[\n|])\s*(?:피보험자|계약자|고객명|청구인|환자명|성명)\s*(?:성명|이름)?\s*[:：]?\s*([가-힣]{2,5})(?=\s|[()\d]|$)/gu;
    const birthFields = /(?:생년월일|주민등록번호)\s*[:：]?\s*(\d{4}[.\s/-]?\d{2}[.\s/-]?\d{2}|\d{6})(?!\d)/gu;
    const joined = lines.join('\n');
    const names = [...new Set([...joined.matchAll(nameFields)].map(match => match[1])
      .filter(name => !['성명', '이름', '피보험자', '계약자', '생년월일', '주민등록번호', '연락처', '해당없음'].includes(name)))];
    const births = [...new Set([...joined.matchAll(birthFields)].map(match => match[1].replace(/[^\d]/g, '')))];
    const category = /보험증권|가입증서/.test(heading) ? kind.policy
      : /보험약관|상품약관/.test(heading) ? kind.terms
      : /체결가입제안서|체결제안서/.test(heading) ? kind.closed
      : /가입제안서|보험가입제안/.test(heading) ? kind.proposal
      : /보장분석/.test(heading) ? kind.analysis
      : /상담기록|상담요약/.test(heading) ? kind.consult
      : /보험금청구서|진료비영수증|진료비세부내역서|진단서|수술확인서|처방전/.test(heading) ? kind.claims
      : '';
    const insurer = textCompact.match(/삼성화재|현대해상|DB손해보험|KB손해보험|메리츠화재|한화손해보험|흥국화재|롯데손해보험|삼성생명|한화생명|교보생명|신한라이프|라이나생명/)?.[0] ?? '';
    if (names.length || births.length) {
      if (!category) return { reason: '고객 문서의 종류를 확인해 주세요.' };
      if (names.length !== 1 || births.length !== 1) return { reason: '고객 이름·생년월일을 확인해 주세요.' };
      const candidates = customers.filter(customer => {
        const birth = customerBirth(customer.birth);
        return compact(String(customer.name ?? '')) === names[0] && birth &&
          (births[0].length === 8 ? births[0] === birth : births[0] === birth.slice(2));
      });
      if (candidates.length !== 1) return { reason: '등록 고객을 한 명으로 특정하지 못했어요.' };
      const customer = candidates[0];
      return { folder: 'client', category, customer, insurer };
    }
    const label = /월간영업자료|월별소식지|월간소식지|월간시책|월별시책/.test(heading) ? ['monthly', '월간영업자료']
      : /월간영업계획|영업실적집계|영업계획표/.test(heading) ? ['sales', '영업관리 자료']
      : /보험금청구서.*(?:빈양식|공란서식)|청구서류안내|청구서류체크리스트/.test(heading) ? ['claims', '청구 공용자료']
      : /인수기준|교육교안|상품안내서|상품요약서|업무매뉴얼/.test(heading) ? ['resources', '보험자료']
      : null;
    if (/\b\d{6}[\s-]*\d{7}\b|010[\s-]*\d{4}[\s-]*\d{4}/.test(joined)) {
      return { reason: '개인정보가 포함된 문서의 고객을 확인해 주세요.' };
    }
    if (!label) return { reason: '내용에서 고객 또는 공용 자료 종류를 확정하지 못했어요.' };
    const month = textCompact.match(/(20\d{2})년(1[0-2]|0?[1-9])월/)?.slice(1);
    if (label[0] === 'monthly' && !month) return { reason: '월간 자료의 적용 월을 확인해 주세요.' };
    return { folder: label[0], category: label[1], insurer, month: month ? month[0] + '-' + month[1].padStart(2, '0') : '' };
  }

  function nameFor(decision, extension, day) {
    const customer = decision.customer;
    const prefix = customer ? clean(customer.name) + customerBirth(customer.birth).slice(2, 4) : '';
    return [prefix, decision.category, decision.insurer, decision.month || day].map(clean).filter(Boolean).join('_') + '.' + extension;
  }

  function attachUi(node, run, intake, stop) {
    const section = document.createElement('section');
    section.setAttribute('aria-label', 'Drive 자동 정리');
    section.className = 'wd-drive-sort';
    section.style.cssText = 'margin:12px 0;padding:12px;border:1px solid #d9e4ea;border-radius:10px;background:#fff';
    const heading = document.createElement('strong');
    heading.className = 'wd-drive-sort-title';
    heading.textContent = 'Drive 자동 정리';
    const label = document.createElement('label');
    label.className = 'wd-drive-sort-picker';
    label.style.cssText = 'display:block;margin:8px 0 4px';
    const pickerText = document.createElement('span');
    pickerText.append('서류를 한 번에 넣기');
    label.append(pickerText);
    const input = document.createElement('input');
    input.type = 'file'; input.multiple = true;
    input.accept = '.pdf,.jpg,.jpeg,.png,.webp';
    input.style.cssText = 'display:block;width:100%;max-width:100%;margin:5px 0';
    label.append(input);
    const control = document.createElement('button');
    control.type = 'button'; control.className = 'btn-sm';
    control.classList.add('wd-drive-sort-toggle');
    control.textContent = '자동 정리 켜기';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = '파일을 넣으면 내용을 읽고 정리해요.';
    const review = document.createElement('details');
    review.className = 'wd-drive-sort-review';
    const summary = document.createElement('summary');
    const list = document.createElement('ul');
    summary.textContent = '확인 필요'; review.hidden = true;
    review.append(summary, list);
    input.onchange = async () => {
      const files = Array.from(input.files ?? []);
      input.value = ''; input.disabled = true;
      try { if (files.length) await intake(files); }
      finally { input.disabled = false; }
    };
    control.onclick = () => control.dataset.active === 'true' ? stop() : run();
    section.append(heading, label, control, status, review);
    node.append(section);
    return {
      active(value) {
        control.dataset.active = String(value);
        control.textContent = value ? '자동 정리 잠시 멈춤' : '자동 정리 켜기';
      },
      message(value) { status.textContent = value; },
      results({ sorted, review: pending, leftover }) {
        status.textContent = '오늘 자동 정리 ' + sorted + '건' + (leftover ? ' · 정리 대기 ' + leftover + '건' : '');
        review.hidden = !pending.length;
        summary.textContent = '확인 필요 ' + pending.length + '건';
        list.replaceChildren(...pending.map(({ name, reason }) => {
          const item = document.createElement('li');
          item.textContent = name + ' · ' + reason;
          return item;
        }));
      },
      remove() { section.remove(); }
    };
  }

  async function textOf(file, bytes, pdfEngine, ocr) {
    if (file.mimeType !== 'application/pdf') return ocr(new Blob([bytes], { type: file.mimeType }));
    const lib = await pdfEngine();
    const task = lib.getDocument({ data: bytes, isEvalSupported: false, useWorkerFetch: false, useWasm: false, enableXfa: false });
    task.onPassword = () => { void task.destroy().catch(() => {}); };
    try {
      const doc = await task.promise;
      if (doc.numPages > maxPages) throw Error('20쪽을 넘는 문서는 확인해 주세요.');
      const pages = [];
      for (let index = 1; index <= doc.numPages; index++) {
        const page = await doc.getPage(index);
        try {
          const content = await page.getTextContent();
          const plain = content.items.map(item => (item.str || '') + (item.hasEOL ? '\n' : ' ')).join('');
          if (compact(plain).length >= 18) { pages.push(plain); continue; }
          const original = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: 1750 / Math.max(original.width, original.height) });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
          pages.push(await ocr(canvas));
        } finally { page.cleanup(); }
      }
      return pages.join('\n');
    } finally { await task.destroy().catch(() => {}); }
  }

  function makeReaders() {
    let pdf, worker, starter, closed = false;
    const scripts = '/test-assets/wd-drive-ocr/';
    async function pdfEngine() {
      if (!pdf) pdf = (async () => {
        if (window.pdfjsLib) return window.pdfjsLib;
        const workbook = document.getElementById('wd-integrated-book')?.textContent;
        if (!workbook) throw Error('PDF 읽기 기능을 불러오지 못했어요.');
        const html = new TextDecoder().decode(Uint8Array.from(atob(workbook), c => c.charCodeAt(0)));
        for (const id of ['pdf-embedded-worker', 'pdf-embedded-main']) {
          const data = new RegExp('<script[^>]+id="' + id + '"[^>]*>([A-Za-z0-9+/=\\s]+)</' + 'script>').exec(html)?.[1];
          if (!data) throw Error('PDF 읽기 기능을 불러오지 못했어요.');
          const url = URL.createObjectURL(new Blob([Uint8Array.from(atob(data), c => c.charCodeAt(0))], { type: 'text/javascript' }));
          try { await import(url); }
          finally { URL.revokeObjectURL(url); }
        }
        if (!window.pdfjsLib) throw Error('PDF 읽기 기능을 불러오지 못했어요.');
        return window.pdfjsLib;
      })().catch(error => { pdf = null; throw error; });
      return pdf;
    }
    async function ocr(input) {
      if (!starter) starter = (async () => {
        if (!window.Tesseract) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = scripts + 'tesseract.min.js';
            script.onload = resolve; script.onerror = reject;
            document.head.append(script);
          });
        }
        const here = path => new URL(scripts + path, location.origin).href;
        worker = await window.Tesseract.createWorker('kor', 1, {
          workerPath: here('worker.min.js'),
          corePath: here('tesseract-core-lstm.wasm.js'),
          langPath: here('model'),
          workerBlobURL: true,
          cacheMethod: 'none'
        });
        if (closed) {
          await worker.terminate();
          throw Error('TEST Drive 연결이 끝났어요.');
        }
        return worker;
      })().catch(() => { starter = null; throw Error('스캔본 읽기 기능을 불러오지 못했어요.'); });
      const localWorker = await starter;
      const result = await localWorker.recognize(input);
      return result.data.text;
    }
    return { pdfEngine, ocr, close() { closed = true; if (worker) void worker.terminate().catch(() => {}); } };
  }

  function start(env) {
    const { request, check, uid, clientFolder, verifyClient, customers, materialFolder, indexMaterial, refresh, node } = env;
    const readers = env.readers ?? makeReaders();
    const failures = new Map();
    const preference = 'wdw-test-drive-auto-sort:' + uid;
    function remember(value) {
      try { localStorage.setItem(preference, value ? 'on' : 'off'); } catch {}
    }
    let enabled = false, closed = false, busy, timer, ui;
    const verify = () => { check(); if (closed) throw Error('TEST Drive 연결이 끝났어요.'); };
    const privateFile = (file, parent) => validId(file?.id) && file.parents?.length === 1 &&
      file.parents[0] === parent && file.ownedByMe === true && file.shared === false && file.trashed === false;
    const digest = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), n => n.toString(16).padStart(2, '0')).join('');
    const path = id => base + '/' + id + '?fields=' + fields;
    const literal = value => "'" + String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
    const property = (key, value) => 'appProperties has { key=' + literal(key) + ' and value=' + literal(value) + ' }';
    async function list(query) {
      const files = [];
      let next;
      do {
        verify();
        const params = new URLSearchParams({ q: 'trashed=false and ' + query, fields: 'nextPageToken,incompleteSearch,files(' + fields + ')', pageSize: '1000', spaces: 'drive' });
        if (next) params.set('pageToken', next);
        const result = await request(base + '?' + params);
        if (result.incompleteSearch || !Array.isArray(result.files)) throw Error('Drive 파일 목록을 확인해 주세요.');
        files.push(...result.files);
        next = result.nextPageToken;
      } while (next);
      verify();
      return files;
    }
    async function driveTree() {
      verify();
      await verifyClient();
      const client = await request(path(clientFolder));
      const root = client.parents?.[0];
      if (!validId(root) || !privateFile(client, root) || client.name !== folders.client || client.mimeType !== folderType) {
        throw Error('비공개 TEST 고객 폴더를 확인해 주세요.');
      }
      const top = await request(path(root));
      if (!privateFile(top, top.parents?.[0]) || top.mimeType !== folderType || top.name !== '설계사허브 TEST 보험Drive') {
        throw Error('비공개 TEST 보험Drive 루트를 확인해 주세요.');
      }
      const dirs = await list(literal(root) + ' in parents and mimeType=' + literal(folderType));
      const named = name => {
        const found = dirs.filter(dir => dir.name === name);
        if (found.length > 1 || (found.length && !privateFile(found[0], root))) return undefined;
        return found[0]?.id;
      };
      return { root, client: clientFolder, intake: named('임시자료함'), loose: named('미분류'),
        sales: named(folders.sales), claims: named(folders.claims), resources: named(folders.resources), monthly: named(folders.monthly) };
    }
    const incoming = (tree, file) => [tree.root, tree.intake, tree.loose].filter(Boolean).some(id => privateFile(file, id));
    const pending = file => file.appProperties?.wdAutoState === 'index' && file.appProperties?.uid === uid;
    const sorted = file => file.appProperties?.wdAutoState === 'done' && file.appProperties?.uid === uid;
    const priorArtifact = file => ['wdBook', 'wdSales', 'wdConsult', 'wdAttachment'].some(key => file.appProperties?.[key]);
    async function patch(file, body, parent) {
      const meta = await request(path(file.id), { raw: true });
      const fresh = await meta.json();
      if (fresh.version !== file.version || fresh.sha256Checksum !== file.sha256Checksum || !privateFile(fresh, file.parents[0])) {
        throw Error('읽는 동안 파일이 변경됐어요.');
      }
      verify();
      const params = new URLSearchParams({ fields });
      if (parent) { params.set('addParents', parent); params.set('removeParents', file.parents[0]); }
      const etag = meta.headers.get('etag');
      try {
        await request(base + '/' + file.id + '?' + params, {
          method: 'PATCH', contentType: 'application/json', body: JSON.stringify(body),
          uploadHeaders: etag ? { 'If-Match': etag } : {}
        });
      } catch { throw Error('현재 Drive 권한으로 파일을 이동하거나 기록을 갱신하지 못했어요.'); }
      const moved = await request(path(file.id));
      if (!privateFile(moved, parent || file.parents[0]) || moved.sha256Checksum !== file.sha256Checksum ||
          (body.name && moved.name !== body.name) ||
          !Object.entries(body.appProperties || {}).every(([key, value]) => moved.appProperties?.[key] === value)) {
        throw Error('Drive에서 변경한 파일을 다시 확인하지 못했어요.');
      }
      return moved;
    }
    async function finish(file) {
      const tags = file.appProperties;
      const candidates = customers().filter(c => String(c.id) === tags?.customerId);
      if (candidates.length !== 1 || !pending(file)) throw Error('저장된 파일의 고객 연결을 확인해 주세요.');
      const customer = candidates[0];
      const dest = await materialFolder(customer);
      if (!privateFile(file, dest) || !Object.values(kind).includes(tags.wdAutoCategory)) throw Error('파일이 해당 고객 폴더에 있는지 확인해 주세요.');
      await indexMaterial(customer, file, tags.wdAutoCategory, tags.wdAutoDay);
      refresh();
      return patch(file, { appProperties: { ...tags, wdAutoState: 'done' } });
    }
    async function process(file, tree) {
      if (pending(file)) return finish(file);
      const extension = types[file.mimeType];
      if (!extension || !incoming(tree, file) || priorArtifact(file) || file.appProperties?.uid && file.appProperties.uid !== uid) {
        throw Error('자동 정리할 수 있는 TEST 파일인지 확인해 주세요.');
      }
      if (!(Number(file.size) > 0 && Number(file.size) <= maxBytes)) throw Error('20MB 이하 파일을 확인해 주세요.');
      const response = await request(base + '/' + file.id + '?alt=media', { raw: true });
      const bytes = await response.arrayBuffer();
      if (!file.sha256Checksum || await digest(bytes) !== file.sha256Checksum) throw Error('Drive 원본과 읽은 파일이 일치하지 않아요.');
      const text = await textOf(file, bytes, readers.pdfEngine, readers.ocr);
      verify();
      if (!enabled) throw Error('자동 정리가 일시 정지됐어요.');
      const decision = classify(text, customers());
      if (decision.reason) throw Error(decision.reason);
      if (file.isAppAuthorized === false || file.capabilities?.canEdit === false) {
        throw Error(decision.category + '로 확인했지만 현재 권한으로 옮길 수 없어요.');
      }
      const dest = decision.customer ? await materialFolder(decision.customer) : tree[decision.folder];
      if (!validId(dest)) throw Error('지정된 보관 폴더를 확인해 주세요.');
      const currentTree = await driveTree();
      if (!incoming(currentTree, file) || (!decision.customer && currentTree[decision.folder] !== dest)) {
        throw Error('파일 또는 보관 폴더 위치가 변경됐어요.');
      }
      const latestDest = await request(path(dest));
      const destParent = decision.customer ? currentTree.client : currentTree.root;
      if (!privateFile(latestDest, destParent) || latestDest.mimeType !== folderType ||
          (decision.customer && (latestDest.appProperties?.customerId !== String(decision.customer.id) || latestDest.appProperties?.uid !== uid))) {
        throw Error('확인된 TEST 폴더와 목적지가 일치하지 않아요.');
      }
      const date = today();
      const suggested = nameFor(decision, extension, date);
      const siblings = await list(literal(dest) + ' in parents and mimeType!=' + literal(folderType));
      if (siblings.some(other => other.id !== file.id && other.sha256Checksum === file.sha256Checksum)) {
        throw Error('내용이 같은 원본이 보관 폴더에 있어요.');
      }
      const names = new Set(siblings.map(other => other.name));
      const stem = suggested.slice(0, -extension.length - 1);
      let name = suggested;
      for (let sequence = 2; names.has(name); sequence++) name = stem + '_' + sequence + '.' + extension;
      if (!enabled) throw Error('자동 정리가 일시 정지됐어요.');
      const tags = { ...file.appProperties, uid, wdAutoState: decision.customer ? 'index' : 'done', wdAutoDay: date };
      if (decision.customer) Object.assign(tags, { customerId: String(decision.customer.id), wdAttachment: '59', kind: 'materials', ext: extension, wdAutoCategory: decision.category });
      const moved = await patch(file, { name, appProperties: tags }, dest);
      return decision.customer ? finish(moved) : moved;
    }

    async function scan() {
      const tree = await driveTree();
      const places = [...new Set([tree.root, tree.intake, tree.loose].filter(Boolean))];
      const [arrivals, runs] = await Promise.all([
        list('(' + places.map(id => literal(id) + ' in parents').join(' or ') + ') and mimeType!=' + literal(folderType)),
        list(property('uid', uid) + ' and (' + property('wdAutoState', 'index') + ' or ' + property('wdAutoDay', today()) + ')')
      ]);
      const work = [...runs.filter(pending), ...arrivals.filter(file => incoming(tree, file) && types[file.mimeType] && !priorArtifact(file) && !sorted(file))];
      let total = runs.filter(file => sorted(file) && file.ownedByMe && file.shared === false && file.appProperties.wdAutoDay === today()).length;
      const leftovers = work.filter(file => {
        const failure = failures.get(file.id);
        return failure?.version !== file.version || (pending(file) && Date.now() >= failure.retryAt);
      });
      for (const file of leftovers.slice(0, 8)) {
        if (!enabled) break;
        try {
          await process(file, tree);
          failures.delete(file.id);
          total++;
        } catch (error) {
          if (!enabled || closed) break;
          failures.set(file.id, { version: file.version, name: file.name, reason: String(error.message || '파일을 확인해 주세요.').slice(0, 170), retryAt: Date.now() + 90000 });
        }
      }
      const ids = new Set(work.map(file => file.id));
      for (const id of failures.keys()) if (!ids.has(id)) failures.delete(id);
      return { sorted: total, review: [...failures.values()], leftover: Math.max(0, leftovers.length - 8) };
    }
    async function locked(callback) {
      if (env.lock) return env.lock(callback);
      return navigator.locks ? navigator.locks.request('wd59-auto-sort:' + uid, callback) : callback();
    }
    function tick() {
      if (!enabled || closed || busy) return busy;
      busy = locked(scan).then(result => { if (!closed) ui.results(result); })
        .catch(error => { if (!closed) ui.message(error.message); }).finally(() => { busy = null; });
      return busy;
    }
    function enable() {
      if (closed || enabled) return;
      enabled = true;
      remember(true);
      failures.clear();
      ui.active(true);
      void tick();
      timer = setInterval(tick, 45000);
    }
    function pause(rememberChoice = true) {
      enabled = false;
      clearInterval(timer);
      if (rememberChoice) remember(false);
      ui.active(false);
    }
    async function intake(files) {
      try {
        if (busy) await busy;
        await locked(async () => {
          const tree = await driveTree(), parent = tree.intake || tree.root;
          const names = [];
          for (const file of files) {
            if (!types[file.type] || !file.size || file.size > maxBytes) { names.push(file.name); continue; }
            verify();
            const hash = await digest(await file.arrayBuffer());
            const prior = await list(property('wdAutoHash', hash) + ' and ' + property('uid', uid));
            if (prior.some(item => item.sha256Checksum === hash && item.ownedByMe && item.shared === false)) continue;
            const boundary = 'wd' + crypto.randomUUID().replaceAll('-', '');
            const metadata = { name: clean(file.name), mimeType: file.type, parents: [parent], appProperties: { uid, wdAutoHash: hash } };
            const body = new Blob(['--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',
              JSON.stringify(metadata), '\r\n--' + boundary + '\r\nContent-Type: ' + file.type + '\r\n\r\n', file, '\r\n--' + boundary + '--\r\n']);
            const created = await request(upload + '?uploadType=multipart&fields=id', { method: 'POST', contentType: 'multipart/related; boundary=' + boundary, body });
            if (!validId(created.id)) throw Error('업로드한 파일을 다시 확인하지 못했어요.');
            const verified = await request(path(created.id));
            if (!privateFile(verified, parent) || verified.sha256Checksum !== hash || verified.appProperties?.uid !== uid) {
              throw Error('임시자료함에서 업로드한 파일을 다시 확인하지 못했어요.');
            }
          }
          if (names.length) ui.message('형식이나 크기를 확인해 주세요 · ' + names.join(', '));
        });
        if (!enabled) enable();
        else void tick();
      } catch (error) { if (!closed) ui.message(error.message); }
    }
    ui = (env.ui ?? attachUi)(node, enable, intake, pause);
    try { if (localStorage.getItem(preference) === 'on') enable(); } catch {}
    return { enable, pause, intake, tick, close() { closed = true; pause(false); readers.close(); ui.remove(); } };
  }
  return { start, classify, nameFor, textOf };
}
