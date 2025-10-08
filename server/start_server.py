#!/usr/bin/env python3
"""
Startup script for AyeVora Fashion NLU API Server
"""

import uvicorn
import sys
import os
import subprocess
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def check_dependencies():
    """Check if required dependencies are installed"""
    try:
        import fastapi
        import uvicorn
        import pydantic
        import spacy
        logger.info("✓ All required dependencies are installed")
        return True
    except ImportError as e:
        logger.error(f"✗ Missing dependency: {e}")
        logger.info("Please install dependencies with: pip install -r requirements.txt")
        return False

def download_spacy_model():
    """Download spaCy English model if not present"""
    try:
        import spacy
        spacy.load("en_core_web_sm")
        logger.info("✓ spaCy English model is available")
        return True
    except OSError:
        logger.info("Downloading spaCy English model...")
        try:
            subprocess.run([sys.executable, "-m", "spacy", "download", "en_core_web_sm"], check=True)
            logger.info("✓ spaCy English model downloaded successfully")
            return True
        except subprocess.CalledProcessError:
            logger.warning("⚠ Could not download spaCy model, using basic text processing")
            return False

def main():
    """Main startup function"""
    logger.info("🚀 Starting AyeVora Fashion NLU API Server...")
    
    # Check dependencies
    if not check_dependencies():
        sys.exit(1)
    
    # Download spaCy model
    download_spacy_model()
    
    # Start the server
    logger.info("🌐 Starting server on http://localhost:8000")
    logger.info("📚 API documentation available at http://localhost:8000/docs")
    logger.info("🔍 Health check available at http://localhost:8000/health")
    
    try:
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
