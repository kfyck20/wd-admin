# 새 주소(ieumon.wdwave.kr)에서만 다른 것. 화면은 맨 위 자리에 놓이고, 본진에 있던 메모 파일 두 개를 함께 담는다
sub('room/home.js','https://admin.wdwave.kr/ieumon/','https://ieumon.wdwave.kr/')
sub('mega-design.js',"'/ieumon-read-test/fc.html'","'https://admin.wdwave.kr/ieumon-read-test/fc.html'")
for f in ('wd-sticky-notes.js','wd-sticky-notes.css'): seen[f]=g('show',sha+':'+f)
# 없는 주소에서 첫 화면이 대신 열리면 빠진 파일을 알아챌 수 없어, 없다고 말하는 쪽을 따로 둔다
seen['404.html']='<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width"><title>이음온</title><body style="font:18px/1.7 sans-serif;text-align:center;padding:20vh 20px;background:#eaecf0;color:#222"><p>찾으시는 화면이 없습니다.</p><p><a href="/">이음온 첫 화면으로 가기</a></p>'.encode('utf8')
# 검색에 나오지 않게, 다른 사이트가 이 화면을 틀 안에 넣지 못하게, 주소를 밖에 알리지 않게
seen['_headers']=b'/*\n  X-Robots-Tag: noindex, nofollow\n  X-Frame-Options: SAMEORIGIN\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin\n'
for n,b in seen.items(): assert len(b)<25*2**20,(n,'Cloudflare는 파일 하나가 25MB까지')
assert len(seen)<20000
# 로그인은 admin의 작은 창에서 하고 돌아온다. 그 창의 원본은 admin에만 둔다
sub('index.html',"frame-src 'self' https://accounts.google.com/gsi/","frame-src 'self' https://admin.wdwave.kr/ieumon/pass.html https://accounts.google.com/gsi/")
seen.pop('pass.html')
