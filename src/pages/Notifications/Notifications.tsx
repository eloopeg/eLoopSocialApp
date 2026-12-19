import {
  Bell,
  Check,
  Heart,
  MessageCircle,
  UserRoundPlus,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import type { NotificationI } from "../../Types/notification";
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../../services/notification.services";

const PAGE_SIZE = 10;

type Filter = "all" | "unread";

function notificationHref(notification: NotificationI) {
  return notification.type === "follow"
    ? `/profile/${notification.actor._id}`
    : `/postDetails/${notification.postId}`;
}

function formatTime(dateString: string) {
  const timestamp = new Date(dateString).getTime();
  if (!Number.isFinite(timestamp)) return dateString;

  const seconds = Math.round((timestamp - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  if (Math.abs(seconds) < 60) return "just now";
  if (Math.abs(seconds) < 3600) return formatter.format(Math.round(seconds / 60), "minute");
  if (Math.abs(seconds) < 86400) return formatter.format(Math.round(seconds / 3600), "hour");
  if (Math.abs(seconds) < 604800) return formatter.format(Math.round(seconds / 86400), "day");
  return new Date(timestamp).toLocaleDateString();
}

function notificationMessage(notification: NotificationI) {
  switch (notification.type) {
    case "follow":
      return "started following you";
    case "like":
      return "liked your post";
    case "comment":
      return notification.content
        ? `commented on your post: "${notification.content}"`
        : "commented on your post";
  }
}

function NotificationIcon({ type }: { type: NotificationI["type"] }) {
  const iconClass = "size-3.5 text-white";

  if (type === "follow") {
    return <UserRoundPlus className={iconClass} />;
  }
  if (type === "like") {
    return <Heart className={iconClass} fill="currentColor" />;
  }
  return <MessageCircle className={iconClass} />;
}

export default function Notifications() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const [notifications, setNotifications] = useState<NotificationI[]>([]);
  const [total, setTotal] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNotifications = useCallback(() => {
    setIsLoading(true);
    try {
      const result = getNotifications(filter === "unread", page, PAGE_SIZE);
      setNotifications(result.notifications);
      setTotal(result.total);
      setUnreadCount(result.unreadCount);
      setError("");
      if (page > 1 && result.notifications.length === 0) {
        setPage((current) => current - 1);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load notifications.");
    } finally {
      setIsLoading(false);
    }
  }, [filter, page]);

  useEffect(() => {
    const timer = window.setTimeout(loadNotifications, 0);
    return () => window.clearTimeout(timer);
  }, [loadNotifications]);

  function handleMarkRead(notificationId: string) {
    try {
      markNotificationAsRead(notificationId);
      loadNotifications();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update this notification.");
    }
  }

  function handleMarkAllRead() {
    try {
      markAllNotificationsAsRead();
      loadNotifications();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update notifications.");
    }
  }

  function changeFilter(nextFilter: Filter) {
    setFilter(nextFilter);
    setPage(1);
  }

  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <section className="mx-auto max-w-3xl">
        <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <Bell size={23} />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Notifications</h1>
              <p className="mt-1 text-sm text-slate-500">
                {unreadCount ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}` : "You’re all caught up"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Check size={16} />
            Mark all as read
          </button>
        </header>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
            {(["all", "unread"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changeFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                  filter === item
                    ? "bg-rose-50 text-rose-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                {item}
                {item === "unread" && unreadCount > 0 && (
                  <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 text-xs text-rose-700">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {error && <p role="alert" className="m-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          {isLoading ? (
            <div className="space-y-3 p-4" aria-label="Loading notifications">
              {[0, 1, 2].map((item) => (
                <div key={item} className="flex animate-pulse items-center gap-3 rounded-xl p-3">
                  <span className="size-12 rounded-full bg-slate-200" />
                  <span className="h-4 flex-1 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : notifications.length ? (
            <div className="divide-y divide-slate-100">
              {notifications.map((notification) => (
                <article
                  key={notification._id}
                  className={`flex items-center gap-3 px-4 py-4 transition sm:px-5 ${
                    notification.isRead ? "bg-white" : "bg-rose-50/50"
                  }`}
                >
                  <Link
                    to={notificationHref(notification)}
                    onClick={() => {
                      if (!notification.isRead) handleMarkRead(notification._id);
                    }}
                    aria-label={`${notification.actor.name} ${notificationMessage(notification)}`}
                    className="group flex min-w-0 flex-1 items-center gap-3"
                  >
                    <span className="relative shrink-0">
                      <img
                        src={notification.actor.photo}
                        alt=""
                        className="size-12 rounded-full object-cover"
                      />
                      <span className={`absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full ring-2 ring-white ${
                        notification.type === "like"
                          ? "bg-rose-500"
                          : notification.type === "comment"
                            ? "bg-blue-500"
                            : "bg-emerald-500"
                      }`}>
                        <NotificationIcon type={notification.type} />
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-6 text-slate-700">
                        <span className="font-bold text-slate-900 group-hover:text-rose-600">
                          {notification.actor.name}
                        </span>{" "}
                        {notificationMessage(notification)}
                      </span>
                      <span className="mt-1 block text-xs text-slate-400">
                        {formatTime(notification.createdAt)}
                      </span>
                    </span>
                  </Link>
                  {!notification.isRead && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(notification._id)}
                      aria-label="Mark notification as read"
                      title="Mark as read"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white hover:text-rose-600"
                    >
                      <Check size={17} />
                    </button>
                  )}
                  {!notification.isRead && <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-rose-500" />}
                </article>
              ))}
            </div>
          ) : (
            <div className="px-6 py-16 text-center">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Bell size={26} />
              </span>
              <h2 className="mt-4 font-bold text-slate-800">
                {filter === "unread" ? "No unread notifications" : "No notifications yet"}
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                When someone follows you, likes your post, or leaves a comment, you’ll see it here.
              </p>
            </div>
          )}

          {total > PAGE_SIZE && (
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm text-slate-500">Page {page} of {pageCount}</span>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                disabled={page === pageCount}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
