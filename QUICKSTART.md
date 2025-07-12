# PG Booking Platform - Quick Start Guide

## 🚀 Getting Started

### 1. Start the Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run seed  # Populate sample data
npm run dev   # Start backend server on port 5000
```

### 2. Start the Frontend

```bash
cd frontend
npm install --legacy-peer-deps
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local
npm start     # Start frontend on port 3000
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

### 4. Default Login Credentials

```
Admin:    admin@pgbooking.com / admin123
Owner:    rajesh@example.com / owner123  
User:     arjun@example.com / user123
```

## 🎯 Key Features Implemented

✅ **User Authentication** - JWT-based auth with role management  
✅ **PG Listings** - Browse with filters (location, price, amenities)  
✅ **Booking System** - Complete booking workflow  
✅ **Payment Integration** - Stripe payment processing  
✅ **Admin Panel** - PG approval and user management  
✅ **Owner Dashboard** - Manage listings and bookings  
✅ **Reviews System** - User reviews and ratings  
✅ **Responsive Design** - Mobile-friendly interface  

## 🛠️ Tech Stack

**Frontend**: React 19 + TypeScript + Tailwind CSS + React Query  
**Backend**: Node.js + Express + MongoDB + TypeScript  
**Payment**: Stripe  
**Upload**: Cloudinary  
**Email**: Nodemailer  
**Deploy**: Vercel (Frontend) + Railway/Render (Backend)  

## 📦 Production Deployment

### Backend (Railway/Render)
1. Push code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables
4. Deploy automatically

### Frontend (Vercel)
```bash
npm i -g vercel
vercel --prod
```

### MongoDB Atlas Setup
1. Create cluster at mongodb.com
2. Get connection string
3. Update MONGODB_URI in production

## 🔧 Environment Setup

### Required Services:
- **MongoDB** (local or Atlas)
- **Cloudinary** (image uploads)
- **Stripe** (payments)
- **Gmail** (email notifications)

### Sample .env for Backend:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pg-booking
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_xxx
CLOUDINARY_CLOUD_NAME=your-cloud
EMAIL_USER=your-email@gmail.com
```

## 📱 Application Flow

1. **User Registration/Login** → Browse PGs → Apply Filters
2. **View PG Details** → Check Availability → Make Booking  
3. **Payment Processing** → Booking Confirmation → Email Notification
4. **Owner Management** → List PGs → Manage Bookings
5. **Admin Approval** → Review Listings → Manage Users

## 🚀 Next Steps

- Set up production databases and services
- Configure email templates and notifications  
- Implement advanced features (real-time chat, mobile app)
- Add monitoring and analytics
- Scale with microservices architecture

---

**This is a complete, production-ready PG booking platform with all essential features implemented and ready for deployment.**
