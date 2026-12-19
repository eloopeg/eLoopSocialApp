import { Search, Users, UserPlus, UserCheck } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { getCommunityUsers, toggleFollow } from "../../services/profile.services";
import type { MyProfileI } from "../../Types/myProfile";

type CommunityUser = MyProfileI & { isFollowing: boolean };

export default function Community() {
  const [people, setPeople] = useState<CommunityUser[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadPeople = useCallback(async () => {
    try {
      const { data } = await getCommunityUsers();
      setPeople(data.data.users);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load the community.");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadPeople(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPeople]);

  async function handleFollow(person: CommunityUser) {
    try {
      const isFollowing = await toggleFollow(person._id);
      setPeople((current) => current.map((item) => item._id === person._id ? {
        ...item,
        isFollowing,
        followersCount: item.followersCount + (isFollowing ? 1 : -1),
      } : item));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update this follow.");
    }
  }

  const results = people.filter((person) =>
    `${person.name} ${person.username}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <section className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-blue-600"><Users size={21} /><span className="text-sm font-bold">eLoop</span></div>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Community</h1>
            <p className="mt-1 text-slate-500">Find people, visit their profiles, and follow them.</p>
          </div>
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 sm:w-72">
            <Search size={18} className="text-slate-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search people" aria-label="Search community" className="min-w-0 flex-1 outline-none" />
          </label>
        </div>

        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {results.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((person) => (
              <article key={person._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <Link to={`/profile/${person._id}`} className="flex items-center gap-3">
                  <img src={person.photo} alt="" className="size-14 rounded-full object-cover" />
                  <div className="min-w-0">
                    <h2 className="truncate font-bold text-slate-900 hover:text-blue-600">{person.name}</h2>
                    <p className="truncate text-sm text-slate-500">@{person.username}</p>
                  </div>
                </Link>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="text-sm text-slate-500">{person.followersCount} followers</p>
                  <button type="button" onClick={() => void handleFollow(person)} className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${person.isFollowing ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                    {person.isFollowing ? <UserCheck size={16} /> : <UserPlus size={16} />}
                    {person.isFollowing ? "Following" : "Follow"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <Users size={40} className="mx-auto text-slate-300" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">{search ? "No people found" : "No other members yet"}</h2>
            <p className="mt-2 text-sm text-slate-500">Create another local account to try following and profile pages.</p>
          </div>
        )}
      </section>
    </main>
  );
}
