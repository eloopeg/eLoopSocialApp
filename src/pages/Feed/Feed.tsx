import React, { useCallback, useEffect, useState } from "react";
import PostCard from "../../components/Posts/PostCard";
import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestionsSidebar from "../../components/SuggestionSidebar/SuggestionsSidebar";
import { getFeedPost } from "../../services/newsfeed.services";
import type { PostCardI } from "../../Types/postCard";
import PostSkeleton from "../../components/Posts/PostSkeleton";
import AddPost from "../../components/AddPost/AddPost";

export default function Feed() {
  const [posts, setPosts] = useState<PostCardI[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState("");
    const getPosts = useCallback(async () => {
      try {
        const data = await getFeedPost();
        const posts: PostCardI[] = data.data.data.posts;
        setPosts(posts);
        setError("");
      } catch (error) {
        setError(error instanceof Error ? error.message : "Could not load the feed.");
      } finally {
        setIsLoading(false);
      }
    }, []);
  useEffect(() => {
    const timer = window.setTimeout(() => { void getPosts(); }, 0);
    return () => window.clearTimeout(timer);
  }, [getPosts]);

  return (
    <>
      <main>
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="hidden lg:block lg:col-span-3">
              <Sidebar />
              <SuggestionsSidebar />
            </div>
            <div className="col-span-1 md:col-span-12 lg:col-span-9">
              <AddPost refetchPosts={getPosts} />
              {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
              {isLoading ? (
                <PostSkeleton />
              ) : (
                posts.map((post) => {
                  return (
                    <React.Fragment key={post._id}>
                      {/* i send the object of data and in post card i will extract the data */}
                      <PostCard post={post} refetchPosts={getPosts} />
                    </React.Fragment>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
