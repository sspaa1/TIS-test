const HEAVENLY_STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const EARTHLY_BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
const STEM_ELEMENTS = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
const BRANCH_ELEMENTS = ['수', '토', '목', '목', '토', '화', '화', '토', '금', '금', '토', '수'];
const ZODIAC_ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];

// 상극 관계: A가 B를 극한다 (A controls B)
const ELEMENT_CONTROLS = { 목: '토', 화: '금', 토: '수', 금: '목', 수: '화' };
// 상생 관계: A가 B를 생한다 (A produces B)
const ELEMENT_PRODUCES = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };

export const WEALTH_CLASSES = [
  { name: '빈민층', emoji: '🏚', color: '#A0522D', bg: '#1A0A00', description: '험난한 시작... 하지만 역전의 기회는 있다!' },
  { name: '서민층', emoji: '🏠', color: '#AAAAAA', bg: '#111111', description: '평범한 시작. 노력에 따라 달라진다.' },
  { name: '중산층', emoji: '🏡', color: '#4169E1', bg: '#000A1A', description: '안정적인 출발. 현명한 선택이 중요하다.' },
  { name: '상류층', emoji: '🏰', color: '#9B59B6', bg: '#0A001A', description: '풍요로운 시작! 지키는 것이 숙제다.' },
  { name: '초상류층', emoji: '🏯', color: '#F39C12', bg: '#1A1000', description: '금수저 탄생! 더 큰 부를 향해 나아가라.' },
  { name: '초초상류층', emoji: '👑', color: '#FFD700', bg: '#1A1A00', description: '재벌 가문 탄생! 세상이 두 발 아래!' },
];

export const ELEMENT_INFO = {
  목: { color: '#32CD32', emoji: '🌿', name: '목(木)' },
  화: { color: '#FF4500', emoji: '🔥', name: '화(火)' },
  토: { color: '#D2691E', emoji: '⛰', name: '토(土)' },
  금: { color: '#DAA520', emoji: '⚔', name: '금(金)' },
  수: { color: '#1E90FF', emoji: '💧', name: '수(水)' },
};

export function calculateSaju(year, month, day, hour) {
  // 년주 (Year Pillar)
  const yStemIdx = ((year - 4) % 10 + 10) % 10;
  const yBranchIdx = ((year - 4) % 12 + 12) % 12;

  // 월주 (Month Pillar) - 오호둔년법
  const mStartStem = [2, 4, 6, 8, 0][yStemIdx % 5];
  const mStemIdx = (mStartStem + (month - 1)) % 10;
  const mBranchIdx = ((month + 1) % 12 + 12) % 12; // 1월=인(寅,idx 2)

  // 일주 (Day Pillar) - 1900년 1월 1일 = 庚辰 (천간6, 지지4)
  const refDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const diff = Math.floor((targetDate - refDate) / 86400000);
  const dStemIdx = ((diff + 6) % 10 + 10) % 10;
  const dBranchIdx = ((diff + 4) % 12 + 12) % 12;

  // 시주 (Hour Pillar) - 오서둔일법
  const hBranchIdx = hour === 23 ? 0 : Math.floor((hour + 1) / 2) % 12;
  const hStartStem = [0, 2, 4, 6, 8][dStemIdx % 5];
  const hStemIdx = (hStartStem + hBranchIdx) % 10;

  const pillars = [
    {
      label: '년주', stem: HEAVENLY_STEMS[yStemIdx], branch: EARTHLY_BRANCHES[yBranchIdx],
      stemElem: STEM_ELEMENTS[yStemIdx], branchElem: BRANCH_ELEMENTS[yBranchIdx],
    },
    {
      label: '월주', stem: HEAVENLY_STEMS[mStemIdx], branch: EARTHLY_BRANCHES[mBranchIdx],
      stemElem: STEM_ELEMENTS[mStemIdx], branchElem: BRANCH_ELEMENTS[mBranchIdx],
    },
    {
      label: '일주', stem: HEAVENLY_STEMS[dStemIdx], branch: EARTHLY_BRANCHES[dBranchIdx],
      stemElem: STEM_ELEMENTS[dStemIdx], branchElem: BRANCH_ELEMENTS[dBranchIdx],
    },
    {
      label: '시주', stem: HEAVENLY_STEMS[hStemIdx], branch: EARTHLY_BRANCHES[hBranchIdx],
      stemElem: STEM_ELEMENTS[hStemIdx], branchElem: BRANCH_ELEMENTS[hBranchIdx],
    },
  ];

  // 오행 분포 계산
  const elements = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  pillars.forEach(p => {
    elements[p.stemElem]++;
    elements[p.branchElem]++;
  });

  const dayMasterElem = STEM_ELEMENTS[dStemIdx];
  const dayMasterStem = HEAVENLY_STEMS[dStemIdx];

  // 재성 (wealth stars) = 일간이 극하는 오행
  const wealthElem = ELEMENT_CONTROLS[dayMasterElem];
  const wealthStars = elements[wealthElem];

  // 인성 (helper) = 일간을 생하는 오행
  const helperElem = Object.keys(ELEMENT_PRODUCES).find(k => ELEMENT_PRODUCES[k] === dayMasterElem);

  // 재산 점수 계산
  let score = wealthStars * 20;
  score += elements[dayMasterElem] * 5;
  score += (helperElem ? elements[helperElem] : 0) * 10;
  score += Math.floor(Math.random() * 20);

  const wealthClass = score < 15 ? 0 : score < 30 ? 1 : score < 50 ? 2 : score < 70 ? 3 : score < 90 ? 4 : 5;
  const initialWealth = [10, 25, 45, 65, 80, 95][wealthClass];

  const dominantElem = Object.entries(elements).sort(([, a], [, b]) => b - a)[0][0];

  const traits = {
    목: { career: '교육/의료/예술', lucky: '봄·동쪽', avoid: '가을·서쪽', health: '간·담낭 주의' },
    화: { career: '방송/요리/패션', lucky: '여름·남쪽', avoid: '겨울·북쪽', health: '심장·혈압 주의' },
    토: { career: '부동산/건설/농업', lucky: '환절기·중앙', avoid: '과잉 활동', health: '위장·당뇨 주의' },
    금: { career: '금융/법률/군경', lucky: '가을·서쪽', avoid: '봄·동쪽', health: '폐·대장 주의' },
    수: { career: 'IT/무역/여행', lucky: '겨울·북쪽', avoid: '토기운 강한 시기', health: '신장·방광 주의' },
  };

  const risks = [];
  if (elements['금'] >= 3) risks.push('⚔ 금속·수술·사고 조심');
  if (elements['수'] >= 3) risks.push('💧 물·투자 실패 조심');
  if (elements['화'] >= 3) risks.push('🔥 화재·과로·화병 조심');
  if (elements['목'] >= 3) risks.push('🌿 간·담낭 질환 조심');
  if (elements['토'] >= 3) risks.push('⛰ 위장병·당뇨 조심');
  if (wealthStars === 0) risks.push('💸 재성 없음 - 돈보다 명예 추구형');
  if (wealthStars >= 3) risks.push('🎭 재성 과다 - 사기 피해 조심');

  return {
    pillars,
    elements,
    dayMasterElem,
    dayMasterStem,
    wealthElem,
    wealthStars,
    wealthClass,
    initialWealth,
    dominantElem,
    trait: traits[dayMasterElem],
    risks,
    zodiac: ZODIAC_ANIMALS[yBranchIdx],
  };
}
