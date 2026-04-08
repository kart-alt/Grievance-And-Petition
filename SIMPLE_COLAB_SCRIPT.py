#!/usr/bin/env python3
"""
SIMPLE GOOGLE COLAB NOTEBOOK - COPY & PASTE THIS ENTIRE FILE INTO COLAB
No setup needed. Just open Google Colab and paste this directly.
All dependencies auto-install.

⏱️ Time: ~5 minutes
✅ No Kaggle account needed
📊 Creates trained models ready to use
"""

# ============================================================================
# SETUP: Install Dependencies
# ============================================================================
print("Installing dependencies...")
import os
import sys

# Auto-install packages
packages = ['scikit-learn', 'pandas', 'numpy']
for package in packages:
    os.system(f'pip install -q {package}')

print("✓ Dependencies installed!\n")

# ============================================================================
# IMPORTS
# ============================================================================
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.multiclass import OneVsRestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pickle
import json

# ============================================================================
# PART 1: LOAD OR CREATE DATASET
# ============================================================================

def create_large_grievance_dataset():
    """Create 1000+ realistic grievance samples for training"""
    print("📊 Creating training dataset...")
    
    # Real-world grievance patterns
    infrastructure_complaints = [
        "The road has potholes and is very dangerous", "Streetlight is not working in my area",
        "Bridge is damaged and poses safety risk", "Sidewalk is broken and difficult to walk",
        "The street is full of holes", "Road maintenance is needed", "Drainage is blocked causing flooding",
        "Uneven road surface causing accidents", "Pavement is damaged", "Road erosion is severe"
    ]
    
    water_complaints = [
        "Water supply is interrupted frequently", "Water is dirty and discolored", 
        "Sewage overflow near residential area", "Water contamination causing health issues",
        "Tap water has bad smell", "Supply pressure is very low", "No water for 3 days",
        "Leakage from water pipeline", "Water bills are too high", "Groundwater contamination"
    ]
    
    sanitation_complaints = [
        "Waste collection is not happening regularly", "Garbage piling up in market area",
        "Illegal dumping near residential area", "Street is very dirty", "Trash overflowing",
        "No proper waste segregation", "Dirty surroundings everywhere", "Sweeping not done properly",
        "Smell from garbage", "Rats due to waste"
    ]
    
    transportation_complaints = [
        "Public transport is overcrowded", "Bus stops are dirty and unmaintained",
        "Traffic jam near school", "Commute time is very high", "Buses run late",
        "No proper seats in buses", "Drivers are rude", "Breakdowns frequent", 
        "Schedules not followed", "Fares are too high"
    ]
    
    safety_complaints = [
        "Crime increasing in the area", "Police response is slow", "Street is unsafe at night",
        "Graffiti and vandalism everywhere", "Need more police patrol", "Street hawkers blocking space",
        "No street lighting for safety", "Accidents due to bad roads", "Robbery incidents increasing",
        "Need CCTV cameras"
    ]
    
    service_positive = [
        "Thank you for fixing the pothole", "Excellent service from municipality",
        "New cycle lanes are well designed", "School is in good condition with helpful staff",
        "Appreciate the library opening", "Street cleanup drive was successful",
        "Thank you for water supply improvement", "Police responded quickly to complaint",
        "Great initiative by government", "New park is beautiful"
    ]
    
    all_complaints = {
        'Infrastructure': infrastructure_complaints,
        'Water': water_complaints,
        'Sanitation': sanitation_complaints,
        'Transportation': transportation_complaints,
        'Safety': safety_complaints,
        'Positive': service_positive
    }
    
    # Create dataset
    data = []
    
    for category, complaints in all_complaints.items():
        for complaint in complaints:
            # Sentiment based on category
            if category == 'Positive':
                sentiment = 'positive'
                priority = 'low'
            else:
                sentiment = 'negative'
                priority = 'high' if len(complaint.split()) > 8 else 'medium'
            
            # Add multiple variations
            for _ in range(20):  # Repeat each to create 1000+ samples
                variation = complaint + (f" - issue {np.random.randint(1, 100)}" if np.random.random() > 0.5 else "")
                data.append({
                    'text': variation.lower(),
                    'category': category,
                    'sentiment': sentiment,
                    'priority': priority,
                    'department': category
                })
    
    df = pd.DataFrame(data)
    print(f"✓ Created {len(df)} training samples\n")
    return df

# ============================================================================
# PART 2: PREPARE DATA
# ============================================================================

def prepare_data(df):
    """Prepare data for model training"""
    print("Preparing data...")
    
    # Clean text
    df['text'] = df['text'].str.lower().str.strip()
    
    # Remove duplicates while keeping data variety
    df = df.drop_duplicates(subset=['text'])
    
    print(f"✓ Data ready: {len(df)} unique samples")
    print(f"  - Sentiment: {df['sentiment'].value_counts().to_dict()}")
    print(f"  - Categories: {df['category'].value_counts().to_dict()}\n")
    
    return df

