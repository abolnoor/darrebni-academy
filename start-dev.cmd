@echo off
title Darrebni Academy - dev server
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

echo Node version:
node -v

rem Install (or finish a broken install) until the Next.js binary exists.
set TRIES=0
:install
if exist "node_modules\.bin\next.cmd" goto run
set /a TRIES+=1
if %TRIES% GTR 3 (
  echo.
  echo npm install failed 3 times. Check your internet connection, then run this file again.
  pause
  exit /b 1
)
echo.
echo Installing packages, attempt %TRIES% of 3. This can take a few minutes...
call npm install --no-audit --no-fund --loglevel=error --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000
goto install

:run
echo.
echo Starting the dev server at http://localhost:3000 ...
call npm run dev
pause
