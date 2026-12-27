# 28차 저장 시험: 업무 화면. 서버와 Google은 이 파일이 흉내 낸다. 실제 주소에는 하나도 닿지 않는다.
#   python3 save28hub.py 1440   (화면 폭)     SITE=out/site 자리
import sys,os,json,re,hashlib,mimetypes,urllib.parse as U,base64,random,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 1440;O=os.environ.get('SITE','/tmp/s30/save');H='https://admin.wdwave.kr';HUB='https://tiwgzmmizmkbvbyfgmyw.supabase.co';bad=cnt=0
# SEP=1: 이음온만의 주소에 올리는 판. 서버 문은 tests/fn.mjs가 진짜 코드로 돌린다
SEP=os.environ.get('SEP')=='1'
if SEP:H='https://ieumon.invalid'
def ok(n,v,x=''):
    global bad,cnt
    cnt+=1;bad+=not v;print('통과' if v else '실패',n,'' if v else str(x)[:700],flush=True)
sha=lambda s:hashlib.sha256(s.strip().lower().encode()).hexdigest()
D=lambda n:time.strftime('%Y-%m-%d',time.gmtime(time.time()+32400+n*86400))
ME={'id':'aaaaaaaa-0000-4000-8000-000000000001','email':'owner@example.invalid'};ROOT='virtual_root_folder_0001'
random.seed(7);T0=1764000000000;SN='가나다라마바사아자차카타파하';NC=int(os.environ.get('NC','24'))
cu=[{'id':T0+i*1000,'uid':'WD23000','created_at':'2026-03-01T00:00:00Z','updated_at':None,'data':{'id':T0+i*1000,'name':'가상'+SN[i%14]+SN[i//14%14]+('<img src=x onerror=window.__x=1>' if i==3 else ''),'phone':'010-0000-%04d'%i,'birth':'19%02d-0%d-1%d'%(60+i%40,1+i%9,i%9),'ctype':['기존고객','가망고객','소개고객'][i%3],'rrn':'%02d0%d1%d-1******'%(60+i%40,1+i%9,i%9),**({'rrnFull':'850302-2718293'} if i%5==0 else {}),'paymentMethods':[{'id':'p1','kind':'account','issuer':'가상은행','last4':'1234','accountNumber':'110222331234'}] if i%4==0 else [],'autoInsurance':[{'id':9000+i,'company':'가상손보','carNumber':'12가3456','startDate':'2026-01-10','expiryDate':D(17)}] if i%10==0 else [],'updated':'2026-11-01T00:00:00Z'}} for i in range(NC)]
if NC>8:cu[7]['data'].pop('birth');cu[8]['data']['phone']=None;cu[6]['data']['famRepId']=str(cu[5]['id']);cu[6]['data']['famRel']='배우자'
cm=[];ct=[];cl=[]
for i,c in enumerate(cu):
    for k in range(random.randint(0,9)):
        n=T0+10**9+i*1000+k;nx=k==0 and i%6==0;body='[업무 제목: 안부 전화]\n[처리 상태: %s]\n\n가상 상담 내용 %d'%(['진행 중','완료'][k%2],k)
        cm.append({'id':n,'uid':'WD23000','customer_id':c['id'],'type':['전화','기타','자료전달'][k%3],'date':D(-k*9),'content':body if k%4 else None,'file_name':None,'next_date':D(i%5-2) if nx else None,'next_content':'다시 전화하기' if nx else None,'no_next_contact':not nx,'contact_done':False,'created_at':D(-k*9)+'T01:00:00Z','updated_at':None,'data':{'id':n,'type':'전화','content':body,'date':D(-k*9),**({'nextDate':D(i%5-2),'nextContent':'다시 전화하기'} if nx else {'noNextContact':True})}})
    for k in range(i%4):
        n=T0+2*10**9+i*1000+k;ct.append({'id':n,'uid':'WD23000','customer_id':c['id'],'created_at':'2026-04-01T00:00:00Z','data':{'id':n,'insurer':'가상손보','product':'가상 종합보험 '+str(k),'fee':'52,000','contract_date':'2024-0%d-11'%(1+k),'status':'정상유지','insurance_purpose':'health'}})
    if i%9==0:
        n=T0+3*10**9+i;cl.append({'id':n,'uid':'WD23000','customer_id':c['id'],'date':D(-3),'content':'가상 통원','status':'접수전','created_at':D(-3)+'T00:00:00Z','data':{'id':n,'date':D(-3),'content':'가상 통원','status':'접수전','attachments':[{'fileName':'가상.pdf'}]}})
# 실제 자료 모양: 같은 약속 두 번, 저장용 글, 오래 지난 것, 마친 연락, 회신 대기 많음
def rec(j,i,nd,nx,done=False,st='진행 중'):
    n=T0+5*10**9+j;b='[다음 진행 목표: 고객연락]\n[업무 제목: 가상 상담]\n[처리 상태: %s]\n\n가상'%st
    return {'id':n,'uid':'WD23000','customer_id':cu[i]['id'],'type':'보험상담','date':D(-200),'content':b,'next_date':nd,'next_content':nx,'no_next_contact':False,'contact_done':done,'created_at':D(-200)+'T01:00:00Z','updated_at':None,'data':{'id':n,'type':'보험상담','content':b,'date':D(-200),'nextDate':nd,'nextContent':nx,'contactDone':done}}
RAW=lambda d:'[다음 상담일] %s 14:30\n[상담 방식] 대면\n[다음 상담에서 확인·준비할 내용] 설계제안서'%d
if NC>104:cm+=[rec(1,100,D(0),RAW(D(0))),rec(2,100,D(0),RAW(D(0))),rec(3,101,D(-156),RAW(D(-156))),rec(4,101,D(-156),RAW(D(-156))),rec(5,102,D(-150),''),rec(6,102,D(-150),''),rec(7,103,D(0),'마친 연락 가상',True,'완료'),rec(8,104,D(-155),'[준비 내용] 설계제안서\n[고객 약속일] '+D(-154)+' 22:49\n[상담 방식] 대면')]
DB={'wd_partners_customers':cu,'wd_partners_communications':cm,'wd_partners_contracts':ct,'wd_partners_claim_records':cl,'wd_partners_design_requests':[{'id':T0+4*10**9,'uid':'WD23000','customer_id':cu[1]['id'],'customer_name':cu[1]['data']['name'],'ins_type':'손해보험','done':False,'date':D(-1),'data':{'id':T0+4*10**9,'custId':cu[1]['id'],'custName':cu[1]['data']['name'],'insType':'손해보험','opinion':'가상 설계','companies':[{'id':'KB손해보험','name':'KB손해보험','type':'손보','status':'전달완료'}],'date':D(-1)}}],
 'wd_partners_todos':[{'id':1,'uid':'WD23000','txt':'허브에 적은 가상 할 일','date':D(0),'done':False},{'id':2,'uid':'WD23000','txt':'마친 일','date':D(0),'done':True},{'id':3,'uid':'WD23000','txt':'옛 가상 할 일','date':D(-180),'done':False},{'id':4,'uid':'WD23000','txt':'날짜 없는 가상 할 일','date':'','done':False},{'id':5,'uid':'WD23000','txt':'구글 가상 할 일 2','date':D(0),'done':False}],'wd_partners_quickmemo':[{'uid':'WD23000','date':D(0),'content':'허브에 적은 가상 메모'}],'wd_partners_managers':[]}
DB['wd_partners_design_requests']+=[{'id':T0+4*10**9+j,'uid':'WD23000','customer_id':cu[j%len(cu)]['id'],'customer_name':'','ins_type':'손해보험','done':False,'date':D(-j*6),'data':{'id':T0+4*10**9+j,'custId':cu[j%len(cu)]['id'],'insType':'손해보험','opinion':'가상 설계','companies':[{'id':x,'name':x,'type':'손보','status':'전달완료'} for x in('삼성화재','현대해상')],'date':D(-j*6)}} for j in range(1,13)]
FO='application/vnd.google-apps.folder';FS=[]
post=[];ctl={'hq':200,'user':ME,'cut':0,'scope':None,'short':0,'mix':0,'gmail':'owner@gmail.invalid','slow':0};net=[]
def js(r,v,s=200,h={}):r.fulfill(status=s,body='' if v is None else json.dumps(v),headers={'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Expose-Headers':'content-range',**h})

import datetime,threading
CP=lambda x:json.loads(json.dumps(x))
MERGE={'customers':['id'],'contracts':['id'],'communications':['customer_id','id'],'design_requests':['id']}
PK={**MERGE,'todos':['id'],'quickmemo':[],'preferences':['kind'],'home_flow':['work_date'],'coverage_history':['customer_id','digest'],'terms_links':['customer_id','contract_id','digest'],'sales_months':['month'],'terms_catalog':['digest']}
TB={'wd_test_'+k:[] for k in PK};KEYS={'wd_test_'+k:v for k,v in PK.items()};KEYS['wd_ieumon_records']=['customer_id','kind']
if not os.environ.get('NOROOM'):TB['wd_ieumon_records']=[]
for t in('customers','contracts','communications','design_requests','todos','quickmemo','claim_records','consultations','preferences','home_flow','hub_system_accounts'):TB['wd_partners_'+t]=DB.setdefault('wd_partners_'+t,[]);KEYS['wd_partners_'+t]={'claim_records':['customer_id','id'],'consultations':['id'],'hub_system_accounts':['company_type','company_name'],**PK}[t]
O0={t:{json.dumps([str(x[k]) for k in KEYS[t]]):json.dumps(x,sort_keys=True) for x in DB[t]} for t in DB if t in KEYS}
def TT(t):
    t='wd_partners_'+t if 'wd_partners_'+t in DB else 'wd_test_'+t
    return TB[t] if t.startswith('wd_test_') else [x for x in DB[t] if O0[t].get(json.dumps([str(x[k]) for k in KEYS[t]]))!=json.dumps(x,sort_keys=True)]
OWN=lambda:[x for x in TB['wd_ieumon_records'] if x['kind'].split(':')[0] not in('claim','consult')]

XC=T0+900000;N0='2026-12-20T00:00:00+00:00';N1='2026-12-24T00:00:00+00:00'
TB['wd_test_customers']+=[{**CP(cu[1]),'id':XC,'updated_at':N0,'data':{**CP(cu[1]['data']),'id':XC,'name':'테스트손님','rrnFull':'8503022718293'}},{**CP(cu[14]),'updated_at':N0,'data':{**CP(cu[14]['data']),'phone':'010-9999-0000'}}]
cu[14]['updated_at']=N1
XK=T0+900001;TB['wd_test_contracts']+=[{'id':XK,'uid':'WD23000','customer_id':XC,'created_at':N0,'updated_at':N0,'insurer':'가상손보','product':'테스트 보험','status':'정상유지','data':{'id':XK,'insurer':'가상손보','product':'테스트 보험','fee':'10,000','status':'정상유지','insurance_purpose':'health'}}]
def mkc(n,i,t,at=None):return {'id':n,'uid':'WD23000','customer_id':cu[i]['id'] if i<999 else XC,'type':'기타','date':D(-1),'content':t,'file_name':None,'next_date':None,'next_content':None,'no_next_contact':True,'contact_done':False,'created_at':N0,'updated_at':at,'data':{'id':n,'type':'기타','content':t,'date':D(-1),'noNextContact':True}}
CA,CB,CC2=T0+910001,T0+910002,T0+910003;cm+=[mkc(CA,13,'본 자리 글',N0),mkc(CB,13,'지울 글',N0),mkc(CC2,13,'지울 글 둘',N0)]
TB['wd_test_communications']+=[mkc(CA,13,'테스트에서 고친 글',N1),mkc(CB,13,'지울 글 테스트판',N1)]
TB['wd_test_quickmemo'][:]=[{'uid':'WD23000','date':D(0),'content':'테스트 자리 옛 메모','updated_at':N0}];DB['wd_partners_quickmemo'][0]['updated_at']=N1
TB['wd_test_todos']+=[{'id':77,'uid':'WD23000','txt':'테스트에만 있는 할 일','date':D(0),'done':False,'created_at':N0,'updated_at':N0}]
def leg(c,k,d):return {'uid':'WD23000','customer_id':c,'kind':k,'data':d,'created_at':N0,'updated_at':N0}
LC=T0+920001;TB['wd_ieumon_records']+=[leg(cu[4]['id'],'cust',{'cu':{'he':{'q':'28차 건강'}}}),leg(0,'room',{'s':{'memo':'28차 메모'}}),leg(cu[12]['id'],'claim:'+str(LC),{'row':{'id':LC,'uid':'WD23000','customer_id':cu[12]['id'],'date':D(-2),'content':'28차 청구','status':'접수전','created_at':N0,'data':{'id':LC,'date':D(-2),'content':'28차 청구','status':'접수전'}}})]
DB['wd_partners_hub_system_accounts']+=[{'id':'aaaaaaaa-1111-4111-8111-000000000001','uid':'WD23000','company_type':'손해보험','company_name':'삼성화재','carrier_code':'9001011234567','login_id':'','login_pw':'pw<1234567890123>','updated_at':N0}]

OLD=lambda:json.dumps({t:[x for x in TB[t] if t!='wd_ieumon_records' or x['kind'].split(':')[0] in('claim','consult')] for t in TB if t.startswith('wd_test_') and t.split('_')[-1] not in('history','links','months') or t=='wd_ieumon_records'},sort_keys=True)
OLD0=OLD();[O0[t].update({json.dumps([str(x[k]) for k in KEYS[t]]):json.dumps(x,sort_keys=True) for x in DB[t]}) for t in O0]
ORG=json.dumps(DB,sort_keys=True);wr=[];ctl['lose']=0;ctl['fail']=0;ctl['race']=None
def rows(t):
    return TB[t] if t in TB else DB.get(t)
# 실제 DB의 값 제한(2026-12-26 노아가 확인한 158줄)과 같은 것만 받는다. 어기면 서버처럼 23514로 돌려보낸다
def LIMIT(t,x):
    J=lambda v:'object' if isinstance(v,dict) else 'array' if isinstance(v,list) else 'string' if isinstance(v,str) else 'null';k=x.get('kind');d=x.get('data')
    if t=='wd_partners_preferences':return k in('copy_templates','copy_contact','reader_favorites') and J(d)==('string' if k=='copy_contact' else 'array')
    if t=='wd_ieumon_records':return bool(re.fullmatch(r'[A-Za-z0-9_:.-]{1,120}',k or '')) and d is not None and len(json.dumps(d,ensure_ascii=False).encode())<=1000000
    if t=='wd_partners_consultations':return x.get('consultation_status','진행 중') in('진행 중','완료','보류') and 0<=(x.get('current_step') or 0)<=8 and x['uid']=='WD23000'
    if t=='wd_test_coverage_history':return bool(re.fullmatch('[a-f0-9]{64}',x['digest'])) and J(x['snapshot'])=='object' and 1<=len(x['snapshot'].get('contracts') or [])<=500 and any(c['id']==x['customer_id'] for c in DB['wd_partners_customers']+TB['wd_test_customers'])
    if t=='wd_test_sales_months':return bool(re.fullmatch(r'\d{4}-(0[1-9]|1[0-2])',x['month'])) and J(x['plan'])=='object'
    return True
NODEL=('wd_ieumon_records','wd_test_coverage_history')
def pg(r,q,u):
    t=u.path.split('/')[-1];m=q.method;Q=U.parse_qsl(u.query);a=rows(t)
    if a is None:return js(r,{'code':'PGRST205','message':'no'},404)
    flt=[(k,v) for k,v in Q if k not in('select','order','offset','limit')];S=lambda v:'' if v is None else str(v).lower() if isinstance(v,bool) else str(v)
    hit=[x for x in a if all((x.get(k) is None) if v=='is.null' else S(x.get(k))==v[3:] for k,v in flt)]
    if m=='GET':
        d=dict(Q);hit=sorted(hit,key=lambda x:[S(x.get(z)) for z in d.get('order','uid').split(',')]);o=int(d.get('offset',0));b=hit[o:o+int(d.get('limit',500))];return js(r,b,200,{'Content-Range':f'{o}-{o+len(b)-1}/{len(hit)}'})
    b=json.loads(q.post_data) if q.post_data else None;wr.append((m,t,b,u.query))
    if t not in TB:return js(r,{'code':'42501'},403)
    if ctl['race']:f=ctl['race'];ctl['race']=None;f();hit=[x for x in rows(t) if all((x.get(k) is None) if v=='is.null' else S(x.get(k))==v[3:] for k,v in flt)]
    if ctl['fail']:ctl['fail']-=1;return r.abort()
    if m=='POST':
        if any(all(S(x[k])==S(b[k]) for k in KEYS[t]) for x in a):return js(r,{'code':'23505'},409)
        if not LIMIT(t,b):wr.append(('x',t,b,'값 제한'));return js(r,{'code':'23514'},400)
        x={'created_at':datetime.datetime.utcnow().isoformat()+'+00:00','updated_at':None,**b};TB[t].append(x);hit=[x]
    elif m=='PATCH':
        if any(not LIMIT(t,{**x,**b}) for x in hit):wr.append(('x',t,b,'값 제한'));return js(r,{'code':'23514'},400)
        for x in hit:x.update(b)
    elif m=='DELETE':
        if t in NODEL:return js(r,{'code':'42501'},403)
        if t in ctl.get('rlsdel',()):return js(r,[],200)
        if t in ctl.get('nodel',()):return js(r,{'code':'42501'},403)
        for x in hit:TB[t].remove(x)
    else:return js(r,{},405)
    if ctl['lose']:ctl['lose']-=1;return r.abort()
    js(r,CP(hit),200)
HT='h.'+base64.urlsafe_b64encode(json.dumps({'sub':ME['id'],'exp':int(time.time())+7200}).encode()).decode().rstrip('=')+'.s'
def api(r):
    q=r.request;u=U.urlparse(q.url);Q=dict(U.parse_qsl(u.query));m=q.method
    if u.scheme in('data','blob'):return r.continue_()
    if m!='OPTIONS':net.append((m,u.scheme+'://'+u.netloc+u.path,u.query,q.headers.get('authorization','')))
    if q.url.startswith(H):
        if u.path=='/':return r.fulfill(body='<!doctype html><title>prod</title>',content_type='text/html')
        f=O+U.unquote(u.path).removeprefix('' if SEP else '/ieumon-read-test')
        if not os.path.isfile(f):return r.fulfill(status=404,body='x')
        d=open(f,'rb').read()
        if f.endswith('/link.js'):
            t=d.decode()
            for k,v in(*(()if SEP else(('owner',sha(ME['id'])),('mail',sha(ME['email'])))),('gmail',sha('owner@gmail.invalid')),('root',sha(ROOT))):t,n=re.subn(r"\b"+k+r":'[0-9a-f]{64}'",f"{k}:'{v}'",t);assert n==1,k
            d=t.encode()
        if f.endswith('/app.js'):t=d.decode();assert t.count('\nRL=window.IELINK?')==1;d=t.replace('\nRL=window.IELINK?','\nwindow.__t={C,X,CUX,S:()=>S,EG:()=>EG,RL:()=>RL};RL=window.IELINK?').encode()
        return r.fulfill(body=d,content_type=mimetypes.guess_type(f)[0] or 'text/plain')
    if SEP and u.path=='/functions/v1/ieumon-read':return r.abort() if ctl['cut'] else fn(r,q)
    if SEP and u.netloc==U.urlparse(HUB).netloc:net.append(('밖',q.url,'',''));return r.abort()
    if m=='OPTIONS':return r.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*, authorization','Access-Control-Allow-Methods':'*'})
    if q.url=='https://accounts.google.com/gsi/client':return r.fulfill(content_type='text/javascript',body="window.google={accounts:{oauth2:{initTokenClient:c=>({requestAccessToken(){(window.__gs??=[]).push({s:c.scope,i:c.include_granted_scopes});const d=window.__deny;setTimeout(()=>d?c.error_callback({type:'popup_closed'}):c.callback({access_token:'gtok.'+'a'.repeat(40),expires_in:3599,scope:window.__scope||c.scope}),20)}})}}};")
    if ctl['cut']:return r.abort()
    if u.netloc==U.urlparse(HUB).netloc:
        if u.path=='/functions/v1/wd09-hq-owner-test' and q.headers.get('origin')!=H:return js(r,{},403)
        if u.path=='/functions/v1/wd09-hq-owner-test':return js(r,{'access_token':HT,'refresh_token':'r'} if ctl['hq']==200 else {},ctl['hq'])
        if u.path=='/auth/v1/user':return js(r,ctl['user'])
        if u.path=='/auth/v1/logout':return js(r,None,204)
        if '/storage/v1/object/' in u.path:return r.fulfill(body='가상 첨부',content_type='application/pdf',headers={'Access-Control-Allow-Origin':'*'})
        return pg(r,q,u)
    if u.path=='/v1/userinfo':return js(r,{'email':ctl['gmail'],'email_verified':True})
    if u.netloc=='tasks.googleapis.com':return js(r,{'items':[{'id':'L1','title':'내 할 일'}]} if u.path.endswith('/lists') else {'items':[{'id':'t%d'%i,'title':'구글 가상 할 일 %d'%i,'due':D(i-2)+'T00:00:00.000Z','status':'needsAction'} for i in range(9)]+[{'id':'z','title':'마친 구글 일','status':'completed'}]})
    if '/calendar/v3/' in u.path:return js(r,{'items':[{'id':'me','primary':True}]} if u.path.endswith('calendarList') else {'items':[{'id':'e1','iCalUID':'e1','summary':'가상 약속','start':{'dateTime':D(0)+'T14:00:00+09:00'},'status':'confirmed'},{'id':'e2','summary':'하루 일정','start':{'date':D(2)}}]})
    if u.path=='/drive/v3/files':
        s=Q['q'];p=re.search(r"'([^']+)' in parents",s)[1];a=[x for x in FS if x[1]==p and("mimeType = '"+FO not in s or x[3]==FO)and("name contains 'WD'" not in s or 'WD' in x[2])];return js(r,{'files':[{'id':x[0],'name':x[2],'mimeType':x[3],'webViewLink':x[4]} for x in a]})
    net.append(('밖',q.url,'',''));r.abort()
jwt=lambda sid='s1',exp=3600,sub='hq1':'h.'+base64.urlsafe_b64encode(json.dumps({'sub':sub,'session_id':sid,'exp':int(time.time())+exp,'amr':[{'method':'oauth'}]}).encode()).decode().rstrip('=')+'.s'
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':844 if W<500 else 900},timezone_id='Asia/Seoul',has_touch=W<900,accept_downloads=True);c.route('**/*',api);er=[]
    c.add_init_script(path='/tmp/mg/init.js')
    prod=c.new_page();prod.goto(H+'/');prod.evaluate("t=>localStorage.setItem('wd-admin-auth-v1',JSON.stringify({access_token:t,user:{id:'hq1'}}))",jwt())
    g=c.new_page();g.on('pageerror',lambda e:er.append((e.stack or str(e))[:700]));g.on('dialog',lambda d:d.accept());csp=[];g.on('console',lambda m:csp.append(m.text[:200]) if 'Content Security' in m.text else None)
    T=lambda e,*a:g.evaluate('a=>{const {C,X,CUX}=__t,S=__t.S(),EG=__t.EG(),RL=__t.RL(),G=CUX.g;return '+e+'}',a[0] if a else None);txt=lambda q:g.evaluate("s=>document.querySelector(s)?.innerText||''",q);J=g.evaluate
    A=lambda k,w=300:(J("k=>{const b=document.createElement('button');b.dataset.a=k;document.body.append(b);b.click();b.remove()}",k),g.wait_for_timeout(w))
    def go():
        g.goto(H+'/ieumon-read-test/index.html');g.wait_for_timeout(600);g.click('.gg');g.wait_for_selector('.rdb',state='attached',timeout=8000);g.wait_for_timeout(1200)
    kof=lambda i:J("id=>Object.keys(C).find(k=>EG&&String(C[k].id??k).includes(String(id)))||''",i)
    def F(**k):
        for i,v in k.items():
            t=J("i=>document.getElementById(i)?.tagName",i)
            if t=='SELECT':g.select_option('#'+i,v)
            elif t:J("([i,v])=>{const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}",[i,v])
            else:raise Exception('없음 '+i)
#BODY
    K=lambda i:T("Object.keys(C).find(k=>C[k].n===a)||''",i if isinstance(i,str) else '가상'+SN[i%14]+SN[i//14]);cid=lambda i:cu[i]['id'];P=lambda t,i:next((x for x in DB['wd_partners_'+t] if str(x['id'])==str(i)),None);sh=lambda:txt('#sheet');q=lambda w=900:g.wait_for_timeout(w)
    ix=lambda k,e:T("(S.logs[a[0]]||[]).findIndex(l=>String(l.eid)===String(a[1]))",[k,e]);TR=lambda:[x for x in OWN() if x['kind'].startswith('trash:') and x['data'].get('items')];DEL=lambda o:[x[1] for x in wr[o:] if x[0]=='DELETE'];PART=os.environ.get('PART','1')
    SB=lambda js_,a=None:(J("([f,a])=>{const w=document.querySelector('#eng iframe').contentWindow;return (new Function('sb','w','a','return ('+f+')'))(w.__WD_MOCK_SB__,w,a).then(async r=>r?.data instanceof w.Blob||r?.data instanceof Blob?{data:await r.data.text()}:JSON.parse(JSON.stringify(r)))}",[js_,a]),g.wait_for_timeout(150))[0]
    def eng(e):
        A(f'eng:{e}',200);g.wait_for_function("document.querySelector('#eng iframe')?.contentWindow?.__WD_MOCK_SB__&&document.body.classList.contains('engo')",timeout=15000);q(1500)
    NU=lambda x:{k:v for k,v in(x or {}).items() if k not in('updated_at','created_at')}
    go();ok('들어오는 것만으로 보내지 않음',not wr,wr[:2]);x=K('테스트손님')
    # ===== 매니저 전용수첩: 대표 링크 → 매니저 회신 → 저장 → 재조회 → 대표 확인 =====
    import os as _o;SH='/tmp/mg/shot';_o.makedirs(SH,exist_ok=True);WW=W
    OWNR=lambda:[x for x in TB['wd_ieumon_records'] if x['customer_id']==0]
    def link(co,pin,renew=0):
        A(f'mv:{co}:main',700);F(mlp=pin);A(f'mlk:{1 if renew else 0}',1500);return J("()=>document.querySelector('#mlu')?.value||''")
    la=link('삼성화재','2468');ok('대표: 삼성화재 매니저 고정 링크가 나옴','manager-notebook.html#t=' in la,txt('#mlo'));g.screenshot(path=f'{SH}/{WW}_1_대표_링크.png')
    ok('  링크 줄은 사무실 줄에 비밀번호 원문 없이 저장',any(x['kind'].startswith('mgrlink:') and '2468' not in json.dumps(x) for x in OWNR()))
    la2=link('삼성화재','');ok('  다시 눌러도 같은 고정 링크',la2==la,(la,la2));A('shut')
    lb=link('현대해상','1357');A('shut');ok('대표: 현대해상 매니저 링크는 따로',lb and lb!=la)
    nm=[c['data']['name'] for c in cu]
    def mpage(u):
        p1=c.new_page();p1.on('pageerror',lambda e:er.append('매니저:'+str(e)));p1.goto(u);p1.wait_for_timeout(900);return p1
    m1=mpage(la);ok('매니저 A: 비밀번호 먼저 물음',m1.locator('#pw').count()==1)
    m1.fill('#pw','0000');m1.click('#pwgo');m1.wait_for_timeout(900);ok('  틀린 비밀번호 막힘','맞지 않아요' in m1.inner_text('main'))
    m1.fill('#pw','2468');m1.click('#pwgo');m1.wait_for_timeout(1500);n1=m1.locator('.n-row').count();body=m1.inner_text('body')
    ok('매니저 A: 삼성화재로 보낸 의뢰만 보임',n1>=1 and '삼성화재' in body,body[:300]);ok('  고객 이름은 보이지 않음',not any(n in body for n in nm if n));m1.screenshot(path=f'{SH}/{WW}_2_매니저A_목록.png',full_page=False)
    m1.click('.n-row >> nth=0');m1.wait_for_timeout(400);rid=J("()=>0") ;m1.fill('#rf','가상_건강보험_제안서.pdf');m1.fill('#rm','98500')
    for u,v in(('ex','없음'),('load','없음'),('cap','문제 없음'),('etc','필요')):m1.click(f'[data-u="{u}"][data-v="{v}"]')
    m1.fill('#rs','진단비 위주로 맞췄습니다.');m1.screenshot(path=f'{SH}/{WW}_3_매니저A_회신쓰기.png',full_page=True);m1.click('#sv');m1.wait_for_timeout(1500)
    mr=[x for x in OWNR() if x['kind'].startswith('mgr:o')];ok('매니저 A 회신이 이음온 기록 표에 한 줄로 저장',len(mr)==1 and mr[0]['data']['rp']['fee']=='98,500','|'.join(m1.inner_text('main').split('\n')[:3]))
    key=mr[0]['data']['key'] if mr else '';m1.screenshot(path=f'{SH}/{WW}_4_매니저A_보냄.png',full_page=True)
    m1.reload();m1.wait_for_timeout(1500);ok('  새로고침해도 비밀번호 다시 안 묻고 회신이 남음',m1.locator('#pw').count()==0 and '회신한 의뢰 1' in m1.inner_text('.n-tabs'))
    st=m1.evaluate("async id=>{const r=await fetch('https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/manager-notebook',{method:'POST',body:JSON.stringify({op:'reply',token:new URLSearchParams(location.hash.slice(1)).get('t'),pin:'2468',id,reply:{file:'x.pdf',fee:1,uw:{ex:'없음',load:'없음',cap:'문제 없음',etc:'없음'}}})});return r.status}",key.split('|')[0]);ok('  같은 의뢰에 두 번 회신 막힘',st==409 and len([x for x in OWNR() if x['kind'].startswith('mgr:o')])==1,st)
    # 두 번째 요청: 대표님이 같은 보험사에 새 의뢰를 보냄 (통합 설계의뢰 표에 한 줄 더)
    nid=T0+4*10**9+77;DB['wd_partners_design_requests'].append({'id':nid,'uid':'WD23000','customer_id':cu[3]['id'],'customer_name':cu[3]['data']['name'],'ins_type':'생명보험','done':False,'date':D(0),'data':{'id':nid,'custId':cu[3]['id'],'custName':cu[3]['data']['name'],'insType':'생명보험','opinion':'두 번째 요청: 종신 비교','companies':[{'id':'삼성화재','name':'삼성화재','type':'손보','status':'전달완료'}],'date':D(0)}})
    m1.reload();m1.wait_for_timeout(1500);ok('같은 링크로 두 번째 요청이 들어옴',m1.locator('.n-row').count()==n1 and '종신 비교' in (m1.click('.n-row >> nth=0'),m1.wait_for_timeout(300),m1.inner_text('main'))[2],'')
    m1.screenshot(path=f'{SH}/{WW}_4b_매니저A_두번째요청.png');ok('  두 번째 요청에도 고객 이름 없음',cu[3]['data']['name'] not in m1.inner_text('body'))
    m2=mpage(lb);m2.fill('#pw','1357');m2.click('#pwgo');m2.wait_for_timeout(1500);b2=m2.inner_text('body');ok('매니저 B: 현대해상 수첩에는 A의 회신이 없음','현대해상' in b2 and '회신한 의뢰 0' in m2.inner_text('.n-tabs'),b2[:200])
    st=m2.evaluate("async id=>{const r=await fetch('https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/manager-notebook',{method:'POST',body:JSON.stringify({op:'reply',token:new URLSearchParams(location.hash.slice(1)).get('t'),pin:'1357',id:'o'+id,reply:{file:'x.pdf',fee:1,uw:{ex:'없음',load:'없음',cap:'문제 없음',etc:'없음'}}})});return r.status}",nid);ok('  매니저 B는 삼성화재 의뢰에 회신 못 함',st==403,st);m2.screenshot(path=f'{SH}/{WW}_5_매니저B_목록.png')
    # 대표 확인: 이음온을 다시 열면 같은 의뢰 번호에 회신이 붙음
    go();q=T("(()=>{const q=S.rq.find(q=>q.oq&&('o'+q.oq.id+'|'+q.co)===a);return q?[q.id,q.st,q.rp?.fee,q.rp?.via,q.oq.id]:null})()",key);ok('대표: 이음온 같은 의뢰에 매니저 회신이 붙음',q and q[1]==2 and q[2]=='98,500' and q[3]=='링크',q)
    if q:A(f'rqv:{q[0]}',600);ok('  회신 보기에 보험료와 인수사항','98,500' in sh() and '추가 서류' in sh(),sh()[:200]);g.screenshot(path=f'{SH}/{WW}_6_대표_회신확인.png')
    A('shut');T("RL.flush()");g.wait_for_timeout(1500);go();q2=T("(()=>{const q=S.rq.find(q=>q.oq&&('o'+q.oq.id+'|'+q.co)===a);return q?[q.st,q.rp?.fee]:null})()",key);ok('  이음온을 다시 열어도 그대로, 회신 줄 1개',q2==[2,'98,500'] and len([x for x in OWNR() if x['kind'].startswith('mgr:o')])==1,q2)
    # 새 링크로 바꾸면 예전 링크 끊김
    ln=link('삼성화재','8642',1);A('shut');m1.reload();m1.wait_for_timeout(1500);ok('새 링크로 바꾸면 예전 링크는 끊김','끊긴 링크' in m1.inner_text('main') and ln!=la,m1.inner_text('main')[:100])
    m3=mpage(ln);m3.fill('#pw','8642');m3.click('#pwgo');m3.wait_for_timeout(1500);ok('  새 링크로 예전 회신 이력이 이어짐','회신한 의뢰 1' in m3.inner_text('.n-tabs'))
    ok('기존 고객·계약·상담 자료는 그대로',[x for x in wr if x[1]!='wd_ieumon_records' and x[0]!='x' and x[1]!='wd_partners_design_requests']==[],[(x[0],x[1]) for x in wr if x[1]!='wd_ieumon_records'][:4])
    ok('오류 없음',not er,er[:2]);ok('실제 DB의 값 제한에 걸린 저장 없음',not[w for w in wr if w[0]=='x'],[w for w in wr if w[0]=='x'][:3]);ok('CSP 막힘 없음',not[c for c in csp if 'wikimedia' not in c and 'logo_drive' not in c],[c for c in csp if 'wikimedia' not in c and 'logo_drive' not in c][:3]);ok('정해 둔 곳 밖으로 나간 것 없음',not[n for n in net if n[0]=='밖' and 'pretendard' not in n[1]]);ok('옛 자리는 한 글자도 바뀌지 않음',OLD()==OLD0);print(f'{cnt-bad}/{cnt}');sys.exit(bad)
    print(f'{cnt-bad}/{cnt}');sys.exit(bad)