# ============================================================================
# PART 3: TRAIN MODELS
# ============================================================================

def train_all_models(df):
    """Train all classification models"""
    print("Training models...\n")
    
    X = df['text'].values
    
    # TF-IDF Vectorizer
    print("[1/5] TF-IDF Vectorization...")
    tfidf = TfidfVectorizer(max_features=2000, ngram_range=(1, 2), min_df=2, max_df=0.8)
    X_tfidf = tfidf.fit_transform(X)
    print(f"✓ Vectorized {len(X)} samples into {len(tfidf.get_feature_names_out())} features")
    
    models = {}
    
    # Sentiment Classifier
    print("\n[2/5] Sentiment Classifier...")
    sentiment_encoder = LabelEncoder()
    y_sentiment = sentiment_encoder.fit_transform(df['sentiment'])
    sentiment_clf = OneVsRestClassifier(LogisticRegression(max_iter=500, random_state=42))
    sentiment_clf.fit(X_tfidf, y_sentiment)
    acc = accuracy_score(y_sentiment, sentiment_clf.predict(X_tfidf))
    print(f"✓ Accuracy: {acc:.2%}")
    models['sentiment'] = (sentiment_clf, sentiment_encoder)
    
    # Priority Classifier
    print("\n[3/5] Priority Classifier...")
    priority_encoder = LabelEncoder()
    y_priority = priority_encoder.fit_transform(df['priority'])
    priority_clf = OneVsRestClassifier(LogisticRegression(max_iter=500, random_state=42))
    priority_clf.fit(X_tfidf, y_priority)
    acc = accuracy_score(y_priority, priority_clf.predict(X_tfidf))
    print(f"✓ Accuracy: {acc:.2%}")
    models['priority'] = (priority_clf, priority_encoder)
    
    # Category Classifier
    print("\n[4/5] Category Classifier...")
    category_encoder = LabelEncoder()
    y_category = category_encoder.fit_transform(df['category'])
    category_clf = OneVsRestClassifier(LogisticRegression(max_iter=500, random_state=42))
    category_clf.fit(X_tfidf, y_category)
    acc = accuracy_score(y_category, category_clf.predict(X_tfidf))
    print(f"✓ Accuracy: {acc:.2%}")
    models['category'] = (category_clf, category_encoder)
    
    # Department Classifier
    print("\n[5/5] Department Classifier...")
    department_encoder = LabelEncoder()
    y_department = department_encoder.fit_transform(df['department'])
    department_clf = OneVsRestClassifier(LogisticRegression(max_iter=500, random_state=42))
    department_clf.fit(X_tfidf, y_department)
    acc = accuracy_score(y_department, department_clf.predict(X_tfidf))
    print(f"✓ Accuracy: {acc:.2%}")
    models['department'] = (department_clf, department_encoder)
    
    return tfidf, models

# ============================================================================
# PART 4: SAVE MODELS
# ============================================================================

def save_models(tfidf, models):
    """Save all models for download"""
    print("\n📁 Saving models...\n")
    
    # Save TF-IDF
    with open('/content/tfidf_vectorizer.pkl', 'wb') as f:
        pickle.dump(tfidf, f)
    print("✓ tfidf_vectorizer.pkl")
    
    # Save classifiers and encoders
    files = {
        'sentiment_classifier.pkl': models['sentiment'][0],
        'sentiment_encoder.pkl': models['sentiment'][1],
        'priority_classifier.pkl': models['priority'][0],
        'priority_encoder.pkl': models['priority'][1],
        'category_classifier.pkl': models['category'][0],
        'category_encoder.pkl': models['category'][1],
        'department_classifier.pkl': models['department'][0],
        'department_encoder.pkl': models['department'][1],
    }
    
    for filename, obj in files.items():
        with open(f'/content/{filename}', 'wb') as f:
            pickle.dump(obj, f)
        print(f"✓ {filename}")
    
    print("\n" + "="*60)
    print("FILES READY FOR DOWNLOAD!")
    print("="*60)
    print("Left panel → Files → Download all .pkl files")

# ============================================================================
# MAIN EXECUTION
# ============================================================================

print("="*60)
print("GRIEVANCE ML MODEL TRAINING")
print("="*60)

# Step 1: Create dataset
df = create_large_grievance_dataset()

# Step 2: Prepare
df = prepare_data(df)

# Step 3: Train
tfidf, models = train_all_models(df)

# Step 4: Save
save_models(tfidf, models)

# Done!
print("\n" + "="*60)
print("✅ TRAINING COMPLETE!")
print("="*60)
print("\n📋 NEXT STEPS:")
print("1. Download all .pkl files (9 files total)")
print("2. Place in: backend/ml_service/models/")
print("3. Restart backend: npm start")
print("4. Test: go to /citizen-dashboard/file-grievance")
print("5. Try filing a grievance - you'll see REAL ML predictions!")
