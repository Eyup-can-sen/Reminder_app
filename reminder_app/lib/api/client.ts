import axios, { AxiosInstance, AxiosError } from "axios";
import Cookie from "js-cookie";
import { API_BASE_URL, API_ENDPOINTS } from "./config";

const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add token
client.interceptors.request.use(
  (config) => {
    const token = Cookie.get("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401 and refresh token
client.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && originalRequest) {
      try {
        const refreshToken = Cookie.get("refreshToken");
        if (refreshToken) {
          const response = await axios.post(
            `${API_BASE_URL}${API_ENDPOINTS.AUTH.REFRESH}`,
            { refresh_token: refreshToken }
          );

          const { access_token, refresh_token } = response.data;

          // Update tokens
          Cookie.set("accessToken", access_token);
          Cookie.set("refreshToken", refresh_token);

          // Retry original request
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
          }
          return client(originalRequest);
        }
      } catch (refreshError) {
        // Clear tokens and redirect to login
        Cookie.remove("accessToken");
        Cookie.remove("refreshToken");
        window.location.href = "/auth/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default client;
