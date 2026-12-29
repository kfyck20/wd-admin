# python3 tools/cov/make.py  →  ieumon-read-test/cov/demo.js
# 연습용 가상 보장분석 PDF 두 장. 보험사, 상품, 담보, 금액은 모두 지어낸 것이고 실제 고객 자료가 아니다.
# 글자 자리는 '보장분석 일괄등록'이 원문을 읽는 자리(595x842)에 맞췄다.
import base64,io,json,os,sys
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
F=sys.argv[1] if len(sys.argv)>1 else '/usr/share/fonts/truetype/nanum/NanumGothic.ttf'
pdfmetrics.registerFont(TTFont('N',F))
def make(name,info,issued,cs):
    b=io.BytesIO();c=canvas.Canvas(b,pagesize=(595,842),invariant=1);c.setTitle('연습용 가상 보장분석')
    t=lambda x,y,s,z=9:(c.setFont('N',z),c.drawString(x,842-y,s))
    def head(ti):
        t(20,41,name);t(72,41,info);t(150,41,ti,12);t(455,33,issued);c.setFillGray(.6);t(20,820,'가상 고객 연습용. 실제 보험이 아닙니다.',8);c.setFillGray(0);c.line(20,842-55,575,842-55)
    won=lambda n:f'{n:,}'
    head('전체 계약리스트');t(40,120,'전체 계약 건수');t(210,120,str(len(cs)));t(330,120,'월 보험료');t(410,120,won(sum(x['fee'] for x in cs)))
    for i,x in enumerate(cs):t(30,170+i*24,f"{i+1}  {x['co']}  {x['pr']}  {won(x['fee'])}원")
    c.showPage()
    for x in cs:
        head('상품별 가입담보상세');t(25,90,x['co']);t(405,90,x['start']);t(25,114,x['pr'],11);t(105,150,f'{name}/{name}');t(360,150,f"월납/{x['pay']}/{x['term']}");t(105,172,f"{x['start']}~{x['end']}");t(400,172,won(x['fee'])+'원')
        for i,(k,n,ty,a) in enumerate(x['cov']):
            y=215+i*22;t(30,y,str(i+1));t(60,y,k);t(95,y,n);t(365,y,ty);t(505,y,a)
        c.showPage()
    c.save();return b.getvalue()
P={'co':'가상손해보험','pr':'가상 건강종합보험','start':'2019-05-10','end':'2075-05-10','pay':'20년','term':'90세만기','fee':82000,'cov':[('정액','암진단비','일반암','3,000만'),('정액','뇌혈관질환진단비','뇌혈관','1,000만'),('정액','질병수술비','질병','30만')]}
S={'co':'가상손해보험','pr':'가상 실손의료보험','start':'2021-07-15','end':'2075-07-15','pay':'5년','term':'5년만기','fee':21000,'cov':[('실손','질병급여실손의료비','급여','5,000만'),('실손','상해급여실손의료비','급여','5,000만')]}
N={'co':'가상생명보험','pr':'가상 간병보험','start':'2026-12-01','end':'2075-12-01','pay':'20년','term':'90세만기','fee':34000,'cov':[('정액','간병인사용입원일당','간병','15만')]}
out={'20261102':make('별하','(41세,여자)','2026-11-02',[P,S]),'20261215':make('별하','(41세,여자)','2026-12-15',[P,S,N])}
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../ieumon-read-test/cov');os.makedirs(D,exist_ok=True)
open(D+'/demo.js','w').write('/* 자동으로 만든 파일(tools/cov/make.py). 가상 고객 연습용 보장분석 PDF. 실제 자료가 아니다 */\nwindow.IECOVDEMO='+json.dumps({k:base64.b64encode(v).decode() for k,v in out.items()})+';\n')
print({k:len(v) for k,v in out.items()})
