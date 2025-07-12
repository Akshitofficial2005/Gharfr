# Email Configuration Guide for Ghar App

## Overview
The Ghar app includes a complete forgot password system with email sending capability. The system supports multiple email providers and configurations.

## Current Status
✅ **Forgot Password Backend**: Fully implemented with JWT tokens
✅ **Frontend Integration**: Fixed API calls to use correct backend port
✅ **Email Service**: Integrated with nodemailer for production use
✅ **Development Mode**: Works without email server (logs to console)

## Email Configuration Options

### Option 1: Gmail with App Passwords (Recommended for Development)
```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-digit-app-password
```

**Setup Steps:**
1. Enable 2-Factor Authentication on your Gmail account
2. Go to Google Account Settings > Security > App Passwords
3. Generate a new app password for "Mail"
4. Use the 16-digit password in the `.env` file

### Option 2: Custom SMTP Server (Production)
```env
EMAIL_HOST=smtp.your-provider.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@your-domain.com
EMAIL_PASS=your-password
EMAIL_FROM=noreply@gharapp.com
```

**Popular SMTP Providers:**
- **SendGrid**: smtp.sendgrid.net (Port: 587)
- **Mailgun**: smtp.mailgun.org (Port: 587)
- **AWS SES**: email-smtp.region.amazonaws.com (Port: 587)
- **Outlook**: smtp-mail.outlook.com (Port: 587)

### Option 3: Development Mode (No Email Server)
If no email configuration is provided, the system will:
- Log reset links to the console
- Return success responses
- Include reset tokens in development responses

## Email Template Features
The password reset email includes:
- Professional HTML design
- Branded styling with Ghar app colors
- Secure reset button link
- 1-hour expiration notice
- Fallback text link
- Security disclaimer

## API Endpoints

### Forgot Password
```
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "user@example.com"
}
```

**Response (Success):**
```json
{
  "message": "Password reset email sent successfully",
  "resetToken": "jwt-token-here" // Only in development
}
```

### Reset Password
```
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "jwt-reset-token",
  "newPassword": "newSecurePassword"
}
```

## Frontend Integration
The forgot password form (`/forgot-password`) now correctly:
- Uses the configured API base URL (port 5001)
- Handles success and error responses
- Shows user-friendly messages
- Redirects appropriately after success

## Security Features
- **JWT Tokens**: Secure, signed tokens with 1-hour expiration
- **Purpose Validation**: Tokens are marked for password reset only
- **User Validation**: Ensures user exists before sending email
- **Token Verification**: Validates token authenticity and expiration

## Testing
To test the system:

1. **With Email Server**: Configure Gmail/SMTP and emails will be sent
2. **Without Email Server**: Check console logs for reset links
3. **Frontend**: Visit `/forgot-password` and enter a valid email

## Production Deployment Checklist
- [ ] Configure production email provider (SendGrid/Mailgun/SES)
- [ ] Set `EMAIL_FROM` to your domain email
- [ ] Update `FRONTEND_URL` to production URL
- [ ] Test email delivery with real email addresses
- [ ] Monitor email sending logs and errors

## Error Handling
The system handles:
- Invalid email addresses
- Non-existent users
- Email sending failures
- Token expiration
- Network errors

All errors are logged server-side and return appropriate HTTP status codes to the frontend.
