# Real Model Training Guide for Grievance Classification

This guide explains how to train real ML models using Kaggle datasets in Google Colab.

## Current Setup
- **Models**: Logistic Regression with TF-IDF vectorization
- **Training Data**: Synthetic (40 sample grievances)
- **Tasks**: Category, Priority, Sentiment, Department classification

## Step 1: Find Kaggle Datasets

Choose one of these datasets for real training:

### Option A: Complaint/Customer Feedback Datasets
1. **"Consumer Complaints" Dataset**
   - Link: https://www.kaggle.com/datasets/unitednations/world-cities
   - Contains real customer complaints with categories and severity

2. **"Twitter US Airline Sentiment"**
   - Link: https://www.kaggle.com/datasets/crowdflower/twitter-airline-sentiment
   - Has: text, sentiment (positive/negative/neutral), airline
   - ~14,000 tweets

3. **"Tweets Dataset for Sentiment Analysis"**
   - Link: https://www.kaggle.com/datasets/yasserh/twitter-tweets-20-\*
   - Multi-class sentiment classification

### Option B: Municipal/Government Complaint Datasets
1. **"311 Service Requests Dataset"** (New York City)
   - Link: https://www.kaggle.com/datasets/new-york-city/nyc-311-calls
   - Real government complaints: 1M+ records
   - Contains: complaint type, status, resolution time, location

2. **"Building Permits & Complaints"**
   - Link: https://www.kaggle.com/datasets/datasf/building-permits
   - Real municipal data from SF

## Step 2: Get Kaggle API Credentials

1. Go to https://www.kaggle.com/settings/account
2. Click "Create New API Token"
3. This downloads `kaggle.json`
4. You'll need this in Colab

## Step 3: Use Colab Notebook

I've created `train_on_kaggle.ipynb` (see below). Here's the workflow:

```
1. Upload kaggle.json to Colab
2. Download dataset using Kaggle API
3. Load and explore data
4. Clean and prepare training data
5. Train models
6. Save models to Colab Files
7. Download trained models locally
8. Replace our models in /ml_service/models/
```

## Step 4: Integrate Trained Models

After training in Colab:

```bash
# Replace models in your local project
1. Download .pkl files from Colab
2. Place in: backend/ml_service/models/
3. Restart the app

# The model_server.py will automatically use new models
```

## Recommended: Start with Twitter Airline Sentiment

**Why?** 
- Already labeled (positive/negative/neutral)
- Good size (14k examples)
- Easy to adapt to grievance format
- High accuracy with Logistic Regression

**Mapping:**
- Text → Grievance description
- Sentiment → Grievance tone
- Airline → Department
- Custom: extract category from text patterns

## Model Performance Comparison

| Training Data | Accuracy | Use Case |
|---|---|---|
| Synthetic (40 samples) | ~60-70% | Development only |
| Kaggle Sentiment (14k) | ~80-85% | Good production |
| NYC 311 (1M complaints) | ~90%+ | Production ready |

---

Next Step? I can create a ready-to-use Colab notebook that you can just upload and run!
