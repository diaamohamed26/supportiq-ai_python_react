
import {
  Bell,
  CheckCheck,
  Info,
  CheckCircle,
  AlertTriangle,
  Clock,
} from "lucide-react";

import { useNotifications } from "../../context/NotificationContext";

const typeStyles = {
  info: {
    icon: Info,
    color: "bg-blue-100 text-blue-600",
  },
  success: {
    icon: CheckCircle,
    color: "bg-emerald-100 text-emerald-600",
  },
  warning: {
    icon: AlertTriangle,
    color: "bg-amber-100 text-amber-600",
  },
  error: {
    icon: AlertTriangle,
    color: "bg-red-100 text-red-600",
  },
};

export default function Notifications() {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refreshNotifications,
  } = useNotifications();

  const handleMarkAsRead = async (id) => {
    try {
      await markAsRead(id);
    } catch (err) {
      alert(err.message || "Unable to update notification.");
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
    } catch (err) {
      alert(err.message || "Unable to update notifications.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleString();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Stay updated about your support requests and account.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total notifications</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {notifications.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Unread notifications</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">
            {unreadCount}
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button
            onClick={refreshNotifications}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-bold text-slate-900">
            Recent activity
          </h2>
          <Bell size={19} className="text-slate-400" />
        </div>

        {loading && notifications.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              <Bell size={25} className="text-slate-400" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">
              No notifications yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Updates about your support requests will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification) => {
              const style =
                typeStyles[notification.type] || typeStyles.info;

              const Icon = style.icon;

              return (
                <div
                  key={notification.id}
                  className={`flex gap-4 p-5 transition hover:bg-slate-50 ${
                    !notification.is_read ? "bg-blue-50/40" : ""
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {notification.title}
                      </h3>

                      {!notification.is_read && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                          NEW
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {notification.message}
                    </p>

                    <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock size={13} />
                      {formatDate(notification.created_at)}
                    </p>
                  </div>

                  {!notification.is_read && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="shrink-0 self-center rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
