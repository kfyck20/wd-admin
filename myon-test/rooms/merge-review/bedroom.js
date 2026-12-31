/* TEST 25 침실 라디오. 운영 기록과 연결 없이 기기에서 시험 재생한다. */
(() => {
  'use strict';

  const tabs = {
    music: { label: '함께 듣는 음악', empty: '짧은 피아노로 시작하거나 함께 듣고 싶은 음원을 담아보세요.' },
    bible: { label: '듣는 성경', empty: '듣고 싶은 말씀을 읽어주거나, 담아둔 성경 음원을 재생해요.' },
    sermon: { label: '다시 듣는 설교', empty: '다시 듣고 싶은 설교를 음원이나 YouTube 링크로 담아보세요.' }
  };
  const root = document.getElementById('bedroom-content');
  const player = document.createElement('audio');
  player.controls = true;
  player.preload = 'none';
  player.loop = true;
  // 저작권 걱정이 없도록 소리는 이 기기에서 그때그때 만든다.
  const made = {};
  function wav(seconds, fill) {
    if (made[fill.name]) return made[fill.name];
    const rate = 11025, frames = seconds * rate, x = new Float32Array(frames);
    fill(x, rate, frames);
    let peak = 0; for (const v of x) peak = Math.max(peak, Math.abs(v));
    const view = new DataView(new ArrayBuffer(44 + 2 * frames));
    const tag = (at, t) => { for (let i = 0; i < 4; i++) view.setUint8(at + i, t.charCodeAt(i)); };
    tag(0, 'RIFF'); view.setUint32(4, 36 + frames * 2, true); tag(8, 'WAVE'); tag(12, 'fmt ');
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    tag(36, 'data'); view.setUint32(40, frames * 2, true);
    for (let i = 0; i < frames; i++) view.setInt16(44 + i * 2, Math.round(x[i] / peak * 15000), true);
    return made[fill.name] = URL.createObjectURL(new Blob([view.buffer], { type: 'audio/wav' }));
  }
  function lullaby(x, rate, frames) { // 천천히 흐르는 자장가, 끝이 처음으로 이어진다
    const bars = [[48, 64, 67, 72], [45, 60, 64, 69], [41, 57, 60, 65], [43, 59, 62, 67], [48, 67, 64, 60], [45, 64, 60, 57], [41, 60, 65, 69], [43, 62, 59, 55]];
    bars.forEach((bar, b) => bar.forEach((midi, k) => {
      const start = Math.round((b * 4 + k * .95) * rate), omega = 2 * Math.PI * 440 * 2 ** ((midi - 69) / 12) / rate;
      for (let i = 0; i < rate * 3.6; i++) {
        const t = i / rate, env = Math.min(1, t / .015) * Math.exp(-1.25 * t) * Math.min(1, (3.6 - t) / .3);
        x[(start + i) % frames] += env * (k ? 1 : .8) * (Math.sin(omega * i) + .22 * Math.exp(-2 * t) * Math.sin(2 * omega * i));
      }
    }));
  }
  function noise(x, frames, keep, shape) { // 처음과 끝이 이어지도록 두 번 돌려 거른다
    const n = Float32Array.from({ length: frames }, () => Math.random() * 2 - 1);
    let low = 0; for (let k = 0; k < 2 * frames; k++) { const i = k % frames; low = low * keep + n[i] * (1 - keep); if (k >= frames) x[i] = low * shape(i); }
  }
  function sea(x, rate, frames) { noise(x, frames, .93, i => { const t = i / frames * 2 * Math.PI; return .25 + (.5 + .5 * Math.sin(2 * t)) ** 2 + .35 * (.5 + .5 * Math.sin(3 * t + 1)); }); }
  function rain(x, rate, frames) {
    noise(x, frames, .55, () => .32);
    for (let d = 0; d < 150; d++) { const at = Math.floor(Math.random() * frames), f = 900 + Math.random() * 1500, a = .1 + Math.random() * .2; for (let i = 0; i < 500; i++) x[(at + i) % frames] += a * Math.exp(-i / 90) * Math.sin(2 * Math.PI * f * i / rate); }
  }
  const channels = [
    { id: 'lullaby', title: '자장가 피아노', make: () => wav(32, lullaby) },
    { id: 'sea', title: '파도 소리', make: () => wav(20, sea) },
    { id: 'rain', title: '빗소리', make: () => wav(12, rain) }];
  const sample = { id: 'piano', tab: 'music', title: '침실 피아노 · 짧은 연주' };

  let active = '';
  let rows = [];
  let db;
  let trackUrl = '';
  let samplePianoUrl = '';
  let speech;
  let sleepTimeout;
  let sleepDeadline = 0;
  let status;
  let timerSelect;

  function pianoSample(){
   if(samplePianoUrl)return samplePianoUrl;
   const rate=11025;
   // An original five-note phrase, synthesized on this device when the sample is selected.
   const notes=[[0,60],[.54,64],[1.08,67],[1.72,69],[2.42,65]];
   const frames=Math.ceil(4.6*rate),samples=new Float32Array(frames);
   for(const [at,midi] of notes){
    const offset=Math.round(at*rate),omega=2*Math.PI*440*2**((midi-69)/12);
    for(let i=0;i<rate*2.1&&offset+i<frames;i++){
     const t=i/rate,attack=Math.min(1,t/.012),tail=Math.min(1,(2.1-t)/.14);
     samples[offset+i]+=attack*tail*Math.exp(-2.55*t)*(.56*Math.sin(omega*t)+.2*Math.exp(-2*t)*Math.sin(2*omega*t)+.065*Math.exp(-4*t)*Math.sin(3*omega*t));
    }
   }
   const data=new ArrayBuffer(44+2*frames),view=new DataView(data);
   function tag(at,s){for(let i=0;i<s.length;i++)view.setUint8(at+i,s.charCodeAt(i))}
   tag(0,'RIFF');view.setUint32(4,36+frames*2,true);tag(8,'WAVE');tag(12,'fmt ');
   view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
   view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
   tag(36,'data');view.setUint32(40,frames*2,true);
   for(let i=0;i<frames;i++)view.setInt16(44+i*2,Math.round(24500*Math.max(-1,Math.min(1,samples[i]))),true);
   samplePianoUrl=URL.createObjectURL(new Blob([data],{type:'audio/wav'}));return samplePianoUrl;
  }

  function element(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (value != null) node.setAttribute(name, value);
    }
    node.append(...children);
    return node;
  }

  function button(label, fn) {
    const node = element('button', { type: 'button' }, label);
    node.onclick = fn;
    return node;
  }

  function say(message) {
    if (status?.isConnected) status.textContent = message;
  }

  function openStore() {
    if(db==null) db = new Promise((resolve, reject) => {
      const req = window.MYON30DB.open('myon-test25-couple-bedroom-v1', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('listening', { keyPath: 'id' });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return db;
  }

  async function transact(mode, operation) {
    const database = await openStore();
    return new Promise((resolve, reject) => {
      const tx = database.transaction('listening', mode);
      const request = operation(tx.objectStore('listening'));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  }

  function stopSpeech() {
    if (!speech) return;
    speech = null;
    window.speechSynthesis.cancel();
  }

  function clearTimer() {
    clearTimeout(sleepTimeout);
    sleepDeadline = 0;
    if (timerSelect) timerSelect.value = '0';
  }

  function checkTimer() {
    if (!sleepDeadline || Date.now() < sleepDeadline) return;
    clearTimer();
    player.pause();
    stopSpeech();
    say('예약한 시간이 되어 재생을 멈췄어요.');
  }

  function clearTrack() {
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (trackUrl) URL.revokeObjectURL(trackUrl);
    trackUrl = '';
  }

  function leave() {
    if (!active) return;
    active = '';
    root.querySelector('dialog')?.close();
    clearTrack();
    stopSpeech();
    clearTimer();
    if (samplePianoUrl) URL.revokeObjectURL(samplePianoUrl);
    samplePianoUrl = '';
  }

  function selectTrack(track) {
    clearTrack();
    stopSpeech();
    if (track.audio) trackUrl = URL.createObjectURL(track.audio);
    player.src = track.audio ? trackUrl : track.make ? track.make() : pianoSample();
    player.setAttribute('aria-label', track.title);
  }

  function timer() {
    timerSelect = element('select', { id: 'bedroom-sleep' },
      ...[0, 15, 30, 60].map(minutes =>
        element('option', { value: minutes }, minutes ? minutes + '분 뒤' : '직접 끄기')));
    timerSelect.onchange = () => {
      const minutes = Number(timerSelect.value);
      clearTimer();
      timerSelect.value = String(minutes);
      if (minutes) {
        sleepDeadline = Date.now() + minutes * 60_000;
        sleepTimeout = setTimeout(checkTimer, minutes * 60_000);
      }
      say(minutes ? minutes + '분 뒤 음원과 말씀 읽기를 멈춰요.' : '종료 예약을 해제했어요.');
    };
    return element('label', { class: 'bedroom-timer' }, '재생 종료', timerSelect);
  }

  function readVerse(input) {
    const text = input.value.trim();
    if (!text) {
      say('들을 말씀을 먼저 적어 주세요.');
      input.focus();
      return;
    }
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      say('이 기기는 음성 읽기를 지원하지 않아요. 성경 음원을 담아 들을 수 있어요.');
      return;
    }
    stopSpeech();
    player.pause();
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = 'ko-KR';
    voice.rate = 0.88;
    speech = voice;
    voice.onstart = () => { if (speech === voice) say('말씀을 읽고 있어요.'); };
    voice.onend = () => { if (speech === voice) { speech = null; say('말씀 읽기를 마쳤어요.'); } };
    voice.onerror = () => {
      if (speech !== voice) return;
      speech = null;
      say('기기의 한국어 음성을 확인해 주세요. 성경 음원으로도 들을 수 있어요.');
    };
    window.speechSynthesis.speak(voice);
  }

  function versePanel() {
    const input = element('textarea', { rows: '3', maxlength: '3000', placeholder: '듣고 싶은 말씀을 붙여 넣으세요.' });
    input.value = rows.find(row => row.id === 'verse')?.text ?? '';
    const saveVerse = button('이 말씀 보관', async () => {
      const text = input.value.trim();
      if (!text) {
        say('보관할 말씀을 먼저 적어 주세요.');
        return;
      }
      saveVerse.disabled = true;
      try {
        const record = { id: 'verse', text };
        await transact('readwrite', store => store.put(record));
        rows = [...rows.filter(row => row.id !== 'verse'), record];
        say('이 기기에 말씀을 보관했어요.');
      } catch {
        say('말씀을 보관하지 못했어요. 다시 시도해 주세요.');
      } finally {
        saveVerse.disabled = false;
      }
    });
    return element('section', { class: 'bedroom-panel' },
      element('label', {}, '내가 들을 말씀', input),
      element('div', { class: 'bedroom-actions' },
        button('말씀 읽어주기', () => readVerse(input)),
        button('읽기 멈춤', () => { stopSpeech(); say('말씀 읽기를 멈췄어요.'); }),
        saveVerse));
  }

  function youtubeAddress(value) {
    const url = new URL(value);
    const allowed = ['youtu.be', 'youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com'];
    if (url.protocol !== 'https:' || url.username || url.password || url.port || !allowed.includes(url.hostname)) {
      throw Error('YouTube에서 복사한 HTTPS 링크를 붙여 주세요.');
    }
    return url.href;
  }

  function editLibrary(tab, mode, drawLibrary) {
    const isAudio = mode === 'audio';
    const caption = isAudio ? '음원 파일 담기' : 'YouTube 링크 담기';
    const dialog = element('dialog', { class: 'bedroom-dialog', 'aria-label': caption });
    const title = element('input', { required: '', maxlength: '100', type: 'text' });
    const source = isAudio ? element('input', { required: '', type: 'file', accept: 'audio/*' })
      : element('input', { required: '', type: 'url', placeholder: 'https://youtu.be/…' });
    const agreement = element('input', { type: 'checkbox', required: '' });
    const error = element('p', { role: 'alert', class: 'bedroom-error' });
    const submit = element('button', { type: 'submit' }, '라디오에 저장');
    const form = element('form', {},
      element('label', {}, '제목', title),
      element('label', {}, isAudio ? '음원 파일 (15MB 이하)' : 'YouTube 링크', source),
      element('label', { class: 'bedroom-check' }, agreement, '함께 들어도 되는 시험 자료입니다.'),
      error,
      element('div', { class: 'bedroom-actions' }, button('취소', () => dialog.close()), submit));
    dialog.append(element('h3', {}, caption), form);
    dialog.onclose = () => dialog.remove();

    form.onsubmit = async event => {
      event.preventDefault();
      submit.disabled = true;
      error.textContent = '';
      try {
        const record = { id: crypto.randomUUID(), tab, title: title.value.trim() };
        if (!record.title || !agreement.checked) throw Error('제목과 시험 자료 확인을 입력해 주세요.');
        if (isAudio) {
          const file = source.files[0];
          if (!file?.type.startsWith('audio/') || file.size > 15 * 1024 * 1024) {
            throw Error('15MB 이하 음원 파일을 선택해 주세요.');
          }
          record.audio = file;
        } else {
          try {
            record.url = youtubeAddress(source.value.trim());
          } catch {
            throw Error('YouTube에서 복사한 HTTPS 링크를 붙여 주세요.');
          }
        }
        await transact('readwrite', store => store.put(record));
        rows = [...rows, record];
        dialog.close();
        if (active === tab) {
          drawLibrary(record.audio ? record.id : undefined);
          say('이 기기 라디오에 담았어요.');
        }
      } catch (problem) {
        error.textContent = problem.message || '저장하지 못했어요. 다시 시도해 주세요.';
        submit.disabled = false;
      }
    };
    root.append(dialog);
    dialog.showModal();
  }

  function libraryPanel(tab) {
    const list = element('div', { class: 'bedroom-library' });
    let selected;
    function drawLibrary(preferred = selected) {
      const tracks = rows.filter(row => row.tab === tab && row.audio);
      if (tab === 'music') tracks.unshift(sample);
      const track = tracks.find(row => row.id === preferred) ?? tracks[0];
      list.replaceChildren();
      if (track) {
        if (track.id !== selected) selectTrack(track);
        selected = track.id;
        const picker = element('select', {},
          ...tracks.map(row => element('option', { value: row.id }, row.title)));
        picker.value = track.id;
        picker.onchange = () => {
          selected = picker.value;
          selectTrack(tracks.find(row => row.id === selected));
        };
        list.append(element('label', {}, '들을 음원', picker), player);
      } else {
        selected = undefined;
        list.append(element('p', { class: 'bedroom-note' }, '담아둔 음원이 없어요.'));
      }
      const videos = rows.filter(row => row.tab === tab && row.url);
      if (videos.length) {
        const links = element('ul', { class: 'bedroom-links' });
        for (const video of videos) {
          links.append(element('li', {}, element('a', {
            href: video.url, target: '_blank', rel: 'noopener noreferrer'
          }, video.title + ' · YouTube')));
        }
        list.append(links, element('p', { class: 'bedroom-note' }, 'YouTube 재생은 열린 창에서 직접 멈출 수 있어요.'));
      }
    }
    drawLibrary();
    return element('section', { class: 'bedroom-panel', 'aria-label': '침실 라디오 음원' }, list, timer(),
      element('div', { class: 'bedroom-actions' },
        button('음원 파일 담기', () => editLibrary(tab, 'audio', drawLibrary)),
        button('YouTube 링크 담기', () => editLibrary(tab, 'video', drawLibrary))));
  }

  function render(route) {
    leave();
    const chosen = route.split('/')[1];
    const tab = Object.hasOwn(tabs, chosen) ? chosen : 'music';
    active = tab;
    const nav = element('nav', { class: 'bedroom-tabs', 'aria-label': '침실 라디오' });
    for (const [id, info] of Object.entries(tabs)) {
      nav.append(element('a', { href: '#bed/' + id, 'aria-current': tab === id ? 'page' : null }, info.label));
    }
    status = element('p', { role: 'status', class: 'bedroom-status' });
    const content = element('div');
    root.replaceChildren(element('h3', {}, '침실 라디오'), nav,
      element('p', { class: 'bedroom-note' }, tabs[tab].empty), content, status);
    transact('readonly', store => store.getAll()).then(records => {
      if (!content.isConnected || active !== tab) return;
      rows = records;
      if (tab === 'bible') content.append(versePanel());
      content.append(libraryPanel(tab));
    }).catch(() => {
      if (!content.isConnected || active !== tab) return;
      rows = [];
      if (tab === 'bible') content.append(versePanel());
      content.append(libraryPanel(tab));
      say('이 기기의 시험 저장소를 열지 못했어요.');
    });
  }

  player.addEventListener('play', stopSpeech);
  player.addEventListener('timeupdate', checkTimer);
  player.addEventListener('error', () => {
    if (player.getAttribute('src')) say('이 브라우저에서 이 음원을 재생할 수 없어요.');
  });
  document.addEventListener('visibilitychange', checkTimer);
  window.addEventListener('pagehide', leave);
  window.addEventListener('pageshow', event => {
    if (event.persisted && /^#bed(?:\/|$)/.test(location.hash)) render(location.hash.slice(1));
  });
  // 침실 그림에서 바로 쓰는 라디오. 담아둔 음악도 함께 나온다.
  const allTracks = () => [...channels, ...rows.filter(row => row.audio)];
  let tuned = '';
  const mine = () => rows.filter(row => row.audio);
  // 우리 음악은 한 곡이 끝나면 다음 곡으로 이어진다
  player.addEventListener('ended', () => {
    const list = mine(), at = list.findIndex(row => row.id === tuned);
    if (at < 0 || active !== 'music') return;
    radio.play(list[(at + 1) % list.length].id).then(() => radio.changed?.()).catch(() => {});
  });
  const radio = {
    list: () => allTracks().map(({ id, title, audio }) => ({ id, title, mine: !!audio })),
    changed: null,
    // 고른 음악 파일을 이 기기에만 담는다. 밖으로 보내지 않는다.
    async add(files) {
      let ok = 0, first = '', why = '';
      for (const file of files) {
        if (!file.type.startsWith('audio/') && !/\.(mp3|m4a|aac|wav|flac|ogg)$/i.test(file.name)) { why = '음악 파일이 아닌 것은 뺐어요.'; continue; }
        if (file.size > 60 * 1024 * 1024) { why = '60MB가 넘는 곡은 담지 못했어요.'; continue; }
        const record = { id: crypto.randomUUID(), tab: 'music', title: file.name.replace(/\.[^.]+$/, '').slice(0, 100) || '우리 음악', audio: file };
        try { await transact('readwrite', store => store.put(record)); rows = [...rows, record]; ok++; first ||= record.id; }
        catch { why = '이 기기에 남은 자리가 모자라요.'; break; }
      }
      if (ok) navigator.storage?.persist?.().catch(() => {});
      return { ok, first, why };
    },
    async remove(id) {
      if (tuned === id) { player.pause(); clearTrack(); tuned = ''; }
      await transact('readwrite', store => store.delete(id));
      rows = rows.filter(row => row.id !== id);
    },
    now: () => !player.paused && tuned || '',
    async play(id) {
      const track = allTracks().find(row => row.id === id) ?? channels[0];
      selectTrack(track); tuned = track.id;
      player.loop = !track.audio || mine().length < 2;
      await player.play();
      return track.title;
    },
    stop() { player.pause(); stopSpeech(); clearTimer(); },
    off(minutes) {
      clearTimer();
      if (!minutes) return;
      sleepDeadline = Date.now() + minutes * 60_000;
      sleepTimeout = setTimeout(checkTimer, minutes * 60_000);
      if (timerSelect && [15, 30, 60].includes(minutes)) timerSelect.value = String(minutes);
    },
    left: () => sleepDeadline ? Math.max(1, Math.ceil((sleepDeadline - Date.now()) / 60_000)) : 0,
    verse: () => rows.find(row => row.id === 'verse')?.text ?? '',
    read(text) {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
      readVerse({ value: text });
      return true;
    }
  };
  window.MyonBedroom = { render, leave, radio };
})();
