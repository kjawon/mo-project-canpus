const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;

// 미들웨어
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true
}));
app.use(bodyParser.json());

// 로깅 미들웨어
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// 메모리 DB (간단한 저장소)
let orders = [];
let events = [
  {
    id: 'e1',
    title: '파워업 아메리카노 50% 할인',
    description: '오전 수업 마치고 힘내세요! 아메리카노가 반값!',
    organization: '코나킹 카페',
    location: '중앙도서관 1층',
    startDate: '2025-12-10',
    endDate: '2025-12-15',
    discountRate: 50,
    category: '할인',
    image: '☕',
    isActive: true,
  },
  {
    id: 'e2',
    title: '학생회관 무료 시식회',
    description: '새로운 메뉴를 먼저 맛보세요! 선착순 100명',
    organization: '학생회관 식당',
    location: '학생회관 2층',
    startDate: '2025-12-12',
    endDate: '2025-12-12',
    discountRate: 0,
    category: '이벤트',
    image: '🎉',
    isActive: true,
  },
  {
    id: 'e3',
    title: '피자 2판 구매시 1판 무료',
    description: '친구들과 함께 즐기세요!',
    organization: '학생회관 피자',
    location: '학생회관 2층',
    startDate: '2025-12-11',
    endDate: '2025-12-20',
    discountRate: 0,
    category: '할인',
    image: '🍕',
    isActive: true,
  },
  {
    id: 'e4',
    title: '기말고사 응원 무료 커피',
    description: '학생증 제시하면 아메리카노 무료!',
    organization: '총학생회',
    location: '중앙광장',
    startDate: '2025-12-13',
    endDate: '2025-12-13',
    discountRate: 100,
    category: '이벤트',
    image: '📚',
    isActive: true,
  },
];

// 메뉴 데이터
const menuData = {
  konaking: [
    { id: 'k1', name: '아메리카노', price: 2500, category: '커피', options: ['ICE', 'HOT'] },
    { id: 'k2', name: '카페라떼', price: 3000, category: '라떼', options: ['ICE', 'HOT'] },
    { id: 'k3', name: '바닐라라떼', price: 3500, category: '라떼', options: ['ICE', 'HOT'] },
    { id: 'k4', name: '초코라떼', price: 3500, category: '라떼', options: ['ICE', 'HOT'] },
    { id: 'k5', name: '고구마라떼', price: 3800, category: '라떼', options: ['ICE', 'HOT'] },
    { id: 'k6', name: '녹차라떼', price: 3500, category: '라떼', options: ['ICE', 'HOT'] },
    { id: 'k7', name: '카페모카', price: 3800, category: '커피', options: ['ICE', 'HOT'] },
    { id: 'k8', name: '카라멜마끼아또', price: 4000, category: '라떼', options: ['ICE', 'HOT'] },
  ],
  orange: [
    { id: 'o1', name: '순두부찌개', price: 5000, category: '한식' },
    { id: 'o2', name: '돈까스', price: 6000, category: '양식' },
    { id: 'o3', name: '김치찌개', price: 5000, category: '한식' },
    { id: 'o4', name: '참치김치찌개', price: 5500, category: '한식' },
    { id: 'o5', name: '제육볶음', price: 6000, category: '한식' },
    { id: 'o6', name: '비빔밥', price: 5500, category: '한식' },
  ],
  studentUnion: {
    korean: [
      { id: 's1', name: '불고기덮밥', price: 6000 },
      { id: 's2', name: '김치찌개정식', price: 5500 },
      { id: 's3', name: '된장찌개정식', price: 5500 },
      { id: 's4', name: '제육덮밥', price: 6000 },
      { id: 's5', name: '비빔밥', price: 6500 },
      { id: 's6', name: '갈비탕', price: 7000 },
    ],
    western: [
      { id: 's7', name: '크림파스타', price: 7000 },
      { id: 's8', name: '토마토파스타', price: 7000 },
      { id: 's9', name: '까르보나라', price: 7500 },
      { id: 's10', name: '돈까스', price: 7000 },
      { id: 's11', name: '함박스테이크', price: 7500 },
      { id: 's12', name: '치킨까스', price: 7000 },
    ],
    pizza: [
      { id: 's13', name: '페퍼로니 피자', price: 12000 },
      { id: 's14', name: '콤비네이션 피자', price: 13000 },
      { id: 's15', name: '불고기 피자', price: 13000 },
      { id: 's16', name: '치즈 피자', price: 11000 },
      { id: 's17', name: '포테이토 피자', price: 12000 },
    ],
  },
  faculty: {
    date: '2025년 12월 12일',
    menu: [
      { id: 'f1', name: '불고기', type: '메인' },
      { id: 'f2', name: '생선구이', type: '메인' },
      { id: 'f3', name: '된장찌개', type: '국/찌개' },
      { id: 'f4', name: '미역국', type: '국/찌개' },
      { id: 'f5', name: '김치', type: '반찬' },
      { id: 'f6', name: '콩나물무침', type: '반찬' },
      { id: 'f7', name: '시금치나물', type: '반찬' },
      { id: 'f8', name: '과일', type: '후식' },
    ],
  },
};

