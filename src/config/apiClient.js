import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
  // 60-second timeout to accommodate future Vector DB indexing + LLM RAG synthesis
  timeout: Number(import.meta.env.VITE_API_TIMEOUT_MS) || 60000,
  headers: {
    Accept: 'application/json',
  },
});

// Request interceptor: Attach future JWT/API Key headers automatically
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Normalize backend errors for clean UI alerts
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.message ||
      'Unable to reach the Stock Analyser RAG engine.';
    return Promise.reject(new Error(message));
  }
);

export default apiClient;