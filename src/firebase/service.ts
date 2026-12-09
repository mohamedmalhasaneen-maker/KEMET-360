import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, db, googleProvider } from './config';
import type { LeaderboardEntry, UserProgressState } from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutUser() {
  return signOut(auth);
}

export async function loadOrCreateUserProgress(
  uid: string,
  displayName: string,
  fallbackLocal: UserProgressState,
): Promise<UserProgressState> {
  const safeName = (displayName || 'Explorer').slice(0, 80);
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) {
      const data = snap.data();
      return {
        displayName: typeof data.displayName === 'string' ? data.displayName : safeName,
        xp: typeof data.xp === 'number' ? data.xp : 0,
        level: typeof data.level === 'number' ? data.level : 1,
        badges: Array.isArray(data.badges) ? data.badges : [],
        completedEras: Array.isArray(data.completedEras) ? data.completedEras : [],
        certificates: Array.isArray(data.certificates) ? data.certificates : [],
        completedQuests: fallbackLocal.completedQuests,
      };
    }

    const initialPayload = {
      uid,
      displayName: safeName,
      xp: Math.min(1000000, Math.max(0, Math.floor(fallbackLocal.xp))),
      level: Math.min(100, Math.max(1, Math.floor(fallbackLocal.level))),
      badges: fallbackLocal.badges.slice(0, 30),
      completedEras: fallbackLocal.completedEras.slice(0, 20),
      certificates: fallbackLocal.certificates.slice(0, 20),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', uid), initialPayload);
    await syncLeaderboardEntry(uid, {
      ...fallbackLocal,
      displayName: safeName,
    });
    return {
      ...fallbackLocal,
      displayName: safeName,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserProgressToCloud(
  uid: string,
  progress: UserProgressState,
  isNew = false,
): Promise<void> {
  const safeName = (progress.displayName || 'Explorer').slice(0, 80);
  const path = `users/${uid}`;
  try {
    const payload = {
      uid,
      displayName: safeName,
      xp: Math.min(1000000, Math.max(0, Math.floor(progress.xp))),
      level: Math.min(100, Math.max(1, Math.floor(progress.level))),
      badges: progress.badges.slice(0, 30),
      completedEras: progress.completedEras.slice(0, 20),
      certificates: progress.certificates.slice(0, 20),
      ...(isNew ? { createdAt: serverTimestamp() } : {}),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', uid), payload, { merge: true });
    await syncLeaderboardEntry(uid, { ...progress, displayName: safeName });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncLeaderboardEntry(
  uid: string,
  progress: UserProgressState,
): Promise<void> {
  const path = `leaderboard/${uid}`;
  try {
    await setDoc(
      doc(db, 'leaderboard', uid),
      {
        uid,
        displayName: (progress.displayName || 'Explorer').slice(0, 80),
        xp: Math.min(1000000, Math.max(0, Math.floor(progress.xp))),
        level: Math.min(100, Math.max(1, Math.floor(progress.level))),
        badgesCount: Math.min(30, Math.max(0, progress.badges.length)),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveQuizResultToCloud(
  uid: string,
  eraId: string,
  score: number,
  total: number,
  xpEarned: number,
): Promise<void> {
  const resultId = `${eraId}-${Date.now()}`.replace(/[^a-zA-Z0-9_-]/g, '_');
  const path = `users/${uid}/quizResults/${resultId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'quizResults', resultId), {
      userId: uid,
      eraId: eraId.slice(0, 64),
      score: Math.max(0, Math.min(100, Math.floor(score))),
      total: Math.max(1, Math.min(100, Math.floor(total))),
      xpEarned: Math.max(0, Math.min(5000, Math.floor(xpEarned))),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveHistorianChatToCloud(
  uid: string,
  question: string,
  answer: string,
  mode: 'simple' | 'academic',
  lang: 'ar' | 'en',
): Promise<void> {
  const chatId = `chat-${Date.now()}`;
  const path = `users/${uid}/historianChats/${chatId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'historianChats', chatId), {
      userId: uid,
      question: question.slice(0, 1000),
      answer: answer.slice(0, 6000),
      mode,
      lang,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchLeaderboardTop(): Promise<LeaderboardEntry[]> {
  if (!auth.currentUser) {
    return [];
  }
  const path = 'leaderboard';
  try {
    const q = query(
      collection(db, 'leaderboard'),
      where('xp', '>=', 0),
      orderBy('xp', 'desc'),
      limit(10),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid ?? d.id),
        displayName: String(data.displayName ?? 'Explorer'),
        xp: Number(data.xp ?? 0),
        level: Number(data.level ?? 1),
        badgesCount: Number(data.badgesCount ?? 0),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
