@echo off
echo ============================================
echo  1Fi EMI Store - Setup Script
echo ============================================
echo.

echo [1/4] Installing Frontend Dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Frontend install failed
    exit /b 1
)
echo Frontend dependencies installed successfully.
echo.

echo [2/4] Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Backend install failed
    exit /b 1
)
echo Backend dependencies installed successfully.
echo.

echo [3/4] Seeding Database...
call npm run seed
if errorlevel 1 (
    echo WARNING: Database seeding failed - make sure MongoDB is running
    echo You can run 'npm run seed' manually from the backend folder
)
echo.

cd ..
echo [4/4] Setup Complete!
echo.
echo To start the application:
echo   Backend:  cd backend ^&^& npm run dev
echo   Frontend: npm run dev
echo.
echo Then open: http://localhost:5173
echo ============================================
pause
