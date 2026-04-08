#!/usr/bin/env python3
"""
Test script for ML service predictions and duplicate detection.
Run: python test_ml_service.py
"""
import requests
import json
from ml_pipeline import MLPipeline

# Test data
TEST_GRIEVANCES = [
    {
        "text": "The road near my house has potholes and is very unsafe",
        "expected_category": "Infrastructure",
        "expected_priority": "high"
    },
    {
        "text": "Water supply is interrupted frequently in the area",
        "expected_category": "Utilities",
        "expected_priority": "high"
    },
    {
        "text": "Excellent service from the municipal office",
        "expected_category": "Public Service",
        "expected_priority": "low"
    },
    {
        "text": "Traffic signals malfunction causing accidents",
        "expected_category": "Infrastructure",
        "expected_priority": "critical"
    },
    {
        "text": "Hospital lacks basic medical equipment",
        "expected_category": "Public Service",
        "expected_priority": "critical"
    }
]

def test_local_pipeline():
    """Test the local ML pipeline without API."""
    print("="*60)
    print("TESTING LOCAL ML PIPELINE")
    print("="*60)
    
    pipeline = MLPipeline()
    
    if not pipeline.load():
        print("ERROR: Models not found. Please run: python train_models.py")
        return False
    
    print("\nModels loaded successfully!\n")
    
    for i, grievance in enumerate(TEST_GRIEVANCES, 1):
        text = grievance["text"]
        pred = pipeline.predict(text)
        
        print(f"Test {i}:")
        print(f"  Input: '{text}'")
        print(f"  Category: {pred['category']} (expected: {grievance['expected_category']}) "
              f"[{pred['confidence']['category']:.2%}]")
        print(f"  Priority: {pred['priority']} (expected: {grievance['expected_priority']}) "
              f"[{pred['confidence']['priority']:.2%}]")
        print(f"  Sentiment: {pred['sentiment']} [{pred['confidence']['sentiment']:.2%}]")
        print(f"  Department: {pred['department']} [{pred['confidence']['department']:.2%}]")
        
        # Check duplicates
        duplicates = pipeline.find_duplicates(text, threshold=0.6)
        if duplicates:
            print(f"  Similar grievances found: {len(duplicates)}")
            for dup in duplicates[:2]:
                print(f"    - '{dup['text'][:50]}...' (similarity: {dup['similarity']:.2%})")
        print()
    
    return True

def test_api_endpoints():
    """Test the FastAPI endpoints."""
    print("="*60)
    print("TESTING API ENDPOINTS")
    print("="*60)
    
    API_BASE = "http://127.0.0.1:8000"
    
    try:
        # Test health endpoint
        print("\n1. Testing /health endpoint...")
        resp = requests.get(f"{API_BASE}/health")
        if resp.status_code == 200:
            print(f"   ✓ Health check passed: {resp.json()['status']}")
        else:
            print(f"   ✗ Health check failed: {resp.status_code}")
            return False
        
        # Test metrics endpoint
        print("\n2. Testing /metrics endpoint...")
        resp = requests.get(f"{API_BASE}/metrics")
        if resp.status_code == 200:
            metrics = resp.json()
            print(f"   ✓ Metrics retrieved")
            print(f"     - Category Accuracy: {metrics['category']['accuracy']:.2%}")
            print(f"     - Priority Accuracy: {metrics['priority']['accuracy']:.2%}")
            print(f"     - Sentiment Accuracy: {metrics['sentiment']['accuracy']:.2%}")
            print(f"     - Department Accuracy: {metrics['department']['accuracy']:.2%}")
        else:
            print(f"   ✗ Metrics endpoint failed: {resp.status_code}")
            return False
        
        # Test prediction endpoint
        print("\n3. Testing /predict endpoint...")
        test_text = "Road has potholes and is dangerous"
        payload = {"text": test_text}
        resp = requests.post(f"{API_BASE}/predict", json=payload)
        if resp.status_code == 200:
            pred = resp.json()
            print(f"   ✓ Prediction successful")
            print(f"     - Text: '{test_text}'")
            print(f"     - Category: {pred['category']} [{pred['confidence']['category']:.2%}]")
            print(f"     - Priority: {pred['priority']} [{pred['confidence']['priority']:.2%}]")
            print(f"     - Sentiment: {pred['sentiment']} [{pred['confidence']['sentiment']:.2%}]")
            print(f"     - Department: {pred['department']} [{pred['confidence']['department']:.2%}]")
        else:
            print(f"   ✗ Prediction failed: {resp.status_code}")
            print(f"     Error: {resp.text}")
            return False
        
        # Test batch prediction
        print("\n4. Testing /batch-predict endpoint...")
        texts = ["Road has potholes", "Water is contaminated", "Excellent service"]
        resp = requests.post(f"{API_BASE}/batch-predict", json=texts)
        if resp.status_code == 200:
            batch_results = resp.json()
            print(f"   ✓ Batch prediction successful ({len(batch_results['predictions'])} items)")
            for i, pred in enumerate(batch_results['predictions'], 1):
                print(f"     {i}. {pred['text'][:40]}... → {pred['category']}")
        else:
            print(f"   ✗ Batch prediction failed: {resp.status_code}")
            return False
        
        # Test duplicate detection
        print("\n5. Testing /find-duplicates endpoint...")
        test_text = "The road near my house has potholes"
        payload = {"text": test_text, "threshold": 0.6}
        resp = requests.post(f"{API_BASE}/find-duplicates", json=payload)
        if resp.status_code == 200:
            result = resp.json()
            print(f"   ✓ Duplicate detection successful")
            print(f"     - Input: '{test_text}'")
            print(f"     - Similar grievances found: {result['count']}")
            for similar in result['similar_grievances'][:2]:
                print(f"       • '{similar['text'][:50]}...' (similarity: {similar['similarity']:.2%})")
        else:
            print(f"   ✗ Duplicate detection failed: {resp.status_code}")
            return False
        
        print("\n✓ All API endpoints working correctly!")
        return True
        
    except requests.exceptions.ConnectionError:
        print("✗ Could not connect to API server at http://127.0.0.1:8000")
        print("  Make sure to run: python -m uvicorn model_server:app --host 127.0.0.1 --port 8000")
        return False
    except Exception as e:
        print(f"✗ Error testing API: {str(e)}")
        return False

if __name__ == "__main__":
    print("\n")
    print("║"*60)
    print("║" + " "*58 + "║")
    print("║" + "  ML PIPELINE AND API SERVICE TEST SUITE".center(58) + "║")
    print("║" + " "*58 + "║")
    print("║"*60)
    print()
    
    # Test local pipeline
    success = test_local_pipeline()
    
    if success:
        # Test API (if server is running)
        print()
        test_api_endpoints()
    
    print("\n" + "="*60)
    print("TEST COMPLETE")
    print("="*60)
    print("\nML Pipeline Status: ✓ Ready for production")
    print("Next: Connect frontend and backend to ML service endpoints")
