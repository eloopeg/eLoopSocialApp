import { Mail, Users, FileText, UserPlus, UserCheck } from "lucide-react";
import { useCallback, useContext, useEffect, useState } from "react";
import { userProfileContext } from "../../components/Context/UserProfileContext";
import {
  getMyPosts,
  getMyProfile,
  getUserProfile,
  toggleFollow,
} from "../../services/profile.services";
import type { MyProfileI } from "../../Types/myProfile";
import type { PostCardI } from "../../Types/postCard";
import PostCard from "../../components/Posts/PostCard";
import { Link, useParams } from "react-router";

export default function Profile() {
  const { id } = useParams();
  const { userData } = useContext(userProfileContext)!;
  const [profile, setProfile] = useState<MyProfileI | null>(null);
  const [posts, setPosts] = useState<PostCardI[]>([]);
  const [error, setError] = useState("");
  const [followError, setFollowError] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);
  const isOwnProfile = !id || id === userData?._id;

  const loadProfile = useCallback(async () => {
    if (!userData) return;
    try {
      const result = id ? await getUserProfile(id) : await getMyProfile();
      setProfile(result.data.data.user);
      const currentProfile = await getMyProfile();
      setIsFollowing(currentProfile.data.data.user.following.includes(result.data.data.user._id));
      setError("");
    } catch (caught) {
      setProfile(null);
      setError(caught instanceof Error ? caught.message : "Could not load this profile.");
    }
  }, [id, userData]);

  const loadPosts = useCallback(async () => {
    const profileId = id ?? userData?._id;
    if (!profileId) return;
    try {
      const { data } = await getMyPosts(profileId);
      setPosts(data.data.posts);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load these posts.");
    }
  }, [id, userData?._id]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadProfile(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadProfile]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadPosts(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPosts]);

  async function handleFollow() {
    if (!profile) return;
    setFollowError("");
    try {
      const nowFollowing = await toggleFollow(profile._id);
      setIsFollowing(nowFollowing);
      setProfile((current) => current ? {
        ...current,
        followersCount: current.followersCount + (nowFollowing ? 1 : -1),
      } : current);
    } catch (caught) {
      setFollowError(caught instanceof Error ? caught.message : "Could not update your follow.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl p-4 sm:p-6">
        {error && !profile ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>
        ) : profile && (
          <>
            <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <div className="relative h-48 bg-gradient-to-r from-[#0B1F44] via-[#142E5C] to-[#263F69] sm:h-60">
                <div className="absolute bottom-5 left-7 text-5xl font-black tracking-widest text-white/15">eLoop</div>
              </div>
              <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-7">
                <div className="flex items-end gap-4">
                  <img src={profile.photo} alt="" className="-mt-16 size-24 rounded-full border-4 border-white bg-white object-cover shadow-md sm:size-32" />
                  <div className="pb-1">
                    <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{profile.name}</h1>
                    <p className="text-sm text-slate-500">@{profile.username}</p>
                  </div>
                </div>
                {isOwnProfile ? (
                  <Link to="/feed" className="rounded-xl bg-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-blue-700">Create a post</Link>
                ) : (
                  <button type="button" onClick={() => void handleFollow()} className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${isFollowing ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                    {isFollowing ? <UserCheck size={17} /> : <UserPlus size={17} />}
                    {isFollowing ? "Following" : "Follow"}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 border-t border-slate-100 py-4 text-center">
                <div><p className="text-xs font-semibold text-slate-500">Posts</p><p className="mt-1 text-xl font-bold">{posts.length}</p></div>
                <div><p className="text-xs font-semibold text-slate-500">Followers</p><p className="mt-1 text-xl font-bold">{profile.followersCount}</p></div>
                <div><p className="text-xs font-semibold text-slate-500">Following</p><p className="mt-1 text-xl font-bold">{profile.followingCount}</p></div>
              </div>
            </section>

            <div className="mt-6 grid gap-5 md:grid-cols-[minmax(0,1fr)_2fr]">
              <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-bold">About</h2>
                {isOwnProfile && <p className="flex items-center gap-3 break-all text-sm text-slate-600"><Mail size={18} className="shrink-0 text-blue-600" />{profile.email}</p>}
                <p className="mt-4 flex items-center gap-3 text-sm text-slate-600"><Users size={18} className="text-blue-600" />Member of eLoop</p>
                {followError && <p role="alert" className="mt-3 text-sm text-red-600">{followError}</p>}
              </aside>
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900"><FileText size={20} />{isOwnProfile ? "My posts" : `${profile.name}'s posts`}</h2>
                {error && <p role="alert" className="mb-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                {posts.length > 0 ? posts.map((post) => <PostCard key={post._id} post={post} refetchPosts={loadPosts} />) : (
                  <div className="rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center shadow-sm">
                    <FileText size={36} className="mx-auto text-slate-300" />
                    <h3 className="mt-3 font-bold">No posts yet</h3>
                    <p className="mt-1 text-sm text-slate-500">Posts from this profile will appear here.</p>
                  </div>
                )}
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
