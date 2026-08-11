@echo off
echo Starting Hoopodle...

start "Hoopodle API" cmd /k "cd /d C:\Users\irite\Downloads\HoopGuesser && npm run dev:api"
start "Hoopodle Frontend" cmd /k "cd /d C:\Users\irite\Downloads\HoopGuesser && npm run dev:front"

echo.
echo Both servers starting:
echo   API      -^> http://localhost:4000
echo   Frontend -^> http://localhost:5173
echo %DATE% %TIME%
echo. 
pause