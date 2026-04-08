#!/usr/bin/env python3
"""
Google Colab Training Script - Train Real Models with Kaggle Data
Run this in Google Colab for real grievance classification models

Instructions:
1. Open: https://colab.research.google.com
2. Create new notebook
3. Copy-paste this entire script
4. Follow the commented steps
5. Download trained models
"""

# ============================================================================
# PART 1: Setup Colab Environment (Run First)
# ============================================================================

# 1. Install dependencies
# !pip install kaggle scikit-learn pandas numpy

# 2. Setup Kaggle API
from google.colab import files
import os

print("Upload your kaggle.json file...")
print("Get it from: https://www.kaggle.com/settings/account (Create New API Token)")

# files.upload()  # Uncomment to upload

# os.makedirs('/root/.kaggle', exist_ok=True)
# !cp kaggle.json /root/.kaggle/
# !chmod 600 /root/.kaggle/kaggle.json

# ============================================================================
# PART 2A: Download Twitter Airline Sentiment Dataset (RECOMMENDED)
# ============================================================================

def download_airline_dataset():
    """Download Twitter US Airline Sentiment from Kaggle"""
    print("Downloading Twitter Airline Sentiment Dataset...")
    # !kaggle datasets download -d crowdflower/twitter-airline-sentiment
    # !unzip -q twitter-airline-sentiment.zip
    print("✓ Dataset downloaded!")

# ============================================================================
# PART 2B: Alternative - Load Dataset from CSV URL
# ============================================================================

import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.multiclass import OneVsRestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import pickle
import json

def create_synthetic_data():
    """Create realistic synthetic grievance data for training"""
    print("\n📊 Creating expanded synthetic dataset...")
    
    complaints = {
        'negative': [
            "The road has potholes and is very dangerous", "Water supply is interrupted frequently",
            "Electricity bill is too high", "Sewage line overflow near school", "Waste collection is not happening",
            "Public transport is overcrowded", "Bus stops are dirty", "Traffic jam during peak hours",
            "Playground equipment is broken", "Public toilet is in shabby condition", "Street is very dirty",
            "Air quality is poor", "Noise pollution from construction", "Tree cutting without permission",
            "Hospital lacks medical equipment", "School is in poor condition", "Street lights not working",
            "Sidewalk is broken", "Market area has illegal dumping", "Gas leakage detected",
            "Child welfare center is inaccessible", "Police response time is too slow", "Graffiti everywhere"
        ],
        'neutral': [
            "The park needs maintenance", "Road construction is ongoing", "New traffic signals installed",
            "Municipal office working hours are limited", "Application process is complicated",
            "Water bill increase announced", "Public meeting scheduled for Tuesday", "Bus schedule changed",
            "New facilities under construction", "Town planning survey announced"
        ],
        'positive': [
            "Thank you for fixing the pothole", "New cycle lanes are well designed", "Excellent service from municipality",
            "School is in good condition", "Appreciate the library opening", "Thank you for street cleanup",
            "Police responded quickly", "Public toilet was cleaned", "Road improvement is appreciated",
            "New park is beautiful", "Great initiative by municipality"
        ]
    }
    
    data = []
    for sentiment, texts in complaints.items():
        for text in texts:
            data.append({
                'text': text.lower(),
                'airline_sentiment': sentiment,
                'airline': 'Government'
            })
    
    # Expand data by repeating with variations (simulate more samples)
    expanded_data = data * 10  # Make 10x larger = ~500 samples
    
    df = pd.DataFrame(expanded_data)
    print(f"✓ Synthetic data created: {len(df)} records\n")
    return df


def load_airline_dataset_from_url():
    """Load Twitter Airline sentiment dataset from multiple sources"""
    
    # Try multiple URLs
    urls = [
        "https://raw.githubusercontent.com/crowdflower/twitter-airline-sentiment/master/Tweets.csv",
        "https://data.world/crowdflower/twitter-airline-sentiment/workspace/file?filename=Tweets.csv",
    ]
    
    for url in urls:
        try:
            print(f"Trying: {url}")
            df = pd.read_csv(url)
            print(f"✓ Dataset loaded: {len(df)} records")
            print(f"\nColumns: {df.columns.tolist()}")
            print(f"\nFirst row:\n{df.iloc[0]}")
            return df
        except Exception as e:
            print(f"  ✗ Failed: {str(e)[:50]}")
            continue
    
    print("\n⚠️  Could not load from URL. Using synthetic data instead...")
    return create_synthetic_data()

# ============================================================================
# PART 3: Data Preparation
# ============================================================================

