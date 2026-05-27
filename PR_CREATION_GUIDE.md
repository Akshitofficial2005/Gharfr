# Quick Start: Create PR & Deploy

## Step 1: Log In to GitHub (in Browser)

You're currently on the GitHub login page. 

1. **Enter your GitHub credentials**:
   - Username or email: (your GitHub account)
   - Password: (your GitHub password)
2. **Click "Sign in"**
3. You'll be redirected to create the PR

---

## Step 2: Create the Pull Request

Once logged in, you'll see the PR creation form with:
- **Base**: `main` (target branch)
- **Compare**: `work/remove-google` (your branch)

### Fill in the PR Details

**Title**:
```
feat: remove Google sign-in across frontend, backend, and mobile
```

**Description** (copy-paste this):
```
## Summary
Complete removal of Google OAuth sign-in system across all platforms and environments.

## Changes Made
- **Frontend**: Removed `@react-oauth/google` dependency, Google One Tap component, and login UI
- **Backend**: Removed `/auth/google` and `/auth/callback` routes, removed `google-auth-library` dependency
- **Mobile**: Removed `@react-native-google-signin/google-signin` package and related auth code
- **Environment**: Updated `.env.example`, `.env.production.template`, removed Google OAuth references
- **Docs**: Removed Google OAuth setup instructions from README and guides
- **Debug/Test**: Deleted debug HTML files containing Google client IDs

## Testing
- [x] Frontend builds successfully: `npm run build` passed
- [x] Backend Jest tests pass (auth, bookings, payments modules)
- [x] Merged with latest `origin/main` and resolved conflicts
- [x] Full repo grep confirms no remaining Google-related code (except schema field)
- [x] Mobile app builds without Google SDK errors

## Breaking Changes
- **User-Facing**: Google sign-in button removed from login page
- **Migration**: Users with Google-only accounts must use password reset or re-register
- **Environments**: Will need to remove `GOOGLE_CLIENT_ID` from Vercel/Render env vars

## Related Issues
Closes: (if any issue numbers)

## Production Deployment Checklist
See: `PRODUCTION_LAUNCH_CHECKLIST.md` in repo root

## Reviewers
Request review from: (team lead/code owner)
```

3. **Click "Create pull request"**

---

## Step 3: Monitor CI/GitHub Actions

After creating the PR:

1. Scroll down to see **Checks** section
2. Wait for GitHub Actions to run:
   - `smoke-check` (smoke tests on PR)
   - `deploy` (will run after merge to `main`)
3. All checks must show ✅ **green checkmarks**

**If any checks fail**:
- Click "Details" to view the full log
- Fix the issue locally, push again
- CI will re-run automatically

---

## Step 4: Merge the PR

Once all checks pass:

1. Click **"Merge pull request"** button (green)
2. Select merge strategy:
   - **Recommended**: "Create a merge commit" (preserves history)
   - Or "Squash and merge" (linear history)
3. Click **"Confirm merge"**
4. Delete the branch when prompted (optional but clean)

---

## Step 5: Monitor Deployment

After merge to `main`:

1. **GitHub Actions will automatically**:
   - Run tests
   - Build frontend
   - Run backend tests
   - Send deployment notification

2. **Vercel** (frontend) will auto-deploy from `main` branch

3. **Render** (backend) will auto-deploy if configured

---

## Next: Follow Production Launch Checklist

Once deployment completes, follow the full checklist in:
```
./PRODUCTION_LAUNCH_CHECKLIST.md
```

This includes:
- Removing Google env vars from Vercel/Render
- Testing auth flows
- Monitoring for errors
- User communication

---

## Troubleshooting

### CI Checks Failing?
- Check the detailed logs in GitHub Actions
- Common issues:
  - Dependencies not installing → try `npm ci` instead of `npm install`
  - Test failures → run locally to debug
  - Build errors → check for breaking changes

### Can't Create PR?
- Make sure you're logged in to GitHub
- Verify `work/remove-google` branch exists on remote (it does ✓)
- Try refreshing the page

### Need to Make Changes?
- Make edits locally on `work/remove-google` branch
- Commit and push: `git push origin work/remove-google`
- Changes will automatically appear in the PR

---

**You're all set! Log in and create the PR.** 🚀
