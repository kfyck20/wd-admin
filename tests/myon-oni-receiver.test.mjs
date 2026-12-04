import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const source=fs.readFileSync(new URL('../wd-work-center-test.html',import.meta.url),'utf8');
const code=source.slice(source.indexOf('function mountOniTalk() {'),source.indexOf('\nif(oniTalkMode)mountOniTalk();'));
const uid='11111111-1111-4111-8111-111111111111', peer='22222222-2222-4222-8222-222222222222', group='33333333-3333-4333-8333-333333333333';
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function harness({thread=true,manager=true,groupAllowed=true}={}){
 const events={},sent=[],calls=[],nodes={root:{textContent:''}}, state={};let owner=uid;
 const parent={postMessage:data=>sent.push(data)};
 const window={addEventListener:(n,f)=>(events[n]??=[]).push(f),WDTalkRead:{read:()=>'',observe:()=>false}};
 const context={window,parent,URLSearchParams,location:{search:thread?'?mode=thread':''},
  $:id=>nodes[id],readHqSession:()=>({user:{id:owner}}),attendanceHqToken:async()=>'',
  readWorkCenterHqIdentity:async()=>({user_id:uid,login_id:manager?'manager':'staff',staff_role:manager?'manager':'staff'}),
  managerHqAccount:{uid:'manager',role:'manager'},currentUser:'',managerWorkIdentity:null,
  workTalkRooms:{api:async(_,action)=>{calls.push(action);return action==='directory'?[{peer_id:peer,peer_name:'직원',legacy:false,unread_count:2}]:action==='group_list'?(groupAllowed?[{group_id:group,title:'기존 단톡',participant_count:3,unread_count:1}]:[]):null;},
   roomList:()=>{calls.push('list');nodes.workspaceTalk={};nodes.workspaceTalkNew={click:()=>calls.push('new')};},groupRoom:()=>{calls.push('group');nodes.workspaceTalk={};}},
  startWorkspaceTalk:()=>state,stopWorkspaceTalk:()=>calls.push('stop'),closeWorkspaceTalk:()=>true,
  selectWorkTalkRoom:()=>{calls.push('peer');nodes.workspaceTalk={};nodes.workspaceTalkText={value:'',dispatchEvent(){}};},
  document:{body:{},head:{append(){}},createElement:()=>({}),addEventListener(){}},
  MutationObserver:class{observe(){}disconnect(){}},Event:class{},activeWorkAuthKey:'test'};
 vm.runInNewContext(code+'\nmountOniTalk();',context);
 return {calls,sent,async event(data,{origin='https://myon.wdwave.kr',from=parent}={}){for(const f of events.message||[])f({data:{type:'myon-oni-talk',...data},origin,source:from});await flush();},setOwner:v=>owner=v};
}
test('An existing private room opens without a full Work Center render',async()=>{const h=harness();await h.event({kind:'open',peer});assert.ok(h.calls.includes('peer'));assert.ok(h.sent.some(v=>v.kind==='opened'));});
test('New conversation reuses the current employee picker',async()=>{const h=harness();await h.event({kind:'open',view:'new'});assert.ok(h.calls.includes('list'));assert.ok(h.calls.includes('new'));});
test('Existing group is authorized through the viewer group directory',async()=>{const h=harness();await h.event({kind:'open',peer:group,group:true});assert.ok(h.calls.includes('group'));const denied=harness({groupAllowed:false});await denied.event({kind:'open',peer:group,group:true});assert.ok(!denied.calls.includes('group'));assert.ok(denied.sent.some(v=>v.kind==='unavailable'));});
test('Wrong origin and wrong parent are ignored before data access',async()=>{const h=harness();await h.event({kind:'open',peer},{origin:'https://example.com'});await h.event({kind:'open',peer},{from:{}});assert.equal(h.calls.length,0);});
test('Staff identity cannot use the manager-only Myon receiver',async()=>{const h=harness({manager:false});await h.event({kind:'open',peer});assert.ok(h.sent.some(v=>v.kind==='unavailable'));assert.ok(!h.calls.includes('directory'));});
test('An account change during asynchronous validation fails closed',async()=>{const h=harness();const pending=h.event({kind:'open',peer});h.setOwner('different-account');await pending;assert.ok(!h.calls.includes('peer'));assert.ok(h.sent.some(v=>v.kind==='unavailable'));});
test('Roster contains both actual private-room and group unread counts',async()=>{const h=harness({thread:false});await h.event({kind:'poll'});const rows=h.sent.find(v=>v.kind==='rooms').peers;assert.equal(rows.length,2);assert.equal(rows[0].unread,2);assert.equal(rows[1].unread,1);assert.equal(rows[1].group,true);});
