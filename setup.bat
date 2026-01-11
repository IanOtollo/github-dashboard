@echo off
echo.
echo ============================================
echo   GitHub Dashboard - Automated Setup
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found
node --version
echo [OK] npm found
npm --version
echo.

REM Install dependencies
echo [INSTALLING] Dependencies...
echo.
call npm install

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed!
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Dependencies installed!
echo.

REM Ask if user wants to start server
set /p start_server="Start development server now? (Y/N): "

if /i "%start_server%"=="Y" (
    echo.
    echo [STARTING] Server at http://localhost:3000
    echo [INFO] Press Ctrl+C to stop
    echo.
    call npm run dev
) else (
    echo.
    echo [SUCCESS] Setup complete!
    echo.
    echo To start the server later, run:
    echo   npm run dev
    echo.
)

echo.
echo ============================================
echo   Next Steps:
echo ============================================
echo 1. Open http://localhost:3000
echo 2. Get GitHub token from:
echo    https://github.com/settings/tokens/new
echo 3. Login with your username and token
echo.
echo Read QUICKSTART.md for detailed guide
echo Read DEPLOYMENT.md to deploy live
echo.
echo Built by IOM Techs
echo ============================================
echo.
pause
