/// <reference types="vite/client" />
import axios from "axios";
import { API_BASE_URL as BACKEND_URL, getStoredToken } from './constants';

const API = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token && !config.headers?.Authorization) {
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
