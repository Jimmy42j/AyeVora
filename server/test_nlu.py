#!/usr/bin/env python3
"""
Test script for AyeVora Fashion NLU System
"""

import requests
import json
import time

# Test cases for the NLU system
TEST_CASES = [
    {
        "message": "Hello! I need help with fashion advice",
        "expected_intent": "greeting"
    },
    {
        "message": "What should I wear for 25°C summer casual for women?",
        "expected_intent": "recommend"
    },
    {
        "message": "Show me black cotton shirts under $50",
        "expected_intent": "search"
    },
    {
        "message": "I need formal wear for a job interview tomorrow",
        "expected_intent": "recommend"
    },
    {
        "message": "What's the difference between these two jackets?",
        "expected_intent": "compare"
    },
    {
        "message": "Filter by size M and color blue",
        "expected_intent": "filter"
    },
    {
        "message": "What size should I get for this shirt?",
        "expected_intent": "size_query"
    },
    {
        "message": "How much does this dress cost?",
        "expected_intent": "price_query"
    },
    {
        "message": "Is this product in stock?",
        "expected_intent": "availability"
    },
    {
        "message": "I love this outfit! It's perfect!",
        "expected_intent": "compliment"
    },
    {
        "message": "This product is terrible quality",
        "expected_intent": "complaint"
    },
    {
        "message": "Thank you, that's all I need",
        "expected_intent": "goodbye"
    }
]

def test_server_health():
    """Test if server is running"""
    try:
        response = requests.get("http://localhost:8000/health", timeout=5)
        if response.status_code == 200:
            print("✓ Server is running")
            return True
        else:
            print(f"✗ Server returned status {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"✗ Server is not running: {e}")
        return False

def test_nlu_endpoint():
    """Test NLU endpoint"""
    print("\n🧠 Testing NLU Endpoint...")
    
    for i, test_case in enumerate(TEST_CASES, 1):
        print(f"\nTest {i}: {test_case['message']}")
        
        try:
            response = requests.post(
                "http://localhost:8000/nlu",
                json={"message": test_case["message"]},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                intent = data.get("intent", "unknown")
                confidence = data.get("confidence", 0.0)
                entities = data.get("entities", {})
                
                print(f"  Intent: {intent} (confidence: {confidence:.2f})")
                if entities:
                    print(f"  Entities: {list(entities.keys())}")
                
                # Check if intent matches expected
                if intent == test_case["expected_intent"]:
                    print("  ✓ Intent matches expected")
                else:
                    print(f"  ⚠ Expected {test_case['expected_intent']}, got {intent}")
            else:
                print(f"  ✗ Request failed with status {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            print(f"  ✗ Request failed: {e}")

def test_recommendation_endpoint():
    """Test recommendation endpoint"""
    print("\n🛍️ Testing Recommendation Endpoint...")
    
    test_requests = [
        "I need something for 30°C summer day",
        "Show me formal wear for men",
        "What to wear for rainy weather?",
        "I want casual clothes for 20°C"
    ]
    
    for i, message in enumerate(test_requests, 1):
        print(f"\nRecommendation Test {i}: {message}")
        
        try:
            response = requests.post(
                "http://localhost:8000/recommend",
                json={"message": message},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"  Response: {data.get('response', 'No response')[:100]}...")
                
                if data.get("recommendations"):
                    print(f"  Recommendations: {len(data['recommendations'])} products")
                else:
                    print("  No recommendations provided")
                    
                if data.get("reasoning"):
                    print(f"  Reasoning: {data['reasoning']}")
            else:
                print(f"  ✗ Request failed with status {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            print(f"  ✗ Request failed: {e}")

def test_intents_endpoint():
    """Test intents endpoint"""
    print("\n📋 Testing Intents Endpoint...")
    
    try:
        response = requests.get("http://localhost:8000/intents", timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            intents = data.get("intents", [])
            entities = data.get("entities", [])
            
            print(f"  Available Intents: {len(intents)}")
            print(f"    {', '.join(intents[:5])}{'...' if len(intents) > 5 else ''}")
            
            print(f"  Available Entities: {len(entities)}")
            print(f"    {', '.join(entities[:5])}{'...' if len(entities) > 5 else ''}")
        else:
            print(f"  ✗ Request failed with status {response.status_code}")
            
    except requests.exceptions.RequestException as e:
        print(f"  ✗ Request failed: {e}")

def main():
    """Run all tests"""
    print("🚀 AyeVora Fashion NLU System Test Suite")
    print("=" * 50)
    
    # Test server health
    if not test_server_health():
        print("\n❌ Server is not running. Please start the server first:")
        print("   python start_server.py")
        return
    
    # Run tests
    test_intents_endpoint()
    test_nlu_endpoint()
    test_recommendation_endpoint()
    
    print("\n" + "=" * 50)
    print("✅ Test suite completed!")
    print("\nTo test the chatbot:")
    print("1. Open project/index.html in your browser")
    print("2. Click the 'Chat' button")
    print("3. Try some of the test messages above")

if __name__ == "__main__":
    main()
