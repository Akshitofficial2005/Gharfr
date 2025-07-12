# 🔧 Create OAuth 2.0 Client ID (Not Regular OAuth)

## ❌ Current Issue
You have: **OAuth client ID** (for mobile/desktop)
You need: **OAuth 2.0 client ID** (for web applications)

## ✅ Solution Steps

### 1. Create OAuth 2.0 Client ID
1. [Google Cloud Console](https://console.cloud.google.com/)
2. **APIs & Services** → **Credentials**
3. **Create Credentials** → **OAuth 2.0 Client IDs**
4. **Application type**: **Web application**
5. **Authorized JavaScript origins**: `http://localhost:3000`
6. **Authorized redirect URIs**: `http://localhost:3000`
7. **Create**

### 2. Update Environment Files
Replace in `frontend/.env.local`:
```env
REACT_APP_GOOGLE_CLIENT_ID=NEW_OAUTH_2.0_CLIENT_ID
```

Replace in `backend/.env`:
```env
GOOGLE_CLIENT_ID=NEW_OAUTH_2.0_CLIENT_ID
GOOGLE_CLIENT_SECRET=NEW_OAUTH_2.0_CLIENT_SECRET
```

### 3. Test
Visit: `http://localhost:3000/social-test`

## 🎯 Key Difference
- **OAuth client ID**: For mobile apps, desktop apps
- **OAuth 2.0 client ID**: For web applications (what you need)

**Create the OAuth 2.0 version and share the new credentials! 🚀**