import pickle
import json
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import LabelEncoder
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.multiclass import OneVsRestClassifier
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
import pandas as pd
from typing import List, Dict

class MLPipeline:
    def __init__(self, model_dir: str = "models"):
        self.model_dir = Path(__file__).parent / model_dir
        self.model_dir.mkdir(exist_ok=True)
        
        # Paths for saved models and encoders
        self.tfidf_model_path = self.model_dir / "tfidf_vectorizer.pkl"
        self.category_encoder_path = self.model_dir / "category_encoder.pkl"
        self.priority_encoder_path = self.model_dir / "priority_encoder.pkl"
        self.sentiment_encoder_path = self.model_dir / "sentiment_encoder.pkl"
        self.department_encoder_path = self.model_dir / "department_encoder.pkl"
        self.category_clf_path = self.model_dir / "category_classifier.pkl"
        self.priority_clf_path = self.model_dir / "priority_classifier.pkl"
        self.sentiment_clf_path = self.model_dir / "sentiment_classifier.pkl"
        self.department_clf_path = self.model_dir / "department_classifier.pkl"
        self.metrics_path = self.model_dir / "metrics.json"
        
        # Model instances
        self.tfidf = None
        self.category_encoder = None
        self.priority_encoder = None
        self.sentiment_encoder = None
        self.department_encoder = None
        self.category_clf = None
        self.priority_clf = None
        self.sentiment_clf = None
        self.department_clf = None
        
        # Historical data for duplicate detection
        self.grievance_vectors = None
        self.grievance_texts = []

    def train(self, df: pd.DataFrame):
        """Train all models on the provided dataset."""
        print("Starting model training...")
        
        # Prepare data
        X = df['text'].values
        
        # Fit TF-IDF vectorizer
        print("Training TF-IDF vectorizer...")
        self.tfidf = TfidfVectorizer(max_features=1000, ngram_range=(1, 2), min_df=1)
        X_transformed = self.tfidf.fit_transform(X)
        
        # Store vectors for duplicate detection
        self.grievance_vectors = X_transformed
        self.grievance_texts = X.tolist()
        
        # Train category classifier
        print("Training category classifier...")
        self.category_encoder = LabelEncoder()
        y_category = self.category_encoder.fit_transform(df['category'])
        self.category_clf = OneVsRestClassifier(LogisticRegression(max_iter=200, random_state=42))
        self.category_clf.fit(X_transformed, y_category)
        
        # Train priority classifier
        print("Training priority classifier...")
        self.priority_encoder = LabelEncoder()
        y_priority = self.priority_encoder.fit_transform(df['priority'])
        self.priority_clf = OneVsRestClassifier(LogisticRegression(max_iter=200, random_state=42))
        self.priority_clf.fit(X_transformed, y_priority)
        
        # Train sentiment classifier
        print("Training sentiment classifier...")
        self.sentiment_encoder = LabelEncoder()
        y_sentiment = self.sentiment_encoder.fit_transform(df['sentiment'])
        self.sentiment_clf = OneVsRestClassifier(LogisticRegression(max_iter=200, random_state=42))
        self.sentiment_clf.fit(X_transformed, y_sentiment)
        
        # Train department classifier
        print("Training department classifier...")
        self.department_encoder = LabelEncoder()
        y_department = self.department_encoder.fit_transform(df['department'])
        self.department_clf = OneVsRestClassifier(LogisticRegression(max_iter=200, random_state=42))
        self.department_clf.fit(X_transformed, y_department)
        
        # Evaluate models
        metrics = self._evaluate(X_transformed, y_category, y_priority, y_sentiment, y_department)
        self._save_metrics(metrics)
        
        print(f"Model training completed. Metrics saved to {self.metrics_path}")
        return metrics

    def _evaluate(self, X_transformed, y_category, y_priority, y_sentiment, y_department) -> dict:
        """Evaluate trained models and return metrics."""
        from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
        
        metrics = {}
        
        # Category metrics
        cat_pred = self.category_clf.predict(X_transformed)
        metrics['category'] = {
            'accuracy': float(accuracy_score(y_category, cat_pred)),
            'precision': float(precision_score(y_category, cat_pred, average='weighted', zero_division=0)),
            'recall': float(recall_score(y_category, cat_pred, average='weighted', zero_division=0)),
            'f1': float(f1_score(y_category, cat_pred, average='weighted', zero_division=0)),
            'classes': self.category_encoder.classes_.tolist()
        }
        
        # Priority metrics
        prio_pred = self.priority_clf.predict(X_transformed)
        metrics['priority'] = {
            'accuracy': float(accuracy_score(y_priority, prio_pred)),
            'precision': float(precision_score(y_priority, prio_pred, average='weighted', zero_division=0)),
            'recall': float(recall_score(y_priority, prio_pred, average='weighted', zero_division=0)),
            'f1': float(f1_score(y_priority, prio_pred, average='weighted', zero_division=0)),
            'classes': self.priority_encoder.classes_.tolist()
        }
        
        # Sentiment metrics
        sent_pred = self.sentiment_clf.predict(X_transformed)
        metrics['sentiment'] = {
            'accuracy': float(accuracy_score(y_sentiment, sent_pred)),
            'precision': float(precision_score(y_sentiment, sent_pred, average='weighted', zero_division=0)),
            'recall': float(recall_score(y_sentiment, sent_pred, average='weighted', zero_division=0)),
            'f1': float(f1_score(y_sentiment, sent_pred, average='weighted', zero_division=0)),
            'classes': self.sentiment_encoder.classes_.tolist()
        }
        
        # Department metrics
        dept_pred = self.department_clf.predict(X_transformed)
        metrics['department'] = {
            'accuracy': float(accuracy_score(y_department, dept_pred)),
            'precision': float(precision_score(y_department, dept_pred, average='weighted', zero_division=0)),
            'recall': float(recall_score(y_department, dept_pred, average='weighted', zero_division=0)),
            'f1': float(f1_score(y_department, dept_pred, average='weighted', zero_division=0)),
            'classes': self.department_encoder.classes_.tolist()
        }
        
        return metrics

    def save(self):
        """Save trained models to disk."""
        print("Saving models...")
        pickle.dump(self.tfidf, open(self.tfidf_model_path, 'wb'))
        pickle.dump(self.category_encoder, open(self.category_encoder_path, 'wb'))
        pickle.dump(self.priority_encoder, open(self.priority_encoder_path, 'wb'))
        pickle.dump(self.sentiment_encoder, open(self.sentiment_encoder_path, 'wb'))
        pickle.dump(self.department_encoder, open(self.department_encoder_path, 'wb'))
        pickle.dump(self.category_clf, open(self.category_clf_path, 'wb'))
        pickle.dump(self.priority_clf, open(self.priority_clf_path, 'wb'))
        pickle.dump(self.sentiment_clf, open(self.sentiment_clf_path, 'wb'))
        pickle.dump(self.department_clf, open(self.department_clf_path, 'wb'))
        print(f"Models saved to {self.model_dir}")

    def load(self):
        """Load trained models from disk."""
        if not all([f.exists() for f in [self.tfidf_model_path, self.category_clf_path, self.department_clf_path]]):
            print("Models not found. Please train first.")
            return False
        
        self.tfidf = pickle.load(open(self.tfidf_model_path, 'rb'))
        self.category_encoder = pickle.load(open(self.category_encoder_path, 'rb'))
        self.priority_encoder = pickle.load(open(self.priority_encoder_path, 'rb'))
        self.sentiment_encoder = pickle.load(open(self.sentiment_encoder_path, 'rb'))
        self.department_encoder = pickle.load(open(self.department_encoder_path, 'rb'))
        self.category_clf = pickle.load(open(self.category_clf_path, 'rb'))
        self.priority_clf = pickle.load(open(self.priority_clf_path, 'rb'))
        self.sentiment_clf = pickle.load(open(self.sentiment_clf_path, 'rb'))
        self.department_clf = pickle.load(open(self.department_clf_path, 'rb'))
        print(f"Models loaded from {self.model_dir}")
        return True

    def predict(self, text: str) -> dict:
        """Predict category, priority, department, and sentiment for given text."""
        if not all([self.tfidf, self.category_clf, self.priority_clf, self.sentiment_clf, self.department_clf]):
            raise ValueError("Models not loaded. Please train or load models first.")
        
        X = self.tfidf.transform([text])
        
        category_idx = self.category_clf.predict(X)[0]
        priority_idx = self.priority_clf.predict(X)[0]
        sentiment_idx = self.sentiment_clf.predict(X)[0]
        department_idx = self.department_clf.predict(X)[0]
        
        category = self.category_encoder.inverse_transform([category_idx])[0]
        priority = self.priority_encoder.inverse_transform([priority_idx])[0]
        sentiment = self.sentiment_encoder.inverse_transform([sentiment_idx])[0]
        department = self.department_encoder.inverse_transform([department_idx])[0]
        
        # Get confidence scores
        cat_proba = self.category_clf.predict_proba(X)[0].max()
        prio_proba = self.priority_clf.predict_proba(X)[0].max()
        sent_proba = self.sentiment_clf.predict_proba(X)[0].max()
        dept_proba = self.department_clf.predict_proba(X)[0].max()
        
        return {
            'category': category,
            'priority': priority,
            'sentiment': sentiment,
            'department': department,
            'confidence': {
                'category': float(cat_proba),
                'priority': float(prio_proba),
                'sentiment': float(sent_proba),
                'department': float(dept_proba)
            }
        }
    
    def find_duplicates(self, text: str, threshold: float = 0.7) -> List[Dict]:
        """Find similar grievances using cosine similarity.
        
        Args:
            text: The grievance text to check
            threshold: Similarity threshold (0-1) for considering as duplicate
            
        Returns:
            List of similar grievances with their similarity scores
        """
        if self.grievance_vectors is None or len(self.grievance_texts) == 0:
            return []
        
        # Transform the input text
        X = self.tfidf.transform([text])
        
        # Calculate similarity with all grievances
        similarities = cosine_similarity(X, self.grievance_vectors)[0]
        
        # Find matches above threshold
        matches = []
        for idx, sim_score in enumerate(similarities):
            if sim_score >= threshold and idx < len(self.grievance_texts):
                matches.append({
                    'text': self.grievance_texts[idx],
                    'similarity': float(sim_score),
                    'index': int(idx)
                })
        
        # Sort by similarity descending
        matches.sort(key=lambda x: x['similarity'], reverse=True)
        return matches
    
    def add_grievance(self, text: str, category: str, priority: str, sentiment: str, department: str):
        """Add a new grievance to the historical data for duplicate detection."""
        if self.grievance_vectors is not None:
            new_vector = self.tfidf.transform([text])
            self.grievance_vectors = np.vstack([self.grievance_vectors, new_vector])
            self.grievance_texts.append(text)
    
    def get_priority_score(self, priority: str) -> float:
        """Convert priority to a numeric score for routing.
        
        Args:
            priority: Priority level (low, medium, high, critical)
            
        Returns:
            Numeric score 0-1
        """
        priority_scores = {
            'low': 0.25,
            'medium': 0.5,
            'high': 0.75,
            'critical': 1.0
        }
        return priority_scores.get(priority.lower(), 0.5)

    def _save_metrics(self, metrics: dict):
        """Save metrics to file."""
        with open(self.metrics_path, 'w') as f:
            json.dump(metrics, f, indent=2)
        print(f"Metrics saved: {json.dumps(metrics, indent=2)}")
