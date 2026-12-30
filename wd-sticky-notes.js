(function(){
  'use strict';

  const colors={
    yellow:['노랑','#fff5b6','#ffe887','#ead78b'],
    purple:['연보라','#f0e7ff','#d9c3f6','#d4c2e8'],
    blue:['하늘','#e6f3ff','#bcdcf6','#c0d9ed'],
    pink:['분홍','#ffe8ef','#f7bfd2','#ecc5d3'],
    peach:['살구','#ffeddd','#ffd3ac','#edceb2'],
    gray:['연회색','#f0eff3','#d8d6df','#d6d3dd']
  };
  const colorKey=value=>Object.hasOwn(colors,value)?value:'yellow';
  const style=value=>{
    const [,background,accent,border]=colors[colorKey(value)];
    return `--note-bg:${background};--note-accent:${accent};--note-border:${border}`;
  };
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>(
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]
  ));
  const title=body=>(body.split('\n').find(line=>line.trim())||'제목 없는 메모').trim().slice(0,60);
  const displayDate=value=>new Date(value).toLocaleString('ko-KR');
  const columns='id,body,color,created_at,updated_at,deleted_at,revision';
  const hqLegacyId='legacy-668e6f0a5a538a4b924fa15edb3d71f3f8d3b1442f51e2dd8b4df5ecb2dd0fd8';

  function createStore({base,key,uid,getToken}){
    async function request(params, options={}){
      const token=await getToken(uid);
      if(!token)throw new Error('본진 계정으로 다시 로그인해 주세요.');
      const response=await fetch(base+'/rest/v1/wd_sticky_notes?'+new URLSearchParams(params),{
        method:options.method||'GET',headers:{apikey:key,Authorization:'Bearer '+token,
          'Content-Type':'application/json',...(options.prefer?{Prefer:options.prefer}:{})},
        body:options.body===undefined?undefined:JSON.stringify(options.body),cache:'no-store',
        signal:AbortSignal.timeout(10000)
      });
      if(!response.ok)throw new Error('스티커노트 저장소에 연결하지 못했습니다.');
      // PostgREST returns an empty 201 for imports that request return=minimal.
      if(options.expectNoBody)return;
      return response.status===204?[]:response.json();
    }
    // Only the HQ legacy key was scoped to a verified account. Keep older Work Center imports out of results.
    const scope={owner_id:'eq.'+uid,or:'(id.not.like.legacy-*,id.eq.'+hqLegacyId+')'};
    async function readOne(id){
      const rows=await request({...scope,id:'eq.'+id,select:columns});
      return rows[0]||null;
    }
    return {
      readOne,
      async read(){
        const rows=[];
        let after='';
        for(;;){
          const batch=await request({...scope,select:columns,deleted_at:'is.null',order:'id.asc',limit:'200',
            ...(after?{id:'gt.'+after}:{})});
          rows.push(...batch);
          if(batch.length<200)return rows;
          after=batch.at(-1).id;
        }
      },
      async insert(note){
        const rows=await request({select:columns},{
          method:'POST',prefer:'return=representation,resolution=ignore-duplicates,missing=default',
          body:{id:note.id,body:note.body,color:note.color,created_at:note.created_at}
        });
        if(rows.length)return rows[0];
        const existing=await readOne(note.id);
        if(existing)return existing;
        throw new Error('노트 저장 결과를 확인하지 못했습니다.');
      },
      async update(note, fields){
        const rows=await request({...scope,id:'eq.'+note.id,revision:'eq.'+note.revision,select:columns},{
          method:'PATCH',prefer:'return=representation',body:fields
        });
        return rows[0]||null;
      },
      async importHqNote(body){
        await request({}, {method:'POST',expectNoBody:true,prefer:'return=minimal,resolution=ignore-duplicates',
          body:{id:hqLegacyId,body,color:'yellow',created_at:new Date().toISOString()}});
      }
    };
  }

  function bind({base,key,identity,getToken,trigger,noteDrive=()=>'',connectDrive=()=>{throw Error('먼저 Drive 연결을 눌러 주세요.')},onChange=()=>{},keepFresh=()=>false,beforeOpen=()=>true}){
    let state=null,dock=null,edit=null,showList=false,draftColor='yellow';

    if(!document.getElementById('wd-note-tools-style')){const sheet=document.createElement('style');sheet.id='wd-note-tools-style';sheet.textContent="\n#wd-shared-sticky-dock .wa-tools,.wa-room .wa-tools,.wa-send,.wa-room header{display:flex;align-items:center;gap:6px;flex:none}\n#wd-shared-sticky-dock .wa-tools button,#workspaceTalk .wa-room button,#workspaceTalk button.wa-self{min-height:35px;padding:5px 10px;background:#ffffffce;color:#183652;border:1px solid #18283820;border-radius:10px;font:650 13px system-ui;cursor:pointer;width:auto}\n#workspaceTalk button.wa-self{background:#eef4ff;margin-left:auto}\n.wa-tools input[hidden]{display:none!important}.wa-links .wa-preview{background:#fff9;border:1px solid #15385622;border-radius:9px;color:#194468;padding:5px 10px;font-size:12px}\n#wd-shared-sticky-dock .wa-links,.wa-room .wa-links{max-height:78px;overflow:auto;flex:none}\n.wa-links a{display:block;border-radius:8px;background:#ffffffba;padding:7px;margin:3px 0;font:600 13px system-ui;color:#15568b;overflow-wrap:anywhere;text-decoration:underline}\n#workspaceTalk .wa-room{position:absolute;inset:0;z-index:200;background:#f4f7fc;display:flex;flex-direction:column;padding:12px;gap:9px;color:#143452;box-sizing:border-box;overflow:auto}\n#workspaceTalk .wa-room header{background:transparent;padding:0;color:#193951;gap:12px}\n#workspaceTalk .wa-room .wa-feed{flex:1;overflow:auto;min-height:80px;font:14px/1.5 system-ui;overscroll-behavior:contain}\n#workspaceTalk .wa-room article{white-space:pre-wrap;overflow-wrap:anywhere;background:#e0eafb;border-radius:15px 15px 3px 15px;padding:10px 12px;width:fit-content;max-width:90%;margin:6px 0 6px auto}\n.wa-room time{display:block;font-size:11px;color:#536682;margin-top:5px}\n#workspaceTalk .wa-send textarea{min-width:0;flex:1;border:1px solid #d4e0ed;border-radius:11px;padding:8px;background:white;color:#152f48;font:16px/1.4 system-ui}\n#workspaceTalk .wa-send button{background:#143654;color:white}\n@media(max-width:767px){#wd-shared-sticky-dock .wd48-editor textarea{font-size:16px!important}#wd-shared-sticky-dock .wd48-editor{padding:9px 12px}#wd-shared-sticky-dock.wd48-withlist .wd48-docklist{max-height:100px}}\n";document.head.append(sheet)}

    const fileBar='<div class="wa-tools"><button type="button" data-photo>사진</button><button type="button" data-file>파일</button><button type="button" data-paste>붙여넣기</button><input hidden type="file" multiple><input hidden type="file" accept="image/*" multiple></div>';
    const linksRx=/^📎 (.+)\n(https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,180})\/view)$/gm;
    function drawFiles(host,text){
      const items=[...text.matchAll(linksRx)];
      host.replaceChildren();
      for(const [,name,url] of items){
        const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
        a.textContent='↗ '+name;a.title='Google Drive에서 열기';host.append(a);
        if(/\.(png|jpe?g|gif|webp)$/i.test(name)){
          const preview=document.createElement('button');preview.type='button';preview.textContent='사진 보기';preview.className='wa-preview';
          preview.onclick=async()=>{
            const uid=identity();preview.disabled=true;
            try{
              if(!noteDrive(uid))await connectDrive();
              const token=noteDrive(uid);if(!token||uid!==identity())throw Error();
              const id=url.split('/')[5];
              const res=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media',{headers:{Authorization:'Bearer '+token},credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(30000)});
              if(!res.ok||!/^image\/(png|jpeg|gif|webp)\b/i.test(res.headers.get('Content-Type')||''))throw Error();
              const blob=await res.blob();if(!preview.isConnected||identity()!==uid||noteDrive(uid)!==token)return;
              const dialog=document.createElement('dialog'),img=document.createElement('img'),close=document.createElement('button'),src=URL.createObjectURL(blob);
              img.src=src;img.alt=name;img.style.cssText='display:block;max-width:86vw;max-height:72dvh;object-fit:contain';
              dialog.style.cssText='margin:auto;padding:12px;border:none;border-radius:14px;max-width:95vw;background:white';
              close.textContent='닫기';close.type='button';close.style.cssText='display:block;margin:8px auto 0;padding:10px 24px';close.onclick=()=>dialog.close();
              dialog.append(img,close);document.body.append(dialog);
              const watch=setInterval(()=>{if(identity()!==uid||!preview.isConnected)dialog.close()},500);
              dialog.onclose=()=>{clearInterval(watch);URL.revokeObjectURL(src);dialog.remove()};dialog.showModal();
            }catch{preview.textContent='같은 Drive 계정으로 다시 보기'}
            finally{preview.disabled=false}
          };
          host.append(preview);
        }
      }
    }
    function redrawFiles(){
      if(dock&&edit)drawFiles(dock.querySelector('.wa-links'),edit.field.value);
    }
    async function putFile(file,ctx,live){
      if(!file.size||file.size>25*1024*1024)throw Error('파일은 0바이트보다 크고 25MB 이하여야 해요.');
      const token=noteDrive(ctx.uid);
      if(!token)throw Error('Drive 연결 후 다시 첨부해 주세요.');
      const check=()=>{if(!live()||!active(ctx)||noteDrive(ctx.uid)!==token)throw Error('Drive 계정이나 연결이 바뀌었어요.');};
      async function call(path,opts={}){
        check();
        const r=await fetch('https://www.googleapis.com/'+path,{...opts,headers:{...opts.headers,Authorization:'Bearer '+token},cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(90000)});
        if(!r.ok)throw Error(r.status===401?'Drive 연결이 만료됐어요. 다시 연결해 주세요.':r.status===403?'Drive에 파일을 저장할 권한을 확인해 주세요.':'Drive 저장을 확인하지 못했어요. 내 Drive를 확인해 주세요.');
        const data=await r.json();check();return data;
      }
      const folderName='WD WAVE 스티커 메모';
      const q="trashed = false and 'root' in parents and 'me' in owners and mimeType = 'application/vnd.google-apps.folder' and name = '"+folderName+"'";
      const list=await call('drive/v3/files?fields=files(id,shared)&q='+encodeURIComponent(q));
      let folder=list.files?.find(row=>row.shared===false);
      if(!folder)folder=await call('drive/v3/files?fields=id,shared',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:folderName,mimeType:'application/vnd.google-apps.folder',parents:['root']})});
      if(!folder.id||folder.shared!==false)throw Error('개인 Drive 폴더를 확인해 주세요.');
      const name=(file.name||'스크린샷-'+Date.now()+'.png').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,180)||'첨부파일';
      const mime=/^[\w+.-]+\/[\w+.-]+$/.test(file.type)?file.type:'application/octet-stream';
      const b='wd'+crypto.randomUUID();
      const body=new Blob(['--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',JSON.stringify({name,parents:[folder.id]}),'\r\n--'+b+'\r\nContent-Type: '+mime+'\r\n\r\n',file,'\r\n--'+b+'--\r\n']);
      const saved=await call('upload/drive/v3/files?uploadType=multipart&fields=id,size,shared',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body});
      if(!/^[\w-]{10,180}$/.test(saved.id||'')||saved.shared!==false||Number(saved.size)!==file.size)throw Error('파일 저장 결과를 내 Drive에서 확인해 주세요.');
      return '📎 '+name+'\nhttps://drive.google.com/file/d/'+saved.id+'/view';
    }
    function wireFiles(host,ctx,getEntry,live,message,append){
      const [all,photos]=host.querySelectorAll('.wa-tools input');
      const ready=()=>!!(live()&&active(ctx)&&getEntry()&&!getEntry().busy);
      async function attach(files){
        if(!files.length||!ready())return;
        const entry=getEntry();entry.busy=true;
        const valid=()=>live()&&active(ctx)&&entry===getEntry();
        try{
          if(!noteDrive(ctx.uid)){
            message('Google Drive 연결을 확인해 주세요.');
            await connectDrive();
          }
          for(let i=0;i<files.length&&valid();i++){
            message('Drive 저장 중 '+(i+1)+' / '+files.length);
            const link=await putFile(files[i],ctx,valid);
            if(valid())await append(link);
          }
        }catch(e){if(valid())message(e.message||'첨부하지 못했어요. 다시 시도해 주세요.');}
        finally{entry.busy=false;}
      }
      for(const el of [all,photos])el.onchange=()=>{const files=Array.from(el.files);el.value='';void attach(files)};
      host.querySelector('[data-photo]').onclick=()=>{if(ready())photos.click()};
      host.querySelector('[data-file]').onclick=()=>{if(ready())all.click()};
      host.addEventListener('paste',e=>{
        const files=Array.from(e.clipboardData?.files||[]);
        if(files.length){e.preventDefault();e.stopPropagation();void attach(files)}
      });
      host.querySelector('[data-paste]').onclick=async()=>{
        if(!ready())return;
        const entry=getEntry();
        try{
          const items=await navigator.clipboard.read(),files=[];
          for(const item of items){
            const t=item.types.find(t=>t.startsWith('image/'));
            if(t)files.push(new File([await item.getType(t)],'스크린샷-'+Date.now()+'.'+t.split('/')[1],{type:t}));
          }
          if(!live()||getEntry()!==entry)return;
          if(files.length)await attach(files);
          else message('복사한 이미지가 없어요. 사진을 선택해 주세요.');
        }catch{if(live())message('입력칸을 길게 눌러 붙여넣거나 사진을 선택해 주세요.')}
      };
    }

    function selfRoom(panel){
      const ctx=current();
      if(!panel||!ctx||panel.querySelector('.wa-self'))return;
      const launch=document.createElement('button');
      launch.type='button';launch.className='wa-self';launch.textContent='나와의 대화  ›';
      panel.querySelector('#workspaceTalkRoomHeading')?.parentElement.append(launch);
      launch.onclick=()=>{
        if(!active(ctx)||!panel.isConnected||panel.querySelector('.wa-room'))return;
        const room=document.createElement('section');
        room.className='wa-room';room.setAttribute('aria-label','나와의 대화');
        room.innerHTML='<header><button type="button" aria-label="대화방 목록">‹ 목록</button><strong>나와의 대화</strong></header><div class="wa-feed"></div><small role="status">나에게 보낸 내용은 내 스티커 메모에도 저장돼요.</small>'+fileBar+'<div class="wa-send"><textarea rows="2" placeholder="메모를 쓰거나 캡처를 붙여넣으세요" aria-label="나에게 보낼 내용"></textarea><button type="button">보내기</button></div>';
        panel.append(room);
        const field=room.querySelector('textarea'),feed=room.querySelector('.wa-feed'),send=room.querySelector('.wa-send button');
        const entry={busy:false},live=()=>room.isConnected&&active(ctx),message=t=>room.querySelector('small').textContent=t;
        const prev=panel.closeDock;
        const leave=()=>!entry.busy&&(!field.value.trim()||confirm('보내지 않은 내용이 있어요. 닫을까요?'));
        const back=()=>{if(!leave())return;room.remove();panel.closeDock=prev;launch.focus()};
        panel.closeDock=(force=false)=>{if(!force&&!leave())return false;room.remove();return prev(force)};
        room.querySelector('header button').onclick=back;
        room.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')back()};
        let loading=false,stamp='';
        async function load(){
          if(!live()||loading)return;
          loading=true;
          try{
            const notes=(await ctx.store.read()).filter(n=>n.id.startsWith('self-')).sort((a,b)=>a.created_at.localeCompare(b.created_at));
            if(!live())return;
            const next=notes.map(n=>n.id+':'+n.revision).join(',');
            if(next===stamp&&feed.childNodes.length)return;
            const bottom=feed.scrollHeight-feed.scrollTop-feed.clientHeight<60;
            stamp=next;feed.replaceChildren();
            if(!notes.length)feed.textContent='사진과 파일을 나에게 보내 보세요.';
            for(const n of notes){
              const box=document.createElement('article'),links=document.createElement('div'),time=document.createElement('time');
              box.textContent=n.body.replace(linksRx,'').trim();links.className='wa-links';drawFiles(links,n.body);
              time.textContent=displayDate(n.created_at);box.append(links,time);feed.append(box)
            }
            if(bottom)feed.scrollTop=feed.scrollHeight;
          }catch{if(live())message('내 메모를 불러오지 못했어요. 잠시 뒤 다시 확인합니다.')}
          finally{loading=false}
        }
        const timer=setInterval(()=>{if(!live()){clearInterval(timer);room.remove()}else if(!document.hidden)void load()},12000);
        void load();
        wireFiles(room,ctx,()=>entry,live,message,async link=>{
          field.value+=(field.value?'\n':'')+link+'\n';message('Drive 저장 완료 · 보내기를 눌러 주세요.');
        });
        send.onclick=async()=>{
          if(!live()||entry.busy||!field.value.trim())return;
          entry.busy=true;field.readOnly=true;send.disabled=true;
          const body=field.value.trim();
          if(entry.last!==body){entry.last=body;entry.id='self-'+crypto.randomUUID()}
          try{
            const saved=await ctx.store.insert({id:entry.id,body,color:'blue',created_at:new Date().toISOString()});
            if(!live())return;
            if(!saved||saved.body!==body)throw Error();
            field.value='';entry.last=null;ctx.mutation++;ctx.rows.set(saved.id,saved);redraw();
            message('나에게 보냈어요 · 스티커 메모에 저장됨');await load();feed.scrollTop=feed.scrollHeight;
          }catch{if(live())message('저장을 확인하지 못했어요. 내용을 유지했으니 다시 시도해 주세요.')}
          finally{entry.busy=false;field.readOnly=false;send.disabled=false}
        }
      };
    }

    function current(){
      const uid=identity();
      if(!uid){if(state)reset();return null;}
      if(state?.uid===uid)return state;
      reset();
      state={uid,store:createStore({base,key,uid,getToken}),rows:new Map(),loading:null,
        mutation:0,imported:false,status:'노트를 불러오는 중…',ready:false,undo:null};
      return state;
    }
    const active=context=>state===context&&identity()===context.uid;
    function rows(){
      if(!state||!active(state))return [];
      return [...state.rows.values()].filter(note=>!note.deleted_at)
        .sort((a,b)=>b.updated_at.localeCompare(a.updated_at)||b.id.localeCompare(a.id));
    }
    function redraw(){
      if(dock&&state&&active(state))paintList();
      onChange();
    }
    async function refresh(){
      const context=current();
      if(!context)return;
      if(context.loading)return context.loading;
      if(edit?.busy||edit?.pending||edit?.flight)return;
      const version=context.mutation;
      const task=Promise.resolve().then(async()=>{
        try{
          if(!context.imported){
            let prior='';
            try{prior=localStorage.getItem('wdhq-sticky-note-v1:'+context.uid)||'';}catch{}
            if(prior.trim())await context.store.importHqNote(prior);
            if(!active(context))return;
            context.imported=true;
          }
          const notes=await context.store.read();
          if(!active(context)||version!==context.mutation||edit?.busy||edit?.pending||edit?.flight)return;
          context.rows=new Map(notes.map(note=>[note.id,note]));
          context.ready=true;
          context.status='';
          if(edit?.note){
            const row=context.rows.get(edit.note.id);
            if(row&&row.revision!==edit.note.revision){
              edit.note=row;edit.field.value=row.body;redrawFiles();paintColor(row.color);hint('다른 화면의 최신 노트를 불러왔습니다.');
            }else if(!row&&!edit.busy){
              choose(null);hint('다른 화면에서 삭제된 노트입니다.');
            }
          }
          if(edit&&!edit.note&&!edit.field.value)hint('입력하면 자동 저장됩니다.');
        }catch(error){
          if(!active(context))return;
          context.status=error.message||'노트를 불러오지 못했습니다.';
          hint(context.status,true);
        }finally{
          if(active(context)){context.loading=null;redraw();}
        }
      });
      context.loading=task;
      return task;
    }
    function hint(text,retry=false){
      if(!dock)return;
      dock.querySelector('[data-sticky-status]').textContent=text;
      dock.querySelector('[data-sticky-retry]').hidden=!retry;
    }
    function paintColor(value){
      const color=colorKey(value);
      dock.setAttribute('data-note-color',color);
      dock.setAttribute('style',style(color));
      for(const button of dock.querySelectorAll('[data-sticky-color]')){
        const selected=button.dataset.stickyColor===color;
        button.setAttribute('aria-pressed',String(selected));
        button.textContent=selected?'✓':'';
      }
    }
    function paintList(){
      const notes=rows();
      const list=dock.querySelector('[data-sticky-list]');
      list.innerHTML=`<div class="wd48-listhead"><b>내 노트 ${notes.length}개</b></div>
        <div class="wd48-listrows">${notes.map(note=>`<button type="button" data-sticky-id="${esc(note.id)}"
          data-note-color="${colorKey(note.color)}" style="${style(note.color)}" class="${note.id===edit?.note?.id?'active':''}">
          <b>${esc(title(note.body))}</b><span>${esc(note.body.split('\n').slice(1).join('\n'))}</span>
          <small>${esc(displayDate(note.updated_at))}</small></button>`).join('')||
          '<p class="wd-sticky-empty">저장된 노트가 없습니다.</p>'}</div>
        ${state.undo?'<button type="button" class="wd48-undo" data-sticky-undo>삭제 취소</button>':''}`;
    }
    function choose(note){
      const field=dock.querySelector('textarea');
      edit={field,note,pending:false,flight:null,busy:false,timer:null,color:note?.color||draftColor};
      field.value=note?.body||'';redrawFiles();
      paintColor(edit.color);
      dock.querySelector('[data-sticky-delete]').disabled=!note;
      hint(note?'자동저장됨 · '+displayDate(note.updated_at):state.status||'입력하면 자동 저장됩니다.');
      paintList();
      field.focus();
    }
    function change(){
      if(!edit||!state||!active(state))return;
      if(!edit.note&&!edit.field.value.trim()&&!edit.pending)return;
      edit.pending=true;
      state.mutation++;
      hint('저장 대기 중…');
      clearTimeout(edit.timer);
      edit.timer=setTimeout(()=>void flush(),350);
    }
    function flush(){
      const context=state, entry=edit;
      if(!context||!active(context)||!entry)return Promise.resolve(true);
      clearTimeout(entry.timer);
      if(entry.flight)return entry.flight;
      if(!entry.pending)return Promise.resolve(true);
      const task=Promise.resolve().then(async()=>{
        try{
          while(entry.pending&&active(context)){
            entry.pending=false;
            const body=entry.field.value, color=entry.color;
            if(!entry.note&&!body.trim())continue;
            const candidate=entry.note||{id:entry.newId??=crypto.randomUUID()};
            hint('저장 중…');
            let saved;
            if(candidate.revision){
              saved=await context.store.update(candidate,{body,color});
              if(!saved&&active(context)){
                const latest=await context.store.readOne(candidate.id);
                if(!active(context))return false;
                if(latest&&!latest.deleted_at&&latest.body===body&&latest.color===color){
                  saved=latest;
                }else{
                  entry.copyId??=crypto.randomUUID();
                  saved=await context.store.insert({id:entry.copyId,body,color});
                  if(latest&&!latest.deleted_at)context.rows.set(latest.id,latest);
                  else context.rows.delete(candidate.id);
                }
              }
            }else{
              saved=await context.store.insert({...candidate,body,color});
              if(active(context)&&(saved.body!==body||saved.color!==color||saved.deleted_at)){
                entry.copyId??=crypto.randomUUID();
                saved=await context.store.insert({id:entry.copyId,body,color});
              }
            }
            if(!active(context))return false;
            entry.note=saved;context.rows.set(saved.id,saved);context.mutation++;
            const copied=entry.copyId===saved.id;
            entry.copyId=null;
            dock.querySelector('[data-sticky-delete]').disabled=false;
            hint(copied?'다른 화면에서 변경되어 새 노트로 저장했습니다.':'자동저장됨 · '+displayDate(saved.updated_at));
            redraw();
          }
          return active(context);
        }catch(error){
          if(active(context)){entry.pending=true;hint(error.message||'노트를 저장하지 못했습니다.',true);}
          return false;
        }finally{entry.flight=null;}
      });
      entry.flight=task;
      return task;
    }
    async function select(id){
      const context=state;
      if(!context||!dock||edit?.busy||!await flush()||!active(context)||!dock)return;
      if(!id)draftColor='yellow';
      choose(id?context.rows.get(id)||null:null);
    }
    async function removeOrRestore(restore){
      const context=state, entry=edit;
      if(!context||!entry||entry.busy||(!restore&&!window.confirm('삭제하시겠습니까?')))return;
      entry.busy=true;
      entry.field.readOnly=true;
      try{
        if(!await flush()||!active(context))return;
        const note=restore?context.undo:entry.note;
        if(!note)return;
        context.mutation++;
        const result=await context.store.update(note,{deleted_at:restore?null:new Date().toISOString()});
        if(!active(context)||!dock)return;
        if(!result){hint('다른 화면에서 변경되었습니다. 노트를 다시 불러와 주세요.',true);return;}
        if(restore)context.rows.set(result.id,result);
        else context.rows.delete(result.id);
        context.undo=restore?null:result;
        context.mutation++;
        showList=true;applyList();choose(restore?result:null);redraw();
      }catch(error){
        if(active(context))hint(error.message||'노트를 변경하지 못했습니다.',true);
      }finally{entry.busy=false;entry.field.readOnly=false;}
    }
    function applyList(){
      dock.classList.toggle('wd48-withlist',showList);
      dock.querySelector('[data-sticky-list]').hidden=!showList;
      dock.querySelector('[data-sticky-toggle]').setAttribute('aria-expanded',String(showList));
    }
    function reset(){
      if(edit)clearTimeout(edit.timer);
      dock?.remove();dock=null;edit=null;state=null;showList=false;draftColor='yellow';
      trigger()?.setAttribute('aria-expanded','false');
    }
    function hasPending(){return !!(edit?.pending||edit?.flight||edit?.busy);}
    function close(){
      if(!dock)return true;
      if(!state||!active(state)){reset();return true;}
      if(edit?.busy)return false;
      if(edit?.pending||edit?.flight){
        void flush().then(saved=>{if(saved)close();});
        return false;
      }
      dock.remove();dock=null;edit=null;
      trigger()?.setAttribute('aria-expanded','false');
      return true;
    }
    async function open(id){
      const context=current();
      if(!context||!beforeOpen())return;
      if(dock){
        if(id===undefined){close();return;}
        await select(id);return;
      }
      dock=document.createElement('section');
      dock.id='wd-shared-sticky-dock';
      dock.className='stickyPanel stickyDock wd48-dock';
      dock.setAttribute('role','dialog');
      dock.setAttribute('aria-label','스티커노트');
      dock.innerHTML=`<div class="wd48-dockhead"><div class="wd48-headleft">
        <button type="button" data-sticky-toggle title="노트 목록" aria-label="노트 목록"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5H17M5 10H17M5 15H17M2 5H2.1M2 10H2.1M2 15H2.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
        <button type="button" data-sticky-new title="새 노트" aria-label="새 노트">＋</button>
        </div><strong>스티커노트</strong><div class="wd48-headright">
        <button type="button" data-sticky-delete title="노트 삭제" aria-label="노트 삭제"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 5H16M8 3H12M6 5L7 17H13L14 5M9 8V14M11 8V14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button type="button" data-sticky-close title="닫기" aria-label="노트 닫기">×</button></div></div>
        <div class="wd49-palette" role="group" aria-label="노트 색상 선택"><span>노트 색상</span>
        ${Object.entries(colors).map(([value,[label,,accent]])=>`<button type="button" data-sticky-color="${value}"
          title="${label}" aria-label="${label} 노트" style="background:${accent}"></button>`).join('')}</div>
        <div class="wd48-dockbody"><section class="wd48-docklist" data-sticky-list hidden></section>
        <section class="wd48-editor"><textarea aria-label="노트 내용" placeholder="여기에 메모하세요. 첫 줄이 노트 제목이 됩니다."></textarea>
        <div class="wa-links"></div>${fileBar}<div class="stickyHint"><span data-sticky-status role="status"></span>
        <button type="button" data-sticky-retry hidden>다시 시도</button></div></section></div>`;
      document.body.append(dock);
      trigger()?.setAttribute('aria-expanded','true');
      applyList();choose(id?context.rows.get(id)||null:null);
      dock.querySelector('textarea').addEventListener('input',()=>{change();redrawFiles()});
      const localDock=dock;
      wireFiles(localDock,context,()=>edit,()=>dock===localDock,hint,async link=>{
        const f=edit.field;f.value+=(f.value?'\n':'')+link+'\n';redrawFiles();change();
        if(!await flush())hint('Drive에 저장됨 · 메모 저장을 다시 시도하세요.',true);
      });
      dock.addEventListener('click',event=>{
        const button=event.target.closest('button');
        if(!button)return;
        if(button.matches('[data-sticky-toggle]')){showList=!showList;applyList();void refresh();}
        if(button.matches('[data-sticky-close]')){if(close())trigger()?.focus();}
        if(button.matches('[data-sticky-new]'))void select(null);
        if(button.matches('[data-sticky-delete]'))void removeOrRestore(false);
        if(button.matches('[data-sticky-undo]'))void removeOrRestore(true);
        if(button.matches('[data-sticky-retry]'))void (edit.pending?flush():refresh());
        if(button.dataset.stickyId)void select(button.dataset.stickyId);
        if(button.dataset.stickyColor){edit.color=draftColor=button.dataset.stickyColor;paintColor(edit.color);change();}
      });
      dock.addEventListener('keydown',event=>{
        if(event.key==='Escape'){event.stopPropagation();if(close())trigger()?.focus();}
      });
      void refresh();
    }
    const resume=()=>{if(dock||keepFresh())void refresh();};
    window.addEventListener('storage',()=>{
      if(state&&!active(state)){reset();onChange();}
    });
    window.addEventListener('focus',resume);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume();});
    setInterval(()=>{
      if(state&&!active(state)){reset();onChange();return;}
      if(!document.hidden)resume();
    },12000);
    window.addEventListener('beforeunload',event=>{
      if(hasPending()&&state&&active(state)){event.preventDefault();event.returnValue='';}
    });
    return {selfRoom,open,close,reset,refresh,rows,hasPending,isOpen:()=>!!dock,status:()=>state?.status||''};
  }

  function readPrivate({base,key,uid,getToken}) {
    return createStore({base,key,uid,getToken}).read();
  }

  window.WDStickyNotes=Object.freeze({bind,readPrivate});
})();