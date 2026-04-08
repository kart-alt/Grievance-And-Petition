# Frontend Integration Guide

This guide provides detailed implementation information for connecting React frontend components to the backend API.

## Overview

The frontend integrates with a Node.js/Express backend exposed on `http://localhost:3000/api` with JWT token-based authentication.

## Authentication Flow

### 1. Login (POST /auth/login)

```javascript
// Request
const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', { email, password })
  return response.data // { token, user: { id, name, email, role } }
}

// Response
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "69d5d9b13244b3f68fc4224b",
    "name": "John Citizen",
    "email": "citizen1@example.com",
    "role": "user"
  }
}
```

### 2. Token Storage & Usage

```javascript
// Store token in localStorage
localStorage.setItem('token', token)
localStorage.setItem('user', JSON.stringify(user))

// Token automatically added to all requests via api.js interceptor
// Authorization: Bearer <token>
```

### 3. Logout

```javascript
// Clear stored data
const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  navigate('/login')
}
```

## Grievance API Integration

### Create Grievance

```javascript
// POST /api/grievances
const createGrievance = async (grievanceData) => {
  const response = await api.post('/grievances', {
    title: grievanceData.title,           // Required: string
    description: grievanceData.description, // Required: string
    category: grievanceData.category || "Other", // Optional: string
    department: grievanceData.department,  // Optional: string
    location: grievanceData.location,      // Optional: { lat, lng }
    attachments: grievanceData.attachments // Optional: array of files
  })
  return response.data
}

// Response includes ML predictions
{
  "_id": "69d5dcfa9838ef3c0cc16b21",
  "title": "Broken street light",
  "description": "Street light out for 2 weeks",
  "status": "Submitted",
  "priority": "high",            // ML predicted
  "category": "Infrastructure",  // ML predicted
  "mlPredictions": {
    "category": {
      "predicted": "Infrastructure",
      "confidence": 0.8912
    },
    "priority": {
      "predicted": "high",
      "confidence": 1.0
    },
    "sentiment": {
      "predicted": "negative",
      "confidence": 0.653
    },
    "department": {
      "predicted": "Public Works",
      "confidence": 0.273
    }
  },
  "user_id": "69d5d9b13244b3f68fc4224b",
  "assigned_to": null,
  "created_at": "2024-03-15T10:30:00Z",
  "updated_at": "2024-03-15T10:30:00Z"
}
```

### List Grievances

```javascript
// GET /api/grievances?status=Submitted&priority=high&page=1&limit=10
const listGrievances = async (filters = {}) => {
  const params = {
    status: filters.status,     // Optional: Submitted, In Review, In Progress, Resolved, Closed
    category: filters.category, // Optional: string
    priority: filters.priority, // Optional: low, medium, high
    department: filters.department, // Optional: string
    search: filters.search,     // Optional: search in title/description
    page: filters.page || 1,    // Pagination
    limit: filters.limit || 10  // Max 100
  }
  
  const response = await api.get('/grievances', { params })
  return response.data
}

// Response
{
  "grievances": [
    {
      "_id": "69d5dcfa9838ef3c0cc16b21",
      "title": "Broken street light",
      "description": "Street light out for 2 weeks",
      "status": "Submitted",
      "priority": "high",
      "category": "Infrastructure",
      "created_at": "2024-03-15T10:30:00Z"
      // ... more fields
    }
  ],
  "total": 15,
  "page": 1,
  "limit": 10,
  "pages": 2
}
```

### Get Grievance Details

```javascript
// GET /api/grievances/:id
const getGrievance = async (grievanceId) => {
  const response = await api.get(`/grievances/${grievanceId}`)
  return response.data
}

// Response includes full details
{
  "_id": "69d5dcfa9838ef3c0cc16b21",
  "title": "Broken street light",
  "description": "Street light out for 2 weeks",
  "status": "Submitted",
  "priority": "high",
  "category": "Infrastructure",
  "user_id": "69d5d9b13244b3f68fc4224b",
  "user": {
    "id": "69d5d9b13244b3f68fc4224b",
    "name": "John Citizen",
    "email": "citizen1@example.com"
  },
  "assigned_to": "69d5d9b13244b3f68fc4236c", // Officer assigned
  "assigned_to_details": {
    "name": "Officer Smith",
    "department": "Public Works"
  },
  "mlPredictions": { /* ... */ },
  "location": { "lat": 40.7128, "lng": -74.0060 },
  "sla": {
    "created_at": "2024-03-15T10:30:00Z",
    "target_resolution_date": "2024-03-22T10:30:00Z"
  },
  "created_at": "2024-03-15T10:30:00Z",
  "updated_at": "2024-03-15T10:30:00Z"
}
```

### Update Grievance

