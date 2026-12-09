import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";

import Sidebar from "./Sidebar";
import useAuth from "../../hooks/useAuth";
import { dashboardConfig } from "../../data/navigation";
import {
  NotificationProvider,
  useNotifications,
} from "../../context/NotificationContext";

function DashboardContent({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

  const accountRole = String(user?.role || role).toLowerCase();
  const config = dashboardConfig[accountRole] || dashboardConfig[role];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        role={role}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                {config.title}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                {config.subtitle}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800">
              {user?.full_name || user?.name || user?.email || config.roleLabel}
            </p>
            <p className="text-xs text-slate-500">
              {config.roleLabel}
            </p>
            {accountRole === "customer" && unreadCount > 0 && (
              <p className="text-xs text-red-500">
                {unreadCount} unread notifications
              </p>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function DashboardShell({ role }) {
  return (
    <NotificationProvider enabled={role === "customer"}>
      <DashboardContent role={role} />
    </NotificationProvider>
  );
}
