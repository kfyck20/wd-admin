# 이음온 테스트실 첫 화면(둘러보기)을 지금의 이음온으로 새로 만든다. python3 tools/testroom/make.py
# 화면을 하나씩 실제로 열어 그림을 찍고 첫 화면을 쓴다. 가상 고객만 나온다. 만든 기준은 ieumon-test/made.json에 남고,
# tools/release/make.py가 올리기 전에 그 기준이 지금 TEST와 같은지 본다(다르면 멈춘다). 그래서 이음온을 올릴 때 늘 함께 바뀐다
import subprocess as sp,os,sys,json,hashlib,tempfile,threading,http.server,functools
from PIL import Image
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));OUT=ROOT+'/ieumon-test/';T='../ieumon-read-test/';D='design-test.html?see='
git=lambda *a:sp.run(['git','-C',ROOT,*a],capture_output=True,text=True,check=True).stdout.strip()
assert not git('status','--porcelain','--','ieumon-read-test'),'TEST를 먼저 커밋해 주세요(기준을 남기기 위해)'
# 보여 드릴 자리: [이름, 제목, 한 줄, 여는 길]. 새 기능이 생기면 여기에 한 줄 더하고 room/tour.js의 SEE에 자리를 적는다
G=[('고객님과 함께 봐요',[('need','보장 현황','없는 것과 모자란 것이 바로 보여요'),('age','나이별 보장','밀어 보면 그 나이의 보장이 나와요'),('prem','그림으로 쉽게','어려운 말 대신 그림 한 장'),('tell','알릴 의무','묻는 기간을 날짜로 알려 드려요')]),
 ('보험금을 챙겨요',[('claim','보험금 청구','서류부터 지급까지 놓치지 않게'),('sil','실손 계산','영수증을 적으면 예상 금액이 나와요')]),
 ('사무실에서 일해요',[('cust','고객상담실','오늘 만날 분을 바로 챙겨요'),('ins','보험사 협업실','설계를 부탁하고 회신을 모아요'),('tel','원수사 연락처','한 분이 고치면 온이가 모두에게 알려요'),('diary','업무일지','하루를 말하면 온이가 정리해요'),('card','모바일 명함','청구와 전화가 명함 하나에')]),
 ('찾고, 배우고, 드려요',[('lib','자료실','약관과 화법을 한곳에서'),('class','강의실','만나기 전, 지점장님과 1:1'),('news','이달의 소식','이번 달 달라진 것만 골랐어요'),('book','보험수첩','내 보험이 책 한 권으로','n05/index.html')])]
S=[('home',D+'home')]+[(x[0],x[3] if len(x)>3 else D+x[0]) for _,l in G for x in l]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT));threading.Thread(target=sv.serve_forever,daemon=True).start()
V={}
with tempfile.TemporaryDirectory() as tmp:
    env={**os.environ,'NODE_PATH':sp.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()}
    sp.run(['node',os.path.dirname(os.path.abspath(__file__))+'/shots.js',f'http://127.0.0.1:{sv.server_address[1]}/ieumon-read-test/',tmp,*[f'{i}=>{u}' for i,u in S]],env=env,check=True)
    os.makedirs(OUT+'tour',exist_ok=True)
    for i,_ in S:
        im=Image.open(f'{tmp}/{i}.png').convert('RGB');w=1280 if i=='home' else 720;im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS);im.save(OUT+f'tour/{i}.webp',quality=82,method=6);V[i]=hashlib.sha256(open(OUT+f'tour/{i}.webp','rb').read()).hexdigest()[:8]
pic=lambda i,alt='':f'<img src="tour/{i}.webp?v={V[i]}" alt="{alt}" loading="lazy">'
card=lambda x:f'<a class="tc" href="{T}{dict(S)[x[0]]}">{pic(x[0])}<b>{x[1]}</b><span>{x[2]}</span></a>'
ver=lambda f:hashlib.sha256(open(OUT+f,'rb').read()).hexdigest()[:8]
csp="default-src 'none'; script-src 'self'; style-src 'self' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'"
h=f'''<!doctype html>
<!-- 이음온 둘러보기. tools/testroom/make.py가 만든다(손으로 고치지 않는다). 점검 목록은 check.html -->
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="{csp}"><title>이음온 둘러보기</title>
<link rel="icon" type="image/svg+xml" href="{T}img/logo/tab.svg"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="tour.css?v={ver('tour.css')}"></head><body><main>
<header><img src="{T}img/logo/hl.svg" alt="이음온" width="148" height="50"><button id="fresh" type="button">새로고침</button></header>
<section class="hero"><div><h1>사람을 만나세요.<br>일은 온이가 맡을게요.</h1><p>보험설계사의 디지털 사무실</p><a class="btn" href="{T}{D}home">사무실 들어가 보기</a></div><a class="shot" href="{T}{D}home" tabindex="-1" aria-hidden="true">{pic('home').replace(' loading="lazy"','')}</a></section>
{''.join(f'<h2>{t}</h2><section class="tg n{len(l)}">{"".join(map(card,l))}</section>' for t,l in G)}
<p class="note">모두 가상 고객으로 만든 연습 화면이에요. 실제 고객님 자료는 나오지 않아요.</p>
<footer><a id="full" class="btn" href="{T}">로그인</a><a href="check.html">점검표</a><a id="home" href="../">본진으로</a><span id="seen" role="status"></span></footer>
</main><script src="room.js?v={ver('room.js')}"></script></body></html>
'''
open(OUT+'index.html','w',encoding='utf8').write(h)
json.dump({'test':git('rev-parse','HEAD:ieumon-read-test'),'stops':len(S)},open(OUT+'made.json','w'))
print('둘러보기',len(S),'자리',sum(os.path.getsize(OUT+f'tour/{i}.webp') for i,_ in S)//1024,'KB')
