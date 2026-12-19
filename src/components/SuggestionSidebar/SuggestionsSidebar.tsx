import { Users, Search, UserPlus, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { getSuggestedUsers, toggleFollow } from "../../services/profile.services";
import type { MyProfileI } from "../../Types/myProfile";

export default function SuggestionsSidebar() {
  const [people, setPeople] = useState<MyProfileI[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadPeople = useCallback(async () => {
    try {
      const { data } = await getSuggestedUsers();
      setPeople(data.data.users);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load suggestions.");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadPeople(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPeople]);

  async function followPerson(id: string) {
    try {
      await toggleFollow(id);
      setPeople((current) => current.filter((person) => person._id !== id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not follow this person.");
    }
  }

  const visiblePeople = people.filter((person) =>
    `${person.name} ${person.username}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <aside className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <Users size={18} className="text-rose-600" />
          <h2 className="text-base font-bold text-slate-900">Suggested Friends</h2>
        </div>
        <p className="mt-1 text-xs text-slate-400">Discover people in eLoop</p>
      </div>

      <label className="mb-5 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-slate-200 focus-within:bg-white focus-within:ring-rose-300">
        <Search size={17} className="shrink-0 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search people..."
          aria-label="Search suggested friends"
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </label>

      {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
      {visiblePeople.length ? (
        <div className="space-y-4">
          {visiblePeople.map((person) => (
            <div key={person._id} className="flex items-center gap-3">
              <Link to={`/profile/${person._id}`} aria-label={`View ${person.name}'s profile`}>
                <img src={person.photo} alt="" className="size-11 rounded-full object-cover" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link to={`/profile/${person._id}`} className="block truncate text-sm font-bold text-slate-800 hover:text-blue-600">
                  {person.name}
                </Link>
                <p className="truncate text-xs text-slate-400">@{person.username}</p>
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  {person.followersCount} {person.followersCount === 1 ? "follower" : "followers"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void followPerson(person._id)}
                aria-label={`Follow ${person.name}`}
                title="Follow"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
              >
                <UserPlus size={17} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-sm text-slate-500">
          {search ? "No people match your search." : "No new suggestions yet. More people will appear when they register here."}
        </p>
      )}

      <Link
        to="/profile"
        className="mt-5 flex w-full items-center justify-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-500 transition hover:text-rose-600"
      >
        Your profile <ArrowRight size={16} />
      </Link>
    </aside>
  );
}
