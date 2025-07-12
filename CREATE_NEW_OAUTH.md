# 🔧 Create Fresh OAuth 2.0 Client

## 🚨 Current Issue
Client ID `715647564219-ebiebv3t4dhnj7gdkn1v9n0arbt579v6.apps.googleusercontent.com` is not being found by Google.

## ✅ Solution: Create Brand New OAuth Client

### Step 1: Delete Current Client (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. **APIs & Services** → **Credentials**
3. **Find current OAuth client** → **Delete** (trash icon)

### Step 2: Create Fresh OAuth 2.0 Client
1. **Create Credentials** → **OAuth 2.0 Client IDs**
2. **Application type**: **Web application**
3. **Name**: `Ghar PG Booking Platform`
4. **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   http://localhost:3001
   https://liveinghar.in
   ```
5. **Authorized redirect URIs**:
   ```
   http://localhost:3000
   http://localhost:3001
   https://liveinghar.in
   ```
6. **Create**

### Step 3: Copy New Credentials
You'll get:
- **Client ID**: `123456789-newid.apps.googleusercontent.com`
- **Client Secret**: `GOCSPX-newsecret`

### Step 4: Update OAuth Consent Screen
1. **OAuth consent screen** → **Edit app**
2. **Test users** → **Add users**
3. **Add**: `agrawalakshit36@gmail.com`
4. **Save**

### Step 5: Share New Credentials
Send me:
- New Client ID
- New Client Secret

## 🎯 Why This Happens
- **Wrong Google Cloud project**
- **Client was deleted/disabled**
- **Project permissions issue**
- **Account mismatch**

## ⚡ Alternative: Use Different Google Account
1. **Sign out** of current Google account
2. **Create OAuth client** with different account
3. **Use fresh project and credentials**

**Create a completely new OAuth 2.0 client and share the new credentials! 🚀**