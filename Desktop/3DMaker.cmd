@echo off
rem Starts the 3DMaker local server and opens the editor. Close this window to stop.
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required: https://nodejs.org & pause & exit /b 1)
if not exist node_modules call npm install || (pause & exit /b 1)
call npm run build || (pause & exit /b 1)
node server.mjs --open
if errorlevel 1 pause
