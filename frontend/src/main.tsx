
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./index.css";
  import "./styles/ayur-theme.css";
  import axios from "axios";
  import { API_BASE_URL, getStoredToken } from "./utils/constants";

  // The backend lives on a different domain in production, where its cookie
  // may be blocked as third-party — so always send the JWT as a Bearer header too.
  axios.defaults.withCredentials = true;
  axios.interceptors.request.use((config) => {
    const token = getStoredToken();
    const url = config.url || "";
    const isBackend = url.startsWith(API_BASE_URL) || (!/^https?:\/\//.test(url) && !!config.baseURL?.startsWith(API_BASE_URL));
    if (token && isBackend && !config.headers?.Authorization) {
      config.headers = config.headers || {};
      (config.headers as any).Authorization = `Bearer ${token}`;
    }
    return config;
  });

  createRoot(document.getElementById("root")!).render(<App />);
  