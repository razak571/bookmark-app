# Smart Bookmark App - Deployment Guide

## Quick Deploy to Vercel

### Step 1: Prepare Your Repository
1. Initialize git repository:
```bash
git init
git add .
git commit -m "Initial commit: Smart Bookmark App"
```

2. Push to GitHub:
```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/yourusername/smart-bookmark-app.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

5. Add Environment Variables:
   - Click "Environment Variables"
   - Add:
     ```
     NEXT_PUBLIC_SUPABASE_URL = your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
     ```

6. Click "Deploy"

### Step 3: Update OAuth Redirect URLs
After deployment, update your Google OAuth settings:

1. **In Supabase Dashboard**:
   - Go to Authentication → URL Configuration
   - Add your Vercel URL to "Site URL": `https://your-app.vercel.app`
   - Add to "Redirect URLs": `https://your-app.vercel.app/**`

2. **In Google Cloud Console**:
   - Go to your OAuth 2.0 Client
   - Add Authorized Redirect URIs:
     - `https://[your-project-ref].supabase.co/auth/v1/callback`
     - `https://your-app.vercel.app/auth/callback`

### Step 4: Test Your Deployment
1. Visit your Vercel URL
2. Click "Sign in with Google"
3. Authorize the app
4. Try adding a bookmark
5. Open the app in another tab and verify real-time sync

## Troubleshooting

### Build Fails on Vercel
- Check that all dependencies are in `package.json`
- Verify environment variables are set correctly
- Check build logs for specific errors

### OAuth Not Working
- Verify redirect URIs match exactly (no trailing slashes)
- Check that Google OAuth credentials are correct in Supabase
- Ensure Supabase URL is correct in environment variables

### Real-time Not Working
- Verify Realtime is enabled in Supabase (run the SQL schema)
- Check browser console for WebSocket errors
- Ensure RLS policies are correctly set up

## Environment Variables Reference

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Get these values from:
- Supabase Dashboard → Settings → API
- URL: under "Project URL"
- Anon Key: under "Project API keys" → "anon" "public"

## Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Update OAuth redirect URLs to include your custom domain
