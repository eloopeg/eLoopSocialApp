import { Button, Dropdown, Label } from "@heroui/react";
import {
  Bell,
  User,
  LogOut,
  Settings,
  CircleUserRound,
  House,
  Users,
  Bookmark,
  CircleHelp,
} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { authContext } from "../Context/AuthContext";
import { Link, NavLink } from "react-router";
import { userProfileContext } from "../Context/UserProfileContext";
import { logoutLocalUser } from "../../services/localStore";
import { getUnreadNotificationCount } from "../../services/notification.services";
import { NOTIFICATIONS_UPDATED_EVENT } from "../../Types/notification";


export default function Navbar() {
  const { setToken } = useContext(authContext)!;
  const {userData} = useContext(userProfileContext)!
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!userData) return;
    const updateUnreadCount = () => {
      setUnreadCount(getUnreadNotificationCount(userData._id));
    };
    updateUnreadCount();
    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, updateUnreadCount);
    window.addEventListener("storage", updateUnreadCount);
    return () => {
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, updateUnreadCount);
      window.removeEventListener("storage", updateUnreadCount);
    };
  }, [userData]);

  function logout() {
    logoutLocalUser();
    setToken(null);
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-1.5">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            <span className="text-rose-600">e</span>Loop
          </span>
          <span className="hidden text-sm font-medium text-slate-400 sm:inline">
            Posts
          </span>
        </a>

        {/* Navigation */}
        <div className="flex h-full items-center gap-1 sm:gap-2">
          <NavLink
            to="/feed"
            className="flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold sm:px-4"
          >
            <House size={19} strokeWidth={2} />
            <span className="hidden sm:inline">Feed</span>
          </NavLink>

          <NavLink
            to="/profile"
            className="flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900 sm:px-4"
          >
            <User size={19} strokeWidth={2} />
            <span className="hidden sm:inline">Profile</span>
          </NavLink>
          <NavLink
            to="/community"
            className={({ isActive }) => `flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold sm:px-4 ${isActive ? "bg-rose-50 text-rose-600" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
          >
            <Users size={19} strokeWidth={2} />
            <span className="hidden md:inline">Community</span>
          </NavLink>
          <NavLink
            to="/saved"
            className={({ isActive }) => `flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold sm:px-4 ${isActive ? "bg-rose-50 text-rose-600" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
          >
            <Bookmark size={19} strokeWidth={2} />
            <span className="hidden md:inline">Saved</span>
          </NavLink>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Notifications */}
          <Link
            to="/notifications"
            aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
            className="relative flex size-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <Bell size={21} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </Link>

          {/* Profile Dropdown */}
          <Dropdown>
            <Button
              aria-label="Account menu"
              variant="tertiary"
              className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 transition hover:bg-slate-50 sm:px-3"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                <CircleUserRound size={20} />
              </span>
              <span className="hidden text-sm font-semibold text-slate-700 sm:inline">
             {userData?.name}
              </span>
            </Button>

            <Dropdown.Popover>
              <Dropdown.Menu>
                <Dropdown.Item id="profile" textValue="Profile">
                  <User size={16} />
                  <Link to={"/profile"}>Profile</Link>
                </Dropdown.Item>

                <Dropdown.Item id="settings" textValue="Settings">
                  <Settings size={16} />
                  <Link to="/settings">Settings</Link>
                </Dropdown.Item>

                <Dropdown.Item id="help" textValue="Help and support">
                  <CircleHelp size={16} />
                  <Link to="/help">Help &amp; Support</Link>
                </Dropdown.Item>

                <Dropdown.Item
                  id="logout"
                  textValue="Logout"
                  onClick={logout}
                  variant="danger"
                >
                  <LogOut size={16} />
                  <Label>Logout</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </div>
    </nav>
  );
}
