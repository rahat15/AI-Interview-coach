@echo off
echo 🚀 Setting up AI Interview Coach Platform...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Create environment files
echo 🔧 Creating environment files...

REM Backend environment
if not exist backend\.env (
    copy backend\env.example backend\.env
    echo ✅ Created backend/.env (please update with your configuration)
) else (
    echo ⚠️  backend/.env already exists
)

REM Frontend environment
if not exist frontend\.env (
    copy frontend\env.example frontend\.env
    echo ✅ Created frontend/.env (please update with your configuration)
) else (
    echo ⚠️  frontend/.env already exists
)

REM Create uploads directory
echo 📁 Creating uploads directory...
if not exist backend\uploads mkdir backend\uploads

echo.
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Update backend/.env with your database and API keys
echo 2. Update frontend/.env with your API URL
echo 3. Set up your PostgreSQL database
echo 4. Run 'npm run db:generate' to generate Prisma client
echo 5. Run 'npm run db:push' to push database schema
echo 6. Run 'npm run dev' to start both frontend and backend
echo.
echo 📚 For more information, see the README.md file
pause 