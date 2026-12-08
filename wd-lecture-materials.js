/* Shared naming and classification for the existing AI lecture Drive archive. */
const WDLectureMaterials=(()=>{
  const folder='1K48EB1apq0immg2zpKTl5zQYb9ppx1x1';
  const group='AI강의';
  const labels=Object.freeze({lesson:'교안',proof:'증빙자료',photo:'강의사진',video:'강의영상',plan:'강의계획서',application:'지원서'});
  const aliases={
    교안:'lesson',강의교안:'lesson',이전교안:'lesson',수업교안:'lesson',
    증빙자료:'proof',활동성과증빙:'proof',강의활동증빙:'proof',활동증빙:'proof',활동확인서:'proof',강의활동확인서:'proof',강사이력자격:'proof',증명서:'proof',
    사진:'photo',강의사진:'photo',영상:'video',동영상:'video',강의영상:'video',
    계획서:'plan',강의계획서:'plan',지원서:'application',신청서:'application'
  };
  const prefix=/^\s*\[(?:AI강의|강의)\s*[_\-－–]\s*([^\[\]]{1,35})\s*\]\s*/u;
  function key(value){
    const name=String(value||'').replace(/[\s·]/g,'');
    return Object.hasOwn(aliases,name)?aliases[name]:'';
  }
  const plainPrefix=/^\s*\[(?:AI강의|강의)\]\s*/u;
  const strip=name=>String(name||'').replace(prefix,'').replace(plainPrefix,'');
  const clean=value=>String(value||'').normalize('NFC').replace(/[\\/:*?"<>|\r\n]+/g,' ').replace(/\s+/g,' ').trim();
  function evidenceStem(title,author){
    const person=clean(author);
    const stem=clean(strip(title)).replace(/^최윤경[_\s-]+/u,'').replace(/\s*\(최윤경\)\s*$/u,'');
    if(!stem||!person)return stem;
    return stem.endsWith('('+person+')')?stem:stem+'('+person+')';
  }
  function lessonStem({place,title,round,date,serial}){
    const org=clean(place),topic=clean(strip(title)),n=Number(round);
    if(!org||!topic||!Number.isInteger(n)||n<1||!/^\d{6}$/.test(date||''))return '';
    return [org,topic,n+'회차',date,serial].filter(Boolean).join('_');
  }
  function display({name='',kind=''}){
    const stem=strip(name).replace(/\.[a-z][a-z0-9]{0,12}$/i,'').trim();
    if(kind!=='proof'&&kind!=='application')return stem;
    return stem.replace(/^최윤경[_\s-]+/u,'').replace(/(?:\s*\(최윤경\)|[\s_-]+최윤경)(?=(?:_\d{6})?$)/u,'');
  }
  function classify({name='',type='',folder='',kind=''}){
    const explicit=key(kind)||key(name.match(prefix)?.[1]);
    if(explicit)return explicit;
    const structural=name.normalize('NFC');
    if(/지원서|공모전.*지원(?:\s|[_.(]|$)|신청서/.test(structural))return 'application';
    if(/활동확인|성과자료|성과증빙|증빙자료|강의실적|이력서|자격증|수료증|졸업증명|자격등실|경력증빙|양성교육.*과정|공모전.*지원/.test(structural))return 'proof';
    if(/계획서|계획안/.test(structural))return 'plan';
    if(/교안|강의자료|수업자료|강의(?:\.[^.]+)?$/.test(structural))return 'lesson';
    if(/^image\//.test(type)||/\.(png|jpe?g|webp|gif|heic|tiff?)$/i.test(name))return 'photo';
    if(/^video\//.test(type)||/\.(mp4|mov|webm|m4v)$/i.test(name))return 'video';
    for(const segment of folder.split('/').reverse()){
      const k=key(segment.trim().replace(/^\d+[_. -]+/,''));
      if(k)return k;
    }
    return '';
  }
  const graphics={
    lesson:['#154e9a','#e8f1ff','<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>'],
    proof:['#176246','#e2f4e9','<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>'],
    photo:['#8a3c21','#fff1e6','<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.4"/><path d="m4 17 5-5 3 3 3-4 5 6"/>'],
    video:['#6334a3','#f0e7fc','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4z"/>'],
    plan:['#1e6173','#e0f3f7','<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3h6v5H9zM9 12h6m-6 4h6"/>'],
    application:['#932e5d','#fbe8f2','<path d="M5 4h14v16H5zM8 8h8m-8 4h6m-6 4h4"/>'],
    all:['#2d4d74','#edf2fa','<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'],
    view:['','','<path d="M2 12s3-6 10-6 10 6 10 6-3 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>'],
    download:['','','<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>'],
    remove:['','','<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>'],
    other:['#52627b','#edf2f8','<path d="M3 7h7l2 2h9v11H3z"/>']
  };
  function decoration(id){
    const [ink,fill,path]=Object.hasOwn(graphics,id)?graphics[id]:graphics.other;
    return {style:ink?`--kind-ink:${ink};--kind-fill:${fill}`:'',
      icon:`<svg aria-hidden="true" focusable="false" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`};
  }
  return Object.freeze({folder,group,labels,key,prefix,strip,classify,display,evidenceStem,lessonStem,decoration});
})();
