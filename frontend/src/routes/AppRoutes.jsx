import { Routes, Route, Navigate, Link } from "react-router-dom";

import useAuth from "../hooks/useAuth";

import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import AgentLayout from "../layouts/AgentLayout";
import CustomerLayout from "../layouts/CustomerLayout";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

// Public pages
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Features from "../pages/public/Features";
import Pricing from "../pages/public/Pricing";
import FAQ from "../pages/public/FAQ";
import Contact from "../pages/public/Contact";
import Solutions from "../pages/public/Solutions";

// Authentication
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import VerifyEmail from "../pages/auth/VerifyEmail";

// Agent workspace
import AgentDashboard from "../pages/agent/AgentDashboard";
import AgentInbox from "../pages/agent/AgentInbox";
import AgentConversations from "../pages/agent/AgentConversations";
import AssignedTickets from "../pages/agent/AssignedTickets";
import AgentTicketDetails from "../pages/agent/AgentTicketDetails";
import AgentCustomers from "../pages/agent/AgentCustomers";
import AgentProfile from "../pages/agent/AgentProfile";
import AgentKnowledgeBase from "../pages/agent/AgentKnowledgeBase";

// Customer workspace
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import AIChat from "../pages/customer/AIChat";
import CustomerConversations from "../pages/customer/Conversations";
import CustomerTickets from "../pages/customer/Tickets";
import CreateTicket from "../pages/customer/CreateTicket";
import CustomerTicketDetails from "../pages/customer/TicketDetails";
import CustomerKnowledgeBase from "../pages/customer/KnowledgeBase";
import CustomerNotifications from "../pages/customer/Notifications";
import CustomerProfile from "../pages/customer/Profile";

const ROLE_ROUTES = {
  admin: "/agent",
  agent: "/agent",
  customer: "/customer",
};

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
        <p className="mt-4 text-sm text-slate-400">
          Loading your workspace...
        </p>
      </div>
    </div>
  );
}

function AuthRedirect() {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const destination = ROLE_ROUTES[user?.role];

  return destination
    ? <Navigate to={destination} replace />
    : <Navigate to="/unauthorized" replace />;
}

function AuthenticatedRedirect({ children }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (isAuthenticated) {
    const destination = ROLE_ROUTES[user?.role];

    return destination
      ? <Navigate to={destination} replace />
      : <Navigate to="/unauthorized" replace />;
  }

  return children;
}

function Unauthorized() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <h1 className="text-5xl font-bold text-slate-900">403</h1>
      <p className="mt-3 text-slate-600">
        You don't have permission to access this page.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
      <h1 className="text-6xl font-bold text-white">404</h1>
      <p className="mt-3 text-slate-400">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/solutions" element={<Solutions />} />
      </Route>

      {/* Authentication */}
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={
            <AuthenticatedRedirect>
              <Login />
            </AuthenticatedRedirect>
          }
        />
        <Route
          path="/register"
          element={
            <AuthenticatedRedirect>
              <Register />
            </AuthenticatedRedirect>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
      </Route>

      {/* Dashboard Redirect */}
      <Route path="/dashboard" element={<AuthRedirect />} />

      {/* Protected Workspaces */}
      <Route element={<ProtectedRoute />}>
        {/* Admin and Agent share one workspace */}
        <Route element={<RoleRoute allowedRoles={["admin", "agent"]} />}>
          <Route path="/agent" element={<AgentLayout />}>
            <Route index element={<AgentDashboard />} />
            <Route path="inbox" element={<AgentInbox />} />
            <Route path="conversations" element={<AgentConversations />} />
            <Route path="tickets" element={<AssignedTickets />} />
            <Route path="tickets/:id" element={<AgentTicketDetails />} />
            <Route path="customers" element={<AgentCustomers />} />
            <Route path="profile" element={<AgentProfile />} />
            <Route path="knowledge-base" element={<AgentKnowledgeBase />} />
          </Route>
        </Route>

        {/* Customer workspace remains separate */}
        <Route element={<RoleRoute allowedRoles={["customer"]} />}>
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<CustomerDashboard />} />
            <Route path="ai-chat" element={<AIChat />} />
            <Route path="conversations" element={<CustomerConversations />} />
            <Route path="tickets" element={<CustomerTickets />} />
            <Route path="tickets/:id" element={<CustomerTicketDetails />} />
            <Route path="create-ticket" element={<CreateTicket />} />
            <Route path="knowledge-base" element={<CustomerKnowledgeBase />} />
            <Route path="notifications" element={<CustomerNotifications />} />
            <Route path="profile" element={<CustomerProfile />} />
          </Route>
        </Route>
      </Route>

      {/* Error Pages */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
