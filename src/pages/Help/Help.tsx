import { CircleHelp, Bookmark, Users, UserRound } from "lucide-react";
import { Link } from "react-router";

const helpItems = [
  { title: "Find people", text: "Open Community to search members, follow or unfollow them, and visit their profiles.", icon: Users, to: "/community", action: "Go to Community" },
  { title: "View your profile", text: "Your posts and account information are available from your profile.", icon: UserRound, to: "/profile", action: "Open profile" },
  { title: "Save posts", text: "Select Save on any post. You can find it later in the Saved section.", icon: Bookmark, to: "/saved", action: "View saved posts" },
];

export default function Help() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <section className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center gap-3">
          <CircleHelp size={28} className="text-blue-600" />
          <div><h1 className="text-2xl font-extrabold text-slate-900">Help & Support</h1><p className="text-sm text-slate-500">Quick answers for using eLoop.</p></div>
        </div>
        <div className="space-y-4">
          {helpItems.map(({ title, text, icon: Icon, to, action }) => (
            <article key={title} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon size={21} /></span>
              <div className="flex-1"><h2 className="font-bold text-slate-900">{title}</h2><p className="mt-1 text-sm text-slate-500">{text}</p></div>
              <Link to={to} className="text-sm font-semibold text-blue-600 hover:text-blue-700">{action}</Link>
            </article>
          ))}
        </div>
        <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">This demo stores accounts and posts in this browser only. It does not sync to other devices.</p>
      </section>
    </main>
  );
}
