import {
  LayoutDashboard,
  MessageSquare,
  Ticket,
  Users,
  User,
  Inbox,
  BookOpen,
} from "lucide-react";

const agentNavigation = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Dashboard", path: "/agent", icon: LayoutDashboard },
      { label: "Inbox", path: "/agent/inbox", icon: Inbox },
      { label: "Conversations", path: "/agent/conversations", icon: MessageSquare },
      { label: "Tickets", path: "/agent/tickets", icon: Ticket },
      { label: "Customers", path: "/agent/customers", icon: Users },
    ],
  },
  {
    title: "AI MANAGEMENT",
    items: [
      { label: "Knowledge Base", path: "/agent/knowledge-base", icon: BookOpen },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { label: "My Profile", path: "/agent/profile", icon: User },
    ],
  },
];

const customerNavigation = [
  {
    title: "MY ACCOUNT",
    items: [
      { label: "Dashboard", path: "/customer", icon: LayoutDashboard },
      { label: "AI Assistant", path: "/customer/ai-chat", icon: MessageSquare },
      { label: "Conversations", path: "/customer/conversations", icon: MessageSquare },
      { label: "My Tickets", path: "/customer/tickets", icon: Ticket },
      { label: "Create Ticket", path: "/customer/create-ticket", icon: Inbox },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { label: "My Profile", path: "/customer/profile", icon: User },
    ],
  },
];

export const navigation = {
  admin: agentNavigation,
  agent: agentNavigation,
  customer: customerNavigation,
};

export const dashboardConfig = {
  admin: {
    title: "Agent Workspace",
    subtitle: "Manage your support platform",
    roleLabel: "Administrator",
    color: "blue",
  },
  agent: {
    title: "Agent Workspace",
    subtitle: "Manage your conversations and tickets",
    roleLabel: "Support Agent",
    color: "emerald",
  },
  customer: {
    title: "Customer Portal",
    subtitle: "Your personal support center",
    roleLabel: "Customer",
    color: "violet",
  },
};
