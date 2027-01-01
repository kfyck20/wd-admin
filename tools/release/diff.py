# 운영본에서만 다른 글. TEST의 글이 바뀌어 자리를 못 찾으면 만들기가 멈춘다
sub('app.js',"document.title=NAME+' N38·N39 TEST'","document.title=NAME")
sub('index.html','<title>이음온 보험금 청구실 F24 TEST</title>','<title>이음온</title>')
sub('room/home.js','https://admin.wdwave.kr/ieumon-read-test/','https://admin.wdwave.kr/ieumon/')
sub('room/home.js','IeumOn TEST morning shortcut','IeumOn morning shortcut')
s1=seen['app.webmanifest'].decode('utf8');assert s1.count('이음온 TEST')==2;seen['app.webmanifest']=s1.replace('이음온 TEST','이음온').encode('utf8')
# 검수하는 분이 쓰던 로그인 줄은 TEST에만 둔다
import re as _r
sub('mega-design.js','\'fc.html\'],desk','\'/ieumon-read-test/fc.html\'],desk')
sub('room/home.js','이음온 TEST, 설치된','이음온, 설치된')
a=seen['app.js'].decode('utf8');m=_r.findall(r' <a class="ie-private-login"[^>]*>[^<]*</a>',a);assert m,'검수 로그인 줄'
for x in set(m): a=a.replace(x,'')
seen['app.js']=a.encode('utf8')
