/* Shared naming and classification for the existing AI lecture Drive archive. */
const WDLectureMaterials=(()=>{
  const folder='1K48EB1apq0immg2zpKTl5zQYb9ppx1x1';
  const group='AI강의';
  const labels=Object.freeze({lesson:'교안',proof:'증빙자료',photo:'강의사진',video:'강의영상',plan:'강의계획서'});
  const aliases={
    교안:'lesson',강의교안:'lesson',이전교안:'lesson',수업교안:'lesson',
    증빙자료:'proof',활동성과증빙:'proof',강의활동증빙:'proof',활동증빙:'proof',활동확인서:'proof',강의활동확인서:'proof',강사이력자격:'proof',증명서:'proof',
    사진:'photo',강의사진:'photo',영상:'video',동영상:'video',강의영상:'video',
    계획서:'plan',강의계획서:'plan'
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
    if(kind!=='proof')return stem;
    return stem.replace(/^최윤경[_\s-]+/u,'').replace(/(?:\s*\(최윤경\)|[\s_-]+최윤경)(?=(?:_\d{6})?$)/u,'');
  }
  function classify({name='',type='',folder='',kind=''}){
    const explicit=key(kind)||key(name.match(prefix)?.[1]);
    if(explicit)return explicit;
    const structural=name.normalize('NFC');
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
  return Object.freeze({folder,group,labels,key,prefix,strip,classify,display,evidenceStem,lessonStem});
})();
