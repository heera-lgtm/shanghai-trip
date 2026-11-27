// 노션 「2026 희라랑 오빠랑 상하이 3박4일」 일정을 구조화한 데이터
// 블록 구조: time / title / sub / tags / places / notes / alternatives / tasks / link / transitNext
window.TRIP = {
  title: '희라랑 오빠랑 상하이 3박4일',
  city: '상하이',
  status: '구상 중',
  startDate: '2026-12-13',
  endDate: '2026-12-16',
  companions: '한진오빠 · 희라',
  stay: { ko: '매그니피센트 인터내셔널 호텔', local: '上海华美国际酒店(西门)', addr: '西藏南路381号' },
  budget: 2000000,

  // 출발 전 체크리스트 (노션 원문) + 일정 블록에서 모은 할 일은 같은 id로 연결
  tasks: {
    c1: { text: '알리페이 한국 카드 등록 + 실명 인증', hint: '여권 정보 필요, 현지에서 하면 오래 걸림', when: 'before' },
    c2: { text: '알리페이에서 디디·지하철 QR 한 번씩 열어 활성화', when: 'before' },
    c3: { text: '고덕지도 설치 후 일정표 지도 링크가 앱으로 열리는지 확인', when: 'before' },
    c4: { text: '다종디엔핑으로 예상하이 예약 (12/15)', when: 'before' },
    c5: { text: '다종디엔핑으로 경운화 예약 (12/13 15:15)', when: 'before' },
    c6: { text: '경운화 15시대 브레이크타임 확인', when: 'before' },
    c7: { text: '황푸강 유람선 야간권 사전 예매 · 겨울 출항 시간 확인', when: 'before' },
    c8: { text: '임시정부 유적지 보수 공사 후 운영시간·휴관일 재확인', when: 'before' },
    c9: { text: '항공권에서 푸동공항 출발 터미널 확인', when: 'before' },
    t1: { text: '칭즈(QINGZHI) 핸드크림 가격·종류 확인', hint: '마음에 들면 바로 구매, 아니면 3일차', when: 'trip', day: 1 },
    t2: { text: '헌지우이치엔 원격 줄서기(取号)', hint: '유람선 타기 직전 18:30', when: 'trip', day: 1 },
    t3: { text: '디즈니 타운 재입장 가능 여부 확인', when: 'trip', day: 2 },
    t4: { text: '칭즈 핸드크림 구매 (선물용 수량 미리 체크)', when: 'trip', day: 3 },
    t5: { text: '칭즈 핸드크림 등 선물 챙기기', when: 'trip', day: 4 },
  },

  days: [
    {
      n: 1, date: '2026-12-13', theme: '도착 · 베이징덕 · 외탄 야경 · 유람선',
      badges: [],
      checks: [
        { level: 'warn', text: '경운화 다종디엔핑 예약 (15:15)', task: 'c5' },
        { level: 'warn', text: '경운화 15시대 브레이크타임 여부 확인', task: 'c6' },
        { level: 'warn', text: '황푸강 유람선 야간권 예매 · 겨울 출항 시간 확인', task: 'c7' },
        { level: 'info', text: '유람선 타기 직전(18:30) 헌지우이치엔 원격 줄서기(取号)', task: 't2' },
      ],
      blocks: [
        {
          start: '12:55', end: '15:00', title: '홍차오공항 도착 → 입국 → 숙소 체크인',
          sub: '동방항공 · 김포 1T 12:00 → 홍차오 1T 12:55', tags: ['flight', 'arrive'],
          flight: {
            airline: '동방항공', no: '',
            from: { city: '서울', name: '김포국제공항(GMP)', en: 'Gimpo International Airport', terminal: '터미널 1', date: '2026-12-13', time: '12:00', tz: 9 },
            to: { city: '상하이', name: '홍차오국제공항(SHA)', en: 'Shanghai Hongqiao International Airport', terminal: '터미널 1', date: '2026-12-13', time: '12:55', tz: 8 },
          },
          places: [
            { ko: '홍차오공항 1터미널', local: '上海虹桥国际机场T1航站楼' },
            { ko: '숙소', local: '上海华美国际酒店(西门)', addr: '西藏南路381号' },
          ],
          notes: ['입국 심사 약 1시간', '공항 → 숙소 디디 택시 약 40~50분', '숙소: 매그니피센트 인터내셔널 호텔 (시짱난루 381호)'],
          transitNext: { mode: 'taxi', text: '디디 택시 약 10분' },
        },
        {
          start: '15:15', end: '16:15', title: '늦은 점심 · 경운화 베이징덕', tags: ['food', 'reserve'],
          places: [{ ko: '경운화', local: '京云华·中国餐厅(新世界店)' }],
          notes: ['인민광장역 19번 출구 근처 신세계성 9층', '겉바속촉 가성비 베이징덕', '식사 후 난징동루 따라 외탄 방향으로 걸으면 동선이 자연스러워요'],
          alternatives: [{ when: '예약이 안 되면', ko: '그랜드마더 식당', local: '姥姥家常饭馆(九江路新店)', note: '주장루 399호 · 홍소육' }],
          tasks: ['c5', 'c6'],
          transitNext: { mode: 'walk', text: '신세계성에서 바로 이어져요' },
        },
        {
          start: '16:15', end: '17:30', title: '난징동루 보행자 거리 쇼핑', tags: ['shop'],
          places: [{ ko: '난징동루', local: '南京路步行街' }, { ko: '칭즈 매장 검색어', local: 'QINGZHI 南京东路' }],
          notes: ['신세계성(인민광장 쪽 끝)에서 외탄 방향으로 천천히, 약 1.2km', '추우면 백화점·매장 안에서 쉬어 가기', '간식(소양생전·뤄춘거·릴리안)은 2일차 밤 숙소 배달로'],
          tasks: ['t1'],
          link: { day: 3, text: '3일차 티엔즈팡에서 구매 결정' },
          transitNext: { mode: 'walk', text: '난징동루 끝에서 바로' },
        },
        {
          start: '17:30', end: '18:15', title: '외탄 야경 & 커플 사진', sub: '→ 강변 따라 십육포 부두로 이동', tags: ['sight', 'view'],
          places: [{ ko: '외탄', local: '外滩' }],
          notes: ['18:00 건물 외벽 점등'],
          transitNext: { mode: 'walk', text: '강변 도보 15~20분 · 추우면 디디 택시' },
        },
        {
          start: '18:30', end: '19:15', title: '황푸강 야간 유람선', sub: '십육포 부두 출발 · 약 45분', tags: ['sight', 'reserve', 'cold'],
          places: [{ ko: '십육포 부두', local: '十六铺码头', addr: '中山东二路551号 十六铺游船二区码头' }],
          notes: ['18시 이후 야간권 약 144위안', '강 위에서 외탄·루자쭈이 야경을 한 번에', '실내 선실에 있다가 갑판은 사진 찍을 때만 잠깐'],
          tasks: ['c7'],
          transitNext: { mode: 'walk', text: '난징동루 방향으로 이동' },
        },
        {
          start: '19:30', end: '', title: '저녁 · 헌지우이치엔', sub: '난징루 백화점점 → 숙소 복귀', tags: ['food'],
          places: [{ ko: '헌지우이치엔', local: '很久以前(南京路百货店)' }],
          notes: ['난징동루 830호 제1백화점 B동 6층', '숙소까지 디디 택시 약 10분', '강바람 추움 → 목도리 · 핫팩 필수'],
          alternatives: [{ when: '대기가 너무 길면', ko: '하이디라오 외탄점', local: '海底捞(外滩店)', note: '난징동루 123호 · 외탄 입구' }],
          tasks: ['t2'],
        },
      ],
    },
    {
      n: 2, date: '2026-12-14', theme: '상하이 디즈니랜드 올데이',
      badges: ['실물 여권 필수'],
      checks: [
        { level: 'info', text: '실물 여권 챙기기' },
        { level: 'warn', text: '디즈니 타운에서 저녁 먹을 경우 재입장 가능 여부 확인', task: 't3' },
      ],
      blocks: [
        {
          start: '08:00', end: '', title: '호텔 조식 후 디즈니랜드 이동', tags: ['move'],
          places: [{ ko: '디즈니 지하철역', local: '迪士尼(地铁站)' }],
          notes: ['지하철: 대세계역 8호선 → 동방체육센터역 11호선 환승 → 디즈니역, 약 70분', '디디 택시 약 50분'],
        },
        {
          start: '09:00', end: '17:00', title: '상하이 디즈니랜드', tags: ['sight', 'indoor'],
          places: [{ ko: '상하이 디즈니 리조트', local: '上海迪士尼度假区' }],
          notes: ['필수: 주토피아 핫 퍼슈트 · 트론 · 캐리비안의 해적', "겨울 시즌 'Winter Frostival' 장식", '실내 어트랙션·공연 위주로 동선 짜기', '핫팩 넉넉히'],
        },
        {
          start: '오후', end: '', title: '크리스마스 시즌 캐릭터 퍼레이드', tags: [],
        },
        {
          start: '17:30', end: '20:30', title: '파크 안 저녁 → 캐슬 프로젝션 맵핑 & 불꽃놀이', tags: ['cold'],
          notes: ['불꽃놀이 대기 시간이 가장 추움 → 실내에서 기다리다 시작 직전에 캐슬 앞으로'],
          tasks: ['t3'],
          transitNext: { mode: 'taxi', text: '디디 택시 약 50분' },
        },
        {
          start: '21:00', end: '', title: '숙소 복귀 → 야식 배달', sub: '소양생전 또는 뤄춘거 · 디저트 양즈깐루', tags: ['stay', 'meal'],
          places: [
            { ko: '숙소', local: '西藏南路381号' },
            { ko: '소양생전', local: '小杨生煎' },
            { ko: '뤄춘거', local: '萝春阁' },
            { ko: '양즈깐루', local: '杨枝甘露' },
          ],
          phrase: { ko: '배달 요청사항 · 로비에서 직접 받기', local: '酒店大堂自取' },
          notes: ['택시 타면서 주문하면 도착할 때쯤 배달 도착', '알리페이 안 어러머(饿了么)에서 숙소와 가까운 지점으로 주문', '생전은 소양생전·뤄춘거 중 하나만', '인기 있는 망고 디저트 양즈깐루 먹어 보기'],
        },
      ],
    },
    {
      n: 3, date: '2026-12-15', theme: '역사 탐방 · 예원 · 티엔즈팡 야경',
      badges: ['실물 여권 필수'],
      checks: [
        { level: 'info', text: '실물 여권 챙기기 (임시정부 유적지 입장)' },
        { level: 'warn', text: '임시정부 유적지 운영시간·휴관일 재확인 (보수 공사 후)', task: 'c8' },
        { level: 'info', text: '임시정부 점심 휴관 11:30~13:30 → 10:00 입장 시간 지키기' },
        { level: 'warn', text: '예상하이 다종디엔핑 사전 예약', task: 'c4' },
        { level: 'info', text: '예원 정원 마지막 입장 16:00 · 16:30 폐장' },
        { level: 'warn', text: '티엔즈팡에서 칭즈 핸드크림 구매 (선물용 수량 체크)', task: 't4' },
      ],
      blocks: [
        {
          start: '10:00', end: '11:30', title: '대한민국임시정부 유적지', sub: '신천지 마당로', tags: ['sight', 'passport'],
          places: [{ ko: '임시정부 유적지', local: '大韩民国临时政府旧址' }],
          notes: ['여권 지참', '점심 휴관 11:30~13:30'],
          tasks: ['c8'],
          transitNext: { mode: 'walk', text: '바로 맞은편' },
        },
        {
          start: '11:30', end: '12:30', title: '신천지 크리스마스 일루미네이션 산책', tags: ['sight', 'view'],
          places: [{ ko: '신천지', local: '新天地' }],
          notes: ['추우면 쇼핑몰·카페 실내 위주'],
          transitNext: { mode: 'walk', text: '도보 약 5분' },
        },
        {
          start: '12:30', end: '14:00', title: '점심 · 예상하이', sub: '미슐랭 · 상하이 요리(본방차이)', tags: ['food', 'reserve'],
          places: [{ ko: '예상하이', local: '夜上海(新天地店)' }],
          notes: ['추천: 홍소육(红烧肉) · 게살 요리', '오리는 1일차에 먹으니 여기서는 생략', '황피난루 338호 · 점심 영업 14:30까지'],
          tasks: ['c4'],
          transitNext: { mode: 'taxi', text: '디디 택시 약 10분' },
        },
        {
          start: '14:30', end: '17:30', title: '예원 정원 → 예원 옛거리 점등 야경', tags: ['sight', 'view'],
          places: [{ ko: '예원', local: '豫园' }, { ko: '예원 상성', local: '豫园商城' }],
          notes: ['정원 16:30 폐장 · 마지막 입장 16:00 (월요일 휴관)', '해 질 무렵 황금빛 점등', '추우면 호심정 찻집(湖心亭)에서 차 한잔'],
          transitNext: { mode: 'taxi', text: '디디 택시 약 10~15분' },
        },
        {
          start: '17:45', end: '18:45', title: '티엔즈팡 저녁 골목 산책 · 쇼핑', tags: ['shop'],
          places: [{ ko: '티엔즈팡', local: '田子坊', addr: '泰康路210弄' }, { ko: '칭즈 매장 검색어', local: 'QINGZHI 田子坊' }],
          notes: ['9호선 다푸차오역(打浦桥) 바로 앞', '예술 공방 · 기념품 · 티숍', '추우면 골목 카페에서 휴식'],
          tasks: ['t4'],
          link: { day: 1, text: '1일차 난징동루에서 가격 확인' },
          transitNext: { mode: 'taxi', text: '디디 택시 약 5~10분' },
        },
        {
          start: '19:00', end: '20:30', title: '저녁 · 점도덕 딤섬', sub: '환위후이점', tags: ['food'],
          places: [{ ko: '점도덕', local: '点都德(环宇荟店)' }],
          notes: ['신천지에서 약 1km', '식사 후 디디 택시로 숙소 복귀'],
        },
        { start: '밤', end: '', title: '숙소 복귀 후 휴식', tags: ['stay'] },
      ],
    },
    {
      n: 4, date: '2026-12-16', theme: '여유로운 아침 · 귀국 (푸동 14:05 출발)',
      badges: [],
      checks: [
        { level: 'warn', text: '칭즈 핸드크림 등 선물 챙기기', task: 't5' },
        { level: 'info', text: '출발 3시간 전(11:05)까지 공항 도착 기준 → 현재 11:15 도착 예정이라 체크아웃을 09:35로 당기기' },
        { level: 'warn', text: '항공권에서 푸동공항 출발 터미널 확인', task: 'c9' },
      ],
      blocks: [
        {
          start: '~09:45', end: '', title: '늦잠 → 간단한 아침 · 짐 정리', tags: ['stay'],
          places: [{ ko: '숙소', local: '上海华美国际酒店(西门)', addr: '西藏南路381号' }],
          notes: ['남은 릴리안 에그타르트로 아침'],
          tasks: ['t5'],
          transitNext: { mode: 'walk', text: '로비로 이동' },
        },
        {
          start: '09:45', end: '10:15', title: '체크아웃 → 푸동공항 출발', tags: ['depart', 'move'],
          places: [{ ko: '푸동공항 1터미널', local: '上海浦东国际机场1号航站楼' }],
          notes: ['늦어도 10:15에는 출발'],
          transitNext: { mode: 'taxi', text: '디디 택시 약 1시간' },
        },
        {
          start: '11:15', end: '14:05', title: '푸동공항 1T → 수속 · 면세점 → 출국', sub: '상하이항공 14:05 → 인천 1T 17:25', tags: ['flight', 'depart'],
          flight: {
            airline: '상하이항공', no: '',
            from: { city: '상하이', name: '푸동국제공항(PVG)', en: 'Shanghai Pudong International Airport', terminal: '터미널 1', date: '2026-12-16', time: '14:05', tz: 8 },
            to: { city: '서울', name: '인천국제공항(ICN)', en: 'Incheon International Airport', terminal: '터미널 1', date: '2026-12-16', time: '17:25', tz: 9 },
          },
          places: [{ ko: '푸동공항', local: '上海浦东国际机场' }],
          notes: ['출발 3시간 전까지 공항 도착'],
          tasks: ['c9'],
        },
      ],
    },
  ],

  // 지도 보기용 좌표 (WGS84, 시안용 대략 위치 — 실제 길찾기는 고덕지도 링크 사용)
  geo: {
    '上海虹桥国际机场T1航站楼': [31.1979, 121.3363],
    '上海华美国际酒店(西门)': [31.2283, 121.4806],
    '西藏南路381号': [31.2283, 121.4806],
    '京云华·中国餐厅(新世界店)': [31.2357, 121.4744],
    '南京路步行街': [31.2364, 121.4800],
    '外滩': [31.2400, 121.4903],
    '十六铺码头': [31.2311, 121.4964],
    '很久以前(南京路百货店)': [31.2361, 121.4762],
    '迪士尼(地铁站)': [31.1435, 121.6570],
    '上海迪士尼度假区': [31.1440, 121.6610],
    '大韩民国临时政府旧址': [31.2195, 121.4747],
    '新天地': [31.2203, 121.4760],
    '夜上海(新天地店)': [31.2211, 121.4744],
    '豫园': [31.2272, 121.4921],
    '田子坊': [31.2088, 121.4692],
    '点都德(环宇荟店)': [31.2130, 121.4720],
    '上海浦东国际机场1号航站楼': [31.1512, 121.8017],
    '上海浦东国际机场': [31.1512, 121.8017],
  },

  // 일차별 지도 배경 이미지 (오픈스트리트맵 지도를 미리 합쳐 둔 이미지 · 남서/북동 좌표 범위와 기준 확대 단계)
  mapImages: {
    1: { src: 'maps/day1.jpg', bounds: [[31.21765, 121.45665], [31.25287, 121.51415]], zoom: 14 },
    2: { src: 'maps/day2.jpg', bounds: [[31.04235, 121.3409], [31.32431, 121.80096]], zoom: 11 },
    3: { src: 'maps/day3.jpg', bounds: [[31.18211, 121.42322], [31.25258, 121.53823]], zoom: 13 },
    4: { src: 'maps/day4.jpg', bounds: [[30.90222, 121.18126], [31.46615, 122.10136]], zoom: 10 },
  },

  apps: [
    { name: '알리페이', role: '결제', use: '한국 카드 미리 등록 · 식당·카페·편의점 결제 대부분' },
    { name: '디디 (알리페이 안)', role: '택시', use: '목적지는 일정표의 현지어 검색어를 복사해 붙여넣기' },
    { name: '지하철 QR (알리페이 안)', role: '지하철', use: '숙소 근처 대세계역(8·14호선) · 디즈니는 11호선 환승' },
    { name: '고덕지도 (Amap)', role: '지도', use: '구글 지도보다 위치 정확 · 일정표 지도 링크가 이 앱으로 열림' },
    { name: '로밍 또는 eSIM', role: '인터넷', use: '카카오톡·인스타·구글 사용에 필수' },
    { name: '다종디엔핑', role: '맛집 예약', use: '1일차 경운화 · 3일차 예상하이 사전 예약' },
    { name: '상하이 디즈니 리조트', role: '대기시간', use: '2일차 실내 어트랙션 위주 동선' },
    { name: '위챗', role: '미니프로그램', use: '식당 줄서기 · 계정만 만들어 두기' },
    { name: '파파고 / 구글 번역', role: '번역', use: '메뉴판 카메라 번역' },
    { name: '트립닷컴', role: '숙소 확인', use: '매그니피센트 인터내셔널 호텔 예약 확인' },
  ],
};
