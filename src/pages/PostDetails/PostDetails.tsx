import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import PostCard from "../../components/Posts/PostCard";
import { getSinglePost } from "../../services/posts.services";
import type { PostCardI } from "../../Types/postCard";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState<PostCardI | null>(null);
  const [error, setError] = useState("");

  const loadPost = useCallback(async () => {
    if (!id) return;
    try {
      const { data } = await getSinglePost(id);
      setPost(data.data.post);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load this post.");
    }
  }, [id]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadPost(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPost]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-2xl">
        <Link to="/feed" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600">
          <ArrowLeft size={17} /> Back to feed
        </Link>
        {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {post && <PostCard post={post} refetchPosts={loadPost} />}
      </div>
    </main>
  );
}
