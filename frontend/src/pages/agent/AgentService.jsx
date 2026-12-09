

import api from "./api";

const agentService = {
  getDashboard: () => api.get("/agent/dashboard"),

  getTickets: () => api.get("/agent/tickets"),
  getAvailableTickets: () => api.get("/agent/tickets/available"),
  getTicket: (id) => api.get(`/agent/tickets/${id}`),
  claimTicket: (id) => api.post(`/agent/tickets/${id}/claim`, {}),
  updateTicket: (id, data) => api.patch(`/agent/tickets/${id}`, data),

  getConversations: () => api.get("/agent/conversations"),
  getInbox: () => api.get("/agent/inbox"),
  getConversation: (id) => api.get(`/agent/conversations/${id}`),
  claimConversation: (id) =>
    api.post(`/agent/conversations/${id}/claim`, {}),
  getMessages: (id) =>
    api.get(`/agent/conversations/${id}/messages`),
  sendMessage: (id, content) =>
    api.post(`/agent/conversations/${id}/messages`, { content }),

  // Public Contact Form Messages
  getContactMessages: () =>
    api.get("/agent/contact-messages"),
  updateContactMessage: (id, data) =>
    api.patch(`/agent/contact-messages/${id}`, data),

  getCustomers: () => api.get("/agent/customers"),

  getProfile: () => api.get("/agent/profile"),
  updateProfile: (data) => api.patch("/agent/profile", data),
};

export default agentService;
