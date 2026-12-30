/* 마이온 테스트실의 사옥: 사옥 작업파일의 사본. 공간 이름은 확정 전이라 역할 이름으로 적는다. 주소에는 아무것도 붙이지 않는다 */
window.MYON_HQ = {
  myon: { head: '마이', color: '#0e6f8e' },
  spaces: [
    { id: 'ieum',  head: '이음', color: '#24407f', role: '가상 TEST 준비 중',   does: '보험 업무',        img: 'img/ieum.webp',  pos: '48% 40%', event: 'myon:prepared' },
    { id: 'work',  name: '업무센터',  color: '#b86f00', role: '가상 TEST 준비 중',     does: '직원 업무와 근무', img: 'img/work.webp',  pos: '56% 50%', oni: 'img/oni-home.webp', at: 33, event: 'myon:prepared' },
    { id: 'hq',    name: '본진',   color: '#8a5527', role: '가상 TEST 준비 중',         does: '현황과 승인',      img: 'img/hq.webp', pos: '60% 100%', oni: 'img/oni-home.webp', at: 19, event: 'myon:prepared', },
    { id: 'learn', name: '교육센터', color: '#2f7a4d', role: '가상 TEST 준비 중',     does: '강의 준비',        img: 'img/learn.webp', pos: '50% 50%', oni: 'img/oni-home.webp', at: 57, up: 34, event: 'myon:prepared' },
    { id: 'brand', name: '브랜딩센터', color: '#6b3fc4', role: '가상 TEST 준비 중',   does: '상담과 제작',      img: 'img/brand.webp', pos: '50% 50%', oni: 'img/oni-home.webp', at: 79, event: 'myon:prepared' },
    /* 온이는 새 창이 아니라 마이온 안의 온이 대화를 엽니다 (event) */
    { id: 'oni',   name: '온이', color: '#24407f', role: 'AI 비서',      does: '무엇이든 물어보기', img: 'img/oni-room.webp', pos: '50% 100%', oni: 'img/oni-home.webp', at: 40, event: 'myon:oni', go: '온이와 이야기하기' }
  ]
};