```javascript
// PATCH /api/grievances/:id
const updateGrievance = async (grievanceId, updates) => {
  const response = await api.patch(`/grievances/${grievanceId}`, {
    status: updates.status || "In Review",  // Optional
    priority: updates.priority,             // Optional: low, medium, high
    assigned_to: updates.assigned_to,       // Optional: officer ID
    notes: updates.notes                    // Optional: internal notes
  })
  return response.data
}

// Response
{
  "message": "Grievance updated successfully",
  "grievance": { /* updated grievance object */ }
}
```

### Delete Grievance

```javascript
// DELETE /api/grievances/:id
const deleteGrievance = async (grievanceId) => {
  const response = await api.delete(`/grievances/${grievanceId}`)
  return response.data == "Soft delete completed"
}
```

## Petition API Integration

### Create Petition

```javascript
// POST /api/petitions
const createPetition = async (petitionData) => {
  const response = await api.post('/petitions', {
    title: petitionData.title,                    // Required: string
    category: petitionData.category || "Other",  // Optional: string
    target_signatures: petitionData.target_signatures || 1000, // Optional
    statement: petitionData.statement,            // Optional: description
    tags: petitionData.tags || []                // Optional: array of tags
  })
  return response.data
}

// Response
{
  "_id": "69d5ddb49838ef3c0cc16b35",
  "title": "Fix broken street lights in Zone 5",
  "category": "Public Safety",
  "target_signatures": 1000,
  "statement": "We need immediate repairs...",
  "user_id": "69d5d9b13244b3f68fc4224b",
  "status": "open",
  "created_at": "2024-03-15T11:00:00Z"
}
```

### List Petitions

```javascript
// GET /api/petitions?status=open&category=Public Safety&page=1
const listPetitions = async (filters = {}) => {
  const params = {
    status: filters.status,           // Optional: open, in-review, closed
    category: filters.category,       // Optional: string
    search: filters.search,           // Optional: search term
    sort: filters.sort || 'recent',   // Optional: recent, trending, signatures
    page: filters.page || 1,
    limit: filters.limit || 10
  }
  
  const response = await api.get('/petitions', { params })
  return response.data
}

// Response
{
  "petitions": [
    {
      "_id": "69d5ddb49838ef3c0cc16b35",
      "title": "Fix broken street lights in Zone 5",
      "category": "Public Safety",
      "target_signatures": 1000,
      "status": "open",
      "current_signatures": 245,
      "progress_percentage": 24.5,
      "user": { "name": "Jane Doe" },
      "created_at": "2024-03-15T11:00:00Z"
    }
  ],
  "total": 8,
  "page": 1,
  "pages": 1
}
```

### Get Petition Details

```javascript
// GET /api/petitions/:id
const getPetition = async (petitionId) => {
  const response = await api.get(`/petitions/${petitionId}`)
  return response.data
}

// Response
{
  "_id": "69d5ddb49838ef3c0cc16b35",
  "title": "Fix broken street lights in Zone 5",
  "category": "Public Safety",
  "target_signatures": 1000,
  "status": "open",
  "current_signatures": 245,
  "progress_percentage": 24.5,
  "user": {
    "id": "69d5d9b13244b3f68fc4224b",
    "name": "Jane Doe",
    "email": "jane@example.com"
  },
  "statement": "We need immediate repairs...",
  "tags": ["safety", "infrastructure", "urgent"],
  "milestones": [
    { "percentage": 25, "message": "25% signatures reached" },
    { "percentage": 50, "message": "50% signatures reached" }
  ],
  "created_at": "2024-03-15T11:00:00Z"
}
```

### Sign Petition

```javascript
// POST /api/petitions/:id/sign
const signPetition = async (petitionId, signatureData) => {
  const response = await api.post(`/petitions/${petitionId}/sign`, {
    email: signatureData.email,           // Required: email
    name: signatureData.name,             // Required: full name
    message: signatureData.message,       // Optional: personal message
    anonymous: signatureData.anonymous || false  // Optional
  })
  return response.data
}

// Response
{
  "signature_id": "69d5de3c9838ef3c0cc16b50",
  "message": "Signature recorded (pending verification)",
  "petition": {
    "current_signatures": 246,
    "progress_percentage": 24.6
  }
}
```

### Get Petition Signatures

```javascript
// GET /api/petitions/:id/signatures?page=1&verified=true
const getPetitionSignatures = async (petitionId, filters = {}) => {
  const params = {
    page: filters.page || 1,
    limit: filters.limit || 20,
    verified: filters.verified || true  // Show only verified signatures
  }
  
  const response = await api.get(`/petitions/${petitionId}/signatures`, { params })
  return response.data
}

// Response
{
  "signatures": [
    {
      "_id": "69d5de3c9838ef3c0cc16b50",
      "name": "John Smith",
      "email": "john.smith@example.com",
      "message": "This is important!",
      "verified": true,
      "signed_at": "2024-03-16T09:15:00Z"
    }
  ],
  "total": 245,
  "verified_count": 245,
  "page": 1,
  "pages": 13
}
```

