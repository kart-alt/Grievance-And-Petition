#!/usr/bin/env python3
"""
FastAPI server for ML model predictions.
Run: uvicorn model_server:app --host 0.0.0.0 --port 8000
"""
from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import json
from pathlib import Path
from ml_pipeline import MLPipeline

app = FastAPI(title="GPMS ML Service", version="1.0.0")

# Initialize ML pipeline
pipeline = MLPipeline()

@app.on_event("startup")
async def startup():
    """Load models on startup."""
    if not pipeline.load():
        print("WARNING: Models not found. Please run: python train_models.py")
    else:
        print("ML models loaded successfully")

@app.get("/health")
async def health():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": "GPMS ML Service",
        "models_loaded": all([
            pipeline.tfidf,
            pipeline.category_clf,
            pipeline.priority_clf,
            pipeline.sentiment_clf,
            pipeline.department_clf
        ])
    }

@app.get("/metrics")
async def get_metrics():
    """Get model evaluation metrics."""
    metrics_file = pipeline.metrics_path
    if not metrics_file.exists():
        raise HTTPException(status_code=404, detail="Metrics not found. Please train models first.")
    
    with open(metrics_file) as f:
        metrics = json.load(f)
    
    return metrics

class PredictionRequest(BaseModel):
    text: str
    
class PredictionResponse(BaseModel):
    category: str
    priority: str
    sentiment: str
    department: str
    confidence: dict
    source: str = "ml_service_trained"

class DuplicateCheckRequest(BaseModel):
    text: str
    threshold: float = 0.7

@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    """Predict category, priority, and sentiment for a grievance text."""
    try:
        if not pipeline.category_clf:
            raise HTTPException(status_code=503, detail="Models not loaded. Please train models first.")
        
        result = pipeline.predict(request.text)
        result['source'] = 'ml_service_trained'
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.post("/batch-predict")
async def batch_predict(texts: list[str]):
    """Predict on multiple texts."""
    try:
        if not pipeline.category_clf:
            raise HTTPException(status_code=503, detail="Models not loaded. Please train models first.")
        
        results = []
        for text in texts:
            pred = pipeline.predict(text)
            pred['source'] = 'ml_service_trained'
            pred['text'] = text
            results.append(pred)
        
        return {"predictions": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Batch prediction failed: {str(e)}")

@app.post("/find-duplicates")
async def find_duplicates(request: DuplicateCheckRequest):
    """Find similar/duplicate grievances."""
    try:
        if not pipeline.tfidf:
            raise HTTPException(status_code=503, detail="Models not loaded. Please train models first.")
        
        duplicates = pipeline.find_duplicates(request.text, request.threshold)
        return {
            "text": request.text,
            "threshold": request.threshold,
            "similar_grievances": duplicates,
            "count": len(duplicates)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Duplicate detection failed: {str(e)}")

@app.get("/")
async def root():
    """Root endpoint with API info."""
    return {
        "name": "GPMS ML Service",
        "version": "1.0.0",
        "endpoints": {
            "health": "/health (GET)",
            "metrics": "/metrics (GET)",
            "predict": "/predict (POST) - Single prediction",
            "batch_predict": "/batch-predict (POST) - Multiple predictions",
            "find_duplicates": "/find-duplicates (POST) - Detect similar grievances"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
