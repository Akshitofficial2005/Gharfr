# Production Launch Checklist — Google Sign-In Removal

**Status**: Ready for production deployment  
**Branch**: `work/remove-google` → `main`  
**Date Created**: May 27, 2026  

---

## Phase 1: Code Review & CI ✓ In Progress

### Step 1.1: Create & Review Pull Request
- [ ] **Navigate to PR creation**: https://github.com/Akshitofficial2005/Gharfr/pull/new/work/remove-google
- [ ] **PR Title**: `feat: remove Google sign-in across frontend, backend, and mobile`
- [ ] **PR Description** (suggested):
  ```
  ## Summary
  Complete removal of Google OAuth sign-in system across all platforms.
  
  ## Changes
  - **Frontend**: Removed `@react-oauth/google` dependency, Google One Tap component, and login UI
  - **Backend**: Removed `/auth/google` routes, `google-auth-library` dependency
  - **Mobile**: Removed `@react-native-google-signin/google-signin` and related auth code
  - **Env/Docs**: Updated templates, removed Google OAuth references, cleaned up debug artifacts
  
  ## Testing
  - [x] Frontend builds successfully: `npm run build` ✓
  - [x] Backend Jest tests pass (auth, bookings, payments)
  - [x] Merged with latest `origin/main` and resolved conflicts
  
  ## Breaking Changes
  - Google sign-in button removed from login page
  - Users must use email/password or register new account
  - No migration path for existing Google-only accounts (communicate in release notes)
  
  ## Closes
  Removes technical debt and simplifies auth system
  ```
- [ ] **Request review** from at least one team member
- [ ] **Address code review feedback** (if any)

### Step 1.2: Verify CI/GitHub Actions
- [ ] **Check GitHub Actions status**: https://github.com/Akshitofficial2005/Gharfr/actions
  - Expected to run: linting, unit tests, build verification
  - All checks must pass before merging
- [ ] **View workflow logs** if any failures occur:
  - Check frontend build logs
  - Check backend test logs
  - Check mobile app build logs (if configured)
- [ ] **Approve & merge PR** once all checks pass

---

## Phase 2: Production Environment Cleanup

### Step 2.1: Remove Google OAuth Environment Variables

#### Vercel (Frontend Hosting)
1. Go to: https://vercel.com/dashboard/projects
2. Select project: `gharfr` (or your frontend project)
3. Settings → Environment Variables
4. **Remove/Delete**:
   - `REACT_APP_GOOGLE_CLIENT_ID`
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
   - Any other Google-related keys
5. Redeploy frontend (Vercel will auto-trigger from `main` branch)

#### Render Backend
1. Go to: https://dashboard.render.com/
2. Select service: Backend API
3. Environment → Environment Variables
4. **Remove/Delete**:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - Any other Google OAuth secrets
5. **Redeploy**:
   - Click "Manual Deploy" → "Deploy latest commit"
   - Or push a commit to trigger auto-deploy

#### Local Environment Files
- [ ] `.env` (remove `GOOGLE_CLIENT_ID`)
- [ ] `.env.production` (remove Google variables)
- [ ] Verify `.env.example` and `.env.production.template` have been updated

#### Other Services (if applicable)
- [ ] Firebase Console (if using): Remove Google OAuth credentials
- [ ] Auth0 (if applicable): Disable Google provider
- [ ] Email service (SendGrid/Resend): No changes needed

---

## Phase 3: Manual Testing & Validation

### Step 3.1: Authentication Flows
- [ ] **User Registration**
  - Navigate to `/register`
  - Fill email, password, confirm password
  - Submit and verify account is created
  - Check database for new user entry

- [ ] **User Login**
  - Navigate to `/login`
  - Verify Google button is **NOT present**
  - Enter email and password
  - Submit and verify successful login
  - Check JWT token in localStorage

- [ ] **Password Reset** (if implemented)
  - Request password reset link
  - Verify email is sent
  - Click link and set new password
  - Log in with new password

- [ ] **User Profile**
  - After login, navigate to `/profile` or user dashboard
  - Verify user info is displayed correctly
  - Check that Google-related fields are absent

### Step 3.2: Backend API Verification
- [ ] **Test `/auth/login`** endpoint
  ```bash
  curl -X POST http://localhost:5000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com","password":"password123"}'
  ```
  - Should return JWT token
  - Should NOT mention Google

- [ ] **Test `/auth/register`** endpoint
  ```bash
  curl -X POST http://localhost:5000/auth/register \
    -H "Content-Type: application/json" \
    -d '{"email":"newuser@example.com","password":"password123"}'
  ```
  - Should create new user
  - Should return success response

- [ ] **Verify Google routes are gone**
  ```bash
  curl -X POST http://localhost:5000/auth/google
  ```
  - Should return **404 Not Found** (not 500 error)

- [ ] **Check middleware**
  - Verify `authMiddleware` is applied to protected routes
  - Test protected endpoint without token → should return 401
  - Test protected endpoint with valid token → should succeed

