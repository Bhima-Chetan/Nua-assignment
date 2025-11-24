@echo off
echo Starting Backend...
start "Backend Server" cmd /k "cd backend && npm start"

echo Starting Frontend...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo Servers are starting...
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8080
