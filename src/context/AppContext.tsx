import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, testConnection } from '../firebase/config';
import {
  loadOrCreateUserProgress,
  saveQuizResultToCloud,
  saveUserProgressToCloud,
  signInWithGoogle,
  signOutUser,
} from '../firebase/service';
import { computeLevelFromXp, computeUnlockedBadges } from '../utils/questLogic';
import type { Lang, PageId, UserProgressState } from '../types';

const STORAGE_PROGRESS_KEY = 'egypt360_progress_v1';
const STORAGE_LANG_KEY = 'egypt360_lang_v1';

const VALID_PAGES: readonly PageId[] = [
  'home',
  'academy',
  'hieroglyphs',
  'timeline',
  'kings',
  'museum',
  'map',
  'historian',
  'quest',
  'discover',
  'galleries',
  'images-library',
];

function readPageFromHash(): PageId {
  try {
    const hash = window.location.hash.replace(/^#\/?/, '').trim();
    if (VALID_PAGES.includes(hash as PageId)) {
      return hash as PageId;
    }
  } catch {
    // ignore hash access errors
  }
  return 'home';
}

const DEFAULT_PROGRESS: UserProgressState = {
  displayName: 'زائر EGYPT 360',
  xp: 0,
  level: 1,
  badges: [],
  completedEras: [],
  certificates: [],
  completedQuests: [],
};

function readLocalProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : DEFAULT_PROGRESS.displayName,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      level: typeof parsed.level === 'number' ? parsed.level : 1,
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      completedEras: Array.isArray(parsed.completedEras) ? parsed.completedEras : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      completedQuests: Array.isArray(parsed.completedQuests) ? parsed.completedQuests : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  currentPage: PageId;
  navigate: (page: PageId, opts?: { eraId?: string; siteId?: string }) => void;
  selectedEraId: string;
  setSelectedEraId: (id: string) => void;
  selectedSiteId: string | null;
  setSelectedSiteId: (id: string | null) => void;
  user: User | null;
  authReady: boolean;
  authError: string | null;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  progress: UserProgressState;
  awardProgress: (opts: {
    xpDelta: number;
    completedEraId?: string;
    completedQuestId?: string;
    certificateId?: string;
  }) => Promise<void>;
  recordQuizAttempt: (eraId: string, score: number, total: number, xpEarned: number) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [selectedEraId, setSelectedEraId] = useState<string>('old-kingdom');
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgressState>(() => readLocalProgress());

  useEffect(() => {
    testConnection();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        try {
          const local = readLocalProgress();
          const cloudProgress = await loadOrCreateUserProgress(
            firebaseUser.uid,
            firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Explorer',
            local,
          );
          setProgress(cloudProgress);
          localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(cloudProgress));
        } catch (err) {
          console.error('Could not sync cloud profile:', err);
        }
      }
    });
    return unsubscribe;
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const navigate = useCallback(
    (page: PageId, opts?: { eraId?: string; siteId?: string }) => {
      if (opts?.eraId) setSelectedEraId(opts.eraId);
      if (opts?.siteId !== undefined) setSelectedSiteId(opts.siteId);
      setCurrentPage(page);
      try {
        const nextHash = page === 'home' ? '' : `#${page}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash || window.location.pathname + window.location.search);
        }
      } catch {
        // ignore history API errors in restricted iframes
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const loginWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed';
      setAuthError(msg);
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthError(null);
    await signOutUser();
  }, []);

  const awardProgress = useCallback(
    async (opts: {
      xpDelta: number;
      completedEraId?: string;
      completedQuestId?: string;
      certificateId?: string;
    }) => {
      setProgress((prev) => {
        const nextXp = prev.xp + Math.max(0, Math.round(opts.xpDelta));
        const nextLevel = computeLevelFromXp(nextXp);
        const completedEras =
          opts.completedEraId && !prev.completedEras.includes(opts.completedEraId)
            ? [...prev.completedEras, opts.completedEraId]
            : prev.completedEras;
        const completedQuests =
          opts.completedQuestId && !prev.completedQuests.includes(opts.completedQuestId)
            ? [...prev.completedQuests, opts.completedQuestId]
            : prev.completedQuests;
        const certificates =
          opts.certificateId && !prev.certificates.includes(opts.certificateId)
            ? [...prev.certificates, opts.certificateId]
            : prev.certificates;
        const badges = computeUnlockedBadges({
          xp: nextXp,
          completedEras,
          completedQuests,
          existingBadges: prev.badges,
        });

        const nextState: UserProgressState = {
          ...prev,
          xp: nextXp,
          level: nextLevel,
          completedEras,
          completedQuests,
          certificates,
          badges,
        };

        try {
          localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(nextState));
        } catch {
          // ignore
        }

        if (auth.currentUser && auth.currentUser.emailVerified) {
          saveUserProgressToCloud(auth.currentUser.uid, nextState).catch((err) =>
            console.error('Failed cloud progress save:', err),
          );
        }

        return nextState;
      });
    },
    [],
  );

  const recordQuizAttempt = useCallback(
    async (eraId: string, score: number, total: number, xpEarned: number) => {
      if (auth.currentUser && auth.currentUser.emailVerified) {
        try {
          await saveQuizResultToCloud(auth.currentUser.uid, eraId, score, total, xpEarned);
        } catch (err) {
          console.error('Failed saving quiz result:', err);
        }
      }
    },
    [],
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        currentPage,
        navigate,
        selectedEraId,
        setSelectedEraId,
        selectedSiteId,
        setSelectedSiteId,
        user,
        authReady,
        authError,
        loginWithGoogle,
        logout,
        progress,
        awardProgress,
        recordQuizAttempt,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
