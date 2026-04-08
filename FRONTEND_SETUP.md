# Frontend Setup & Development Guide

## Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
Create `.env` in `frontend/` directory:
```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=GPMS
```

### 3. Start Development Server
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ProtectedRoute.jsx       # Route protection wrapper
│   │   └── TopBar.jsx               # Navigation bar
│   ├── pages/
│   │   ├── Login.jsx                # Authentication
│   │   ├── GrievanceForm.jsx        # File grievance
│   │   ├── GrievanceList.jsx        # View grievances
│   │   ├── Petitions.jsx            # Petitions
│   │   └── AdminDashboard.jsx       # Admin controls
│   ├── utils/
│   │   └── auth.js                  # Auth helpers
│   ├── api.js                       # Axios instance
│   ├── App.jsx                      # Main app
│   └── main.jsx                     # Entry point
├── .env                             # Configuration
├── vite.config.js                   # Vite config
├── tailwind.config.js               # Tailwind CSS
├── postcss.config.js                # PostCSS
├── package.json
└── index.html
```

## Key Features

### Authentication
- JWT token-based login
- Persistent session with localStorage
- Auto-redirect to login if not authenticated
- Token automatically added to all API requests

### Role-Based Access
- Admin: Full system control
- Officer: Grievance management
- User: File grievances and sign petitions

### Pages

#### Login Page (`pages/Login.jsx`)
- Email and password inputs
- Error handling
- Test credentials displayed
- Redirect to dashboard on success

#### Grievance Form (`pages/GrievanceForm.jsx`)
- Title and description inputs
- Location information
- File attachments (prepared)
- ML predictions display
- Auto-submitted to backend

#### Grievance List (`pages/GrievanceList.jsx`)
- Paginated list of grievances
- Filter by status, category, priority
- Search functionality
- Status badges
- Officer assignment tracking

#### Petitions Page (`pages/Petitions.jsx`)
- List active petitions
- Signature collection
- Progress bars
- Sign petition modal
- Create new petition (officers only)

#### Admin Dashboard (`pages/AdminDashboard.jsx`)
- System statistics
- Grievance distribution chart
- Department-wise breakdown
- Officer workload
- SLA tracking
- Assign grievances

### Components

#### ProtectedRoute (`components/ProtectedRoute.jsx`)
- Wraps routes requiring authentication
- Validates user role
- Redirects to login if not authenticated
- Shows 403 if insufficient permissions

#### TopBar (`components/TopBar.jsx`)
- Logo and title
- User profile dropdown
- Logout button
- Quick navigation links
- Role indicator

## API Integration

### Authentication Endpoints
```javascript
POST /auth/login
{
  email: "citizen1@example.com",
  password: "password123"
}
// Response: { token, user: { id, name, email, role } }
```

### Grievance Endpoints
```javascript
POST /grievances          // Create
GET /grievances           // List with filters
GET /grievances/:id       // Get details
PATCH /grievances/:id     // Update
DELETE /grievances/:id    // Delete
```

### Petition Endpoints
```javascript
POST /petitions           // Create
GET /petitions            // List
GET /petitions/:id        // Get details
POST /petitions/:id/sign  // Sign petition
GET /petitions/:id/signatures  // Get signatures
```

## Styling with Tailwind CSS

The project uses **Tailwind CSS** for styling:

### Installed Classes
- Layout utilities (flex, grid, container, etc.)
- Color system (blue, indigo, green, red, etc.)
- Typography (text-sm, font-bold, etc.)
- Spacing (px, py, mt, mb, etc.)
- Interactive states (hover:, focus:, disabled:)

### Examples in Components
```jsx
<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
  Submit Grievance
</button>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Cards */}
</div>
```

## Testing

### Manual Testing Checklist
- [ ] Login with citizen credentials
- [ ] File a new grievance
- [ ] View grievance list
- [ ] Apply filters
- [ ] View petition list
- [ ] Sign a petition
- [ ] Login as officer
- [ ] View admin dashboard
- [ ] Assign grievance
- [ ] Update grievance status

### Test Credentials
```
Citizen:
Email: citizen1@example.com
Password: password123

Officer:
Email: officer1@gpms.local
Password: password123

Admin:
Email: admin@gpms.local
Password: password123
```

## Build for Production

### Create Optimized Build
```bash
npm run build
```

Output goes to `dist/` directory

### Preview Production Build
```bash
npm run preview
```

### Deploy (Example: Vercel)
```bash
npm install -g vercel
vercel deploy
```

## Environment Variables

Available Vite environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:3000/api` | Backend API URL |
| `VITE_APP_NAME` | `GPMS` | Application name |
| `VITE_LOG_LEVEL` | `info` | Console log level |

## Troubleshooting

### API Connection Failed
```javascript
// Check in browser console for CORS errors
// Verify backend is running on port 3000
// Check VITE_API_URL in .env
```

### Login Not Working
- Verify backend server is running
- Check JWT_SECRET matches between frontend/backend
- Clear localStorage and try again
- Check browser console for token errors

### Styling Issues
```bash
# Rebuild Tailwind
npm run build

# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Vite Hot Module Replacement (HMR) Issues
```javascript
// If HMR not working, modify vite.config.js:
export default {
  server: {
    hmr: {
      host: 'localhost',
      port: 5173
    }
  }
}
```

## Performance Optimization

### Code Splitting
Routes are automatically lazy-loaded with React Router to optimize bundle size

### Image Optimization
```jsx
<img src="/image.png" alt="description" className="h-auto w-full" />
```

### Bundle Analysis
```bash
# Build with rollup plugin visualization
npm run build -- --analyze
```

## Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [Axios Guide](https://axios-http.com)
- [React Router](https://reactrouter.com)

## API Response Examples

### Login Response
```json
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

### Grievance Response (with ML)
```json
{
  "_id": "69d5dcfa9838ef3c0cc16b21",
  "title": "Broken street light",
  "description": "Street light out for 2 weeks",
  "status": "Submitted",
  "priority": "high",
  "category": "Infrastructure",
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
  "created_at": "2024-03-15T10:30:00Z"
}
```

## Development Tips

### Enable Source Maps for Debugging
```javascript
// vite.config.js
export default {
  server: {
    sourcemap: true
  }
}
```

### Use React DevTools
Install [React DevTools browser extension](https://react-devtools-tutorial.vercel.app/)

### Enable API Call Logging
```javascript
// In api.js
api.interceptors.response.use(
  response => {
    console.log('API Response:', response.config.url, response.data)
    return response
  },
  error => {
    console.error('API Error:', error.config.url, error.response?.data)
    return Promise.reject(error)
  }
)
```

## Deployment Checklist

Before deploying to production:
- [ ] Update VITE_API_URL to production backend
- [ ] Test all user flows
- [ ] Verify responsive design on mobile
- [ ] Run `npm run build` and test locally
- [ ] Check console for errors/warnings
- [ ] Enable HTTPS
- [ ] Set up proper CORS headers
- [ ] Configure error tracking (Sentry)
- [ ] Set up analytics
- [ ] Document any environment-specific settings

---

**Next Steps**: Start the frontend dev server with `npm run dev` and begin testing against the running backend!
