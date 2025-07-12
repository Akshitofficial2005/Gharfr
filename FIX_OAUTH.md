# 🔧 Fix OAuth Error 401: invalid_client

## 🚨 The Problem
Google can't find your OAuth client. This happens when:
1. **Wrong Client ID** 
2. **Client was deleted/disabled**
3. **Wrong Google Cloud project**
4. **Cache issues**

## 🔍 Debug Steps

### Step 1: Verify Client ID
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. **Select correct project**
3. **APIs & Services** → **Credentials**
4. **Find OAuth 2.0 Client IDs**
5. **Copy the exact Client ID**

### Step 2: Test with Simple HTML
1. **Open**: `OAUTH_DEBUG.html` in browser
2. **If it works** → Client ID is correct
3. **If it fails** → Client ID is wrong

### Step 3: Create New OAuth Client
If client is missing:
1. **APIs & Services** → **Credentials**
2. **Create Credentials** → **OAuth 2.0 Client ID**
3. **Web application**
4. **Name**: PG Booking Web
5. **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   https://liveinghar.in
   ```
6. **Authorized redirect URIs**:
   ```
   http://localhost:3000
   https://liveinghar.in
   ```
7. **Create** → Copy new Client ID

### Step 4: Update Environment
Replace Client ID in:
- `frontend/.env.local`
- `backend/.env`

## 🎯 Quick Fix Commands

```bash
# Test the HTML file
start OAUTH_DEBUG.html

# If you get new Client ID, update:
# frontend/.env.local
REACT_APP_GOOGLE_CLIENT_ID=NEW_CLIENT_ID_HERE

# backend/.env  
GOOGLE_CLIENT_ID=NEW_CLIENT_ID_HERE
```

## 🚀 Alternative: Use Different Google Account
Sometimes the issue is account-specific:
1. **Create OAuth client** with different Google account
2. **Use that account's project**
3. **Test with new credentials**

**Most likely fix: Create a fresh OAuth 2.0 Client ID! 🔧**