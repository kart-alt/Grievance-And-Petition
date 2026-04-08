# Quick Start Guide - Frontend Setup

This guide helps you quickly set up and run the React frontend for the GPMS (Grievance & Petition Management System).

## Prerequisites

- **Node.js 16+** and npm installed
- **Backend server** running on `http://localhost:3000`
- **ML Service** running on `http://127.0.0.1:8000`
- **MongoDB** running locally

## Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install:
- React 18.x
- React Router 6.x
- Axios (for API calls)
- Tailwind CSS
- Vite (build tool)
- And other dev dependencies

**Duration**: ~2-3 minutes depending on internet speed

## Step 3: Verify Environment Configuration

Check that `.env` file exists in frontend directory with:

```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=GPMS
```

If `.env` doesn't exist, create it with the above content.

## Step 4: Start Development Server

```bash
npm run dev
```

Output should show:
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## Step 5: Open in Browser

Visit: **http://localhost:5173**

You should see the login page.

## Step 6: Login with Test Credentials

Choose any of the test credentials:

**Citizen:**
- Email: `citizen1@example.com`
- Password: `password123`

**Officer:**
- Email: `officer1@gpms.local`
- Password: `password123`

**Admin:**
- Email: `admin@gpms.local`
- Password: `password123`

## Available Pages

After login, you can access:

- **Dashboard** (`/grievances`)
  - View your grievances
  - Filter by status, priority, category
  - Search grievances

- **Submit Grievance** (`/submit`)
  - File a new grievance
  - Get ML predictions before submitting
  - Attach location information

- **Petitions** (`/petitions`)
  - View active petitions
  - Sign petitions
  - Create new petitions (officers only)

- **Admin Dashboard** (`/admin`) - Admin only
  - View system statistics
  - Monitor grievance distribution
  - See unassigned grievances

## Common Tasks

### Add All Component Files at Once

Copy the component code from `FRONTEND_COMPONENTS.md` and create the files:

```bash
# Create page components
touch src/pages/Login.jsx
touch src/pages/GrievanceForm.jsx
touch src/pages/GrievanceList.jsx
touch src/pages/Petitions.jsx
touch src/pages/AdminDashboard.jsx

# Create components
touch src/components/TopBar.jsx
touch src/components/ProtectedRoute.jsx
```

Then paste the corresponding code into each file.

### Manually Create Component Files

If you prefer to create files manually:

1. Open Visual Studio Code or your editor
2. In the `frontend/src` directory, create:
   - `pages/Login.jsx`
   - `pages/GrievanceForm.jsx`
   - `pages/GrievanceList.jsx`
   - `pages/Petitions.jsx`
   - `pages/AdminDashboard.jsx`
   - `components/TopBar.jsx`
   - `components/ProtectedRoute.jsx`

3. Copy code from `FRONTEND_COMPONENTS.md` into each file

### Update App.jsx

Update `frontend/src/App.jsx` with the complete routing configuration from `FRONTEND_COMPONENTS.md` (Usage in App.jsx section).

## Testing the API Connection

After the frontend is running, test API connectivity:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Try this command:

```javascript
// Test if API is accessible
fetch('http://localhost:3000/api/ml/health')
  .then(r => r.json())
  .then(d => console.log('API OK:', d))
  .catch(e => console.error('API Error:', e))
```

Should see: `API OK: { status: 'healthy', ... }`

## Stopping the Frontend Server

Press `Ctrl+C` in the terminal where `npm run dev` is running.

## Building for Production

Create optimized production build:

```bash
npm run build
```

Output goes to `dist/` directory (ready to deploy).

Preview production build locally:

```bash
npm run preview
```

## Troubleshooting

### "Cannot find module 'tailwindcss'"

Run: `npm install`

### API Connection Failed

- Verify backend is running on port 3000
- Check in browser DevTools → Network tab
- Look for CORS errors
- Verify JWT token in localStorage

### Page Not Loading / Blank Screen

1. Check browser console for errors (F12)
2. Verify all component files exist
3. Verify imports in App.jsx are correct
4. Clear localStorage: 
   ```javascript
   localStorage.clear()
   ```
5. Refresh page (Ctrl+R or Cmd+R)

### Tailwind CSS Not Working

```bash
# Rebuild Tailwind
npm run build

# Or restart dev server
npm run dev
```

### Token Expired / Logout Loop

- The JWT token expires after 8 hours
- Clear localStorage and login again:
  ```javascript
  localStorage.clear()
  location.reload()
  ```

### Port 5173 Already in Use

If port 5173 is already in use, Vite will automatically try the next available port (5174, 5175, etc.). Check the terminal output for the actual port.

Or kill the process using port 5173:

**Windows:**
```bash
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -i :5173
kill -9 <PID>
```

## Development Tips

### Enable Source Maps for Debugging

Edit `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    sourcemap: true
  }
})
```

### Check API Calls

Open DevTools → Network tab to see:
- All API requests to `http://localhost:3000/api`
- Request/response headers
- JWT token in Authorization header
- Response status codes

### Console Logging

Add to `src/api.js` to see all API calls:

```javascript
api.interceptors.request.use(request => {
  console.log('🔵 REQUEST:', request.method, request.url)
  return request
})

api.interceptors.response.use(response => {
  console.log('🟢 RESPONSE:', response.status, response.data)
  return response
})
```

## File Structure

After setup, your frontend should look like:

```
frontend/
├── src/
│   ├── components/
│   │   ├── TopBar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── GrievanceForm.jsx
│   │   ├── GrievanceList.jsx
│   │   ├── Petitions.jsx
│   │   └── AdminDashboard.jsx
│   ├── utils/
│   │   └── auth.js
│   ├── api.js                    ← Already exists
│   ├── App.jsx                   ← Update with routing
│   ├── App.test.jsx
│   ├── main.jsx                  ← Updated with index.css
│   └── index.css                 ← Created (Tailwind directives)
├── .env                          ← Create this
├── tailwind.config.js            ← Created
├── postcss.config.js             ← Created
├── vite.config.js                ← Created
├── package.json                  ← Updated
├── package-lock.json
└── index.html
```

## Quick Commands Reference

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Format code
npm run format

# Lint code
npm run lint
```

## System Architecture

```
User Browser
    ↓
React Frontend (port 5173)
    ↓
Backend API (port 3000)
    ↓ (via Axios)
    ├→ MongoDB (grievances, users, petitions)
    └→ ML Service (port 8000) - for predictions
```

## Support Information

- **Backend API Docs**: See `INTEGRATION_GUIDE.md` for API endpoints
- **Component Details**: See `FRONTEND_COMPONENTS.md` for component code
- **Setup Info**: See `FRONTEND_SETUP.md` for detailed setup
- **API Examples**: See `API_DOCUMENTATION.md` for all endpoints

## Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Start frontend server (`npm run dev`)
3. ✅ Create all component files
4. ✅ Test login with credentials
5. ✅ Test creating grievances
6. ✅ Test signing petitions
7. ✅ Explore admin dashboard
8. Deploy to production

---

**Frontend is ready!** Start building with `npm run dev` 🚀
