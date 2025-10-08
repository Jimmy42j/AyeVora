#!/usr/bin/env python3
"""
Enhanced test script for Fashion NLU - focusing on gender, season, and material combinations
"""

import requests
import json
import time

# Enhanced test cases for gender, season, and material combinations
FASHION_TEST_CASES = [
    # Gender + Season + Material combinations
    {
        "message": "I need cotton shirts for men in summer",
        "expected_entities": ["gender", "material", "season", "product_type"],
        "description": "Men's cotton summer clothing"
    },
    {
        "message": "Show me wool sweaters for women in winter",
        "expected_entities": ["gender", "material", "season", "product_type"],
        "description": "Women's wool winter clothing"
    },
    {
        "message": "Find linen dresses for ladies in hot weather",
        "expected_entities": ["gender", "material", "product_type", "weather"],
        "description": "Women's linen hot weather clothing"
    },
    {
        "message": "I want denim jeans for kids in autumn",
        "expected_entities": ["gender", "material", "product_type", "season"],
        "description": "Kids' denim autumn clothing"
    },
    
    # Temperature + Gender + Material
    {
        "message": "What cotton clothes work for 30°C for men?",
        "expected_entities": ["material", "temperature", "gender"],
        "description": "Men's cotton clothing for high temperature"
    },
    {
        "message": "Silk blouses for women in 25°C weather",
        "expected_entities": ["material", "product_type", "gender", "temperature"],
        "description": "Women's silk clothing for moderate temperature"
    },
    
    # Occasion + Gender + Season + Material
    {
        "message": "Formal wool suits for men in winter business meetings",
        "expected_entities": ["occasion", "material", "product_type", "gender", "season"],
        "description": "Men's formal winter business wear"
    },
    {
        "message": "Casual cotton dresses for women in summer parties",
        "expected_entities": ["occasion", "material", "product_type", "gender", "season"],
        "description": "Women's casual summer party wear"
    },
    
    # Complex multi-parameter requests
    {
        "message": "I need breathable polyester athletic wear for men's outdoor summer sports",
        "expected_entities": ["material", "style", "gender", "occasion", "season"],
        "description": "Men's athletic summer sportswear"
    },
    {
        "message": "Show me elegant silk evening dresses for women's formal winter events",
        "expected_entities": ["style", "material", "occasion", "product_type", "gender", "season"],
        "description": "Women's formal winter evening wear"
    },
    
    # Material-specific requests
    {
        "message": "What's best: cotton or polyester for summer workout clothes?",
        "expected_entities": ["material", "season", "occasion"],
        "description": "Material comparison for summer workout"
    },
    {
        "message": "Merino wool vs cashmere for winter sweaters",
        "expected_entities": ["material", "season", "product_type"],
        "description": "Premium material comparison for winter"
    },
    
    # Weather + Material combinations
    {
        "message": "Waterproof materials for rainy season outdoor gear",
        "expected_entities": ["material", "weather", "season", "occasion"],
        "description": "Weather-resistant materials for rain"
    },
    {
        "message": "Breathable fabrics for humid summer weather",
        "expected_entities": ["material", "season", "weather"],
        "description": "Breathable materials for humid conditions"
    }
]

