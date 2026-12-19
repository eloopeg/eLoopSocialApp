import {
  Newspaper,
  Sparkles,
  Globe,
  Bookmark,
  Layers,
  CircleHelp,
  ArrowRight,
} from "lucide-react";
import { NavLink } from "react-router";

const items = [
  { label: "Feed", icon: Newspaper, to: "/feed" },
  { label: "My Posts", icon: Sparkles, to: "/profile" },
  { label: "Community", icon: Globe, to: "/community" },
  { label: "Saved", icon: Bookmark, to: "/saved" },
];

export default function Sidebar() {
  return (
    <aside className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm mb-5">
      {/* Brand */}
      <div className="mb-6 hidden items-center gap-3 lg:flex">
        <div className="flex size-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <Layers size={21} />
        </div>

        <div>
          <h2 className="text-base font-extrabold tracking-tight text-slate-900">
            eLoop
          </h2>
          <p className="text-[10px] font-semibold tracking-[0.15em] text-slate-400">
            YOUR SPACE
          </p>
        </div>
      </div>

      {/* Section Title */}
      <div className="mb-3 hidden px-3 lg:block">
        <p className="text-[11px] font-bold tracking-widest text-slate-400">
          MENU
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map(({ label, icon: Icon, to }) => (
            <NavLink
              key={label}
              to={to}
              end={to === "/profile"}
              className={({ isActive }) => `group relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40 lg:w-full ${
                isActive
                  ? "bg-rose-50 text-rose-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon
                size={20}
                strokeWidth={2}
                className="shrink-0"
              />

              <span>{label}</span>

              <span className="ml-auto hidden size-1.5 rounded-full bg-rose-600 group-[.active]:block" />
            </NavLink>
          ))}
      </nav>

      {/* Help Section */}
      <div className="mt-6 hidden border-t border-slate-100 pt-4 lg:block">
        <NavLink
          to="/help"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-rose-600"
        >
          <CircleHelp size={19} />
          <span>Help & Support</span>
          <ArrowRight size={15} className="ml-auto" />
        </NavLink>
      </div>
    </aside>
  );
}
