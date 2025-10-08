@echo off
echo Starting AyeVora Fashion NLU System...
echo.

cd server

echo Installing Python dependencies...
pip install -r requirements.txt

echo.
echo Starting NLU API Server...
python start_server.py

pause
