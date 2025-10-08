"""
Simple server starter that works on Windows
"""
import os
import sys

def main():
    print("🚀 Starting AyeVora Fashion NLU Server...")
    print("📍 Current directory:", os.getcwd())
    
    # Check if we're in the right directory
    if not os.path.exists("app.py"):
        print("❌ app.py not found. Please run this from the server directory.")
        return
    
    # Check dependencies
    try:
        import fastapi
        import uvicorn
        import pydantic
        print("✅ All dependencies found")
    except ImportError as e:
        print(f"❌ Missing dependency: {e}")
        print("Installing dependencies...")
        os.system("pip install fastapi uvicorn pydantic python-dotenv requests")
    
    # Start server
    print("🌐 Starting server on http://localhost:8000")
    print("📚 API docs will be at http://localhost:8000/docs")
    print("🔍 Health check at http://localhost:8000/health")
    print("Press Ctrl+C to stop")
    print("-" * 50)
    
    try:
        import uvicorn
        uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        print("Trying alternative method...")
        os.system("python -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload")

if __name__ == "__main__":
    main()
