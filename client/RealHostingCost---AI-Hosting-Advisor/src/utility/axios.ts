
import axios, { type Method } from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

interface ApiCallOptions {
  url: string;
  method?: Method;
  data?: unknown;
  params?: Record<string, unknown>;
}

export const apiCall = async <T = unknown>(
  url,
  method = 'GET',
  data?,
  params?,
): Promise<T> => {
  const response = await api.request<T>({
    url,
    method,
    data,
    params,
  });

  return response.data;
};

export default api;
