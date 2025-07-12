# 🔧 Fix Google OAuth Verification Error

## 🚨 The Problem
**Error 400: invalid_request** - App doesn't comply with Google's OAuth 2.0 policy

This happens because Google requires app verification for production use.

## ✅ Quick Fix: Add Test Users

### Step 1: Add Test Users (Immediate Fix)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. **APIs & Services** → **OAuth consent screen**
3. **Test users** section → **Add users**
4. **Add your email**: `agrawalakshit36@gmail.com`
5. **Save**

### Step 2: Configure OAuth Consent Screen
1. **OAuth consent screen** → **Edit app**
2. **User Type**: **External** (if not already set)
3. **App information**:
   - **App name**: `Ghar PG Booking`
   - **User support email**: `agrawalakshit36@gmail.com`
   - **Developer contact**: `agrawalakshit36@gmail.com`
4. **App domain** (optional):
   - **Application home page**: `https://liveinghar.in`
5. **Save and continue**

### Step 3: Scopes (Keep Default)
- **Save and continue** (no changes needed)

### Step 4: Test Users
- **Add users**: `agrawalakshit36@gmail.com`
- **Save and continue**

### Step 5: Summary
- **Back to testing** (don't publish yet)

## 🧪 Test Now
After adding test users:
1. **Wait 5 minutes** for changes to apply
2. **Test**: `http://localhost:3000/social-test`
3. **Should work** for added test users

## 🚀 For Production Later
To remove the test user limitation:
1. **Publish app** (requires Google verification)
2. **Submit for verification** (takes 1-7 days)
3. **Add privacy policy** and **terms of service**

## ⚡ Immediate Solution
**Add `agrawalakshit36@gmail.com` as test user - this will fix the error instantly!**