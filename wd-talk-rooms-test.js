/* Room list and private conversation transport for the Work Center TEST. */
const workTalkRooms = (() => {
  // The live Myon companion embeds this page for its UI. Only its verified
  // parent handshake opts direct conversations into Work Center's live RPCs.
  // Existing manager, session and directory checks still run in mountOniTalk.
  const myonQuery = new URLSearchParams(location.search);
  const myonOni = location.origin === 'https://admin.wdwave.kr' &&
    location.pathname === '/wd-work-center-test.html' &&
    myonQuery.get('view') === 'myon-oni' && parent !== window;
  const directActions = new Set(['directory','open','history','read','send','peer_email','delete_backed_up']);
  let liveParent = false;
  if (myonOni) {
    const expected = myonQuery.get('mode') === 'thread' ? 'open' : 'poll';
    window.addEventListener('message', event => {
      if (event.source === parent && event.origin === 'https://myon.wdwave.kr' &&
          event.data?.type === 'myon-oni-talk' && event.data.kind === expected) {
        liveParent = true;
      }
    });
    window.addEventListener('pagehide', () => { liveParent = false; });
  }
  function rpcName(action) {
    if (myonOni && directActions.has(action)) {
      if (!liveParent) throw new Error('마이온에서 직원 대화를 다시 열어 주세요.');
      return 'wd_work_talk_' + action;
    }
    return 'wd_work_talk_test_' + action;
  }
  async function api(token, action, args = {}) {
    const result = await fetch(adminAuthBase + '/rest/v1/rpc/' + rpcName(action), {
      method: 'POST', headers: {apikey: adminAuthPublic, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'},
      body: JSON.stringify(args), cache: 'no-store', signal: AbortSignal.timeout(15000)
    });
    if (!result.ok) {
      const error = new Error(result.status === 401 || result.status === 403 ?
        '이 대화방의 이용 권한을 확인해 주세요.' : '대화방에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.');
      error.status = result.status;
      throw error;
    }
    const text = await result.text();
    return text ? JSON.parse(text) : null;
  }

  function roomList(state) {
    const panel = document.createElement('aside');
    panel.id = 'workspaceTalk';
    panel.className = 'wd109-talk-dock wd-talk-surface wd-room-list';
    panel.setAttribute('aria-labelledby', 'workspaceTalkTitle');
    panel.innerHTML = `<header class="talk-heading"><h2 id="workspaceTalkTitle">직원 TALK</h2><div class="talk-tools">
      <button type="button" class="talk-new" id="workspaceTalkNew">✎ 새 대화</button>
      <button type="button" class="talk-icon talk-close" id="closeWorkspaceTalk" aria-label="WD TALK 닫기" title="닫기">×</button>
      </div></header><div class="wd-room-section"><h3 id="workspaceTalkRoomHeading">대화</h3></div>
      <p id="workspaceRoomNotice" class="talk-info" role="status"></p><div id="workspaceTalkRoomList" aria-labelledby="workspaceTalkRoomHeading"></div>`;
    document.body.append(panel);
    const list = $('workspaceTalkRoomList'), notice = $('workspaceRoomNotice');
    let busy = false, signature = null, choosing = false;
    let groups = [], groupError = '';
    const selected = new Set();
    const groupForm = document.createElement('form');
    groupForm.className = 'talk-composer';
    groupForm.hidden = true;
    groupForm.innerHTML = '<input name="title" aria-label="단톡 이름" placeholder="단톡 이름" maxlength="60" required><button type="submit">단톡 시작</button>';
    list.after(groupForm);
    groupForm.onsubmit = async event => {
      event.preventDefault();
      if (busy || !current() || selected.size < 2) return;
      busy = true;
      try {
        const {token,uid} = await workspaceTalkIdentity();
        if (!current() || uid !== state.uid) return;
        const name = groupForm.elements.title.value.trim();
        if (!name) return;
        const id = await api(token,'group_create',{p_title:name,p_members:[...selected]});
        if (current()) showGroup({group_id:id,title:name});
      } catch (error) { if (current()) notice.textContent = error.message; }
      finally { busy = false; }
    };
    async function refreshGroups() {
      try {
        const {token,uid} = await workspaceTalkIdentity();
        if (!current() || uid !== state.uid) return;
        const result = await api(token,'group_list');
        if (!current()) return;
        groups = Array.isArray(result) ? result : [];
        groupError = '';
      } catch {
        groupError = '단톡 목록을 불러오지 못했어요.';
      }
      paint();
    }
    function showGroup(group) {
      panel.remove();
      groupRoom(state,group);
    }
    const title = $('workspaceTalkTitle'), newTalk = $('workspaceTalkNew');
    const heading = $('workspaceTalkRoomHeading');
    newTalk.onclick = () => {
      choosing = !choosing;
      title.textContent = choosing ? '새 대화' : '직원 TALK';
      heading.textContent = choosing ? '대화할 직원 선택' : '대화';
      newTalk.textContent = choosing ? '‹ 대화 목록' : '✎ 새 대화';
      selected.clear();groupForm.hidden = !choosing;groupForm.reset();
      paint();
      list.querySelector('button')?.focus();
    };
    function paint() {
      if (!panel.isConnected) return;
      const rows = state.rooms;
      const model = rows.map(r => [r.peer_id, r.peer_name, unreadCount(state, r)]);
      const next = JSON.stringify([busy, state.ready, choosing, model, groups]);
      notice.textContent = state.error || groupError;
      if (signature === next) return;
      signature = next;
      const fragment = document.createDocumentFragment();
      for (const room of rows) {
        const button = document.createElement('button'), avatar = document.createElement('span');
        const name = document.createElement('strong'), count = document.createElement('span');
        button.type = 'button'; button.className = 'wd-room-row'; button.dataset.talkRoom = room.peer_id;
        button.disabled = busy;
        avatar.className = 'wd-room-avatar'; avatar.setAttribute('aria-hidden','true');
        const nameText = room.peer_name || '직원';
        if (nameText === '박수진') avatar.dataset.style = 'flower';
        if (nameText === '김민아') avatar.dataset.style = 'lavender';
        avatar.textContent = nameText === '박수진' ? '🌼' :
          Array.from(nameText)[nameText === '김민아' ? 1 : 0];
        name.textContent = room.peer_name; button.append(avatar,name);
        const unread = unreadCount(state,room);
        if (unread && !choosing) {
          count.className='wd-room-count'; count.textContent=unread>99?'99+':String(unread);
          count.setAttribute('aria-label','안 읽은 메시지 '+unread+'건');button.append(count);
        }
        button.onclick = async () => {
          if (busy || !current()) return;
          busy = true; paint();
          try {
            const {token, uid} = await workspaceTalkIdentity();
            if (!current() || uid !== state.uid) return;
            if (!room.legacy) await api(token,'open',{p_peer:room.peer_id});
            if (!current()) return;
            const latest = state.rooms.find(r=>r.peer_id===room.peer_id);
            if (!latest) throw new Error('대화 상대의 이용 권한을 확인해 주세요.');
            panel.remove();
            selectWorkTalkRoom(state,latest);
          } catch (error) {if(current())notice.textContent = error.message;}
          finally {busy=false;if(current()) {signature=null; const msg=notice.textContent;paint();if(msg)notice.textContent=msg;}}
        };
        if (choosing) {
          const label = document.createElement('label');
          label.className = 'wd-room-row';
          const check = document.createElement('input');
          check.type = 'checkbox';
          check.checked = selected.has(room.peer_id);
          check.onchange = () => {
            if (check.checked) selected.add(room.peer_id);
            else selected.delete(room.peer_id);
            groupForm.querySelector('button').disabled = selected.size < 2;
          };
          label.append(avatar,name,check);
          fragment.append(label);
        } else fragment.append(button);
      }
      if (!choosing) for (const group of groups) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'wd-room-row';
        item.textContent = group.title + ' · ' + group.participant_count + '명';
        if (group.unread_count) {
          const badge = document.createElement('span');
          badge.className = 'wd-room-count';
          badge.textContent = group.unread_count > 99 ? '99+' : String(group.unread_count);
          badge.setAttribute('aria-label','안 읽은 메시지 ' + group.unread_count + '건');
          item.append(badge);
        }
        item.onclick = () => showGroup(group);
        fragment.append(item);
      }
      if (choosing) groupForm.querySelector('button').disabled = selected.size < 2;
      if (!rows.length && !groups.length) {
        const p=document.createElement('p');p.className='wd-room-empty';
        p.textContent=state.ready?'대화할 수 있는 다른 직원이 아직 없어요.':'대화방을 불러오는 중…';
        fragment.append(p);
      }
      list.replaceChildren(fragment);
    }
    const current=()=>panel.isConnected&&workspaceTalkState===state&&talkAccountCurrent(state);
    panel.paintTalk=paint;
    panel.closeDock=()=>{panel.remove();$('openWorkspaceTalk')?.setAttribute('aria-expanded','false');return true;};
    function close(){panel.closeDock();$('openWorkspaceTalk')?.focus();}
    $('closeWorkspaceTalk').onclick=close;
    panel.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();close();}};
    $('openWorkspaceTalk')?.setAttribute('aria-expanded','true');
    paint();$('closeWorkspaceTalk').focus();void refreshGroups();
  }

  function groupRoom(state,group) {
    const panel = document.createElement('aside');
    panel.id = 'workspaceTalk';
    panel.className = 'wd109-talk-dock wd-talk-surface';
    panel.innerHTML = '<header class="talk-heading"><button type="button" data-group-back aria-label="대화 목록">‹</button><h2></h2><button type="button" data-group-close aria-label="닫기">×</button></header><p role="status"></p><div class="wd108-talk-log" aria-label="대화 내역"></div><form class="talk-composer"><textarea aria-label="메시지" maxlength="2000" required></textarea><button type="submit" aria-label="보내기">➤</button></form>';
    panel.querySelector('h2').textContent = group.title;
    const form = panel.querySelector('form'), input = form.querySelector('textarea');
    const log = panel.querySelector('.wd108-talk-log'), status = panel.querySelector('[role=status]');
    const submit = form.querySelector('button');
    const active = () => panel.isConnected && workspaceTalkState === state && talkAccountCurrent(state);
    let refreshing = false, draft, signature = '', timer;
    async function refresh() {
      if (!active() || document.hidden || refreshing) return;
      refreshing = true;
      try {
        const {token,uid} = await workspaceTalkIdentity();
        if (!active() || uid !== state.uid) return;
        const rows = await api(token,'group_history',{p_group:group.group_id});
        if (!active()) return;
        const next = JSON.stringify(rows.map(row => row.id));
        if (next !== signature) {
          signature = next;
          const fragment = document.createDocumentFragment();
          for (const row of rows.slice().reverse()) {
            const message = document.createElement('article');
            if (row.sender_id === uid) message.className = 'mine';
            const name = document.createElement('strong'), body = document.createElement('p');
            name.textContent = row.sender_name;
            body.textContent = row.body;
            message.append(name,body);
            fragment.append(message);
          }
          log.replaceChildren(fragment);
          log.scrollTop = log.scrollHeight;
        }
        if (rows[0] && active() && !document.hidden) await api(token,'group_read',{p_group:group.group_id,p_message:rows[0].id});
      } catch (error) { if (active()) status.textContent = error.message; }
      finally { refreshing = false; }
    }
    panel.closeDock = (force = false) => {
      if (!force && (submit.disabled || (input.value.trim() && !confirm('작성 중인 메시지를 닫을까요?')))) return false;
      clearInterval(timer);
      panel.remove();
      $('openWorkspaceTalk')?.setAttribute('aria-expanded','false');
      return true;
    };
    panel.querySelector('[data-group-back]').onclick = () => {
      if (panel.closeDock()) roomList(state);
    };
    panel.querySelector('[data-group-close]').onclick = () => panel.closeDock();
    form.onsubmit = async event => {
      event.preventDefault();
      const body = input.value.trim();
      if (!active() || !body || submit.disabled) return;
      if (draft?.body !== body) draft = {body,id:crypto.randomUUID()};
      submit.disabled = true;
      try {
        const {token,uid} = await workspaceTalkIdentity();
        if (!active() || uid !== state.uid) return;
        await api(token,'group_send',{p_group:group.group_id,p_id:draft.id,p_body:body});
        if (!active()) return;
        if (input.value.trim() === body) input.value = '';
        draft = null;
        status.textContent = '';
        void refresh();
      } catch (error) { if (active()) status.textContent = error.message; }
      finally { submit.disabled = false; }
    };
    document.body.append(panel);
    $('openWorkspaceTalk')?.setAttribute('aria-expanded','true');
    timer = setInterval(() => { if (active()) void refresh(); else clearInterval(timer); },5000);
    void refresh();
  }

  function unreadCount(state,room) {
    if (room.legacy) return state.legacyRows.filter(row=>row.sender_id!==state.uid&&talkReadPoint(row)>state.legacyRead).length;
    return Number(room.unread_count)||0;
  }
  return {api,roomList,groupRoom,unreadCount};
})();

