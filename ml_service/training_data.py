
import json
import pandas as pd
from pathlib import Path

# Sample training data with grievances and classifications
SAMPLE_GRIEVANCES = [
    # Infrastructure Issues
    {"text": "The road near my house has potholes and is unsafe", "category": "Infrastructure", "priority": "high", "sentiment": "negative", "department": "Public Works"},
    {"text": "Streetlights are not working in my area", "category": "Infrastructure", "priority": "medium", "sentiment": "negative", "department": "Public Works"},
    {"text": "Bridge is damaged and poses safety risk", "category": "Infrastructure", "priority": "critical", "sentiment": "negative", "department": "Public Works"},
    {"text": "Sidewalk is broken and difficult to walk", "category": "Infrastructure", "priority": "medium", "sentiment": "negative", "department": "Public Works"},
    {"text": "New cycle lanes are well designed", "category": "Infrastructure", "priority": "low", "sentiment": "positive", "department": "Public Works"},
    
    # Water & Utilities
    {"text": "Water supply is interrupted frequently", "category": "Utilities", "priority": "high", "sentiment": "negative", "department": "Water Board"},
    {"text": "Electricity bill is too high", "category": "Utilities", "priority": "medium", "sentiment": "negative", "department": "Power Supply"},
    {"text": "Sewage line overflow near school", "category": "Utilities", "priority": "critical", "sentiment": "very_negative", "department": "Water Board"},
    {"text": "Water contamination causing health issues", "category": "Utilities", "priority": "critical", "sentiment": "very_negative", "department": "Water Board"},
    {"text": "Gas leakage detected in residential area", "category": "Utilities", "priority": "critical", "sentiment": "negative", "department": "Gas Board"},
    
    # Sanitation & Waste
    {"text": "Waste collection is not happening regularly", "category": "Sanitation", "priority": "high", "sentiment": "negative", "department": "Sanitation"},
    {"text": "Illegal dumping near residential area", "category": "Sanitation", "priority": "critical", "sentiment": "very_negative", "department": "Sanitation"},
    {"text": "Garbage piling up in market area", "category": "Sanitation", "priority": "high", "sentiment": "negative", "department": "Sanitation"},
    {"text": "Street cleanup drive was successful", "category": "Sanitation", "priority": "low", "sentiment": "positive", "department": "Sanitation"},
    
    # Transportation
    {"text": "Public transport is overcrowded and unreliable", "category": "Transportation", "priority": "medium", "sentiment": "negative", "department": "Transport"},
    {"text": "Bus stops are dirty and unmaintained", "category": "Transportation", "priority": "medium", "sentiment": "negative", "department": "Transport"},
    {"text": "Commute time reduced due to new metro", "category": "Transportation", "priority": "low", "sentiment": "positive", "department": "Transport"},
    {"text": "Traffic jam near school during peak hours", "category": "Transportation", "priority": "high", "sentiment": "negative", "department": "Traffic"},
    
    # Public Works & Maintenance
    {"text": "The park renovation project was completed well", "category": "Public Works", "priority": "low", "sentiment": "positive", "department": "Public Works"},
    {"text": "Road maintenance crew helped clear drainage", "category": "Public Works", "priority": "low", "sentiment": "positive", "department": "Public Works"},
    {"text": "Playground equipment is broken", "category": "Public Works", "priority": "medium", "sentiment": "negative", "department": "Public Works"},
    {"text": "Public toilet is in shabby condition", "category": "Public Works", "priority": "medium", "sentiment": "negative", "department": "Public Works"},
    
    # Public Safety
    {"text": "Street hawkers blocking public space", "category": "Public Safety", "priority": "medium", "sentiment": "negative", "department": "Police"},
    {"text": "Graffiti and vandalism in public spaces", "category": "Public Safety", "priority": "medium", "sentiment": "negative", "department": "Police"},
    {"text": "Crime increasing in the area", "category": "Public Safety", "priority": "critical", "sentiment": "negative", "department": "Police"},
    {"text": "Traffic signals malfunction causing accidents", "category": "Public Safety", "priority": "critical", "sentiment": "negative", "department": "Traffic"},
    
    # Environment
    {"text": "Air quality is very poor due to pollution", "category": "Environment", "priority": "critical", "sentiment": "very_negative", "department": "Environment"},
    {"text": "Noise pollution from construction at night", "category": "Environment", "priority": "medium", "sentiment": "negative", "department": "Environment"},
    {"text": "Tree cutting without proper permission", "category": "Environment", "priority": "high", "sentiment": "negative", "department": "Environment"},
    
    # Public Services
    {"text": "Excellent service from the municipal office", "category": "Public Service", "priority": "low", "sentiment": "positive", "department": "Admin"},
    {"text": "School is in good condition with helpful staff", "category": "Public Service", "priority": "low", "sentiment": "positive", "department": "Education"},
    {"text": "Hospital lacks basic medical equipment", "category": "Public Service", "priority": "critical", "sentiment": "negative", "department": "Health"},
    {"text": "Appreciate the new public library opening", "category": "Public Service", "priority": "low", "sentiment": "positive", "department": "Culture"},
    {"text": "Thanks for fixing the public toilet", "category": "Public Service", "priority": "low", "sentiment": "positive", "department": "Public Works"},
    
    # Additional high-priority cases
    {"text": "Child welfare center is inaccessible for people with disabilities", "category": "Public Service", "priority": "high", "sentiment": "negative", "department": "Social Welfare"},
    {"text": "Healthcare services lack adequate staff during emergency", "category": "Public Service", "priority": "critical", "sentiment": "negative", "department": "Health"},
    {"text": "Financial aid for poor families is delayed", "category": "Public Service", "priority": "high", "sentiment": "negative", "department": "Social Welfare"},
]

def save_training_data(output_path: str = "training_data.json"):
    """Save sample training data."""
    output_file = Path(__file__).parent / output_path
    with open(output_file, 'w') as f:
        json.dump(SAMPLE_GRIEVANCES, f, indent=2)
    print(f"Training data saved to {output_file}")
    return output_file

def load_training_data(data_path: str = "training_data.json") -> pd.DataFrame:
    """Load training data into DataFrame."""
    data_file = Path(__file__).parent / data_path
    if not data_file.exists():
        save_training_data(data_path)
    
    with open(data_file) as f:
        data = json.load(f)
    
    df = pd.DataFrame(data)
    print(f"Loaded {len(df)} training samples")
    return df

def get_categories():
    """Get all unique categories."""
    return list(set([g["category"] for g in SAMPLE_GRIEVANCES]))

def get_priorities():
    """Get all unique priorities."""
    return list(set([g["priority"] for g in SAMPLE_GRIEVANCES]))

def get_sentiments():
    """Get all unique sentiments."""
    return list(set([g["sentiment"] for g in SAMPLE_GRIEVANCES]))

def get_departments():
    """Get all unique departments."""
    return list(set([g["department"] for g in SAMPLE_GRIEVANCES]))

if __name__ == "__main__":
    save_training_data()
    df = load_training_data()
    print(f"\nCategories: {get_categories()}")
    print(f"Priorities: {get_priorities()}")
    print(f"Sentiments: {get_sentiments()}")
    print(f"Departments: {get_departments()}")
