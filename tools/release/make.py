# 운영본 만들기: TEST(ieumon-read-test)에서 로그인 화면이 쓰는 파일만 골라 ieumon/에 옮긴다.
# python3 tools/release/make.py          만들기(기준: origin/main에 올라간 TEST)
# python3 tools/release/make.py back     바로 전 운영본으로 되돌리기
# python3 tools/release/make.py site 폴더 [기준]   새 주소(ieumon.wdwave.kr)용으로 비공개 저장소 폴더에 만들기
# 게시는 사람이 승인한 뒤 main에 합칠 때만 된다. DB, 로그인 설정, 권한은 건드리지 않는다
import subprocess as sp,re,os,sys,shutil,json
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));SRC='ieumon-read-test/';OUT='ieumon/'
g=lambda *a:sp.run(['git','-C',ROOT,*a],capture_output=True,check=True).stdout
def clear():
    p=os.path.join(ROOT,OUT)
    if os.path.isdir(p): shutil.rmtree(p)
if len(sys.argv)>1 and sys.argv[1]=='back':
    h=g('log','--format=%H','origin/main','--',OUT+'release.json').decode().split()
    assert len(h)>1,'되돌릴 전 판이 없습니다'
    clear();g('checkout',h[1],'--',OUT);print('전 운영본으로 되돌림',json.load(open(os.path.join(ROOT,OUT,'release.json')))['source'][:7]);sys.exit()
SITE=None
if len(sys.argv)>2 and sys.argv[1]=='site': SITE=os.path.abspath(sys.argv[2]);assert os.path.isdir(SITE+'/.git'),'저장소 폴더가 아닙니다';del sys.argv[1:3]
# 기준을 바꾸려면 뒤에 적는다(같은 PR에서 TEST와 함께 올릴 때: HEAD)
REF=sys.argv[1] if len(sys.argv)>1 else 'origin/main';sha=g('rev-parse',REF).decode().strip()
# 시험과 검수에만 쓰는 화면만 뺀다. 나머지는 빠짐없이 옮긴다(빠지면 기능이 끊긴다)
SKIP=re.compile(r'^(design-test|fc|fc-live)\.html$|^(fc|fc-live|who)\.js$|^room/tour\.js$|^n32-[-\w]*\.html$|^f21-(cloud-test|proposal-preview-v01|proposal-test-v02)\.html$|^mega-(character-preview|google-rehearsal|live-preflight|live-role-rehearsal|mobile-verify)\.html$')
import tarfile,io
# 테스트실 첫 화면(둘러보기)이 지금 TEST로 만들어졌는지 본다. 다르면 python3 tools/testroom/make.py 를 먼저 돌리고 커밋한다
if json.loads(g('show',REF+':ieumon-test/made.json'))['test']!=g('rev-parse',REF+':'+SRC.rstrip('/')).decode().strip(): sys.exit('멈춤: 테스트실 첫 화면이 옛것입니다. python3 tools/testroom/make.py 를 먼저 돌려 주세요')
tar=tarfile.open(fileobj=io.BytesIO(g('archive',REF,SRC)));seen={m.name[len(SRC):]:tar.extractfile(m).read() for m in tar.getmembers() if m.isfile()}
gone=[n for n in seen if SKIP.search(n)]
for n in gone: seen.pop(n)
if not SITE: clear()
def sub(n,a,b):
    t=seen[n].decode('utf8');assert t.count(a)==1,(n,a,t.count(a));seen[n]=t.replace(a,b).encode('utf8')
exec(open(os.path.join(os.path.dirname(__file__),'diff.py'),encoding='utf8').read())
if SITE: exec(open(os.path.join(os.path.dirname(__file__),'site.py'),encoding='utf8').read())
for n in gone:
    if n.endswith('.html'):
        for m,b in seen.items():
            if m.endswith(('.js','.html')) and n.encode() in b: print('확인: 뺀 화면을 부르는 곳',n,'<-',m)
if SITE:
    for n in os.listdir(SITE):
        if n not in ('.git','README.md'): p=os.path.join(SITE,n);shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
for n,b in seen.items():
    p=os.path.join(SITE or os.path.join(ROOT,OUT),n);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'wb').write(b)
json.dump({'source':sha,'files':len(seen)},open(os.path.join(SITE or os.path.join(ROOT,OUT),'release.json'),'w'))
print('운영본',sha[:7],'파일',len(seen),'크기',sum(map(len,seen.values()))//2**20,'MB','뺀 것',len(gone))
