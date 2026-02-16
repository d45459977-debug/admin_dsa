@echo off
REM ============================================
REM Build Script untuk Deploy ke cPanel
REM ============================================

echo.
echo ========================================
echo  Building Admin Panel for DSA
echo ========================================
echo.

REM 1. Install dependencies
echo [1/3] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)

REM 2. Build production
echo.
echo [2/3] Building for production...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)

REM 3. Copy .htaccess & manifest.json to build folder
echo.
echo [3/3] Copying .htaccess and manifest.json to build folder...
copy public\.htaccess build\.htaccess >nul 2>&1
copy public\manifest.json build\manifest.json >nul 2>&1
copy public\logo.png build\logo.png >nul 2>&1
copy public\favicon-16x16.png build\favicon-16x16.png >nul 2>&1
copy public\favicon-32x32.png build\favicon-32x32.png >nul 2>&1
copy public\apple-touch-icon.png build\apple-touch-icon.png >nul 2>&1
echo Done!

echo.
echo ========================================
echo  BUILD SUCCESS!
echo ========================================
echo.
echo Next steps:
echo 1. Upload folder 'build/' to cPanel
echo 2. Extract to: public_html/admin/
echo 3. Open: https://admin.digitalstudioagency.com
echo.
echo Folder location: %cd%\build
echo.

REM Open build folder
explorer %cd%\build

pause
