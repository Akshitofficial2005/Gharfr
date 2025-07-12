# 🔑 API Keys Setup Guide

## ✅ Dependencies Installed Successfully!

**Frontend**: @react-google-maps/api, @react-oauth/google, @types/google.maps
**Backend**: google-auth-library, web-push, ws, @types/web-push, @types/ws

## 🗺️ 1. Google Maps API (FREE $200/month)

### Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "New Project" → Enter project name → Create
3. Select your project from dropdown

### Step 2: Enable APIs
1. Go to "APIs & Services" → "Library"
2. Search and enable these APIs:
   - **Maps JavaScript API**
   - **Geocoding API** 
   - **Places API**

### Step 3: Create API Key
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "API Key"
3. Copy your API key: `AIzaSyC...`

### Step 4: Secure API Key
1. Click "Restrict Key"
2. **Application restrictions**: HTTP referrers
3. Add: `http://localhost:3000/*`, `https://yourdomain.com/*`
4. **API restrictions**: Select the 3 APIs above
5. Save

### Add to Environment:
```env
# Frontend .env.local
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyC...your-key-here
```

---

## 🔐 2. Google OAuth Credentials

### Step 1: Configure OAuth Consent
1. In Google Cloud Console → "APIs & Services" → "OAuth consent screen"
2. Choose "External" → Create
3. Fill required fields:
   - App name: "PG Booking Platform"
   - User support email: your-email@gmail.com
   - Developer contact: your-email@gmail.com
4. Save and Continue through all steps

### Step 2: Create OAuth Credentials
1. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
2. Application type: "Web application"
3. Name: "PG Booking Web Client"
4. **Authorized JavaScript origins**:
   - `http://localhost:3000`
   - `https://yourdomain.com`
5. **Authorized redirect URIs**:
   - `http://localhost:3000`
   - `https://yourdomain.com`
6. Create

### Copy Credentials:
```env
# Frontend .env.local
REACT_APP_GOOGLE_CLIENT_ID=123456789-abc...googleusercontent.com

# Backend .env
GOOGLE_CLIENT_ID=123456789-abc...googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc...xyz
```

---

## 📘 3. Facebook App ID

### Step 1: Create Facebook App
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Click "My Apps" → "Create App"
3. Choose "Consumer" → Continue
4. App name: "PG Booking Platform" → Create

### Step 2: Add Facebook Login
1. In app dashboard → "Add Product" → "Facebook Login" → Set Up
2. Choose "Web" platform
3. Site URL: `http://localhost:3000`

### Step 3: Configure Settings
1. Go to "Facebook Login" → "Settings"
2. **Valid OAuth Redirect URIs**:
   - `http://localhost:3000`
   - `https://yourdomain.com`
3. Save Changes

### Step 4: Get App ID
1. Go to "Settings" → "Basic"
2. Copy App ID and App Secret

### Add to Environment:
```env
# Frontend .env.local
REACT_APP_FACEBOOK_APP_ID=1234567890123456

# Backend .env
FACEBOOK_APP_ID=1234567890123456
FACEBOOK_APP_SECRET=abc123...xyz789
```

---

## 🔔 4. VAPID Keys (Generated!)

### Your VAPID Keys:
```env
# Backend .env
VAPID_PUBLIC_KEY=BKe70A7cw6iiF_3Yvv5y1wt_y-m1Dso8-JI4qOE8O8oigoqFZvo-MYDUkGgTqYC7ii2BsKwYRtfOvqUpsD1-PR0
VAPID_PRIVATE_KEY=cT2qW0RDYowfmLVP78qH7H495gUJ3ccwsozL70nM4Y4
VAPID_EMAIL=your-email@example.com

# Frontend .env.local
REACT_APP_VAPID_PUBLIC_KEY=BKe70A7cw6iiF_3Yvv5y1wt_y-m1Dso8-JI4qOE8O8oigoqFZvo-MYDUkGgTqYC7ii2BsKwYRtfOvqUpsD1-PR0
```

---

## 📝 Complete Environment Files

### Frontend (.env.local)
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Stripe Configuration
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key

# Google Maps API
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyC...your-key-here

# Google OAuth
REACT_APP_GOOGLE_CLIENT_ID=123456789-abc...googleusercontent.com

# Facebook OAuth
REACT_APP_FACEBOOK_APP_ID=1234567890123456

# Push Notifications
REACT_APP_VAPID_PUBLIC_KEY=BKe70A7cw6iiF_3Yvv5y1wt_y-m1Dso8-JI4qOE8O8oigoqFZvo-MYDUkGgTqYC7ii2BsKwYRtfOvqUpsD1-PR0
```

### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/pg-booking

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Stripe
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=123456789-abc...googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc...xyz

# Facebook OAuth
FACEBOOK_APP_ID=1234567890123456
FACEBOOK_APP_SECRET=abc123...xyz789

# Push Notifications (VAPID Keys)
VAPID_PUBLIC_KEY=BKe70A7cw6iiF_3Yvv5y1wt_y-m1Dso8-JI4qOE8O8oigoqFZvo-MYDUkGgTqYC7ii2BsKwYRtfOvqUpsD1-PR0
VAPID_PRIVATE_KEY=cT2qW0RDYowfmLVP78qH7H495gUJ3ccwsozL70nM4Y4
VAPID_EMAIL=your-email@example.com
```

---

## 🚀 Quick Start After Setup

1. **Copy environment files**:
```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

2. **Add your API keys** to the environment files above

3. **Start the application**:
```bash
npm run dev
```

## 💰 Cost Summary

- **Google Maps**: FREE ($200/month credit)
- **Google OAuth**: FREE
- **Facebook Login**: FREE  
- **Push Notifications**: FREE
- **Total Cost**: $0 for most applications!

## 🔒 Security Notes

- **Never commit** .env files to git
- **Restrict API keys** by domain/IP
- **Use HTTPS** in production
- **Rotate keys** regularly

---

**All APIs are now ready to use! 🎉**