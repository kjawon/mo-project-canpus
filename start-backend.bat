@echo off
echo ========================================
echo 백엔드 서버 시작
echo ========================================
cd backend
echo.
echo 패키지 설치 확인 중...
if not exist "node_modules" (
    echo 패키지 설치 중...
    call npm install
)
echo.
echo 서버 실행 중...
echo 백엔드가 http://localhost:3001 에서 실행됩니다.
echo.
call npm start
pause
