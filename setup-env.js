const crypto = require('crypto');
const fs = require('fs');

console.log('🚀 Ghar App Production Setup Helper\n');

// Generate secure JWT secret
const jwtSecret = crypto.randomBytes(64).toString('hex');
console.log('✅ Generated JWT Secret:', jwtSecret);

// Create production environment template
const backendEnv = `# Production Server Configuration
PORT=5001
NODE_ENV=production

# Production Database - UPDATE WITH YOUR MONGODB ATLAS CONNECTION
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ghar-production

# JWT Configuration
JWT_SECRET=${jwtSecret}
JWT_EXPIRE=7d

# Production Razorpay - UPDATE WITH YOUR LIVE KEYS
RAZORPAY_KEY_ID=rzp_live_YOUR_LIVE_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_LIVE_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET=YOUR_WEBHOOK_SECRET

# Production Cloudinary - UPDATE WITH YOUR CREDENTIALS
CLOUDINARY_CLOUD_NAME=your-production-cloud-name
CLOUDINARY_API_KEY=your-production-api-key
CLOUDINARY_API_SECRET=your-production-api-secret

# Production Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=noreply@gharapp.com
EMAIL_PASS=your-production-app-password

# Production Frontend URL - UPDATE AFTER VERCEL DEPLOYMENT
FRONTEND_URL=https://your-app-name.vercel.app

# Production Google OAuth - UPDATE WITH YOUR CREDENTIALS
GOOGLE_CLIENT_ID=your-production-google-client-id
GOOGLE_CLIENT_SECRET=your-production-google-client-secret
`;

const frontendEnv = `# Production API Configuration - UPDATE AFTER HEROKU DEPLOYMENT
REACT_APP_API_URL=https://your-heroku-app.herokuapp.com/api

# Production Razorpay Keys - UPDATE WITH YOUR LIVE KEY
REACT_APP_RAZORPAY_KEY=rzp_live_YOUR_LIVE_KEY_HERE

# Production Google Maps API - UPDATE WITH YOUR KEY
REACT_APP_GOOGLE_MAPS_API_KEY=YOUR_PRODUCTION_GOOGLE_MAPS_KEY

# Production Google OAuth - UPDATE WITH YOUR CLIENT ID
REACT_APP_GOOGLE_CLIENT_ID=YOUR_PRODUCTION_GOOGLE_CLIENT_ID

# App Configuration
REACT_APP_APP_NAME=Ghar
REACT_APP_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
`;

// Write environment files
fs.writeFileSync('./backend/.env.production.template', backendEnv);
fs.writeFileSync('./frontend/.env.production.template', frontendEnv);

console.log('\n📁 Created environment templates:');
console.log('   - backend/.env.production.template');
console.log('   - frontend/.env.production.template');

console.log('\n📋 Next Steps:');
console.log('1. Set up MongoDB Atlas database');
console.log('2. Configure Cloudinary account');
console.log('3. Get Razorpay production keys');
console.log('4. Update environment templates with real credentials');
console.log('5. Deploy backend to Heroku');
console.log('6. Deploy frontend to Vercel');

console.log('\n🔗 Quick Links:');
console.log('   MongoDB Atlas: https://www.mongodb.com/atlas');
console.log('   Cloudinary: https://cloudinary.com');
console.log('   Razorpay: https://razorpay.com');
console.log('   Heroku: https://heroku.com');
console.log('   Vercel: https://vercel.com');

console.log('\n✨ Setup complete! Follow the SETUP_GUIDE.md for detailed instructions.');