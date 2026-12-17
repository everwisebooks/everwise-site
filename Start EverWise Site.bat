@echo off
title EverWise Website
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed.
  echo  Install the LTS version from https://nodejs.org then double-click this file again.
  echo.
  pause
  exit /b
)

if not exist "node_modules" (
  echo.
  echo  First-time setup: installing the EverWise website. This takes a few minutes...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo  Setup failed. Take a screenshot of this window and ask for help.
    pause
    exit /b
  )
)

echo.
echo  Starting the EverWise website. Your browser will open at http://localhost:8000
echo  Edits you save to books, blog posts or pages show up automatically.
echo  Close this window to stop the site.
echo.
set GATSBY_TELEMETRY_DISABLED=1
call npx gatsby develop --open
pause
