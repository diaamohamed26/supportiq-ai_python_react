import { useNotifications } from "../../context/NotificationContext";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Headset,
  X,
  ChevronDown,
  LogOut,
  Sparkles,
} from "lucide-react";

import { navigation, dashboardConfig } from "../../data/navigation";
import useAuth from "../../hooks/useAuth";

export default function Sidebar({ role, open = false, onClose }) {
  
  const [collapsed, setCollapsed] = useState({});
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();

  const userRole = role || user?.role || "customer";
  const sections = navigation[userRole] || navigation.customer;
  const accountRole = String(user?.role || userRole).toLowerCase();
  const config = dashboardConfig[accountRole] || dashboardConfig[userRole] || dashboardConfig.customer;

  const basePath = `/${userRole}`;

  const displayName =
    user?.full_name ||
    user?.name ||
    user?.username ||
    user?.email?.split("@")[0] ||
    config.roleLabel;

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate("/login", { replace: true });
  };

  const toggleSection = (title) => {
    setCollapsed((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-72 flex-col
          border-r border-slate-200 bg-white
          transition-transform duration-300
          lg:static lg:z-auto lg:w-64 lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <NavLink to={basePath} onClick={onClose} className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2.5 text-white shadow-lg shadow-blue-600/20">
              <Headset size={22} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                SupportIQ<span className="text-blue-600">.</span>
              </h1>
              <p className="text-[9px] font-bold tracking-[0.18em] text-slate-400">
                AI SUPPORT PLATFORM
              </p>
            </div>
          </NavLink>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Role badge */}
        <div className="mx-4 mt-5 rounded-xl bg-slate-50 p-3">
          <p className="text-[10px] font-bold tracking-widest text-slate-400">
            CURRENT WORKSPACE
          </p>
          <p className="mt-1 text-sm font-bold text-slate-800">
            {config.roleLabel}
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
          {sections.map((section) => (
            <div key={section.title}>
              <button
                type="button"
                onClick={() => toggleSection(section.title)}
                className="mb-2 flex w-full items-center justify-between px-3"
              >
                <span className="text-[10px] font-bold tracking-[0.16em] text-slate-400">
                  {section.title}
                </span>

                <ChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform ${
                    collapsed[section.title] ? "-rotate-90" : ""
                  }`}
                />
              </button>

              {!collapsed[section.title] && (
                <div className="space-y-1">
                  {section.items.map(({ label, path, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      end={path === basePath}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-3 rounded-xl
                        px-3 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-blue-600" />
                          )}

                          <Icon
                            size={18}
                            className={
                              isActive
                                ? "text-blue-600"
                                : "text-slate-400 group-hover:text-slate-700"
                            }
                          />

                          <span className="flex-1">{label}</span>

                          {userRole === "customer" &&
                            path === "/customer/notifications" &&
                            unreadCount > 0 && (
                              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                                {unreadCount > 99 ? "99+" : unreadCount}
                              </span>
                            )}
                          </>
                      )}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* AI Card */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-3">
            <div className="flex items-center gap-2 text-sm font-bold text-blue-800">
              <Sparkles size={17} />
              SupportIQ AI
            </div>

            <p className="mt-1 text-xs leading-relaxed text-blue-700/70">
              Intelligent customer support powered by AI.
            </p>
          </div>
        </div>

        {/* User Profile */}
        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {initials || "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {displayName}
              </p>
              <p className="truncate text-xs text-slate-500">
                {user?.email || config.roleLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
