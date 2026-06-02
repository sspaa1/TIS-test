export const LIFE_EVENTS = [
  {
    id: 'child_study',
    age: 10,
    title: '📚 공부의 기로',
    story: '초등학교 시절, 선생님이 재능을 발견했다.\n"이 아이는 정말 특별해요!"\n\n어디에 집중할까?',
    choices: [
      { text: '공부에 전력 질주!', wealth: 5, health: -10, happiness: -15 },
      { text: '운동/예능에 집중!', wealth: 0, health: 15, happiness: 10 },
      { text: '그냥 신나게 논다', wealth: -5, health: 10, happiness: 25 },
    ],
    stories: [
      '성적은 올랐지만 체력이 약해졌다...',
      '건강하게 자랐다! 하지만 성적은 중간...',
      '행복한 어린 시절! 좋은 추억이 쌓였다.',
    ],
  },
  {
    id: 'teen_parttime',
    age: 16,
    title: '💰 첫 아르바이트',
    story: '친구들이 아르바이트를 제안한다.\n부모님은 공부만 하라는데...\n몰래 할까?',
    choices: [
      {
        text: '몰래 알바를 한다!',
        wealth: 15, health: -10, happiness: 5,
        risk: { chance: 30, wealth: -10, happiness: -20, story: '부모님께 들켰다! 한동안 감시를 받는다.' },
      },
      { text: '공부에만 집중한다', wealth: 0, health: -5, happiness: -5 },
    ],
    stories: [
      '첫 월급의 짜릿함! 돈의 가치를 배웠다.',
      '착실하게 공부 중... 미래를 위한 투자다.',
    ],
  },
  {
    id: 'teen_accident',
    age: 18,
    title: '🚗 갑작스러운 사고',
    story: '친구 차를 타고 놀러 가다가\n앞차가 갑자기 급정거!\n\n나는 안전벨트를 맸는가?',
    choices: [
      { text: '안전벨트를 맸다 (다행!)', wealth: -5, health: 0, happiness: -5 },
      { text: '안전벨트를 안 맸다...', wealth: -30, health: -35, happiness: -40 },
    ],
    stories: [
      '살짝 놀랐지만 무사히 넘어갔다. 안전벨트 최고!',
      '크게 다쳤다... 오랜 치료와 큰 비용이 들었다.',
    ],
  },
  {
    id: 'young_career',
    age: 22,
    title: '💼 사회 첫 발',
    story: '드디어 사회에 나왔다.\n어떤 길을 선택할 것인가?\n인생의 갈림길이다!',
    choices: [
      { text: '대기업 취업 목표!', wealth: 20, health: -15, happiness: -10 },
      {
        text: '창업에 도전!',
        wealth: 0, health: -20, happiness: 15,
        risk: { chance: 50, wealth: -50, happiness: -30, story: '창업 실패... 빚만 남았다.' },
      },
      { text: '공무원 시험 준비', wealth: 5, health: -5, happiness: -25 },
    ],
    stories: [
      '치열한 경쟁을 뚫었다! 안정적인 직장 확보.',
      '불확실하지만 내 사업! 성공 여부는 두고 봐야...',
      '긴 공시 생활 시작. 합격까지 얼마나 걸릴까?',
    ],
  },
  {
    id: 'young_crypto',
    age: 26,
    title: '📈 코인/주식 투자',
    story: '"이거 넣으면 10배 된다고!"\n친구가 코인 투자를 강력 추천한다.\n전재산의 반을 넣을까?',
    choices: [
      {
        text: '전재산의 반 투자!',
        wealth: 40, health: -10, happiness: 25,
        risk: { chance: 60, wealth: -60, happiness: -50, story: '폭락!! 전재산의 반을 날렸다...' },
      },
      { text: '소액만 투자한다', wealth: 10, health: 0, happiness: 5 },
      { text: '투자 안 한다', wealth: 0, health: 5, happiness: -5 },
    ],
    stories: [
      '대박!!! 돈이 몇 배로 늘었다!',
      '소소하지만 꾸준한 수익. 현명한 선택.',
      '친구들은 다 대박났다는데... 배가 아프다.',
    ],
  },
  {
    id: 'young_love',
    age: 28,
    title: '💕 사랑과 결혼',
    story: '드디어 이상형을 만났다!\n하지만 집안 반대가 너무 심하다...\n어떻게 할까?',
    choices: [
      { text: '사랑을 위해 모든 것을!', wealth: -20, health: 5, happiness: 35 },
      { text: '현실적으로 포기한다', wealth: 10, health: -15, happiness: -35 },
      { text: '조건 좋은 사람과 결혼', wealth: 30, health: 0, happiness: -15 },
    ],
    stories: [
      '사랑의 도피! 가난해도 행복한 우리.',
      '마음의 상처가 깊다... 일로 위로한다.',
      '안정적인 결혼 생활. 사랑은 시간이 지나면?',
    ],
  },
  {
    id: 'middle_business',
    age: 35,
    title: '🏢 인생 대박 사업 기회',
    story: '오랜 친구가 달려왔다.\n"이 사업 같이 하자! 대박 확실해!"\n성공하면 인생이 바뀐다!',
    choices: [
      {
        text: '전부 투자한다!!',
        wealth: 70, health: -25, happiness: 25,
        risk: { chance: 55, wealth: -80, happiness: -60, story: '사업 실패... 빚쟁이가 됐다.' },
      },
      { text: '일부만 투자한다', wealth: 20, health: -10, happiness: 10 },
      { text: '거절한다', wealth: 0, health: 5, happiness: -10 },
    ],
    stories: [
      '대성공!!! 이제 나도 사장님이다!',
      '중간쯤 성공. 안정적인 수익 구조.',
      '친구는 대박났다... 나는 내 자리를 지킨다.',
    ],
  },
  {
    id: 'middle_scam',
    age: 40,
    title: '🚨 의심스러운 투자 제안',
    story: '모르는 사람에게 연락이 왔다.\n"확실한 투자처를 소개해드릴게요."\n뭔가 수상하지 않나?',
    choices: [
      { text: '좋다고 투자한다', wealth: -70, health: -20, happiness: -60 },
      { text: '조사해보고 결정', wealth: 0, health: 0, happiness: 5 },
      { text: '무조건 거절!', wealth: 5, health: 5, happiness: 5 },
    ],
    stories: [
      '완전 사기였다... 평생 모은 돈을 다 날렸다.',
      '역시 사기였다! 다행히 피해를 줄였다.',
      '나는 사기꾼을 알아본다! 깔끔하게 차단.',
    ],
  },
  {
    id: 'middle_health',
    age: 45,
    title: '🏥 갑작스러운 아픔',
    story: '갑자기 심한 통증이 생겼다.\n바빠서 미뤄왔던 건강검진...\n지금 당장 병원에 갈까?',
    choices: [
      { text: '바로 병원에 간다!', wealth: -20, health: 35, happiness: 10 },
      { text: '일이 바빠서 미룬다', wealth: -50, health: -55, happiness: -45 },
    ],
    stories: [
      '조기 발견! 치료비가 들었지만 건강을 지켰다.',
      '늦은 발견... 큰 수술과 긴 회복이 필요하다.',
    ],
  },
  {
    id: 'senior_prep',
    age: 55,
    title: '🎯 노후 준비',
    story: '어느덧 50대 중반.\n슬슬 은퇴를 생각할 시기가 됐다.\n어떻게 노후를 준비할까?',
    choices: [
      { text: '알뜰살뜰 저축한다', wealth: 30, health: -5, happiness: -10 },
      { text: '지금을 즐기며 산다!', wealth: -25, health: 15, happiness: 35 },
      {
        text: '부동산 투자!',
        wealth: 50, health: -10, happiness: 5,
        risk: { chance: 30, wealth: -60, happiness: -35, story: '부동산 폭락! 노후 자금을 잃었다.' },
      },
    ],
    stories: [
      '근검절약! 노후가 든든해지고 있다.',
      'YOLO! 지금 이 순간이 소중하다.',
      '아파트 한 채가 노후를 책임진다!',
    ],
  },
  {
    id: 'senior_family',
    age: 62,
    title: '👨‍👩‍👧 자녀 지원',
    story: '자녀가 창업 자금을 달라고 한다.\n노후 자금인데... 어떻게 할까?',
    choices: [
      {
        text: '전부 지원해준다',
        wealth: -40, health: -10, happiness: 5,
        risk: { chance: 50, wealth: -30, happiness: -40, story: '자녀 사업 실패... 돌아온 것은 빚뿐.' },
      },
      { text: '반만 지원한다', wealth: -15, health: 0, happiness: 15 },
      { text: '스스로 하라고 한다', wealth: 0, health: 5, happiness: -20 },
    ],
    stories: [
      '자식을 위해 전부를 바쳤다...',
      '절충안! 서로 만족하는 선택.',
      '냉정한 결정... 자녀와 사이가 멀어진다.',
    ],
  },
  {
    id: 'final_life',
    age: 70,
    title: '🌅 인생의 황혼',
    story: '어느덧 70세가 됐다.\n인생의 황혼기...\n마지막으로 하고 싶은 것은?',
    choices: [
      { text: '세계 여행을 떠난다!', wealth: -30, health: 25, happiness: 55 },
      { text: '손자들과 함께한다', wealth: 0, health: 15, happiness: 45 },
      { text: '사회에 기부·봉사한다', wealth: -20, health: 20, happiness: 50 },
    ],
    stories: [
      '버킷리스트 완성! 최고의 노년이었다.',
      '가족의 행복이 내 행복! 따뜻한 황혼기.',
      '나눔의 기쁨! 많은 사람이 기억할 것이다.',
    ],
  },
];
