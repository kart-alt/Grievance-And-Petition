#!/usr/bin/env python3
"""
Training script for ML models.
Run: python train_models.py
"""
from training_data import load_training_data
from ml_pipeline import MLPipeline

def main():
    # Load training data
    df = load_training_data()
    
    # Initialize and train pipeline
    pipeline = MLPipeline()
    metrics = pipeline.train(df)
    
    # Save trained models
    pipeline.save()
    
    # Display evaluation metrics
    print("\n" + "="*50)
    print("MODEL EVALUATION METRICS")
    print("="*50)
    
    print("\nCATEGORY CLASSIFICATION:")
    for key, val in metrics['category'].items():
        if key != 'classes':
            print(f"  {key}: {val:.4f}")
        else:
            print(f"  classes: {val}")
    
    print("\nPRIORITY CLASSIFICATION:")
    for key, val in metrics['priority'].items():
        if key != 'classes':
            print(f"  {key}: {val:.4f}")
        else:
            print(f"  classes: {val}")
    
    print("\nSENTIMENT CLASSIFICATION:")
    for key, val in metrics['sentiment'].items():
        if key != 'classes':
            print(f"  {key}: {val:.4f}")
        else:
            print(f"  classes: {val}")
    
    print("\nDEPARTMENT CLASSIFICATION:")
    for key, val in metrics['department'].items():
        if key != 'classes':
            print(f"  {key}: {val:.4f}")
        else:
            print(f"  classes: {val}")
    
    # Test a sample prediction
    print("\n" + "="*50)
    print("SAMPLE PREDICTIONS")
    print("="*50 + "\n")
    
    test_texts = [
        "The road is full of holes and is dangerous",
        "Excellent work by the municipality",
        "Water supply is interrupted",
        "Hospital lacks basic medical equipment"
    ]
    
    for text in test_texts:
        pred = pipeline.predict(text)
        print(f"Text: '{text}'")
        print(f"  Category: {pred['category']} (conf: {pred['confidence']['category']:.2%})")
        print(f"  Priority: {pred['priority']} (conf: {pred['confidence']['priority']:.2%})")
        print(f"  Sentiment: {pred['sentiment']} (conf: {pred['confidence']['sentiment']:.2%})")
        print(f"  Department: {pred['department']} (conf: {pred['confidence']['department']:.2%})")
        print()

if __name__ == "__main__":
    main()
