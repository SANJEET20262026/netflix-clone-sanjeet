import type { HomeResponse, Profile, ProgressEntry, Title, User } from './types';

const TOKEN_KEY = 'nfx.token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const response = await fetch(`/api${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });
  if (response.status === 204) return undefined as T;
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error((payload as { error?: string }).error ?? 'Something went wrong');
  return payload as T;
}

export interface Session {
  token: string;
  user: User;
  profiles: Profile[];
}

export const api = {
  signup: (email: string, password: string) =>
    request<Session>('/auth/signup', { method: 'POST', body: JSON.stringify({ email, password }) }),
  login: (email: string, password: string) =>
    request<Session>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  me: () => request<{ user: User; profiles: Profile[] }>('/auth/me'),
  createProfile: (name: string, avatar: string, isKids: boolean) =>
    request<{ profiles: Profile[] }>('/profiles', { method: 'POST', body: JSON.stringify({ name, avatar, isKids }) }),
  deleteProfile: (id: string) => request<{ profiles: Profile[] }>(`/profiles/${id}`, { method: 'DELETE' }),
  home: (profileId: string) => request<HomeResponse>(`/catalog/home?profileId=${profileId}`),
  browse: (params: { kind?: string; genre?: string }) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => Boolean(value)) as string[][]);
    return request<{ titles: Title[] }>(`/catalog/browse?${query.toString()}`);
  },
  genres: () => request<{ genres: string[] }>('/catalog/genres'),
  search: (q: string) => request<{ titles: Title[] }>(`/catalog/search?q=${encodeURIComponent(q)}`),
  title: (id: string) => request<{ title: Title; similar: Title[] }>(`/catalog/titles/${id}`),
  list: (profileId: string) => request<{ ids: string[]; titles: Title[] }>(`/list?profileId=${profileId}`),
  addToList: (profileId: string, titleId: string) =>
    request<{ ids: string[] }>('/list', { method: 'POST', body: JSON.stringify({ profileId, titleId }) }),
  removeFromList: (profileId: string, titleId: string) =>
    request<{ ids: string[] }>(`/list/${titleId}?profileId=${profileId}`, { method: 'DELETE' }),
  progress: (profileId: string) => request<{ progress: ProgressEntry[] }>(`/progress?profileId=${profileId}`),
  saveProgress: (profileId: string, titleId: string, seconds: number, duration: number) =>
    request<void>('/progress', { method: 'POST', body: JSON.stringify({ profileId, titleId, seconds, duration }) }),
};
