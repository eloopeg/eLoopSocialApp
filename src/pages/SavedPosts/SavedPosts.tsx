import { Bookmark } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import PostCard from "../../components/Posts/PostCard";
import { getSavedPosts } from "../../services/posts.services";
import type { PostCardI } from "../../Types/postCard";

export default function SavedPosts() {
  const [posts, setPosts] = useState<PostCardI[]>([]);
  const [error, setError] = useState("");

  const loadPosts = useCallback(async () => {
    try {
      const { data } = await getSavedPosts();
      setPosts(data.data.posts);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load saved posts.");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadPosts(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPosts]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <section className="mx-auto max-w-3xl">
        <h1 className="mb-6 flex items-center gap-3 text-2xl font-extrabold text-slate-900"><Bookmark size={24} className="text-blue-600" />Saved posts</h1>
        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {posts.length ? posts.map((post) => <PostCard key={post._id} post={post} refetchPosts={loadPosts} />) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <Bookmark size={38} className="mx-auto text-slate-300" />
            <h2 className="mt-4 font-bold text-slate-800">No saved posts yet</h2>
            <p className="mt-2 text-sm text-slate-500">Choose Save on a post to keep it here.</p>
          </div>
        )}
      </section>
    </main>
  );
}
