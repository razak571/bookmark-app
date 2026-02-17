# 🚀 Quick Start Guide

## Get Running in 5 Minutes!

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Setup Supabase

**Create a Supabase Project:**
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Wait for project to finish setting up

**Enable Google OAuth:**
1. Go to Authentication → Providers
2. Enable Google provider
3. In Google Cloud Console:
   - Create OAuth 2.0 Client ID
   - Add redirect URI: `https://[YOUR-PROJECT].supabase.co/auth/v1/callback`
   - Copy Client ID and Secret to Supabase

**Run Database Schema:**
1. Go to SQL Editor in Supabase
2. Copy contents of `supabase-schema.sql`
3. Run the SQL

### 3️⃣ Configure Environment

Create `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Get these from: Supabase Dashboard → Settings → API

### 4️⃣ Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5️⃣ Test the App

1. Click "Sign in with Google"
2. Authorize the app
3. Add a bookmark
4. Open another tab to see real-time sync!

## 🚢 Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/smart-bookmark-app.git
git push -u origin main

# 2. Go to vercel.com
# 3. Import your repo
# 4. Add environment variables
# 5. Deploy!
```

## 🔧 Troubleshooting

**OAuth not working?**
- Check redirect URIs match exactly in Google Console and Supabase
- Verify environment variables are correct

**Real-time not working?**
- Make sure you ran the SQL schema (especially the realtime publication line)
- Check browser console for errors

**Build errors?**
- Run `npm install` again
- Delete `.next` folder and rebuild

## 📚 Documentation

- **README.md** - Full documentation with problems solved
- **DEPLOYMENT.md** - Detailed deployment guide
- **PROJECT_SUMMARY.md** - Requirements checklist

## 🎯 Features Checklist

- ✅ Google OAuth only (no email/password)
- ✅ Add bookmarks (URL + title)
- ✅ Private bookmarks per user
- ✅ Real-time updates (no refresh needed)
- ✅ Delete bookmarks
- ✅ Ready for Vercel deployment

## 💡 Key Files

- `app/page.js` - Main page (Server Component)
- `components/BookmarkList.js` - Real-time bookmark manager (Client Component)
- `lib/supabase/client.js` - Browser Supabase client
- `lib/supabase/server.js` - Server Supabase client
- `supabase-schema.sql` - Database schema with RLS

## 🎨 Tech Stack

- Next.js 14 (App Router)
- React 18
- Supabase (Auth + Database + Realtime)
- Tailwind CSS
- JavaScript (no TypeScript)

---

**Need help?** Check README.md for detailed explanations and solutions to common problems!
