#!/usr/bin/env python3
"""Build independent TEST-copy ZIPs from the current myon-test directory.
No user browser storage, operating API keys, server settings, DB or external project is read.
Use a different origin per package; keep myon-test/ path on that origin.
"""
from pathlib import Path
from urllib.parse import urlsplit
import argparse, hashlib, html, json, zipfile
ROOT=Path(__file__).resolve().parent.parent
ROOMS=json.loads((ROOT/'distribution/rooms.json').read_text())['rooms']
def collect_dirs(*dirs):
    return {p.relative_to(ROOT).as_posix() for d in dirs for p in (ROOT/d).rglob('*') if p.is_file() and not p.name.endswith('.b64')}
def common_house():
    return ({p.relative_to(ROOT).as_posix() for p in (ROOT/'rooms/merge-review').glob('*') if p.is_file() and p.name!='test73.html'} |
            collect_dirs('rooms/merge-review/house-assets','rooms/merge-review/family-assets','rooms/merge-review/eunhye-original','rooms/merge-review/hq-module'))
def paths(room):
    b=room['bundle']
    result={'rooms/scope.js'}
    if b=='all':
        return collect_dirs('rooms','village','saok','thumbs')|{'gate.html','index.html','common.css','progress.css','refresh.js','room.js','gate-oni.webp'}
    if b=='gate':return result|{'gate.html','gate-oni.webp','room.js','common.css','saok/img/oni-home.webp'}
    if b=='office':return result|collect_dirs('saok','rooms/brand','rooms/oni')|common_house()|{'rooms/merge-review/test73.html','room.js'}
    if b in {'house','hq'}:return result|common_house()|{'rooms/merge-review/test73.html'}|collect_dirs('rooms/oni')
    if b=='minju':return result|common_house()|collect_dirs('rooms/merge-review/minju')
    if b=='mill':return result|common_house()|collect_dirs('rooms/merge-review/mill')
    if b=='mina':return result|collect_dirs('rooms/13/mina47')|common_house()
    if b=='health':return result|collect_dirs('rooms/core30','rooms/health25')|{'rooms/merge-review/house-assets/porch-health.webp'}
    return result|collect_dirs('rooms/'+b)
def landing(name,target):
    return '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+html.escape(name)+' TEST</title><meta http-equiv="refresh" content="0; url='+html.escape(target,quote=True)+'"><p><a href="'+html.escape(target,quote=True)+'">'+html.escape(name)+' TEST 열기</a></p></html>'
def pack(room,dest):
    if room['bundle']=='external':return None
    files=paths(room)
    entry=room['entry']
    dest.mkdir(parents=True,exist_ok=True)
    target=dest/(room['id']+'-MYON30-TEST.zip')
    hashes={}
    with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=5) as z:
        for f in sorted(files):
            p=ROOT/f
            if not p.is_file():raise FileNotFoundError(f)
            data=p.read_bytes()
            z.writestr('myon-test/'+f,data);hashes['myon-test/'+f]=hashlib.sha256(data).hexdigest()
        z.writestr('index.html',landing(room['name'],'myon-test/'+entry))
        # Existing "village" return paths remain in copied code. For single-space bundles
        # provide a local return/entry page rather than a link to the real operating village.
        if 'village/index.html' not in files:
            z.writestr('myon-test/village/index.html',landing(room['name'],'../'+entry))
        if 'saok/index.html' not in files:
            z.writestr('myon-test/saok/index.html',landing(room['name'],'../'+entry))
        if 'index.html' not in files:
            z.writestr('myon-test/index.html',landing(room['name'],entry))
        z.writestr('PACKAGE.json',json.dumps({'id':room['id'],'name':room['name'],'entry':'myon-test/'+entry,'sourceSha256':hashes,'required':'별도 HTTPS 주소, 원본 경로 유지','status':'TEST 복사본 · 분양 전 개별 기능과 교차 링크 정리/검수 필요'},ensure_ascii=False,indent=2))
        z.writestr('README.txt','마이온 30차 TEST 복사본\n'+room['name']+'\n별도 HTTPS 주소에 ZIP을 풀어 index.html에서 시작하세요. myon-test 경로를 유지하세요. 각 복사본의 주소와 브라우저 저장은 분리됩니다.\n원래 화면의 일부 공용 코드가 포함됩니다. 다른 공간으로 가는 기능, 실제 계정 로그인·발송·DB 연결은 분양 전에 별도로 검수/설정해야 하며 현재 TEST는 운영 데이터에 쓰지 않습니다.\n실제 가족 자료나 고객 기록을 넣지 마세요.\n')
    with zipfile.ZipFile(target) as z:
        assert z.testzip() is None
        p='myon-test/'+urlsplit(entry).path
        if p.endswith('/'):p+='index.html'
        assert p in z.namelist(), p
        assert all(hashlib.sha256(z.read(p)).hexdigest()==h for p,h in hashes.items())
    return {'room':room['id'],'name':room['name'],'path':target.name,'files':len(files),'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'entry':'PASS','browser':'미검수'}
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--output',type=Path,required=True)
    parser.add_argument('--room',choices=[r['id'] for r in ROOMS])
    args=parser.parse_args()
    results=[x for r in ROOMS if not args.room or args.room==r['id'] if (x:=pack(r,args.output)) is not None]
    (args.output/'package-check.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
    print(json.dumps(results,ensure_ascii=False))
