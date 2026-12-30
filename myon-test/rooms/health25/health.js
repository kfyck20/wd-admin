'use strict';

const $ = id => document.getElementById(id);
const key = 'myon-test25-example-health-v1';
const groups = ['movement', 'clinic', 'supplies'];
const empty = () => Object.fromEntries(groups.map(group => [group, []]));
const iso = date => date.toISOString().slice(0, 10);
const shift = (date, days) => new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000);
const koreanDate = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Seoul'});
const today = koreanDate.format(new Date());
const start = iso(shift(today, -((shift(today, 0).getUTCDay() + 6) % 7)));
const end = iso(shift(start, 6));
const displayDate = date => date ? date.slice(5).replace('-', '/') : '';
let state = empty();
let storageReadable = true;
try {
  const saved = window.MYON30Storage.getItem(key);
  if (saved) {
    const records = JSON.parse(saved);
    if (!records || !groups.every(group => Array.isArray(records[group]))) throw new Error();
    state = records;
  }
} catch {
  storageReadable = false;
  $('movement-status').textContent = '이전에 저장한 기록을 읽지 못했어요. 기존 기록을 보호하기 위해 저장을 멈췄어요.';
}

function save(group, rows, message) {
  const next = {...state, [group]: rows};
  try {
    if (!storageReadable) throw new Error();
    window.MYON30Storage.setItem(key, JSON.stringify(next));
  } catch {
    $(group + '-status').textContent = '기록을 저장하지 못했어요. 브라우저에서 저장을 허용하는지 확인해 주세요.';
    return false;
  }
  state = next;
  $(group + '-status').textContent = message;
  render();
  return true;
}

function item(tag, label, className = '') {
  const element = document.createElement(tag);
  element.textContent = label;
  element.className = className;
  return element;
}

function link(label, url) {
  const anchor = item('a', label, 'action');
  anchor.href = url;
  return anchor;
}

function row(group, record) {
  const li = document.createElement('li');
  const details = document.createElement('div');
  let title;
  let summary;
  if (group === 'movement') {
    title = record.activity;
    summary = [record.date, record.time, record.done ? '완료' : '예정'];
  } else if (group === 'clinic') {
    title = record.place;
    summary = [record.person, record.date, record.time, record.ride];
  } else {
    title = record.product;
    summary = [record.person, record.quantity && '남은 양 ' + record.quantity,
      record.date && '다시 살 날짜 ' + record.date, record.store];
  }
  details.append(item('strong', title), item('small', summary.filter(Boolean).join(' · ')));
  const actions = item('div', '', 'actions');
  if (group === 'clinic') {
    const phone = String(record.phone || '').replace(/[^+0-9]/g, '');
    const copy = (label, value) => {
      const button = item('button', label);
      button.type = 'button';
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(value);
          document.getElementById('clinic-status').textContent = 'TEST: 복사했어요. 실제 전화나 외부 지도는 열지 않았어요.';
        } catch (e) {
          document.getElementById('clinic-status').textContent = '복사를 못 했어요. 아래 내용을 길게 눌러 복사하세요: ' + value;
        }
      };
      return button;
    };
    if (phone) actions.append(copy('전화번호 복사', phone));
    actions.append(copy('길찾기 주소 복사', record.place));
  }
  if (group === 'movement' && !record.done && record.date <= today) {
    const done = item('button', '다녀왔어요', 'primary');
    done.onclick = () => save(group, state[group].map(entry => entry.id === record.id ? {...entry, done: true} : entry), '완료로 저장했어요.');
    actions.append(done);
  }
  const remove = item('button', '삭제');
  remove.setAttribute('aria-label', title + ' 삭제');
  remove.onclick = () => {
    if (window.confirm(title + ' 기록을 삭제할까요?')) {
      save(group, state[group].filter(entry => entry.id !== record.id), '기록을 삭제했어요.');
    }
  };
  actions.append(remove);
  li.append(details, actions);
  return li;
}

function render() {
  const completed = state.movement.filter(record => record.done && record.date >= start && record.date <= end).length;
  $('count').textContent = completed + ' / 3회';
  $('progress').value = Math.min(completed, 3);
  $('quick-movement').textContent = completed + ' / 3회' + (completed >= 3 ? ' · 목표 달성' : '');
  $('week').textContent = displayDate(start) + ' ~ ' + displayDate(end) + ' · 주 3회 목표';
  const saturday = iso(shift(start, 5));
  $('saturday').textContent = '매주 토요일 · ' + displayDate(today > saturday ? iso(shift(saturday, 7)) : saturday);
  const nextPilates = state.movement.filter(record => record.activity === '필라테스' && !record.done && record.date >= today)
    .sort(compareDate)[0];
  $('pilates-next').textContent = nextPilates
    ? '다음 수업 ' + [displayDate(nextPilates.date), nextPilates.time].filter(Boolean).join(' ')
    : '일정 추가로 수업 날짜와 시간을 적어 두세요.';
  const nextClinic = state.clinic.filter(record => record.date >= today).sort(compareDate)[0];
  $('quick-clinic').textContent = nextClinic ? displayDate(nextClinic.date) + ' · ' + nextClinic.place : '등록된 예정 없음';
  const due = state.supplies.filter(record => record.date && record.date <= today).length;
  $('quick-supplies').textContent = due ? due + '개 확인하기' : '오늘까지 예정된 제품 없음';
  for (const group of groups) {
    const rows = [...state[group]].sort(compareDate);
    $(group + '-list').replaceChildren(...(rows.length
      ? rows.map(record => row(group, record))
      : [item('li', '등록된 기록이 없어요.', 'empty')]));
  }
}

function compareDate(a, b) {
  return (a.date || '9999').localeCompare(b.date || '9999') || (a.time || '').localeCompare(b.time || '');
}

for (const group of groups) {
  const form = $(group + '-form');
  if (group === 'movement') form.elements.date.value = today;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const record = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));
    record.id = crypto.randomUUID();
    if (group === 'movement') {
      if (![...form.elements.activity.options].some(opt=>opt.value===record.activity)) {
        $('movement-status').textContent = '운동 종류를 선택해 주세요.';
        return;
      }
      record.done = event.submitter?.value !== 'plan';
      if (record.done && record.date > today) {
        $('movement-status').textContent = '아직 오지 않은 날은 일정으로 추가해 주세요.';
        return;
      }
      const match = state.movement.find(entry => entry.activity === record.activity && entry.date === record.date && entry.time === record.time);
      if (match) {
        if (record.done && !match.done) {
          save(group, state[group].map(entry => entry.id === match.id ? {...entry, done: true} : entry), '완료로 저장했어요.');
        } else $('movement-status').textContent = '같은 운동과 시간이 이미 등록돼 있어요.';
        return;
      }
    }
    if (save(group, [...state[group], record], group === 'movement'
      ? (record.done ? '운동 완료를 저장했어요.' : '운동 일정을 저장했어요.')
      : '저장했어요.')) {
      form.reset();
      if (group === 'movement') form.elements.date.value = today;
    }
  });
}

render();
