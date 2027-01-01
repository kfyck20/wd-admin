# 설계사 본인 화면 만들기: index.html이 바뀌면 다시 돌린다. python3 tools/fc-live/build.py
import re,os
D=os.path.join(os.path.dirname(__file__),'../../ieumon-read-test/');R=lambda f:open(D+f,encoding='utf8',newline='').read()
def sub(s,a,b):
    assert s.count(a)==1,(a[:60],s.count(a));return s.replace(a,b)
s=R('index.html');F=R('fc.html');a=F.index('#fclook{');look=F[a:F.index('@media(max-width:560px)',a)];css='\n'.join(l for l in R('fc.html').split('\n') if l.startswith('body.role-fc') and '{display:none' in l)
s=s.replace('https://tiwgzmmizmkbvbyfgmyw.supabase.co',re.search(r"hub:'(https://[a-z]{20}\.supabase\.co)'",R('who.js'))[1]).replace(' https://mzftzadtoepcrwhnwdmn.supabase.co','')
s=sub(s,'<script>window.IELIVE=true','<script src="who.js?v=1"></script><script>window.IELIVE=true')
s=re.sub(r'<title>이음온 보험금[^<]*</title>','<title>이음온 설계사</title>',s);assert '이음온 설계사</title>' in s
s=sub(s,'<link rel="manifest" href="app.webmanifest">','')# 설치는 대표님 화면에서만
i=s.index('<body><div id="app">');h=s.rindex('</head>',0,i)
s=s[:h]+'<style>/* 설계사 화면에서 쓰지 않는 자리. 실제로 막는 것은 서버다 */\n'+css+'\n'+look+'''
#fclook{z-index:2147483000!important}.fc-me{position:absolute;left:41.4%;top:56%;width:5.6%;height:auto;z-index:2;pointer-events:none}.fc-tag{position:absolute;z-index:3;transform:translateX(-50%);left:44.2%;top:91%;background:#4a2a78;color:#fff;font-size:clamp(10px,.85vw,14px);font-weight:700;padding:2px 8px;border-radius:5px;white-space:nowrap;pointer-events:none}
body.role-fc .hot[data-a="seat:2"],body.role-fc .hot[data-a=wear],body.role-fc .hot[data-a=homeperson]{pointer-events:none}
body.role-fc a[href="/index.html"],body.role-fc a[href="/wd-work-center.html"],body.role-fc .ie-nav-child[data-a="menu:0"]{display:none!important}'''+'\nbody.role-fc [data-a^="eng:sales"],body.role-fc .ie-private-login{display:none!important}\n.fcg{font:inherit;font-weight:700;min-height:52px;width:100%;border:0;border-radius:12px;color:#fff;background:linear-gradient(100deg,#34206f,#7b3191);cursor:pointer}.fcg:disabled{opacity:.6}</style>'+s[h:i]+'<body class="role-fc">'+s[i+6:]
v=re.search(r'fc-live\.js\?v=([^"]*)',R('fc-live.html'))[1] if os.path.exists(D+'fc-live.html') else '1'
k=s.rindex('</body>');s=s[:k]+f'<script src="fc-live.js?v={v}"></script>'+s[k:]
open(D+'fc-live.html','w',encoding='utf8',newline='').write(s);print(len(s),'만듦')
