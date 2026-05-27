# Ghar Production Setup Guide

This guide provides instructions for setting up the Ghar PG Booking Platform for production deployment.

## Project Structure

The production-ready project consists of:

```
Ghar/
├── backend/           # Node.js Express backend
│   ├── config/        # Configuration files
│   ├── middleware/    # Express middleware
│   ├── models/        # MongoDB models
│   ├── routes/        # API routes
│   ├── services/      # Business logic services
│   ├── utils/         # Utility functions
│   └── server.js      # Main server file
├── frontend/          # React frontend
│   ├── public/        # Static assets
│   └── src/           # React source code
│       ├── components/# React components
│       ├── contexts/  # React contexts
│       ├── pages/     # Page components
│       ├── services/  # API services
│       ├── utils/     # Utility functions
│       └── App.tsx    # Main App component
```

## Backend Setup

1. **Environment Variables**:
   Create a `.env` file in the backend directory with:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ghar
   JWT_SECRET=your_secure_jwt_secret
   PORT=5001
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-domain.com
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_SECURE=false
   EMAIL_USER=noreply@yourdomain.com
   EMAIL_PASS=your_smtp_password
   EMAIL_FROM=noreply@yourdomain.com
   ```

2. **Install Dependencies**:
   ```
   cd backend
   npm install
   ```

3. **Start Server**:
   ```
   npm start
   ```

4. **Deploy to Render.com**:
   - Create a new Web Service
   - Connect your GitHub repository
   - Set the build command: `npm install`
   - Set the start command: `node server.js`
   - Add environment variables from step 1

## Frontend Setup

1. **Environment Variables**:
   Create a `.env.production` file in the frontend directory with:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   REACT_APP_RAZORPAY_KEY=
   ```

2. **Install Dependencies**:
   ```
   cd frontend
   npm install
   ```

3. **Build for Production**:
   ```
   npm run build
   ```

4. **Deploy to Vercel**:
   - Connect your GitHub repository to Vercel
   - Set the build command: `npm run build`
   - Set the output directory: `build`
   - Add environment variables from step 1

## Required Production Variables

Backend:
- `MONGODB_URI`
- `JWT_SECRET`
- `FRONTEND_URL`
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_FROM`
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` only if live payments are enabled

Additional production considerations:
- `RAZORPAY_WEBHOOK_SECRET` must be set when enabling Razorpay webhooks so the server can verify incoming events.
- By default demo data seeding is skipped in production. To enable seeding for testing, set `ENABLE_DEMO=true` in the backend environment (not recommended for public deployments).

Frontend:
- `REACT_APP_API_URL`
- `REACT_APP_RAZORPAY_KEY` only if live payments are enabled

## MongoDB Setup

1. **Create MongoDB Atlas Cluster**:
   - Sign up for MongoDB Atlas
   - Create a new cluster
   - Create a database user
   - Whitelist IP addresses (0.0.0.0/0 for all IPs)
   - Get connection string

2. **Initialize Database**:
   The backend will automatically create necessary collections and seed initial data on first startup.

## Security Considerations

1. **JWT Secret**: Use a strong, unique JWT secret in production
2. **CORS**: Configure CORS to only allow requests from your frontend domain
3. **Rate Limiting**: The backend includes rate limiting to prevent abuse
4. **Input Validation**: All API endpoints validate input data
5. **Error Handling**: Proper error handling is implemented throughout the application

## Monitoring and Maintenance

1. **Health Check Endpoint**: `/api/health` provides server status
2. **Logging**: Server logs important events and errors
3. **Graceful Shutdown**: The server handles graceful shutdown on SIGINT

## Scaling Considerations

1. **Connection Pooling**: MongoDB connection pooling is configured
2. **Caching**: Implement Redis caching for frequently accessed data
3. **Load Balancing**: Deploy multiple instances behind a load balancer
4. **CDN**: Use a CDN for static assets

## Backup and Recovery

1. **MongoDB Atlas Backups**: Enable automated backups in MongoDB Atlas
2. **Regular Exports**: Schedule regular database exports

## Troubleshooting

1. **MongoDB Connection Issues**:
   - Check MongoDB URI is correct
   - Verify network connectivity
   - Check MongoDB Atlas IP whitelist

2. **CORS Errors**:
   - Ensure frontend domain is allowed in CORS configuration
   - Check for proper headers in requests

3. **Authentication Issues**:
   - Verify JWT secret is consistent
   - Check token expiration settings