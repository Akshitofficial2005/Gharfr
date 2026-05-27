# Deployment Instructions for Ghar App with React Error #31 Fix

## Overview
This guide provides instructions for deploying the Ghar application with the React Error #31 fix. The error was occurring because location objects were being rendered directly in JSX instead of being converted to strings first.

## Deployment Steps

### 1. Deploy Backend
1. Open a command prompt
2. Run `start-backend.bat` or execute:
   ```
   cd backend
   node server.js
   ```
3. Backend will start on http://localhost:5001

### 2. Deploy Frontend with Fix
1. Open a new command prompt
2. Run `rebuild-frontend.bat` or execute:
   ```
   cd frontend
   npm install
   npm run build
   npm start
   ```
3. Frontend will start on http://localhost:3000

## Verifying the Fix
After deployment, the React Error #31 should be resolved. The fix includes:

1. Safe location rendering utilities
2. Updated components to use safe rendering
3. Enhanced error boundary
4. Debug utilities for development

## Troubleshooting
If you still encounter the error:
1. Make sure you've rebuilt the frontend after applying the fixes
2. Clear browser cache (Ctrl+F5)
3. Check browser console for any remaining errors

## Production Deployment
For production deployment:
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the build folder to your hosting service
3. Deploy the backend to your server
4. Update environment variables as needed