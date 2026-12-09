
import api from "./api";

const authService = {
  login: (credentials) =>
    api.post("/auth/login", {
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
    }),

  register: (userData) =>
    api.post("/auth/register", {
      full_name: userData.full_name.trim(),
      email: userData.email.trim().toLowerCase(),
      password: userData.password,
    }),

  getCurrentUser: () =>
    api.get("/auth/me"),
};

export default authService;
