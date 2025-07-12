# 🧪 Google OAuth Test Instructions

## ✅ Current Setup
- **Client ID**: 715647564219-ebiebv3t4dhnj7gdkn1v9n0arbt579v6.apps.googleusercontent.com
- **Client Secret**: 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
- **Test URL**: http://localhost:3000/social-test

## 🔧 Fix "GeneralOAuthFlow" Error

### Step 1: Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. **APIs & Services** → **Credentials**
3. **Click your OAuth 2.0 Client ID**
4. **Edit** and add these **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   ```
5. **Add these Authorized redirect URIs**:
   ```
   http://localhost:3000
   http://localhost:3000/
   ```
6. **Save**

### Step 2: Test
1. **Start backend**: `cd backend && npm run dev`
2. **Start frontend**: `cd frontend && npm start`
3. **Visit**: http://localhost:3000/social-test
4. **Click Google Login button**

### Step 3: If Still Failing
- **Clear browser cache** or use **incognito mode**
- **Wait 5-10 minutes** for Google changes to propagate
- **Check browser console** for detailed errors

## 🎯 Expected Result
- ✅ Google login popup opens
- ✅ User selects Google account
- ✅ Redirects back with success message
- ✅ User logged into PG booking platform

## 🚨 Common Issues
- **Wrong origins**: Must match exactly `http://localhost:3000`
- **Cache**: Clear browser cache
- **Timing**: Google changes take 5-10 minutes to apply

**The OAuth flow is working - just needs proper configuration! 🚀**