## ML Service Integration

### Get ML Predictions (Embedded in Grievance Creation)

When a grievance is created, the ML service automatically predicts:

```javascript
// Predictions are included in grievance response
{
  "mlPredictions": {
    "category": {
      "predicted": "Infrastructure",
      "confidence": 0.8912
    },
    "priority": {
      "predicted": "high",
      "confidence": 1.0
    },
    "sentiment": {
      "predicted": "negative",
      "confidence": 0.653
    },
    "department": {
      "predicted": "Public Works",
      "confidence": 0.273
    }
  }
}
```

### ML Service Health Check

```javascript
// GET /ml/health
const checkMLServiceHealth = async () => {
  const response = await api.get('/ml/health')
  return response.data
}

// Response
{
  "status": "healthy",
  "models_loaded": 4,
  "response_time_ms": 12
}
```

## Error Handling

### Common HTTP Status Codes

| Status | Meaning | Example |
|--------|---------|---------|
| 200 | Success | Grievance created successfully |
| 400 | Bad Request | Missing required field |
| 401 | Unauthorized | Invalid/expired token |
| 403 | Forbidden | User role insufficient |
| 404 | Not Found | Grievance ID doesn't exist |
| 409 | Conflict | Duplicate signature attempt |
| 500 | Server Error | Database connection failed |

### Error Response Format

```javascript
// All errors follow this structure
{
  "error": "Unauthorized",
  "message": "Invalid or expired token",
  "statusCode": 401
}
```

### Error Handling Example

```javascript
try {
  await api.post('/grievances', data)
} catch (error) {
  if (error.response?.status === 401) {
    // Token expired, redirect to login
    navigate('/login')
  } else if (error.response?.status === 400) {
    // Validation error
    setError(error.response.data.message)
  } else {
    // Server error
    setError('An unexpected error occurred')
  }
}
```

## Rate Limiting & Performance

- **Request Timeout**: 5 seconds per request (configurable)
- **Pagination**: Max 100 items per page
- **ML Service Timeout**: 5 seconds (returns null on timeout)
- **Database Batch Size**: 1000 records per operation

## Authentication Header

All requests (except login) must include:

```
Authorization: Bearer <JWT_TOKEN>
```

The token is automatically added by the api.js axios interceptor.

## Example Component Integration

### Login Page Example

```javascript
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/login', { email, password })
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      
      navigate('/grievances')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="flex-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="card w-full max-w-md">
        <h1 className="mb-6">Grievance & Petition System</h1>
        
        {error && <div className="alert-error">{error}</div>}
        
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button type="submit" className="btn-primary w-full">
          Sign In
        </button>
      </form>
    </div>
  )
}
```

## Testing Integration

### Manual API Testing with Postman/Insomnia

1. Create login request:
   - URL: `POST http://localhost:3000/api/auth/login`
   - Body: `{ "email": "citizen1@example.com", "password": "password123" }`

2. Copy token from response

3. Create grievance request:
   - URL: `POST http://localhost:3000/api/grievances`
   - Header: `Authorization: Bearer <copied_token>`
   - Body: `{ "title": "Test", "description": "Test grievance" }`

4. Test other endpoints similarly

### Curl Examples

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"citizen1@example.com","password":"password123"}'

# Create Grievance (replace TOKEN)
curl -X POST http://localhost:3000/api/grievances \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Broken light","description":"Street light is broken"}'

# List Grievances
curl -X GET "http://localhost:3000/api/grievances?status=Submitted" \
  -H "Authorization: Bearer TOKEN"
```

## Frontend State Management Pattern

```javascript
import { useEffect, useState } from 'react'
import api from '../api'

export function useGrievances() {
  const [grievances, setGrievances] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchGrievances = async (filters = {}) => {
    setLoading(true)
    try {
      const response = await api.get('/grievances', { params: filters })
      setGrievances(response.data.grievances)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { grievances, loading, error, fetchGrievances }
}
```

## Debugging API Calls

Enable logging in api.js:

```javascript
// api.js
api.interceptors.request.use(request => {
  console.log('Request:', request.method, request.url, request.data)
  return request
})

api.interceptors.response.use(response => {
  console.log('Response:', response.status, response.data)
  return response
})
```

Check browser Network tab in DevTools for:
- Request/response headers
- Token presence in Authorization header
- Response status codes
- Error messages

---

**Next Steps**: Use this guide to implement each page component and connect to the backend APIs!