def test_fashion_nlu_extraction():
    """Test NLU entity extraction for fashion-specific combinations"""
    print("\n🧠 Testing Fashion NLU Entity Extraction...")
    
    total_tests = len(FASHION_TEST_CASES)
    passed_tests = 0
    
    for i, test_case in enumerate(FASHION_TEST_CASES, 1):
        print(f"\nTest {i}/{total_tests}: {test_case['description']}")
        print(f"Input: \"{test_case['message']}\"")
        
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
                
                # Check extracted entities
                extracted_entity_types = list(entities.keys())
                expected_entities = test_case["expected_entities"]
                
                print(f"  Expected entities: {expected_entities}")
                print(f"  Extracted entities: {extracted_entity_types}")
                
                # Calculate entity extraction success
                found_entities = [e for e in expected_entities if e in extracted_entity_types]
                entity_success_rate = len(found_entities) / len(expected_entities) if expected_entities else 1.0
                
                print(f"  Entity match rate: {entity_success_rate:.2f} ({len(found_entities)}/{len(expected_entities)})")
                
                # Show detailed entity values
                for entity_type, entity_list in entities.items():
                    values = [e["value"] for e in entity_list]
                    print(f"    {entity_type}: {values}")
                
                # Test passes if intent is reasonable and most entities are found
                if intent != "unknown" and entity_success_rate >= 0.5:
                    print("  ✓ PASSED")
                    passed_tests += 1
                else:
                    print("  ✗ FAILED")
                    
            else:
                print(f"  ✗ Request failed with status {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            print(f"  ✗ Request failed: {e}")
    
    print(f"\n📊 Entity Extraction Results: {passed_tests}/{total_tests} tests passed ({passed_tests/total_tests*100:.1f}%)")
    return passed_tests / total_tests

def test_fashion_reasoning():
    """Test reasoning quality for fashion recommendations"""
    print("\n🎯 Testing Fashion Reasoning Quality...")
    
    reasoning_test_cases = [
        {
            "message": "Cotton t-shirts for men in 35°C summer",
            "expected_reasoning_keywords": ["cotton", "breathable", "summer", "men", "temperature", "hot"]
        },
        {
            "message": "Wool coats for women in winter formal events",
            "expected_reasoning_keywords": ["wool", "insulation", "winter", "women", "formal", "warmth"]
        },
        {
            "message": "Linen dresses for beach vacation in humid weather",
            "expected_reasoning_keywords": ["linen", "breathable", "humid", "moisture", "beach", "vacation"]
        }
    ]
    
    reasoning_scores = []
    
    for i, test_case in enumerate(reasoning_test_cases, 1):
        print(f"\nReasoning Test {i}: {test_case['message']}")
        
        try:
            response = requests.post(
                "http://localhost:8000/recommend",
                json={"message": test_case["message"]},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                reasoning = data.get("reasoning", "").lower()
                
                print(f"  Reasoning: {reasoning}")
                
                # Check if expected keywords are in reasoning
                expected_keywords = test_case["expected_reasoning_keywords"]
                found_keywords = [kw for kw in expected_keywords if kw.lower() in reasoning]
                
                keyword_score = len(found_keywords) / len(expected_keywords)
                reasoning_scores.append(keyword_score)
                
                print(f"  Expected keywords: {expected_keywords}")
                print(f"  Found keywords: {found_keywords}")
                print(f"  Keyword match rate: {keyword_score:.2f}")
                
                if keyword_score >= 0.6:
                    print("  ✓ Good reasoning quality")
                else:
                    print("  ⚠ Reasoning could be improved")
                    
            else:
                print(f"  ✗ Request failed with status {response.status_code}")
                reasoning_scores.append(0.0)
                
        except requests.exceptions.RequestException as e:
            print(f"  ✗ Request failed: {e}")
            reasoning_scores.append(0.0)
    
    avg_reasoning_score = sum(reasoning_scores) / len(reasoning_scores) if reasoning_scores else 0.0
    print(f"\n📊 Reasoning Quality: {avg_reasoning_score:.2f} average keyword match rate")
    return avg_reasoning_score

def test_compatibility_analysis():
    """Test material-season compatibility warnings"""
    print("\n⚠️ Testing Compatibility Analysis...")
    
    compatibility_tests = [
        {
            "message": "Wool shirts for summer beach vacation",
            "should_warn": True,
            "description": "Wool in summer (should warn)"
        },
        {
            "message": "Linen pants for winter skiing",
            "should_warn": True,
            "description": "Linen in winter (should warn)"
        },
        {
            "message": "Cotton t-shirts for summer casual",
            "should_warn": False,
            "description": "Cotton in summer (should not warn)"
        }
    ]
    
    for i, test_case in enumerate(compatibility_tests, 1):
        print(f"\nCompatibility Test {i}: {test_case['description']}")
        print(f"Input: \"{test_case['message']}\"")
        
        try:
            response = requests.post(
                "http://localhost:8000/recommend",
                json={"message": test_case["message"]},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                reasoning = data.get("reasoning", "")
                
                has_warning = "⚠️" in reasoning or "may not be ideal" in reasoning.lower()
                
                print(f"  Has warning: {has_warning}")
                print(f"  Should warn: {test_case['should_warn']}")
                
                if has_warning == test_case["should_warn"]:
                    print("  ✓ Compatibility analysis working correctly")
                else:
                    print("  ⚠ Compatibility analysis needs improvement")
                    
            else:
                print(f"  ✗ Request failed with status {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            print(f"  ✗ Request failed: {e}")

def main():
    """Run enhanced fashion NLU tests"""
    print("🚀 Enhanced Fashion NLU Test Suite")
    print("=" * 60)
    
    # Check server health
    try:
        response = requests.get("http://localhost:8000/health", timeout=5)
        if response.status_code != 200:
            print("❌ Server is not running. Please start the server first:")
            print("   python start_server.py")
            return
        print("✓ Server is running")
    except requests.exceptions.RequestException:
        print("❌ Server is not running. Please start the server first:")
        print("   python start_server.py")
        return
    
    # Run tests
    entity_score = test_fashion_nlu_extraction()
    reasoning_score = test_fashion_reasoning()
    test_compatibility_analysis()
    
    # Overall assessment
    print("\n" + "=" * 60)
    print("📈 OVERALL ASSESSMENT")
    print(f"Entity Extraction Score: {entity_score:.2f}")
    print(f"Reasoning Quality Score: {reasoning_score:.2f}")
    
    overall_score = (entity_score + reasoning_score) / 2
    print(f"Overall NLU Performance: {overall_score:.2f}")
    
    if overall_score >= 0.8:
        print("🎉 Excellent! Your NLU system is working very well.")
    elif overall_score >= 0.6:
        print("👍 Good! Your NLU system is working well with room for improvement.")
    elif overall_score >= 0.4:
        print("⚠️ Fair. Your NLU system needs some improvements.")
    else:
        print("❌ Poor. Your NLU system needs significant improvements.")
    
    print("\n🎯 Test the chatbot interface:")
    print("1. Open project/index.html in your browser")
    print("2. Click the 'Chat' button")
    print("3. Try these enhanced test messages:")
    print("   • 'Cotton shirts for men in 30°C summer weather'")
    print("   • 'Wool sweaters for women in winter formal events'")
    print("   • 'Breathable materials for humid summer outdoor activities'")

if __name__ == "__main__":
    main()
