
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sparkles,
  ArrowRight,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const links = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "Solutions", to: "/solutions" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

const roleRoutes = {
  admin: "/agent",
  agent: "/agent",
  customer: "/customer",
};

export default function PublicNavbar() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const { user, isAuthenticated, loading, logout } = useAuth();

  const role = String(user?.role || "").trim().toLowerCase();
  const dashboardPath = roleRoutes[role];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-blue-600"
        : "text-slate-600 hover:text-blue-600"
    }`;

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Sparkles size={23} />
          </span>

          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            SupportIQ<span className="text-blue-600">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          {!loading && isAuthenticated && dashboardPath ? (
            <>
              <span className="text-sm text-slate-600">
                Hello, {user?.full_name?.split(" ")[0] || "User"}
              </span>

              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-600"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : !loading && !isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-slate-700 hover:text-blue-600"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </>
          ) : null}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5">
              {!loading && isAuthenticated && dashboardPath ? (
                <>
                  <p className="text-sm text-slate-600">
                    Signed in as{" "}
                    <strong>{user?.full_name || "User"}</strong>
                  </p>

                  <Link
                    to={dashboardPath}
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white"
                  >
                    <LayoutDashboard size={17} />
                    My Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-red-600"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : !loading && !isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="flex-1 rounded-xl border border-slate-200 py-3 text-center text-sm font-semibold text-slate-700"
                  >
                    Sign in
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="flex-1 rounded-xl bg-blue-600 py-3 text-center text-sm font-semibold text-white"
                  >
                    Get Started
                  </Link>
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
