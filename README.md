# Smart Bookmark App

A real-time bookmark manager built with Next.js, Supabase, and Google OAuth.

## Features

- 🔐 Google OAuth authentication (no email/password)
- 📚 Add bookmarks with URL and title
- 🔒 Private bookmarks (each user sees only their own)
- ⚡ Real-time updates across multiple tabs
- 🗑️ Delete bookmarks
- 🎨 Clean UI with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18
- **Backend**: Supabase (Auth, Database, Realtime)
- **Styling**: Tailwind CSS
- **Language**: JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account
- Google Cloud Console project (for OAuth)

### 1. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Authentication** → **Providers** → Enable **Google**
3. In Google Cloud Console:
   - Create OAuth credentials
   - Add authorized redirect URI: `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
   - Copy Client ID and Client Secret to Supabase
4. Go to **SQL Editor** and run this schema:

```sql
-- Create bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  url text not null,
  title text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table bookmarks enable row level security;

-- Create policies
create policy "Users can view their own bookmarks"
  on bookmarks for select
  using (auth.uid() = user_id);

create policy "Users can insert their own bookmarks"
  on bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own bookmarks"
  on bookmarks for delete
  using (auth.uid() = user_id);

-- Enable Realtime
alter publication supabase_realtime add table bookmarks;
```

### 2. Local Development

1. Clone and install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### 3. Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!
5. Update Google OAuth redirect URIs to include your Vercel domain

## Problems Encountered and Solutions

### Problem 1: Real-time Subscription Not Working
**Issue**: Bookmarks weren't updating in real-time across tabs.

**Solution**: 
- Enabled Realtime replication in Supabase using `alter publication supabase_realtime add table bookmarks;`
- Set up proper event listeners in the client component using `supabase.channel()` with postgres_changes
- Added filter `filter: \`user_id=eq.${userId}\`` to only listen to current user's bookmarks

### Problem 2: Google OAuth Redirect Loop
**Issue**: After Google login, users were stuck in redirect loops.

**Solution**:
- Created proper auth callback route at `/app/auth/callback/route.js`
- Used `exchangeCodeForSession()` method to properly handle OAuth code exchange
- Set correct redirect URI in both Google Console and Supabase dashboard
- Used server-side Supabase client with cookie handling for proper session management

### Problem 3: Server/Client Component Cookie Handling
**Issue**: Cookies weren't being properly managed between server and client components.

**Solution**:
- Created separate Supabase clients for server (`lib/supabase/server.js`) and client (`lib/supabase/client.js`)
- Server client uses `@supabase/ssr` with proper cookie handlers
- Used `await cookies()` for Next.js 15+ compatibility
- Wrapped cookie operations in try-catch blocks for Server Components

### Problem 4: Row Level Security Blocking Inserts
**Issue**: Users couldn't add bookmarks even though authenticated.

**Solution**:
- Created explicit RLS policies for SELECT, INSERT, and DELETE operations
- Used `auth.uid()` function to match current user
- Ensured policies checked `user_id` matches `auth.uid()`
- Verified user session was properly established before operations

### Problem 5: Realtime Updates Not Showing Immediately
**Issue**: New bookmarks appeared in database but UI didn't update instantly.

**Solution**:
- Used optimistic UI updates in combination with Realtime subscription
- Properly handled INSERT, UPDATE, and DELETE events in subscription callback
- Used React state updates with functional form: `setBookmarks((current) => ...)`
- Cleaned up subscription on component unmount with `return () => supabase.removeChannel(channel)`

### Problem 6: Vercel Build Errors with Async Cookies
**Issue**: Build failed due to improper cookie handling in server components.

**Solution**:
- Updated to use `await cookies()` instead of synchronous cookie access
- Made server component functions properly async
- Used Next.js 14+ compatible cookie API

## Project Structure

```
smart-bookmark-app/
├── app/
│   ├── auth/
│   │   └── callback/
│   │       └── route.js          # OAuth callback handler
│   ├── globals.css               # Global styles
│   ├── layout.js                 # Root layout
│   └── page.js                   # Home page (Server Component)
├── components/
│   ├── BookmarkList.js           # Main bookmark interface (Client Component)
│   ├── LoginButton.js            # Google login (Client Component)
│   └── LogoutButton.js           # Sign out (Client Component)
├── lib/
│   └── supabase/
│       ├── client.js             # Browser Supabase client
│       └── server.js             # Server Supabase client
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## Key Features Implementation

### Google OAuth Only
- No email/password authentication
- `LoginButton.js` uses `signInWithOAuth` with Google provider
- Redirect handled through `/auth/callback` route

### Private Bookmarks
- Row Level Security policies ensure data isolation
- All queries automatically filtered by `user_id`
- PostgreSQL foreign key constraint links to `auth.users`

### Real-time Updates
- Supabase Realtime enabled on bookmarks table
- Client component subscribes to postgres_changes
- Handles INSERT, UPDATE, DELETE events
- Works across multiple browser tabs simultaneously

### Add/Delete Operations
- Simple form for adding bookmarks
- Validation for URL and title fields
- Delete button on each bookmark
- All operations respect RLS policies

## License

MIT

## Author

Built with ❤️ using Next.js and Supabase
