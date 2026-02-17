"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
// supabase
export default function BookmarkList({ initialBookmarks, userId }) {
  const [bookmarks, setBookmarks] = useState(initialBookmarks);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  // console.log(supabase);
  // console.log(userId);

  useEffect(() => {
    // Set up real-time subscription
    const channel = supabase
      .channel("bookmarks-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          // Only process changes for THIS user
          const isUserData =
            payload.new?.user_id === userId || payload.old?.user_id === userId;
          if (!isUserData) return;

          if (payload.eventType === "INSERT") {
            setBookmarks((current) => [payload.new, ...current]);
          } else if (payload.eventType === "DELETE") {
            setBookmarks((current) =>
              current.filter((bookmark) => bookmark.id !== payload.old.id),
            );
          } else if (payload.eventType === "UPDATE") {
            setBookmarks((current) =>
              current.map((bookmark) =>
                bookmark.id === payload.new.id ? payload.new : bookmark,
              ),
            );
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, supabase]);

  const addBookmark = async (e) => {
    e.preventDefault();
    if (!url || !title) return;

    setIsLoading(true);
    try {
      const { error } = await supabase.from("bookmarks").insert([
        {
          url: url,
          title: title,
          user_id: userId,
        },
      ]);

      if (error) throw error;

      // Clear form
      setUrl("");
      setTitle("");
    } catch (error) {
      console.error("Error adding bookmark:", error.message);
      alert("Error adding bookmark: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteBookmark = async (id) => {
    try {
      const { error } = await supabase.from("bookmarks").delete().eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Error deleting bookmark:", error.message);
      alert("Error deleting bookmark: " + error.message);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Add Bookmark Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Add New Bookmark
        </h2>
        <form onSubmit={addBookmark} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter bookmark title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
              required
            />
          </div>
          <div>
            <label
              htmlFor="url"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              URL
            </label>
            <input
              id="url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? "Adding..." : "Add Bookmark"}
          </button>
        </form>
      </div>

      {/* Bookmarks List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">My Bookmarks</h2>
        {bookmarks.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No bookmarks yet. Add your first bookmark above!
          </p>
        ) : (
          <ul className="space-y-3">
            {bookmarks.map((bookmark) => (
              <li
                key={bookmark.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="flex-1 min-w-0 mr-4">
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {bookmark.title}
                  </h3>
                  <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700 text-sm truncate block"
                  >
                    {bookmark.url}
                  </a>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(bookmark.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <button
                  onClick={() => deleteBookmark(bookmark.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200 flex-shrink-0"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
