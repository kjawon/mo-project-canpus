# 캠퍼스 음식 주문 앱 🍔

React Native + Expo로 만든 교내 음식 주문 모바일 애플리케이션입니다.

## 📱 주요 기능

- 🏠 **홈 화면** - 추천 메뉴, 바로가기, 실시간 현황
- 🍽️ **메뉴 탐색** - 카테고리별 메뉴 검색
- 📦 **주문 내역** - 주문 확인
- 🎉 **이벤트** - 교내 이벤트 및 프로모션
- 👤 **프로필** - 사용자 정보 관리

## 🛠️ 기술 스택

- **React Native** - 크로스 플랫폼 모바일 앱
- **Expo** - React Native 개발 플랫폼
- **React Navigation** - 네비게이션
- **@expo/vector-icons** - 아이콘

## 🚀 시작하기

### 필요 조건
- Node.js (v14 이상)
- Expo Go 앱 (iOS/Android)

### 설치 및 실행

1. **의존성 설치**
```bash
npm install --legacy-peer-deps
```

2. **개발 서버 시작**
```bash
npx expo start
```

3. **앱 실행**
   - **웹**: 터미널에서 `w` 입력
   - **Android**: Expo Go 앱에서 QR 코드 스캔
   - **iOS**: 카메라 앱으로 QR 코드 스캔

## 📂 프로젝트 구조

```
campus-food-app/
├── App.js                # 메인 앱 파일
├── screens/              # 화면 컴포넌트
│   ├── HomeScreen.js     # 홈 화면
│   ├── EventsScreen.js   # 이벤트 화면
│   ├── OrdersScreen.js   # 주문 내역
│   └── ProfileScreen.js  # 프로필
├── app.json             # Expo 설정
└── package.json         # 의존성
```

## 🎨 화면 구성

### 1. 홈 탭
- 사용자 프로필
- 추천 메뉴 (할인 정보)
- 바로가기 (식당, 카페, 이벤트, 셔틀)
- 실시간 현황

### 2. 이벤트 탭
- 진행 중인 이벤트
- 마감 임박 표시

### 3. 주문 탭
- 주문 내역

### 4. 프로필 탭
- 사용자 정보
- 주문 통계
- 설정

## 📱 실행 방법

### Expo Go로 실행 (추천)

1. 스마트폰에 **Expo Go** 앱 설치
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. 프로젝트 실행
```bash
npx expo start
```

3. QR 코드 스캔
   - Android: Expo Go 앱에서 스캔
   - iOS: 카메라 앱으로 스캔

### 웹 브라우저에서 실행

```bash
npx expo start --web
```

## 📄 라이선스

MIT License

---

**즐거운 개발 되세요! 🚀**
