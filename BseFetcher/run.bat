@echo off
echo ==========================================
echo      BSE Data Fetcher Bot - Launcher
echo ==========================================

PowerShell -NoProfile -ExecutionPolicy Bypass -Command "& '%~dp0setup_and_run.ps1'"

echo.
pause
