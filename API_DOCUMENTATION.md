# GPMS API Documentation

## Overview
Grievance & Petition Management System (GPMS) with ML-powered categorization and routing.

**Backend API**: `http://localhost:3000`  
**ML Service**: `http://localhost:8000`  
**Database**: MongoDB (localhost:27017 or configured via MONGO_URI)

---

## Authentication

### Login
- **Endpoint**: `POST /api/auth/login`
- **Body**: 
  ```json
  {
    "email": "citizen1@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "token": "eyJhbGc...",
    "user": {
      "id": "...",
      "name": "John Citizen",
      "email": "citizen1@example.com",
      "role": "user"
    }
  }
  ```

### Register
- **Endpoint**: `POST /api/auth/register`
- **Body**:
  ```json
  {
    "name": "New User",
    "email": "user@example.com",
    "password": "securepass"
  }
  ```

**Test Credentials**:
- Admin: `admin@gpms.local` / `password123`
- Officer: `officer1@gpms.local` / `password123`
- Citizen: `citizen1@example.com` / `password123`

---

## Grievances API

### Create Grievance
- **Endpoint**: `POST /api/grievances`
- **Auth**: Required (Bearer token)
- **Body**:
  ```json
  {
    "title": "Broken street light",
    "description": "The street light at Main St has been out for 2 weeks",
    "location": {
      "area": "Downtown",
      "city": "Springfield"
    }
  }
  ```
- **Features**:
  - Automatic ML predictions (category, priority, sentiment, department)
  - Duplicate detection
  - Audit logging
- **Response**: Created grievance with ML predictions

### List Grievances
- **Endpoint**: `GET /api/grievances`
- **Auth**: Optional
- **Query Parameters**:
  - `status`: Submitted, Under Review, In Progress, On Hold, Resolved, Rejected
  - `category`: Infrastructure, Utilities, Public Safety, etc.
  - `department`: Public Works, Water Board, Police, etc.
  - `priority`: low, medium, high, critical
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 20, max: 100)
- **Response**: Paginated list with metadata

### Get Single Grievance
- **Endpoint**: `GET /api/grievances/:id`
- **Auth**: Optional
- **Response**: Full grievance details with populated references

### Update Grievance
- **Endpoint**: `PATCH /api/grievances/:id`
- **Auth**: Required (owner or admin/officer)
- **Body** (any combination):
  ```json
  {
    "status": "In Progress",
    "priority": "high",
    "assigned_to": "officer_id",
    "resolution_summary": "Fixed the light",
    "satisfaction_rating": 5
  }
  ```
- **Features**:
  - Auto-calculates resolution time
  - Sends notifications
  - Creates audit logs
  - Authorization checks

### Delete Grievance
- **Endpoint**: `DELETE /api/grievances/:id`
- **Auth**: Required (owner or admin)
- **Effect**: Soft delete (deleted_at timestamp)

### Submit Feedback on ML Predictions
- **Endpoint**: `POST /api/grievances/:id/feedback`
- **Auth**: Required (owner or admin/officer)
- **Body**:
  ```json
  {
    "category": "Infrastructure",
    "priority": "high",
    "sentiment": "negative",
    "department": "Public Works"
  }
  ```
- **Purpose**: Train ML model with corrections for future improvements

---

## Petitions API

### Create Petition
- **Endpoint**: `POST /api/petitions`
- **Auth**: Required
- **Body**:
  ```json
  {
    "title": "Improve Public Transportation",
    "description": "Current system is unreliable",
    "background": "Citizens spend 2+ hours commuting",
    "successStatement": "Increase bus frequency to every 15 min",
    "category": "Infrastructure",
    "target_signatures": 500,
    "tags": ["transport", "infrastructure"]
  }
  ```

### List Petitions
- **Endpoint**: `GET /api/petitions`
- **Query Parameters**:
  - `status`: Open, In Review, Target Reached, Closed
  - `category`: Infrastructure, Environment, Public Service, etc.
  - `page`: (default: 1)
  - `limit`: (default: 20)
- **Response**: Paginated petitions with progress tracking

### Get Single Petition
- **Endpoint**: `GET /api/petitions/:id`
- **Response**: Petition with calculated progress percentage and current signature count

### Update Petition
- **Endpoint**: `PATCH /api/petitions/:id`
- **Auth**: Required (owner or admin)
- **Body**: `status`, `successStatement`, `tags`

### Delete Petition
- **Endpoint**: `DELETE /api/petitions/:id`
- **Auth**: Required (owner or admin)

### Sign Petition
- **Endpoint**: `POST /api/petitions/:id/sign`
- **Auth**: Optional (can sign anonymously with email)
- **Body**:
  ```json
  {
    "email": "signer@example.com",
    "full_name": "John Signer"
  }
  ```
