const DEFAULT_API_URL = "http://localhost:4000/api";

export const env = {
  apiBaseUrl: import.meta.env.VITE_API_URL?.trim() || DEFAULT_API_URL,
};