### Step 3.3: Mobile App (if deployed)
- [ ] **Build mobile app**
  ```bash
  cd mobile-app && npx expo build:android  # or build:ios
  ```
  - Should build without Google-related errors

- [ ] **Test in Expo Go or compiled APK/IPA**
  - Login screen should NOT show Google button
  - Email/password login should work
  - Network calls to backend should succeed

### Step 3.4: Database Integrity Check
- [ ] **MongoDB**: Verify no migration issues
  ```bash
  # If you want to eventually remove `googleId` field:
  # db.users.updateMany({}, {$unset: {googleId: ""}})
  ```
  - Current: Field exists but unused (safe)
  - Optional: Remove in next migration

---

## Phase 4: Deployment & Monitoring

### Step 4.1: Deploy to Production
- [ ] **Vercel Frontend**:
  - Verify deployment from `main` branch completed
  - Test production URL: `https://gharfr.vercel.app` (or your domain)
  - Check that Google sign-in button is absent

- [ ] **Render Backend**:
  - Verify API is responding: `https://your-api.onrender.com/health` (or status endpoint)
  - Test `/auth/login` on production backend

- [ ] **Mobile App** (if applicable):
  - Publish updated build to App Store / Google Play
  - Ensure users update app

### Step 4.2: Monitoring & Logging
- [ ] **Setup alerts** for:
  - Authentication failures (spike in 401s)
  - API errors in `/auth` endpoints
  - Backend crashes or downtime

- [ ] **Monitor logs** for 24 hours post-deployment:
  - Check Render logs for errors
  - Check Vercel deployment logs
  - Check browser console in production for JS errors

- [ ] **Error tracking** (if using Sentry/Rollbar):
  - Create new release: `2.0.0-google-removal` or similar
  - Monitor for new errors vs. baseline

---

## Phase 5: Communication & Documentation

### Step 5.1: User-Facing Updates
- [ ] **Update login page message** (optional):
  - "Google sign-in has been discontinued. Please use email/password login."
  - Or silently remove button (current implementation)

- [ ] **Update README.md**:
  - Remove Google OAuth setup instructions
  - Keep email/password authentication docs

- [ ] **Release notes** (if publishing release):
  ```markdown
  ## v2.0.0 - Authentication Simplified
  
  ### Breaking Changes
  - Google sign-in has been removed from all platforms
  - Users must log in with email/password
  - Existing Google-only accounts will need to use password reset or re-register
  
  ### Migration Guide
  - If you only have a Google account, use "Forgot Password" to set a password
  - Or create a new account with your email
  
  ### What's Fixed
  - Simplified authentication stack
  - Removed dependency on Google API
  - Improved security posture
  ```

### Step 5.2: Internal Documentation
- [ ] **Update developer docs**:
  - Remove Google OAuth setup from README
  - Update `.env.example` to remove `GOOGLE_CLIENT_ID`
  - Update deployment guides

- [ ] **Archive old documentation**:
  - Keep Google OAuth docs in a `/docs/archived` folder for reference

---

## Phase 6: Post-Deployment (First 48 Hours)

### Step 6.1: Immediate Checks
- [ ] Monitor error rates and user complaints
- [ ] Verify no unexpected 404s or 500s in auth endpoints
- [ ] Check user signup/login success rates

### Step 6.2: User Communication
- [ ] Notify users (email/in-app) if Google sign-in was their primary method
- [ ] Provide password reset instructions
- [ ] Monitor support channels for issues

### Step 6.3: Rollback Plan (if critical issues)
- [ ] Keep git tag of `main@pre-google-removal` for quick rollback
- [ ] Revert Vercel/Render deployments if needed
- [ ] Communicate status to users

---

## Validation Checklist Summary

| Item | Status | Notes |
|------|--------|-------|
| PR created & reviewed | [ ] | https://github.com/Akshitofficial2005/Gharfr/pull/new/work/remove-google |
| CI/GitHub Actions pass | [ ] | All checks must be green |
| Frontend builds on production | [ ] | Vercel deployment successful |
| Backend API deployed | [ ] | Render redeployed with latest code |
| Google env vars removed | [ ] | Vercel, Render, local env files |
| Authentication flows tested | [ ] | Login, register, password reset |
| Backend endpoints verified | [ ] | `/auth/login`, `/auth/register` working |
| Google routes return 404 | [ ] | Old routes properly removed |
| Mobile app tested (if applicable) | [ ] | No Google SDK errors |
| Production URLs tested | [ ] | Frontend and backend responding |
| Monitoring alerts configured | [ ] | Error tracking active |
| Release notes published | [ ] | Users informed of changes |

---

## Contacts & Escalation

- **GitHub Issues**: https://github.com/Akshitofficial2005/Gharfr/issues
- **Vercel Support**: https://vercel.com/support
- **Render Support**: https://render.com/support
- **MongoDB Atlas**: https://www.mongodb.com/support

---

**Next Action**: Log in to GitHub and create the PR using the link above. All code changes are already on `work/remove-google` branch.
