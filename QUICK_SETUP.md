# 🚀 QUICK SETUP GUIDE - GET GHAR WORKING IN 30 MINUTES

## **STEP 1: BACKEND SETUP (10 minutes)**

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Edit .env file with your values:
# MONGODB_URI=mongodb://localhost:27017/ghar
# JWT_SECRET=your_secret_key_here
# PORT=5001

# Start MongoDB (if local)
# mongod

# Start backend server
npm run dev
```

## **STEP 2: FRONTEND SETUP (10 minutes)**

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Edit .env file:
# REACT_APP_API_URL=http://localhost:5001/api

# Start frontend
npm start
```

## **STEP 3: TEST THE APP (10 minutes)**

### **Test Authentication:**
1. Go to http://localhost:3000/working-login
2. Click "Admin Login" button (auto-fills credentials)
3. Click "Sign In" - should redirect to dashboard

### **Test API Connection:**
1. Open browser console
2. Check for any API errors
3. Verify token is stored in localStorage

### **Test Database:**
1. Check MongoDB connection in backend logs
2. Verify sample users are created
3. Test user registration

## **QUICK FIXES:**

### **If Backend Won't Start:**
```bash
# Check MongoDB is running
mongod --version

# Check port 5001 is free
netstat -an | findstr :5001

# Install missing dependencies
npm install bcryptjs jsonwebtoken
```

### **If Frontend Won't Connect:**
```bash
# Check API URL in .env
echo $REACT_APP_API_URL

# Test API health
curl http://localhost:5001/api/health

# Check CORS settings
```

### **If Database Connection Fails:**
```bash
# Start MongoDB locally
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

## **VERIFICATION CHECKLIST:**

- ✅ Backend starts on port 5001
- ✅ Frontend starts on port 3000  
- ✅ MongoDB connection successful
- ✅ Can login with test credentials
- ✅ API calls work in browser console
- ✅ No CORS errors
- ✅ JWT token stored after login

## **DEFAULT TEST ACCOUNTS:**

```
Admin: admin@gharapp.com / admin123
Owner: owner@gharapp.com / owner123
```

## **NEXT STEPS:**

Once basic setup works:
1. Add real MongoDB connection
2. Configure Razorpay keys
3. Set up Cloudinary for images
4. Deploy to production

**TOTAL SETUP TIME: 30 MINUTES**
**RESULT: WORKING LOGIN/REGISTER SYSTEM WITH DATABASE**