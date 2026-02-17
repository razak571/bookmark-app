import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LoginButton from '@/components/LoginButton'
import LogoutButton from '@/components/LogoutButton'
import BookmarkList from '@/components/BookmarkList'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // If user is not logged in, show login page
  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">Smart Bookmark App</h1>
          <p className="text-gray-600 mb-8">
            Save and organize your favorite links with real-time sync
          </p>
          <LoginButton />
        </div>
      </main>
    )
  }

  // Fetch user's bookmarks
  const { data: bookmarks, error } = await supabase
    .from('bookmarks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching bookmarks:', error)
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Smart Bookmark App</h1>
            <p className="text-gray-600 mt-1">
              Welcome, {user.user_metadata?.full_name || user.email}
            </p>
          </div>
          <LogoutButton />
        </div>

        {/* Bookmark List Component */}
        <BookmarkList initialBookmarks={bookmarks || []} userId={user.id} />
      </div>
    </main>
  )
}
