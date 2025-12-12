# 🍔 캠퍼스 음식 주문 시스템

Node.js + Express 백엔드와 React Native + Expo 프론트엔드로 구현한 교내 음식 주문 풀스택 애플리케이션입니다.

## ✨ 주요 기능

### 📱 주문 시스템
- ✅ 메뉴 선택 및 옵션 설정 (아이스/핫 선택)
- ✅ 장바구니 기능 (여러 메뉴 담기, 수량 조절)
- ✅ 실시간 주문 처리
- ✅ 자동 주문 상태 업데이트 (대기 → 준비중 → 음식완료)
- ✅ 예상 소요 시간 표시

### 🍽️ 식당 메뉴
- **코나킹 (카페)**: 커피, 라떼 등 (아이스/핫 선택 가능)
- **학생회관**: 한식, 양식, 피자 카테고리별 메뉴
- **오렌지식당**: 한식 메뉴
- **교직원식당**: 오늘의 메뉴 조회 (뷔페형, 주문 불가)

### 🎉 이벤트 시스템
- ✅ 진행중인 이벤트 메인 화면 표시
- ✅ 이벤트 상세 정보 (주최, 위치, 기간, 할인율)
- ✅ 이벤트 참여 기능

### 👤 마이페이지
- ✅ 프로필 수정
- ✅ 주문 통계 (총 주문, 완료된 주문, 총 결제금액)
- ✅ 설정 메뉴

## 🛠️ 기술 스택

### Backend
- **Node.js** - JavaScript 런타임
- **Express** - 웹 프레임워크
- **CORS** - Cross-Origin 요청 처리
- **UUID** - 고유 ID 생성

### Frontend
- **React Native** - 크로스 플랫폼 모바일 앱
- **Expo** - React Native 개발 플랫폼
- **React Navigation** - 네비게이션 (Tab + Modal)
- **Context API** - 전역 상태 관리 (장바구니)
- **@expo/vector-icons** - 아이콘

## 📂 프로젝트 구조

```
프로젝트/
├── backend/                      # Node.js 백엔드
│   ├── server.js                # Express 서버 및 API
│   └── package.json             # 백엔드 의존성
│
├── campus-food-app/             # React Native 프론트엔드
│   ├── App.js                   # 메인 앱 (Navigation 설정)
│   ├── context/
│   │   └── CartContext.js       # 장바구니 전역 상태
│   ├── screens/
│   │   ├── HomeScreen.js        # 홈 화면 (메뉴, 장바구니, 이벤트)
│   │   ├── EventsScreen.js      # 이벤트 목록 및 상세
│   │   ├── OrdersScreen.js      # 주문 내역 (실시간 상태)
│   │   ├── ProfileScreen.js     # 프로필 및 설정
│   │   ├── RestaurantMenuScreen.js  # 식당 메뉴 (사용 안 함)
│   │   ├── FacultyMenuScreen.js     # 교직원식당 (사용 안 함)
│   │   └── CartScreen.js            # 장바구니 (사용 안 함)
│   ├── data/
│   │   └── menuData.js          # 메뉴 데이터 (참고용)
│   ├── app.json                 # Expo 설정
│   └── package.json             # 프론트엔드 의존성
│
├── .gitignore                   # Git 제외 파일
└── README.md                    # 프로젝트 문서
```

## 🚀 설치 및 실행

### 1️⃣ 사전 준비
- **Node.js** (v14 이상) 설치 필요
- **npm** 또는 **yarn** 설치

### 2️⃣ 백엔드 실행

```bash
# 백엔드 폴더로 이동
cd backend

# 패키지 설치
npm install

# 서버 실행
npm start
```

✅ 서버가 **http://localhost:3001** 에서 실행됩니다.

### 3️⃣ 프론트엔드 실행

**새 터미널을 열고:**

```bash
# 프론트엔드 폴더로 이동
cd campus-food-app

# 패키지 설치
npm install --legacy-peer-deps

# 웹으로 실행
npx expo start --web
```

✅ 브라우저가 자동으로 열리고 앱이 실행됩니다.

### 4️⃣ 모바일에서 실행 (선택사항)

```bash
# QR 코드로 실행
npx expo start

# Android
npx expo start --android

# iOS
npx expo start --ios
```

## 🎯 사용 방법

### 주문하기
1. 홈 화면에서 **식당 선택** (코나킹, 학생회관, 오렌지식당)
2. 메뉴 선택 및 **옵션/수량 설정**
3. **장바구니 담기**
4. 우측 상단 **장바구니 아이콘** 클릭
5. **결제하기** 버튼 클릭
6. **주문 탭**에서 실시간 상태 확인

### 이벤트 확인
1. 홈 화면 **"지금 뜨는 소식"** 클릭
2. 또는 **이벤트 탭** 이동
3. 이벤트 클릭 시 상세 정보 확인

### 교직원식당 메뉴 조회
1. 홈 화면에서 **교직원식당** 클릭
2. 오늘의 메뉴 확인 (주문 불가)

## 🔌 API 엔드포인트

### 주문 관련
- `POST /api/orders` - 주문 생성
- `GET /api/orders` - 모든 주문 조회
- `GET /api/orders/:id` - 특정 주문 조회
- `PATCH /api/orders/:id` - 주문 상태 업데이트

### 이벤트 관련
- `GET /api/events` - 모든 이벤트 조회
- `GET /api/events/:id` - 특정 이벤트 조회
- `GET /api/events/featured/main` - 메인 화면 이벤트

### 메뉴 관련
- `GET /api/menu/:restaurantType` - 식당별 메뉴 조회

## 🎨 주요 화면

### 1. 홈 화면
- 사용자 정보
- 진행중인 이벤트 표시
- 바로가기 (4개 식당)
- 실시간 현황

### 2. 이벤트 화면
- 모든 이벤트 목록
- 카테고리별 표시 (할인, 이벤트)
- 이벤트 상세 정보

### 3. 주문 화면
- 주문 내역 목록
- 실시간 상태 업데이트
- 예상 소요 시간 표시
- 상태별 색상 구분

### 4. 마이페이지
- 프로필 정보
- 주문 통계
- 각종 설정 메뉴

## 🔒 데이터 저장

현재는 **메모리 기반**으로 데이터를 저장합니다.
- 서버 재시작 시 데이터가 초기화됩니다.
- 프로덕션 환경에서는 **MongoDB** 또는 다른 데이터베이스 사용을 권장합니다.

## 🐛 문제 해결

### 주문이 안 들어가요
1. 백엔드 서버가 실행 중인지 확인 (`http://localhost:3001`)
2. 브라우저 콘솔(F12)에서 에러 확인
3. 백엔드 터미널에서 로그 확인

### 이벤트가 안 보여요
1. 백엔드 서버 실행 확인
2. 브라우저 새로고침(F5)

### CORS 에러
- 백엔드에서 CORS가 활성화되어 있습니다.
- 포트 번호 확인: 백엔드(3001), 프론트엔드(8081)

## 📝 향후 개선 사항

- [ ] MongoDB 데이터베이스 연동
- [ ] 사용자 인증 시스템
- [ ] 결제 시스템 연동
- [ ] 푸시 알림
- [ ] 관리자 페이지
- [ ] 리뷰 및 평점 시스템

## 🤝 기여

이슈나 Pull Request는 언제든 환영합니다!

## 📄 라이선스

MIT License

---

**Made with ❤️ by kjawon**

🎓 **캠퍼스 음식 주문을 더 편리하게!**

