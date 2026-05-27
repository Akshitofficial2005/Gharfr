# 401 Unauthorized Error Fix Guide

## Quick Solution

If you're experiencing 401 Unauthorized errors when creating PG listings, follow these steps:

1. **Logout** from your account
2. **Login again** to get a fresh authentication token
3. Try creating your PG listing again

## What's Happening?

The 401 error occurs because:

1. Your authentication token has expired (tokens last for 7 days)
2. Your token is malformed or corrupted
3. You might not have the correct role permissions (need 'owner' or 'admin' role)

## Detailed Solutions

### Solution 1: Use the Token Diagnostic Tool

1. Go to: https://gharfr.vercel.app/token-diagnostic.html
2. The tool will check your token status and provide specific guidance
3. Follow the recommended actions

### Solution 2: Run the Fix Script

1. Open your browser console (F12 or right-click → Inspect → Console)
2. Copy and paste this code:

```javascript
const script = document.createElement('script');
script.src = 'https://gharfr.vercel.app/FINAL-401-FIX.js';
document.head.appendChild(script);
```

3. Press Enter to run the script
4. Follow the on-screen instructions

### Solution 3: Manual Fix

If the above solutions don't work:

1. Open your browser console (F12)
2. Run these commands:

```javascript
localStorage.removeItem('token');
localStorage.removeItem('user');
```

3. Navigate to the login page: https://gharfr.vercel.app/login
4. Login with your credentials
5. Try creating your PG listing again

## Still Having Issues?

If you continue to experience problems:

1. Clear your browser cache completely
2. Try using incognito/private browsing mode
3. Ensure you have an owner account (regular user accounts cannot create PG listings)
4. Contact support with your account email for further assistance

## Technical Details

The 401 error occurs when the JWT token sent to the server is invalid or expired. The server logs show:

```
Token verification error: JsonWebTokenError: jwt malformed
```

This indicates that the token format is incorrect or the token has been corrupted in the browser's localStorage.

The fix implemented in this update:
- Validates token format before sending to the server
- Automatically refreshes expired tokens when possible
- Provides clear error messages when authentication fails
- Includes diagnostic tools to help troubleshoot issues