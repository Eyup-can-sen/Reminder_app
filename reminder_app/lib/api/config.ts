export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
  },
  USERS: {
    ME: "/users/me",
  },
  NOTES: {
    LIST: "/notes",
    CREATE: "/notes",
    GET: (id: number) => `/notes/${id}`,
    UPDATE: (id: number) => `/notes/${id}`,
    DELETE: (id: number) => `/notes/${id}`,
  },
  REMINDERS: {
    LIST: "/reminders",
    CREATE: "/reminders",
    GET: (id: number) => `/reminders/${id}`,
    UPDATE: (id: number) => `/reminders/${id}`,
    DELETE: (id: number) => `/reminders/${id}`,
  },
};
