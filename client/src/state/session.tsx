import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api, getToken, setToken } from '../api';
import type { Profile, User } from '../types';

const PROFILE_KEY = 'nfx.profile';

interface SessionValue {
  user: User | null;
  profiles: Profile[];
  profile: Profile | null;
  myList: string[];
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  selectProfile: (profile: Profile | null) => void;
  refreshProfiles: () => Promise<void>;
  setProfiles: (profiles: Profile[]) => void;
  toggleMyList: (titleId: string) => Promise<void>;
  refreshMyList: () => Promise<void>;
}

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [myList, setMyList] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const selectProfile = useCallback((next: Profile | null) => {
    setProfile(next);
    if (next) localStorage.setItem(PROFILE_KEY, next.id);
    else localStorage.removeItem(PROFILE_KEY);
  }, []);

  useEffect(() => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    api
      .me()
      .then((data) => {
        setUser(data.user);
        setProfiles(data.profiles);
        const savedId = localStorage.getItem(PROFILE_KEY);
        const saved = data.profiles.find((item) => item.id === savedId);
        if (saved) setProfile(saved);
      })
      .catch(() => {
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const refreshMyList = useCallback(async () => {
    if (!profile) return;
    const data = await api.list(profile.id);
    setMyList(data.ids);
  }, [profile]);

  useEffect(() => {
    if (profile) void refreshMyList();
    else setMyList([]);
  }, [profile, refreshMyList]);

  const value = useMemo<SessionValue>(
    () => ({
      user,
      profiles,
      profile,
      myList,
      loading,
      login: async (email, password) => {
        const session = await api.login(email, password);
        setToken(session.token);
        setUser(session.user);
        setProfiles(session.profiles);
      },
      signup: async (email, password) => {
        const session = await api.signup(email, password);
        setToken(session.token);
        setUser(session.user);
        setProfiles(session.profiles);
      },
      logout: () => {
        setToken(null);
        localStorage.removeItem(PROFILE_KEY);
        setUser(null);
        setProfiles([]);
        setProfile(null);
      },
      selectProfile,
      refreshProfiles: async () => {
        const data = await api.me();
        setProfiles(data.profiles);
      },
      setProfiles,
      toggleMyList: async (titleId: string) => {
        if (!profile) return;
        const inList = myList.includes(titleId);
        const data = inList ? await api.removeFromList(profile.id, titleId) : await api.addToList(profile.id, titleId);
        setMyList(data.ids);
      },
      refreshMyList,
    }),
    [user, profiles, profile, myList, loading, selectProfile, refreshMyList],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession must be used inside SessionProvider');
  return value;
}
