// 데이터관리실에 보이는 점검 결과. 이 파일만 고치면 화면이 바뀐다. 기준과 검수: 노아3.
// 모두가 볼 수 있는 파일이다. 주소, 열쇠, 이메일, 폴더, 표 이름, 사람 이름, 고객 수와 계약 수, 막아야 할 약한 곳은 적지 않는다.
// room 서랍: store 저장소, backup 백업과 복구, error 오류·중복·누락, learn 배움과 기억, handoff AI별 저장과 인계, approve 대표님 승인
// area 칸: 보험, 가족, 업무(따로 둔다), 또는 온이, 공통, 연습, AI 이름
// state: ok 직접 확인해 괜찮음 / see 대표님이 보실 것 / ai AI가 챙길 것 / none 확인 전
// checked 확인한 날(YYYY-MM-DD), by 확인한 이. 둘 다 없으면 ok라고 적어도 "확인 전"으로 보인다.
// good: ok가 며칠 동안 믿을 만한지. 지나면 저절로 "확인 전"으로 바뀐다(적지 않으면 하루. 저장소, 백업, 오류 서랍은 길게 적어도 하루).
// 연습(가상자료) 칸은 ok라고 적어도 "확인 전"으로 보인다. 학습 원장의 개수는 여기에 옮겨 적지 않는다.
window.ONI_CHECKS={schema:1,items:[
{room:'store',area:'보험',state:'ok',text:'수파베이스 저장소가 정상으로 켜져 있어요.',checked:'2027-01-01',by:'노아3',good:1},
{room:'store',area:'공통',state:'none',text:'드라이브는 일부만 살펴봤어요.',checked:'2027-01-01',by:'노아3'},
{room:'backup',area:'보험',state:'see',title:'마지막으로 백업된 날 보기',text:'날마다 백업되는 요금제예요. 실제로 백업된 날은 아직 못 봤어요.',next:'백업 화면 맨 위의 날짜와 상태만 봐 주세요. 복원 단추는 누르지 않아요.',checked:'2027-01-01',by:'노아3'},
{room:'backup',area:'연습',state:'none',title:'가상 시험만 통과',text:'가상자료로 백업하고 되살리기 11가지를 통과했어요. 실제 자료로는 아직 해 보지 않았어요.',checked:'2027-01-01',by:'노아3'},
{room:'error',area:'보험',state:'ai',text:'겹쳐 보이는 기록을 원본과 맞춰 봤어요. 겹침으로 확정된 것은 없고, 일부는 원본을 더 찾아야 해요.',next:'원본을 찾을 때까지 지우거나 합치지 않아요.',checked:'2027-01-01',by:'노아3'},
{room:'error',area:'온이',state:'ai',text:'보험사 업무안내의 확인할 항목 수가 문서마다 달라요.',next:'하라2가 원본을 다시 세요.',checked:'2026-12-31',by:'노아1'},
{room:'learn',area:'배움',state:'ai',text:'모은 자료의 원본은 많이 확인했지만, 검수한 기록은 아직 거의 없어요.',next:'검수한 양을 채워 적어야 해요.',checked:'2026-12-31',by:'노아1'},
{room:'learn',area:'기억',state:'none',text:'기억을 어디에 어떻게 둘지 노아1과 노아3가 정해야 해요.'},
{room:'handoff',area:'노아1',state:'none',text:'마친 일이 일부 적혀 있어요.',checked:'2027-01-01',by:'나온'},
{room:'handoff',area:'노아2',state:'ai',text:'마쳤다고 적힌 일이 아직 없어요.',next:'드라이브에 둔 결과문을 원장에 옮겨 적어야 해요.',checked:'2027-01-01',by:'나온'},
{room:'handoff',area:'노아3',state:'ai',text:'점검 글 네 편은 드라이브에 있고, 원장에는 이름 칸이 없어요.',next:'원장에 노아3 칸을 만들어야 해요.',checked:'2027-01-01',by:'나온'},
{room:'handoff',area:'하라1',state:'none',text:'마친 일이 일부 적혀 있어요.',checked:'2027-01-01',by:'나온'},
{room:'handoff',area:'하라2',state:'none',text:'마친 일이 일부 적혀 있어요.',checked:'2027-01-01',by:'나온'},
{room:'handoff',area:'나온',state:'ai',text:'마쳤다고 적힌 일이 아직 없어요.',next:'올린 결과를 원장에 옮겨 적어야 해요.',checked:'2027-01-01',by:'나온'},
{room:'approve',area:'공통',state:'see',title:'자료를 어디에 둘지 정하기',text:'노아3가 저장 기준 초안을 냈어요.',checked:'2027-01-01',by:'노아3'},
{room:'approve',area:'보험',state:'see',title:'서류를 얼마나 오래 둘지 정하기',text:'보관과 삭제 기준 초안이 있어요. 법에서 정한 기간은 따로 확인해야 해요.',checked:'2027-01-01',by:'노아3'},
{room:'approve',area:'보험',state:'see',title:'옛 중간 파일을 보관함으로 옮길지 정하기',text:'명단을 확정한 뒤에 옮겨요. 지우지 않아요.',checked:'2027-01-01',by:'노아3'}
]};
