import axios from 'axios';

const baseURL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1').replace(/\/+$/, '');

export const api = axios.create({ baseURL, withCredentials: true, timeout: 20000 });

// access token lives in memory only, never in storage
let accessToken = null;
export const setAccessToken = (t) => { accessToken = t; };
export const getAccessToken = () => accessToken;

let onSessionExpired = () => {};
export const setSessionExpiredHandler = (fn) => { onSessionExpired = fn; };

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

// one refresh at a time; requests that 401 meanwhile wait in the queue
let refreshing = null;
const NO_RETRY = ['/auth/login', '/auth/refresh', '/auth/logout'];

export const refreshSession = () => {
  if (!refreshing) {
    refreshing = api
      .post('/auth/refresh')
      .then((res) => {
        setAccessToken(res.data.data.accessToken);
        return res.data.data;
      })
      .finally(() => { refreshing = null; });
  }
  return refreshing;
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    if (status === 401 && original && !original._retry && !NO_RETRY.some((p) => original.url?.startsWith(p))) {
      original._retry = true;
      try {
        await refreshSession();
        return api(original);
      } catch (refreshErr) {
        setAccessToken(null);
        onSessionExpired();
        return Promise.reject(refreshErr);
      }
    }
    return Promise.reject(error);
  },
);

/** A readable message from any API error. */
export const errorMessage = (err, fallback = 'Something went wrong. Please try again.') =>
  err?.response?.data?.message || (err?.code === 'ECONNABORTED' ? 'The server took too long to answer.' : err?.message === 'Network Error' ? 'Could not reach the server.' : fallback);