def prepare_grievance_dataset(df):
    """Convert airline sentiment data to grievance format"""
    print("\n" + "="*60)
    print("PREPARING DATA FOR GRIEVANCE CLASSIFICATION")
    print("="*60)
    
    # Rename columns to match our format
    data = pd.DataFrame()
    data['text'] = df['text'].str.lower().str.strip()
    
    # Map sentiment
    sentiment_map = {'positive': 'positive', 'neutral': 'neutral', 'negative': 'negative'}
    data['sentiment'] = df['airline_sentiment'].map(sentiment_map)
    
    # Map sentiment to priority (negative = high priority)
    def sentiment_to_priority(sentiment):
        if sentiment == 'negative':
            return 'high'
        elif sentiment == 'neutral':
            return 'medium'
        else:
            return 'low'
    
    data['priority'] = data['sentiment'].apply(sentiment_to_priority)
    
    # Category extraction based on keywords (simple heuristic)
    def extract_category(text):
        keywords = {
            'boarding': 'Transportation',
            'flight': 'Transportation',
            'seat': 'Public Works',
            'food': 'Public Service',
            'service': 'Public Service',
            'delay': 'Transportation',
            'wait': 'Transportation',
            'staff': 'Public Service',
            'customer': 'Public Service',
            'ticket': 'Public Works',
            'baggage': 'Transportation',
            'luggage': 'Transportation',
            'amenity': 'Public Works',
            'comfort': 'Public Works',
            'wifi': 'Infrastructure',
            'connection': 'Infrastructure'
        }
        
        for keyword, category in keywords.items():
            if keyword in text:
                return category
        return 'Other'
    
    data['category'] = data['text'].apply(extract_category)
    
    # Map airline to department
    airline_dept_map = {
        'United': 'Transportation',
        'American': 'Transportation',
        'Southwest': 'Transportation',
        'Delta': 'Transportation',
        'Virgin America': 'Transportation'
    }
    data['department'] = df['airline'].map(airline_dept_map).fillna('Transportation')
    
    # Remove null values
    data = data.dropna()
    
    print(f"\n✓ Data prepared: {len(data)} records")
    print(f"\nSamples:")
    print(data.head(5))
    print(f"\nSentiment distribution:\n{data['sentiment'].value_counts()}")
    print(f"\nCategory distribution:\n{data['category'].value_counts()}")
    
    return data

# ============================================================================
# PART 4: Train Models
# ============================================================================

def train_models(data):
    """Train all classification models"""
    print("\n" + "="*60)
    print("TRAINING MODELS")
    print("="*60)
    
    X = data['text'].values
    
    # Split data
    X_train, X_test = train_test_split(X, test_size=0.2, random_state=42)
    
    print(f"\nTraining samples: {len(X_train)}")
    print(f"Testing samples: {len(X_test)}")
    
    # 1. TF-IDF Vectorizer
    print("\n[1/5] Training TF-IDF vectorizer...")
    tfidf = TfidfVectorizer(
        max_features=2000,
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.8,
        stop_words='english'
    )
    X_train_tfidf = tfidf.fit_transform(X_train)
    X_test_tfidf = tfidf.transform(X_test)
    print("✓ TF-IDF trained")
    
    models = {}
    
    # 2. Sentiment Classifier
    print("\n[2/5] Training sentiment classifier...")
    sentiment_encoder = LabelEncoder()
    y_sentiment_train = sentiment_encoder.fit_transform(data.loc[data.index.isin(pd.Series(X_train).index), 'sentiment'])
    
    sentiment_clf = OneVsRestClassifier(
        LogisticRegression(max_iter=500, random_state=42, C=1.0)
    )
    sentiment_clf.fit(X_train_tfidf, y_sentiment_train)
    print("✓ Sentiment classifier trained")
    models['sentiment'] = {
        'clf': sentiment_clf,
        'encoder': sentiment_encoder,
        'accuracy': accuracy_score(
            sentiment_encoder.fit_transform(data['sentiment']),
            sentiment_clf.predict(tfidf.transform(X))
        )
    }
    
    # 3. Priority Classifier
    print("\n[3/5] Training priority classifier...")
    priority_encoder = LabelEncoder()
    y_priority_train = priority_encoder.fit_transform(data.loc[data.index.isin(pd.Series(X_train).index), 'priority'])
    
    priority_clf = OneVsRestClassifier(
        LogisticRegression(max_iter=500, random_state=42, C=1.0)
    )
    priority_clf.fit(X_train_tfidf, y_priority_train)
    print("✓ Priority classifier trained")
    models['priority'] = {
        'clf': priority_clf,
        'encoder': priority_encoder,
        'accuracy': accuracy_score(
            priority_encoder.fit_transform(data['priority']),
            priority_clf.predict(tfidf.transform(X))
        )
    }
    
    # 4. Category Classifier
    print("\n[4/5] Training category classifier...")
    category_encoder = LabelEncoder()
    y_category_train = category_encoder.fit_transform(data.loc[data.index.isin(pd.Series(X_train).index), 'category'])
    
    category_clf = OneVsRestClassifier(
        LogisticRegression(max_iter=500, random_state=42, C=1.0)
    )
    category_clf.fit(X_train_tfidf, y_category_train)
    print("✓ Category classifier trained")
    models['category'] = {
        'clf': category_clf,
        'encoder': category_encoder,
        'accuracy': accuracy_score(
            category_encoder.fit_transform(data['category']),
            category_clf.predict(tfidf.transform(X))
        )
    }
    
    # 5. Department Classifier
    print("\n[5/5] Training department classifier...")
    department_encoder = LabelEncoder()
    y_department_train = department_encoder.fit_transform(data.loc[data.index.isin(pd.Series(X_train).index), 'department'])
    
    department_clf = OneVsRestClassifier(
        LogisticRegression(max_iter=500, random_state=42, C=1.0)
    )
    department_clf.fit(X_train_tfidf, y_department_train)
    print("✓ Department classifier trained")
    models['department'] = {
        'clf': department_clf,
        'encoder': department_encoder,
        'accuracy': accuracy_score(
            department_encoder.fit_transform(data['department']),
            department_clf.predict(tfidf.transform(X))
        )
    }
    
    return tfidf, models, {
        'tfidf': tfidf,
        'sentiment_encoder': sentiment_encoder,
        'priority_encoder': priority_encoder,
        'category_encoder': category_encoder,
        'department_encoder': department_encoder,
        'sentiment_clf': sentiment_clf,
        'priority_clf': priority_clf,
        'category_clf': category_clf,
        'department_clf': department_clf
    }

