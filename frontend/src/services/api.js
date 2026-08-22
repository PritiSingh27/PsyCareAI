import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  withCredentials: true, // Send cookies like refreshToken along with requests
});

// Request Interceptor: Attach access token from localStorage (or in-memory store)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle errors, e.g. token refresh on 401
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 Unauthorized and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // Placeholder for refresh token call (implemented in Phase 2)
        // const { data } = await axios.post("/auth/refresh");
        // localStorage.setItem("token", data.accessToken);
        // originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        // return api(originalRequest);
      } catch (refreshError) {
        // Handle failed refresh, e.g., redirect to login
        // localStorage.removeItem("token");
        // window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;