# Production Setup Guide

## 1. MongoDB Atlas Setup

### Step 1: Create Account
1. Go to https://www.mongodb.com/atlas
2. Sign up for free account
3. Create new project "Ghar-App"

### Step 2: Create Cluster
1. Click "Build a Database"
2. Choose "M0 Sandbox" (Free tier)
3. Select region closest to your users (Asia Pacific - Mumbai for India)
4. Name cluster: "ghar-cluster"

### Step 3: Configure Access
1. Database Access → Add New User
   - Username: `ghar-admin`
   - Password: Generate secure password
   - Role: Atlas Admin

2. Network Access → Add IP Address
   - Add `0.0.0.0/0` (Allow access from anywhere)
   - Or add specific IPs for security

### Step 4: Get Connection String
1. Connect → Connect your application
2. Copy connection string:
```
mongodb+srv://ghar-admin:<password>@ghar-cluster.xxxxx.mongodb.net/ghar-production
```

---

## 2. Cloudinary Setup

### Step 1: Create Account
1. Go to https://cloudinary.com
2. Sign up for free account
3. Verify email

### Step 2: Get Credentials
1. Dashboard → Account Details
2. Copy these values:
   - Cloud Name: `your-cloud-name`
   - API Key: `123456789012345`
   - API Secret: `your-api-secret`

### Step 3: Configure Upload Presets
1. Settings → Upload → Upload presets
2. Add preset: "ghar-images"
3. Signing Mode: Unsigned
4. Folder: "ghar-app"

---

## 3. Razorpay Production Keys

### Step 1: Create Business Account
1. Go to https://razorpay.com
2. Sign up with business details
3. Complete KYC verification (required for live keys)

### Step 2: Get Live Keys
1. Dashboard → Settings → API Keys
2. Generate Live Keys (after KYC approval)
3. Copy:
   - Key ID: `rzp_live_xxxxxxxxxx`
   - Key Secret: `your-live-secret`

### Step 3: Configure Webhooks
1. Settings → Webhooks
2. Add webhook URL: `https://your-api-domain.com/api/payments/webhook`
3. Events: payment.captured, payment.failed
4. Copy webhook secret

---

## 4. Heroku Backend Deployment

### Step 1: Install Heroku CLI
```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
# Or use npm
npm install -g heroku
```

### Step 2: Login and Create App
```bash
heroku login
cd backend
heroku create ghar-api-app
```

### Step 3: Set Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI="mongodb+srv://ghar-admin:password@ghar-cluster.xxxxx.mongodb.net/ghar-production"
heroku config:set JWT_SECRET="your-super-secure-jwt-secret-256-bits"
heroku config:set RAZORPAY_KEY_ID="rzp_live_xxxxxxxxxx"
heroku config:set RAZORPAY_KEY_SECRET="your-live-secret"
heroku config:set CLOUDINARY_CLOUD_NAME="your-cloud-name"
heroku config:set CLOUDINARY_API_KEY="123456789012345"
heroku config:set CLOUDINARY_API_SECRET="your-api-secret"
heroku config:set FRONTEND_URL="https://your-app-name.vercel.app"
```

### Step 4: Deploy
```bash
git init
git add .
git commit -m "Initial backend deployment"
git push heroku main
```

### Step 5: Seed Database
```bash
heroku run npm run seed
```

---

## 5. Vercel Frontend Deployment

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login and Deploy
```bash
cd frontend
vercel login
vercel --prod
```

### Step 3: Set Environment Variables
In Vercel Dashboard → Project → Settings → Environment Variables:

```
REACT_APP_API_URL = https://ghar-api-app.herokuapp.com/api
REACT_APP_RAZORPAY_KEY = rzp_live_xxxxxxxxxx
REACT_APP_GOOGLE_CLIENT_ID = your-production-google-client-id
REACT_APP_GOOGLE_MAPS_API_KEY = your-google-maps-key
```

### Step 4: Redeploy
```bash
vercel --prod
```

---

## 6. Domain Setup (Optional)

### Custom Domain for Backend (Heroku)
```bash
heroku domains:add api.gharapp.com
# Configure DNS CNAME: api.gharapp.com → ghar-api-app.herokuapp.com
```

### Custom Domain for Frontend (Vercel)
1. Vercel Dashboard → Domains
2. Add domain: gharapp.com
3. Configure DNS records as shown

---

## 7. SSL & Security

### Heroku SSL
- Automatic SSL for *.herokuapp.com domains
- For custom domains: Heroku SSL (paid) or Cloudflare (free)

### Environment Security
```bash
# Generate secure JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 8. Monitoring & Logging

### Heroku Logs
```bash
heroku logs --tail
heroku logs --source app
```

### Add-ons (Optional)
```bash
heroku addons:create papertrail:choklad  # Logging
heroku addons:create newrelic:wayne      # Monitoring
```

---

## 9. Final Testing

### Test API Endpoints
```bash
curl https://ghar-api-app.herokuapp.com/api/health
curl https://ghar-api-app.herokuapp.com/api/pgs
```

### Test Frontend
1. Visit https://your-app-name.vercel.app
2. Test user registration/login
3. Test PG search and booking
4. Test payment flow

---

## 10. Go Live Checklist

- [ ] MongoDB Atlas cluster running
- [ ] Cloudinary account configured
- [ ] Razorpay KYC completed and live keys obtained
- [ ] Backend deployed to Heroku
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set
- [ ] Database seeded with initial data
- [ ] SSL certificates active
- [ ] Payment flow tested
- [ ] Domain configured (optional)

## Support Contacts
- MongoDB: support@mongodb.com
- Cloudinary: support@cloudinary.com  
- Razorpay: support@razorpay.com
- Heroku: help.heroku.com
- Vercel: vercel.com/support