- **Features**:
  - Duplicate check (email/user_id)
  - IP tracking for fraud detection
  - Auto-notification on milestone (every 100 signatures)
  - Target reached celebration email
- **Response**: Signature confirmation with petition progress

### Get Petition Signatures
- **Endpoint**: `GET /api/petitions/:id/signatures`
- **Query**: `page`, `limit`
- **Response**: Verified signatures with pagination

### Verify Signature (Admin Only)
- **Endpoint**: `POST /api/petitions/:id/verify-signature/:signatureId`
- **Auth**: Admin only

---

## ML Service Endpoints

### Health Check
- **Endpoint**: `GET /health`
- **Response**: `{"status": "healthy"}`

### Get ML Metrics
- **Endpoint**: `GET /metrics`
- **Response**: Model accuracy scores, training data count

### Predict (Single) 
- **Endpoint**: `POST /predict`
- **Body**: `{"text": "The street light is broken"}`
- **Response**:
  ```json
  {
    "category": "Infrastructure",
    "priority": "high",
    "sentiment": "negative",
    "department": "Public Works",
    "confidence": {
      "category": 0.89,
      "priority": 1.0,
      "sentiment": 0.65,
      "department": 0.34
    }
  }
  ```

### Batch Predict
- **Endpoint**: `POST /batch-predict`
- **Body**: `{"texts": ["text1", "text2", ...]}`
- **Response**: Array of predictions

### Find Duplicates
- **Endpoint**: `POST /find-duplicates`
- **Body**: `{"text": "grievance text"}`
- **Response**:
  ```json
  {
    "similar_grievances": [...],
    "max_similarity": 0.87
  }
  ```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request (validation error) |
| 401 | Unauthorized (authentication required) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not found |
| 500 | Server error |

---

## Authorization Roles

| Role | Permissions |
|------|-------------|
| `admin` | All operations, system management |
| `officer` | View/update grievances, create petitions |
| `user` | Create grievances/petitions, view own, sign petitions |

---

## Example Workflows

### Citizen Creates and Tracks Grievance
1. Login: `POST /api/auth/login`
2. Create grievance: `POST /api/grievances` (ML categorizes automatically)
3. List grievances: `GET /api/grievances?status=Submitted`
4. View details: `GET /api/grievances/:id` (includes ML predictions)
5. Track updates: Notifications sent automatically on status changes

### Officer Reviews and Assigns
1. Login as officer
2. List grievances: `GET /api/grievances?status=Submitted&department=Public%20Works`
3. Assign to self: `PATCH /api/grievances/:id` with `assigned_to`
4. Update status: `PATCH /api/grievances/:id` with `status=In Progress`
5. Resolve: `PATCH /api/grievances/:id` with `status=Resolved`

### Admin Monitors System
1. View all grievances across departments
2. Check ML metrics: `GET /api/ml/metrics`
3. Monitor petition campaigns
4. Verify anonymous petition signatures

---

## Error Handling

All errors follow standard format:
```json
{
  "error": "Human readable error message"
}
```

Examples:
```json
{"error": "Invalid grievance ID"}
{"error": "Not authorized to update this grievance"}
{"error": "Petition is no longer open for signatures"}
```

---

## Performance Notes

- Pagination: Max 100 items per page
- ML predictions: ~100-500ms per request
- Duplicate detection: Compares against last 1000 grievances
- Notifications: Queued asynchronously (Bull queue)

---

## Environment Variables

```
MONGO_URI=mongodb://localhost:27017/grievance
JWT_SECRET=your_secret_key
ML_SERVICE_URL=http://127.0.0.1:8000
PORT=3000
```

---

## Running the System

### Start Backend
```bash
cd backend
npm install
npm start
```

### Start ML Service
```bash
cd ml_service
pip install -r requirements.txt
python model_server.py
```

### Seed Sample Data
```bash
cd backend
npm run seed
```

---

## Database Schema

- **Users**: 5 users (2 officers, 2 citizens, 1 admin)
- **Grievances**: 5 sample grievances with ML predictions
- **Petitions**: 3 sample petitions
- **Signatures**: Tracked per petition
- **Audit Logs**: All actions logged automatically
- **Notifications**: Status and milestone notifications

---

## Next Steps

1. **Frontend Integration**: Connect React pages to these endpoints
2. **Real Notifications**: Configure SendGrid (email) and Twilio (SMS)
3. **Advanced Analytics**: Dashboard showing metrics and trends
4. **Mobile App**: Native app using same API
5. **ML Improvements**: Collect more training data to improve predictions

