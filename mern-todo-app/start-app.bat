@echo off
echo Starting MERN Todo App...
echo.
echo Make sure you have updated the MONGODB_URI in backend/.env with your MongoDB Atlas connection string!
echo.
pause

echo Starting Backend Server...
cd backend
start "Backend Server" cmd /k "node server.js"

echo.
echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend React App...
cd ../frontend
start "Frontend React App" cmd /k "npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul