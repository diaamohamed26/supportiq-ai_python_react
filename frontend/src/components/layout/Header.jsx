import { useState } from "react";
import { Bell, Menu, Search, Sun, Moon, ChevronDown } from "lucide-react";
import Avatar from "../common/Avatar";

export default function Header({ onMenuClick, title = "Workspace" }) {
  const [dark, setDark] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden">
          <Menu size={21} />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-800">{title}</p>
          <p className="hidden text-xs text-slate-400 sm:block">Manage your support operations</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-400 md:flex">
          <Search size={15} /> Search workspace
          <span className="rounded bg-slate-100 px-1.5 py-0.5">⌘ K</span>
        </button>

        <button onClick={() => setDark(!dark)} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" title="Toggle theme">
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <div className="relative">
          <button onClick={() => setShowNotifications(!showNotifications)} className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100">
            <Bell size={19} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>
          {showNotifications && (
            <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
              <p className="font-semibold text-slate-800">Notifications</p>
              <p className="mt-3 text-sm text-slate-500">You're all caught up with this demo workspace.</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
          <Avatar name="Admin User" size="sm" />
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-slate-800">Admin User</p>
            <p className="text-[11px] text-slate-400">Administrator</p>
          </div>
          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  );
}
