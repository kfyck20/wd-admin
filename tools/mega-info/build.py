#!/usr/bin/env python3
"""N10 업무매뉴얼(Drive 문서의 글 내보내기)에서 메가 온이 안내 자료를 만든다.
쓰는 법: python3 build.py 매뉴얼.md > ../../ieumon-read-test/mega-info-data.js
원본은 Drive 문서다. 여기서 내용을 고치지 않는다. 검수 전 항목은 내용을 싣지 않고 제목과 공식 링크만 싣는다."""
import json,re,sys
SURE=re.compile('확인 필요|미확인|재확인|보류|접근 제한|색인|상충|문의 필요')
# 온이가 말하면 안 되는 문장: 확인 전이거나 조사 메모인 문장
DROP=re.compile('확인 필요|미확인|재확인|미표기|미검수|미실행|색인|보류|접근 제한|직접 링크|조사:|조사 |검수:|H-?04|상담\\d|노아|하라|원장|온이|같은 표|N\\d\\d|확인하지 못|확정|단정|기존 |근거|템플릿|이번 검색|사용하지 않|직접 열|직접 접근|이번|참조|앞 보완|\\d\\d-\\d |대조했|화면도|확인 완료|과거 |파일에는|범위 아님|뉴스룸|중복 등록|고객수첩에는|전달 전|양식 링크 추가|확대하지|일반화 금지|원문 재조회|10-1|직링크|옛 MG|제휴 서비스|브랜드/홍보|추가 확인하|연결하지 않|수집|집계|재검증')
KIND={'청구':'청구','수납':'수납','변경':'계약변경','이전':'계약변경','센터':'고객센터','약관':'약관'}
def rows(text):
    for l in text.split('\n'):
        if not l.startswith('|') or ':-:' in l or '자료명' in l: continue
        c=[re.sub(r'\\+([\[\]~#_*().>-])',r'\1',x.strip()).replace('\\','') for x in re.split(r'(?<!\\)\|',l)[1:-1]]
        if len(c)==11 and c[1]: yield c
def say(t):
    t=re.sub(r'\[\d{4}-\d\d-\d\d[^\]]*\]|\[\d+차[^\]]*\]','\n',t);out=[]
    for part in t.split('\n'):
        part=part.split(' / 조사:')[0]
        for s in re.split(r'(?<=[.;])\s+(?=\S)',part):
            s=re.sub(r'^[^:]{0,45}?확인( 성공)?\s*:\s*','',s.strip(' ;'))
            if re.search(r'원문|직접 확인|본문|원본\.?$',s) and re.search(r'(확인(했다|함)?|원본|본문)\.?$',s) and not re.search(r'\d만|\d{3}-|\d시',s): continue
            if re.match(r'https?://\S+$',s): continue
            if len(s)>5 and not DROP.search(s) and s not in out: out.append(s if s.endswith('.') else s+'.')
    return out
def urls(t):
    u=[]
    for m in re.findall(r'https?://[^\s<>|]+',t):
        m=re.sub(r'(\)|,|\.)+$','',m) if m.count('(')<m.count(')') else m.rstrip('.,')
        if 'google.com' not in m and m not in u:u.append(m)
    return u[:3]
def main(p):
    items=[];n={}
    for c in rows(open(p).read()):
        k=next(v for a,v in KIND.items() if a in c[2]);co=c[1]
        t=re.sub(r'^\d\d-\d\s*','',c[0]);n[co]=n.get(co,0)+1
        ok=c[10].startswith('확인됨') and not SURE.search(c[10]);body=say(c[4]) if ok else []
        base=c[5] if re.search(r'\d{4}-\d\d',c[5]) else ''
        items.append({'id':f'{co}#{n[co]}','co':co,'kind':k,'t':t,'ok':bool(body),**({'say':body} if body else {}),**({'base':base} if base else {}),'src':urls(c[6]),'seen':c[9][:10]})
    print('/* tools/mega-info/build.py 가 N10 업무매뉴얼에서 만든 파일. 직접 고치지 않는다. 검수 전 항목은 내용 없이 제목과 공식 링크만 있다 */')
    print('window.MEGA_INFO='+json.dumps({'from':'https://docs.google.com/document/d/1vo9aVioIORj7bUjsmICJ1_MGmL0Ea2ciFNwnmZp5rF8/edit','items':items},ensure_ascii=False,separators=(',',':'))+';')
if __name__=='__main__':main(sys.argv[1])
