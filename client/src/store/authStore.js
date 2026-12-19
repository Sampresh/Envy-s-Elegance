import { create } from 'zustand';
import { setAccessToken, setSessionExpiredHandler } from '@/services/api';
import { authService } from '@/services';

/** Auth state only. status: idle → loading → authed | guest */
export const useAuthStore = create((set, get) => ({
  user: null,
  status: 'idle',

  /** Restores a session from the refresh cookie, once per page load. */
  bootstrap: async () => {
    if (get().status !== 'idle') return;
    set({ status: 'loading' });
    try {
      const { user } = await authService.refresh();
      set({ user, status: 'authed' });
    } catch {
      setAccessToken(null);
      set({ user: null, status: 'guest' });
    }
  },

  login: async (credentials) => {
    const { user, accessToken } = await authService.login(credentials);
    setAccessToken(accessToken);
    set({ user, status: 'authed' });
    return user;
  },

  logout: async () => {
    try { await authService.logout(); } catch { /* cookie may already be gone */ }
    setAccessToken(null);
    set({ user: null, status: 'guest' });
  },

  expire: () => {
    setAccessToken(null);
    set({ user: null, status: 'guest' });
  },
}));

setSessionExpiredHandler(() => useAuthStore.getState().expire());
