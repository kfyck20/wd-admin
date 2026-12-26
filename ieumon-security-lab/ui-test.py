import base64, hashlib, hmac, json, pathlib, secrets, shutil, struct, subprocess, sys, time, urllib.request, uuid
from playwright.sync_api import sync_playwright, expect
cfg=json.loads(pathlib.Path(sys.argv[1]).read_text())
assert cfg['API_URL'] in ('http://127.0.0.1:54321','http://localhost:54321')
email='ui-'+uuid.uuid4().hex+'@example.com'; password=secrets.token_urlsafe(24)+'Aa1!'
req=urllib.request.Request('http://127.0.0.1:54321/auth/v1/signup',data=json.dumps(dict(email=email,password=password)).encode(),headers={'apikey':cfg['ANON_KEY'],'Content-Type':'application/json'})
with urllib.request.urlopen(req) as r: owner=str(uuid.UUID(json.load(r)['user']['id']))
rid='11111111-1111-4111-8111-111111111111'
def sql(s):
 return subprocess.check_output(['docker','exec','-i','supabase_db_ieumon-security-lab','psql','-U','postgres','-d','postgres','-v','ON_ERROR_STOP=1','-At'],input=s,text=True,stderr=subprocess.DEVNULL).strip()
sql(f"insert into lab_private.record values ('{rid}','{owner}','가상 보안 기록 시작');")
def code(seed):
 key=base64.b32decode(seed+'='*((-len(seed))%8),casefold=True); v=hmac.new(key,struct.pack('>Q',int(time.time())//30),hashlib.sha1).digest(); i=v[-1]&15
 return str((struct.unpack('>I',v[i:i+4])[0]&0x7fffffff)%1000000).zfill(6)
n=0
def ok(label):
 global n
 n+=1;print('UI PASS '+label,flush=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('google-chrome'),args=['--no-sandbox'])
 context=browser.new_context(viewport={'width':1280,'height':800},service_workers='block')
 page=context.new_page()
 external=[];errors=[]
 def route(r):
  if r.request.url.startswith('http://127.0.0.1:4173/'): r.continue_()
  else: external.append(1);r.abort()
 context.route('**/*',route)
 page.on('pageerror',lambda e: errors.append(str(e).split(':')[0][:60]))
 def sign_in():
  page.locator('#lab-email').fill(email);page.locator('#lab-password').fill(password);page.locator('#lab-login').click()
  expect(page.locator('#lab-code')).to_be_visible(timeout=20000)
 try:
  page.goto('http://127.0.0.1:4173/',wait_until='domcontentloaded')
  expect(page.locator('#lab-email')).to_be_visible(timeout=20000);expect(page.locator('#rdb')).to_have_count(0);ok('independent entry, no customer display before login')
  sign_in();expect(page.locator('#rdb')).to_have_count(0);ok('password alone cannot open original 30 screen')
  seed=page.locator('#lab-seed').inner_text()
  page.locator('#lab-code').fill(str((int(code(seed))+1)%1000000).zfill(6));page.locator('#lab-verify').click()
  expect(page.locator('#lab-msg')).to_contain_text('불일치');expect(page.locator('#rdb')).to_have_count(0);ok('invalid TOTP blocked')
  page.locator('#lab-code').fill(code(seed));page.locator('#lab-verify').click()
  expect(page.locator('#rdb')).to_contain_text('가상 보안 기록 시작',timeout=30000);ok('actual TOTP unlocks original 30 home and reads local DB')
  page.locator('#lab-history').click();expect(page.locator('#lab-events')).to_contain_text('read allow');ok('actual access history shown')
  page.locator('#lab-label').fill('가상 보안 기록 수정');page.locator('#lab-save').click()
  expect(page.locator('#lab-status')).to_contain_text('서버 저장·재조회 완료');expect(page.locator('#rdb')).to_contain_text('가상 보안 기록 수정',timeout=20000);ok('save and independent re-read in original home')
  expect(page.locator('#lab-events')).to_contain_text('update allow')
  assert sql(f"select label from lab_private.record where id='{rid}'")=='가상 보안 기록 수정'
  assert int(sql(f"select count(*) from lab_private.access_log where actor='{owner}' and operation='update' and outcome='allow'"))==1;ok('database confirms updated record and exactly one update audit')
  page.set_viewport_size({'width':390,'height':844});expect(page.locator('#lab-panel')).to_be_visible();ok('mobile viewport security panel visible')
  page.reload(wait_until='domcontentloaded');expect(page.locator('#lab-email')).to_be_visible();expect(page.locator('#rdb')).to_have_count(0);ok('reload clears browser data and requires new login')
  sign_in();expect(page.locator('#rdb')).to_have_count(0);expect(page.locator('#lab-seed')).to_have_count(0);ok('existing verified factor required again')
  time.sleep(31-time.time()%30)
  page.locator('#lab-code').fill(code(seed));page.locator('#lab-verify').click()
  expect(page.locator('#rdb')).to_contain_text('가상 보안 기록 수정',timeout=30000);ok('new AAL2 session reads persisted record')
  page.locator('#lab-lock').click();expect(page.locator('#rdb')).to_have_count(0);expect(page.locator('#lab-panel')).to_have_count(0);ok('logout removes original screen and security panel')
  page.clock.install();sign_in();time.sleep(31-time.time()%30);page.locator('#lab-code').fill(code(seed));page.locator('#lab-verify').click()
  expect(page.locator('#rdb')).to_contain_text('가상 보안 기록 수정',timeout=30000)
  page.clock.fast_forward(1801000);expect(page.locator('#rdb')).to_have_count(0,timeout=10000);expect(page.locator('#lab-panel')).to_have_count(0);ok('simulated 30-minute browser timer removes screen and security panel')
  print('External requests blocked:',len(external),flush=True);print('UI RESULT',n,'PASS',flush=True)
 except Exception:
  print('UI failure after',n,'checks; page error classes:',errors,flush=True)
  raise
 finally: browser.close()