// API 라우트

// 메뉴 가져오기
app.get('/api/menu/:restaurantType', (req, res) => {
  const { restaurantType } = req.params;
  const menu = menuData[restaurantType];
  
  if (!menu) {
    return res.status(404).json({ error: '메뉴를 찾을 수 없습니다.' });
  }
  
  res.json(menu);
});

// 주문 생성
app.post('/api/orders', (req, res) => {
  console.log('📦 주문 요청 받음!');
  console.log('요청 바디:', JSON.stringify(req.body, null, 2));
  
  const { restaurantName, items, totalPrice } = req.body;
  
  if (!restaurantName || !items || !totalPrice) {
    console.error('❌ 필수 데이터 누락:', { restaurantName, items, totalPrice });
    return res.status(400).json({ error: '필수 데이터가 누락되었습니다.' });
  }
  
  const newOrder = {
    id: uuidv4(),
    restaurantName,
    items,
    totalPrice,
    status: '대기',
    estimatedTime: Math.floor(Math.random() * 20) + 10,
    orderTime: new Date().toLocaleString('ko-KR'),
    createdAt: Date.now(),
  };
  
  orders.push(newOrder);
  console.log('✅ 주문 생성 완료!', newOrder.id);
  console.log('현재 총 주문 수:', orders.length);
  
  // 5초 후 준비중으로 변경
  setTimeout(() => {
    const order = orders.find(o => o.id === newOrder.id);
    if (order) {
      order.status = '준비중';
      console.log('🍳 주문 준비중:', newOrder.id);
    }
  }, 5000);
  
  // 추가 시간 후 완료로 변경
  setTimeout(() => {
    const order = orders.find(o => o.id === newOrder.id);
    if (order) {
      order.status = '음식완료';
      console.log('✅ 음식 완료:', newOrder.id);
    }
  }, 5000 + newOrder.estimatedTime * 1000);
  
  res.status(201).json(newOrder);
});

// 모든 주문 가져오기
app.get('/api/orders', (req, res) => {
  // 최신순으로 정렬
  const sortedOrders = [...orders].sort((a, b) => b.createdAt - a.createdAt);
  res.json(sortedOrders);
});

// 특정 주문 가져오기
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  
  if (!order) {
    return res.status(404).json({ error: '주문을 찾을 수 없습니다.' });
  }
  
  res.json(order);
});

// 주문 상태 업데이트
app.patch('/api/orders/:id', (req, res) => {
  const { status } = req.body;
  const order = orders.find(o => o.id === req.params.id);
  
  if (!order) {
    return res.status(404).json({ error: '주문을 찾을 수 없습니다.' });
  }
  
  order.status = status;
  res.json(order);
});

// 이벤트 관련 API

// 모든 이벤트 가져오기
app.get('/api/events', (req, res) => {
  const activeEvents = events.filter(e => e.isActive);
  res.json(activeEvents);
});

// 특정 이벤트 가져오기
app.get('/api/events/:id', (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  
  if (!event) {
    return res.status(404).json({ error: '이벤트를 찾을 수 없습니다.' });
  }
  
  res.json(event);
});

// 진행 중인 이벤트 가져오기 (메인 화면용)
app.get('/api/events/featured/main', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const featuredEvents = events.filter(e => {
    return e.isActive && e.startDate <= today && e.endDate >= today;
  });
  
  res.json(featuredEvents[0] || null);
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`🚀 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});

