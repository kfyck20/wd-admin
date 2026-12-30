(() => {
  'use strict';
  const admin='https://admin.wdwave.kr/',myon='https://myon.wdwave.kr/';
  const room=id=>window.WDHQ_DATA.rooms.find(r=>r.id===id);
  const staffTalk=myon+'?entry=village-oni#today';
  // Addresses are the existing centre links. No account data is passed from the village.
  const groups = [
    {name:'각 센터',route:'lobby',links:[
      ['staff','업무센터','직원 지시 · 보고 · TALK',admin+'wd-work-center.html','staff'],
      ['insurance','설계사허브','상담 · 계약 · 보험금 청구','https://pro.wdwave.kr/','insurance'],
      ['lecture','강의센터','강의 관리 · 강의자료실',admin+'lecture_center.html','lecture'],
      ['brand','브랜딩센터','컨설팅 · 제작 · 납품',admin+'consulting_center_app.html','brand']
    ]},
    {name:'대표 업무',route:'office',links:[
      ['office','업무노트','대표 업무일지 · 진행 기록',myon+'#worknotes','office'],
      ['desk','나의 책상','작업 중인 문서와 자료',myon+'#workshop','tools'],
      ['tools','업무도구','기존 마이온의 도구 모음',myon+'#worktools','wave'],
      ['talk','직원 TALK','온이에서 직원과 대화',staffTalk,'staff']
    ]},
    {name:'AI 협업',route:'collab',links:[
      ['collab','AI 협업방','노아 · 만나 · 하라 협업 자료',room('collab').url,'collab'],
      ['research','연구실','사례 · 검토 자료',room('research').url,'research'],
      ['handoff','업무 인계장','WD WAVE 진행 상황',room('collab').extra[1][1],'wave'],
      ['myon','마이온 인계장','마을 · 집 변경 기록',room('collab').extra[0][1],'office']
    ]}
  ];
  const search=[
    [/설계사|보험금|보험상담|지안/,'insurance'],[/강의|강사|교안/,'lecture'],[/브랜딩|컨설팅/,'brand'],
    [/업무센터|직원|업무보고/,'staff'],[/토크|톡|talk/i,'talk'],[/책상/,'desk'],[/업무도구/,'tools'],
    [/대표실|업무노트|업무일지/,'office'],[/연구실/,'research'],[/협업|노아|만나|하라/,'collab'],
    [/웨이브|wave|본진|로비|회사|사옥|출근|사무실/i,'lobby']
  ];
  function match(q){
    const found=search.find(([pattern])=>pattern.test(q.replace(/\s/g,'')));
    return found?'hq/'+found[1]:'';
  }
  const make=(tag,cls,str)=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(str)node.textContent=str;
    return node;
  };
  const link=(to,label,cls)=>{
    const a=make('a',cls,label);
    a.href=to;
    if(to.startsWith('https://')){
      a.target='_blank';a.rel='noopener noreferrer';
      a.setAttribute('aria-label',label+' · 새 탭에서 열기');
    }
    return a;
  };
  function row([id,title,note,url,art],focus){
    const target=id==='brand'?'../brand/':room(id)?'#hq/test/'+id:room(art)?'#hq/test/'+art:'#hq/test/lobby';
    const a=link(target,'','wo-link');
    a.dataset.center=id;
    a.setAttribute('aria-label',title+' · '+note+' · TEST 열기');
    if(focus)a.classList.add('wo-found');
    const img=make('img');img.src='hq-module/assets/'+room(art).art;img.alt='';
    const content=make('span');
    content.append(make('strong','',title),make('small','',note));
    a.append(img,content,make('span','wo-arrow','↗'));return a;
  }
  let demo;
  function show(route){
    const parent=document.getElementById('hq-view'),test=document.getElementById('wdhq-root');
    const home=document.getElementById('office-home');
    document.getElementById('wdhq-legacy').hidden=true;
    home.replaceChildren();
    parent.setAttribute('aria-labelledby','office-heading');
    const id=route.replace(/^hq\//,'');
    const testId=id.startsWith('test/')?id.slice(5):'';
    const isOldTool=room(id)&&!['hq','lobby','wave','staff','brand','insurance','lecture','tools','collab','office','research'].includes(id);
    const inTest=!!testId||isOldTool;
    const bar=make('nav','wo-top');
    bar.setAttribute('aria-label','업무 공간 이동');
    bar.append(link('#map','← 우리 마을로'),link('#home','나의 집'),link('#study/today','나의 오늘'));
    home.append(bar);
    test.hidden=!inTest;
    if(route.startsWith('hq/director')){
      test.hidden=true;
      const box=make('section','study-card'),title=make('h1','','WD WAVE 대표실'),area=make('div');
      title.id='office-heading';area.id='director-content';
      box.append(link(route==='hq/director'?'#hq/lobby':'#hq/director',route==='hq/director'?'← 업무 로비':'← 대표실'),title,area);
      home.append(box);window.MyonStudy.render(route);return;
    }
    if(inTest){
      const label=make('div','wo-test');
      const heading=make('h2','','검수용 작업실 · 가상 기록');heading.id='office-heading';
      label.append(heading,link('../../saok/','사옥으로 돌아가기'));
      home.append(label);
      const dest=testId||id;
      if(!demo)demo=WDHQ.mount(test,{assetBase:'hq-module/assets/',initialRoute:dest,persist:true,
        onRoute:key=>history.replaceState(null,'','#hq/test/'+key),onExit:()=>location.hash='hq/lobby'});
      else demo.render(dest);
      return;
    }
    const group=groups.find(g=>g.links.some(row=>row[0]===id))||groups[0];
    const layout=make('section','wo-shell'),left=make('div','wo-photo');
    const img=make('img');img.src='hq-module/assets/'+room('lobby').art;img.alt='꽃이 놓인 WD WAVE 로비 안내 데스크';
    const heading=make('h1','','WD WAVE');heading.id='office-heading';
    const caption=make('div','wo-caption');
    caption.append(make('span','','업무 로비'),heading);
    left.append(img,caption);
    const right=make('div','wo-entries');
    const main=link('../../','마이온 TEST 처음','wo-main');
    main.append(make('span','wo-arrow','↗'));
    const tabs=make('nav','wo-sections');tabs.setAttribute('aria-label','WD WAVE 업무 분류');
    groups.forEach(g=>{
      const tab=g.route==='office'?link('#hq/director','대표실'):link('#hq/'+g.route,g.name);
      if(g===group)tab.setAttribute('aria-current','page');
      tabs.append(tab);
    });
    const links=make('div','wo-centers');
    group.links.forEach(item=>links.append(row(item,id===item[0]&&id!==group.route)));
    const help=make('p','wo-note','검수본에서는 외부 업무 시스템 연결을 제한합니다.');
    right.append(main,tabs,links,help);
    layout.append(left,right);home.append(layout);
    const tools=make('details','wo-extras');
    const shortcuts=make('div','wo-shortcuts');
    for(const [label,url] of room('tools').extra)shortcuts.append(link(url,label+' ↗'));
    tools.append(make('summary','','문서와 공용 도구'),shortcuts);
    const lab=make('details','wo-extras');
    const experiments=make('div','wo-shortcuts');
    experiments.append(link('#hq/test/lobby','가상 사업 현황 · 층별 안내'),link('#hq/test/bag','업무 가방 · 마감'),link('#hq/test/studio','AI 제작실'),link('#hq/test/insurance','보험 업무 연습실'));
    lab.append(make('summary','','검수용 작업실'),experiments);
    home.append(lab);
  }
  window.WaveOffice={show,match};
})();
