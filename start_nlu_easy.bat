@echo off
echo ========================================
echo    AyeVora Fashion NLU System
echo ========================================
echo.

cd server

echo Installing dependencies...
pip install fastapi uvicorn pydantic python-dotenv requests

echo.
echo Starting server...
python simple_start.py

pause
