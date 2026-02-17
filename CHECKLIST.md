# ✅ Setup Checklist

Use this checklist to ensure everything is properly configured.

## Local Development Setup

### ☐ Supabase Configuration
- [ ] Created Supabase project at supabase.com
- [ ] Project finished initializing (check dashboard)
- [ ] Noted project URL from Settings → API
- [ ] Noted anon/public key from Settings → API

### ☐ Google OAuth Setup
- [ ] Created Google Cloud Console project
- [ ] Enabled Google+ API (or relevant APIs)
- [ ] Created OAuth 2.0 Client ID (Web application)
- [ ] Added authorized redirect URI: `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
- [ ] Copied Client ID to Supabase (Authentication → Providers → Google)
- [ ] Copied Client Secret to Supabase
- [ ] Enabled Google provider in Supabase

### ☐ Database Setup
- [ ] Opened SQL Editor in Supabase
- [ ] Ran complete SQL from `supabase-schema.sql`
- [ ] Verified `bookmarks` table exists (Table Editor)
- [ ] Verified RLS is enabled on bookmarks table
- [ ] Checked that policies exist (3 policies: select, insert, delete)
- [ ] Verified Realtime is enabled (should see in Realtime section)

### ☐ Project Setup
- [ ] Installed Node.js 18+ on your machine
- [ ] Cloned/downloaded project files
- [ ] Ran `npm install` successfully
- [ ] Created `.env.local` file (copied from `.env.example`)
- [ ] Added `NEXT_PUBLIC_SUPABASE_URL` to `.env.local`
- [ ] Added `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`
- [ ] Ran `npm run dev` successfully
- [ ] App opens at http://localhost:3000

### ☐ Testing
- [ ] "Sign in with Google" button appears on home page
- [ ] Clicking button redirects to Google login
- [ ] After login, redirects back to app
- [ ] User name/email appears in header
- [ ] Can add a bookmark (URL + title)
- [ ] Bookmark appears in list immediately
- [ ] Can delete a bookmark
- [ ] Bookmark disappears immediately
- [ ] Opened app in second tab
- [ ] Added bookmark in tab 1
- [ ] Bookmark appeared in tab 2 automatically (real-time!)
- [ ] Deleted bookmark in tab 2
- [ ] Bookmark disappeared from tab 1 (real-time!)

## Vercel Deployment Checklist

### ☐ GitHub Setup
- [ ] Created GitHub repository
- [ ] Pushed code to GitHub (`git push -u origin main`)
- [ ] Repository is visible on GitHub

### ☐ Vercel Configuration
- [ ] Signed up/logged in to vercel.com
- [ ] Clicked "Add New Project"
- [ ] Imported GitHub repository
- [ ] Framework preset set to "Next.js" (auto-detected)
- [ ] Added environment variable: `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Added environment variable: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Clicked "Deploy"
- [ ] Deployment succeeded
- [ ] Visited deployed URL

### ☐ Production OAuth Setup
- [ ] Copied Vercel deployment URL
- [ ] Added to Supabase: Authentication → URL Configuration → Site URL
- [ ] Added to Supabase: Redirect URLs → `https://your-app.vercel.app/**`
- [ ] In Google Cloud Console, added authorized redirect URI:
  - [ ] `https://your-app.vercel.app/auth/callback`
- [ ] Saved changes in Google Cloud Console

### ☐ Production Testing
- [ ] Visited Vercel deployment URL
- [ ] "Sign in with Google" works
- [ ] Can add bookmarks
- [ ] Can delete bookmarks
- [ ] Real-time works (tested with two tabs)
- [ ] Sign out works
- [ ] Sign in again works

## Troubleshooting Common Issues

### OAuth Redirect Error
- [ ] Check Google Cloud Console authorized redirect URIs match exactly
- [ ] Verify no trailing slashes in URLs
- [ ] Ensure both Supabase and Vercel URLs are added
- [ ] Wait 5 minutes after making changes (Google OAuth cache)

### Real-time Not Working
- [ ] Verify last line of SQL ran: `alter publication supabase_realtime add table bookmarks;`
- [ ] Check browser console for WebSocket errors
- [ ] In Supabase: Database → Replication → Verify bookmarks table is listed
- [ ] Try refreshing the page

### Bookmarks Not Saving
- [ ] Check browser console for errors
- [ ] Verify RLS policies exist in Supabase
- [ ] Check user is authenticated (name shows in header)
- [ ] Verify `user_id` column has correct reference

### Build Fails on Vercel
- [ ] Check environment variables are set correctly
- [ ] Verify no typos in variable names
- [ ] Check build logs for specific error
- [ ] Try building locally: `npm run build`

## Success Indicators

✅ **You're done when:**
1. App deploys successfully to Vercel
2. Google login works on production URL
3. Bookmarks save and load correctly
4. Real-time updates work across tabs
5. Delete functionality works
6. No console errors

## Need Help?

If any step fails:
1. Check README.md "Problems Encountered and Solutions" section
2. Review DEPLOYMENT.md for detailed instructions
3. Check Supabase logs: Dashboard → Logs
4. Check browser console for errors (F12 → Console)
5. Verify all environment variables are correct

---

**Congratulations! 🎉** When all checkboxes are checked, your Smart Bookmark App is fully functional!
