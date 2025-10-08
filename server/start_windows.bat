@echo off
echo Starting AyeVora Fashion NLU API Server...
echo.

echo Checking dependencies...
python -c "import fastapi, uvicorn, pydantic; print('✓ All dependencies installed')" 2>nul
if errorlevel 1 (
    echo Installing dependencies...
    pip install fastapi uvicorn pydantic python-dotenv requests
)

echo.
echo Starting server on http://localhost:8000
echo Press Ctrl+C to stop the server
echo.

python -c "
import uvicorn
import sys
import os

try:
    uvicorn.run('app:app', host='0.0.0.0', port=8000, reload=True, log_level='info')
except KeyboardInterrupt:
    print('Server stopped by user')
except Exception as e:
    print(f'Server error: {e}')
    sys.exit(1)
"

pause