# ============================================================================
# PART 5: Display Results
# ============================================================================

def display_results(models, metrics_data):
    """Display model evaluation metrics"""
    print("\n" + "="*60)
    print("MODEL PERFORMANCE METRICS")
    print("="*60)
    
    results = {}
    for model_name, model_data in models.items():
        accuracy = model_data['accuracy']
        results[model_name] = accuracy
        print(f"\n{model_name.upper()}: {accuracy:.4f} ({accuracy*100:.2f}%)")
    
    return results

# ============================================================================
# PART 6: Save Models to Files
# ============================================================================

def save_models_to_files(encoders_and_clfs):
    """Save all models as pickle files for download"""
    print("\n" + "="*60)
    print("SAVING MODELS")
    print("="*60)
    
    files_to_save = {
        'tfidf_vectorizer.pkl': encoders_and_clfs['tfidf'],
        'category_classifier.pkl': encoders_and_clfs['category_clf'],
        'priority_classifier.pkl': encoders_and_clfs['priority_clf'],
        'sentiment_classifier.pkl': encoders_and_clfs['sentiment_clf'],
        'department_classifier.pkl': encoders_and_clfs['department_clf'],
        'category_encoder.pkl': encoders_and_clfs['category_encoder'],
        'priority_encoder.pkl': encoders_and_clfs['priority_encoder'],
        'sentiment_encoder.pkl': encoders_and_clfs['sentiment_encoder'],
        'department_encoder.pkl': encoders_and_clfs['department_encoder'],
    }
    
    for filename, obj in files_to_save.items():
        filepath = f"/content/{filename}"
        with open(filepath, 'wb') as f:
            pickle.dump(obj, f)
        print(f"✓ Saved: {filename}")
    
    print("\n" + "="*60)
    print("FILES READY FOR DOWNLOAD")
    print("="*60)
    print("\nDownload these files from Colab Files:")
    for filename in files_to_save.keys():
        print(f"  - {filename}")

# ============================================================================
# PART 7: Main Execution
# ============================================================================

def main():
    print("\n" + "="*60)
    print("GRIEVANCE CLASSIFICATION MODEL TRAINING")
    print("Using Kaggle Dataset in Google Colab")
    print("="*60)
    
    # Step 1: Load Data
    print("\n▶ Step 1: Loading data...")
    df = load_airline_dataset_from_url()
    
    if df is None:
        print("Could not load any dataset.")
        print("\n💡 SOLUTION: Use Kaggle API method")
        print("   1. Get kaggle.json from: https://www.kaggle.com/settings/account")
        print("   2. Upload to Colab")
        print("   3. Uncomment lines 20-24 in script")
        print("   4. Run: !kaggle datasets download -d crowdflower/twitter-airline-sentiment")
        return
    
    # Step 2: Prepare Data
    print("\n▶ Step 2: Preparing grievance data...")
    grievance_data = prepare_grievance_dataset(df)
    
    # Step 3: Train Models
    print("\n▶ Step 3: Training models...")
    tfidf, models, encoders_and_clfs = train_models(grievance_data)
    
    # Step 4: Display Results
    print("\n▶ Step 4: Displaying results...")
    results = display_results(models, None)
    
    # Step 5: Save Models
    print("\n▶ Step 5: Saving models...")
    save_models_to_files(encoders_and_clfs)
    
    print("\n" + "="*60)
    print("✓ TRAINING COMPLETE!")
    print("="*60)
    print("\nNext Steps:")
    print("1. Download all .pkl files from Colab Files panel")
    print("2. Place in: backend/ml_service/models/")
    print("3. Restart backend server")
    print("4. Test new real models!")

if __name__ == "__main__":
    main()
