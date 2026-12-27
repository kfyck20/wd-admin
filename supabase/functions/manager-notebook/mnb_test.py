import json,sys
from playwright.sync_api import sync_playwright
H='https://admin.wdwave.kr';PAGE=open('/home/user/wd-admin/manager-notebook.html',encoding='utf-8').read()
DB={'A':{'pin':'2468','company':'가상화재','role':'main','live':True},'B':{'pin':'1357','company':'가상생명','role':'main','live':True},'X':{'pin':'0000','company':'가상화재','role':'main','live':False}}
RQ=[{'id':'R0001','mgr':'A','date':'12.20','kind':'새 설계','ask':'40대 여성, 암·뇌·심장 진단비 위주, 월 10만원 안','reply':None},
    {'id':'R0002','mgr':'A','date':'12.22','kind':'설계 수정','ask':'갱신형 빼고 비갱신형으로','reply':None},
    {'id':'R0003','mgr':'B','date':'12.23','kind':'비교','ask':'다른 매니저 의뢰','reply':None}]
log=[]
def api(route):
    b=json.loads(route.request.post_data or '{}');t=DB.get(b.get('token'))
    def out(s,j):route.fulfill(status=s,content_type='application/json',body=json.dumps(j,ensure_ascii=False))
    if not t:return out(401,{'code':'PIN','message':'링크가 올바르지 않아요.'})
    if not t['live']:return out(410,{'code':'GONE','message':'끊긴 링크'})
    if b.get('pin')!=t['pin']:return out(401,{'code':'PIN','message':'비밀번호'})
    mine=[r for r in RQ if r['mgr']==b['token']]
    if b['op']=='resolve':return out(200,{'company':t['company'],'role':t['role'],'requests':[{k:v for k,v in r.items() if k!='mgr'} for r in mine]})
    if b['op']=='reply':
        r=next((x for x in mine if x['id']==b.get('id')),None)
        if not r:log.append('남의의뢰차단');return out(403,{'code':'NO','message':'볼 수 없는 의뢰예요.'})
        if r['reply']:log.append('중복차단');return out(409,{'code':'DUP','message':'이미 회신했어요.'})
        r['reply']={**b['reply'],'at':'12.27 17:10'};log.append('저장');return out(200,{'ok':True})
    out(400,{'code':'OP','message':'?'})
res=[]
def ok(n,c):res.append(('통과 ' if c else '실패 ')+n)
with sync_playwright() as p:
  br=p.chromium.launch()
  for W,Hh in((1440,900),(360,780)):
    for r in RQ:r['reply']=None
    c=br.new_context(viewport={'width':W,'height':Hh},device_scale_factor=2 if W<500 else 1);g=c.new_page();er=[]
    g.on('pageerror',lambda e:er.append(str(e)))
    c.route('**/*',lambda rt:rt.fulfill(status=200,content_type='text/html',body=PAGE) if rt.request.url.startswith(H+'/manager-notebook.html') else (api(rt) if 'functions/v1/manager-notebook' in rt.request.url else rt.abort()))
    g.goto(H+'/manager-notebook.html#t=A');g.wait_for_timeout(500);ok('비밀번호 먼저',g.locator('#pw').count()==1)
    g.fill('#pw','1111');g.click('#pwgo');g.wait_for_timeout(400);ok('틀린 비밀번호 막힘','맞지 않아요' in g.inner_text('main'))
    g.fill('#pw','2468');g.click('#pwgo');g.wait_for_timeout(500);ok('내 의뢰만 보임 2건',g.locator('.row').count()==2 and '다른 매니저' not in g.inner_text('main'))
    g.screenshot(path=f'/tmp/mn1_{W}.png')
    g.click('.row >> nth=0');g.wait_for_timeout(300);g.click('#sv');g.wait_for_timeout(200);ok('빈칸 막힘','적어 주세요' in g.inner_text('#rw'))
    g.fill('#rf','가상화재_건강보험_제안서.pdf');g.fill('#rm','98,500');g.click('[data-u="ok"]');g.fill('#rs','진단비 위주로 맞췄습니다.')
    g.screenshot(path=f'/tmp/mn2_{W}.png');g.click('#sv');g.wait_for_timeout(600);ok('회신 저장',RQ[0]['reply'] and RQ[0]['reply']['fee']==98500 and '회신을 보냈어요' in g.inner_text('main'))
    g.reload();g.wait_for_timeout(700);ok('새로고침 뒤 비밀번호 다시 안 물음',g.locator('#pw').count()==0)
    ok('새로고침 재조회: 대기 1 완료 1','회신 대기 1' in g.inner_text('.tabs') and '회신 완료 1' in g.inner_text('.tabs'))
    g.click('[data-t="done"]');g.wait_for_timeout(200);g.click('.row');g.wait_for_timeout(300);ok('보낸 회신 다시 보임','98,500원' in g.inner_text('main') and '표준 인수' in g.inner_text('main'))
    g.screenshot(path=f'/tmp/mn3_{W}.png')
    st=g.evaluate("async()=>{const r=await fetch('https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/manager-notebook',{method:'POST',body:JSON.stringify({op:'reply',token:'A',pin:'2468',id:'R0003',reply:{file:'x',fee:1,uw:'ok'}})});return r.status}");ok('다른 매니저 의뢰에 회신 차단',st==403 and RQ[2]['reply'] is None)
    st=g.evaluate("async()=>{const r=await fetch('https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/manager-notebook',{method:'POST',body:JSON.stringify({op:'reply',token:'A',pin:'2468',id:'R0001',reply:{file:'x',fee:1,uw:'ok'}})});return r.status}");ok('같은 의뢰 두 번 저장 막힘',st==409 and RQ[0]['reply']['fee']==98500)
    g2=c.new_page();g2.goto(H+'/manager-notebook.html#t=X');g2.wait_for_timeout(500);ok('끊긴 예전 링크 막힘','끊긴 링크' in g2.inner_text('main'))
    ok('화면 오류 없음',not er)
    c.close()
  br.close()
print('\n'.join(res));print(log)
