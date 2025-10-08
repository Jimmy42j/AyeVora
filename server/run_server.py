#!/usr/bin/env python3
"""
Simple server runner for Windows
"""

import uvicorn
import sys
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def main():
    """Start the NLU server"""
    try:
        logger.info("🚀 Starting AyeVora Fashion NLU API Server...")
        logger.info("🌐 Server will be available at http://localhost:8000")
        logger.info("📚 API docs will be at http://localhost:8000/docs")
        logger.info("🔍 Health check at http://localhost:8000/health")
        logger.info("Press Ctrl+C to stop the server")
        
        uvicorn.run(
            "app:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info"
        )
    except KeyboardInterrupt:
        logger.info("👋 Server stopped by user")
    except Exception as e:
        logger.error(f"❌ Server error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
