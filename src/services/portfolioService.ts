import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  query, 
  where 
} from "firebase/firestore";
import { db, auth } from "../firebase";
import { PortfolioPage } from "../types";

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
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const COLLECTION_NAME = "portfolios";

/**
 * Recursively remove or convert undefined values to prevent Firestore setDoc errors.
 */
export function sanitizeForFirestore<T>(data: T): T {
  if (data === undefined) {
    return null as unknown as T;
  }
  if (data === null || typeof data !== 'object') {
    return data;
  }
  if (Array.isArray(data)) {
    return data.map(item => sanitizeForFirestore(item)) as unknown as T;
  }
  const cleanObj: Record<string, any> = {};
  for (const [key, value] of Object.entries(data as Record<string, any>)) {
    if (value !== undefined) {
      cleanObj[key] = sanitizeForFirestore(value);
    }
  }
  return cleanObj as T;
}

/**
 * Save or update a portfolio project directly in Firebase Firestore.
 */
export async function savePortfolioToFirestore(portfolio: PortfolioPage): Promise<PortfolioPage> {
  const currentUserId = portfolio.userId || auth.currentUser?.uid || "demo-user";
  const docId = portfolio.id || `port_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  
  // Ensure the document adheres strictly to the required schema
  const rawPayload: PortfolioPage = {
    ...portfolio,
    id: docId,
    userId: currentUserId,
    publishedAt: portfolio.publishedAt || new Date().toISOString(),
  };

  const cleanPayload = sanitizeForFirestore(rawPayload);

  const docRef = doc(db, COLLECTION_NAME, docId);
  try {
    await setDoc(docRef, cleanPayload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTION_NAME}/${docId}`);
  }

  // Update local storage cache
  try {
    const cacheKey = `datastride_portfolios_${currentUserId}`;
    const cached = localStorage.getItem(cacheKey);
    let list: PortfolioPage[] = cached ? JSON.parse(cached) : [];
    const existingIndex = list.findIndex(p => p.id === docId || (p.slug && p.slug === cleanPayload.slug));
    if (existingIndex >= 0) {
      list[existingIndex] = cleanPayload;
    } else {
      list.unshift(cleanPayload);
    }
    localStorage.setItem(cacheKey, JSON.stringify(list));
    localStorage.setItem("datastride_last_saved_portfolio_slug", cleanPayload.slug);
    localStorage.setItem("datastride_last_saved_portfolio_id", cleanPayload.id);
  } catch (e) {
    // ignore cache error
  }

  return cleanPayload;
}

/**
 * Fetch all saved portfolio projects belonging to the specified user from Firestore.
 */
export async function fetchUserPortfoliosFromFirestore(userId: string): Promise<PortfolioPage[]> {
  const targetUserId = userId || auth.currentUser?.uid || "demo-user";
  const colRef = collection(db, COLLECTION_NAME);
  
  try {
    const q = query(colRef, where("userId", "==", targetUserId));
    const snapshot = await getDocs(q);
    const list: PortfolioPage[] = [];
    
    snapshot.forEach(docSnap => {
      if (docSnap.exists()) {
        list.push(docSnap.data() as PortfolioPage);
      }
    });

    // Sort newest first
    list.sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());

    // Update local storage cache with freshest Firestore data
    try {
      localStorage.setItem(`datastride_portfolios_${targetUserId}`, JSON.stringify(list));
    } catch (e) {
      // ignore
    }

    return list;
  } catch (error) {
    // If Firestore permission or network error occurs, record with skill handler and check local cache
    try {
      handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
    } catch (loggedErr) {
      console.warn("Firestore list query error, reading from local cache:", loggedErr);
    }

    const localCached = localStorage.getItem(`datastride_portfolios_${targetUserId}`);
    if (localCached) {
      try {
        const parsed: PortfolioPage[] = JSON.parse(localCached);
        parsed.sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());
        return parsed;
      } catch (e) {
        return [];
      }
    }
    return [];
  }
}

/**
 * Fetch a single portfolio project by slug or ID from Firestore.
 */
export async function getPortfolioFromFirestoreBySlugOrId(slugOrId: string, userId?: string): Promise<PortfolioPage | null> {
  if (!slugOrId) return null;

  // 1. Try directly by doc ID
  try {
    const docRef = doc(db, COLLECTION_NAME, slugOrId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as PortfolioPage;
    }
  } catch (err) {
    console.warn("Notice: Doc lookup by ID:", err);
  }

  // 2. Try querying by slug
  try {
    const colRef = collection(db, COLLECTION_NAME);
    const q = query(colRef, where("slug", "==", slugOrId));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return snapshot.docs[0].data() as PortfolioPage;
    }
  } catch (err) {
    console.warn("Notice: Query by slug:", err);
  }

  // 3. Fallback to cache if offline
  const targetUserId = userId || auth.currentUser?.uid || "demo-user";
  const localCached = localStorage.getItem(`datastride_portfolios_${targetUserId}`) || localStorage.getItem("datastride_portfolios_demo-user");
  if (localCached) {
    try {
      const list: PortfolioPage[] = JSON.parse(localCached);
      const match = list.find(p => p.slug === slugOrId || p.id === slugOrId);
      if (match) return match;
    } catch (e) {
      // ignore
    }
  }

  return null;
}

/**
 * Delete a portfolio project from Firestore.
 */
export async function deletePortfolioFromFirestore(projectId: string, userId?: string): Promise<void> {
  if (!projectId) return;
  const targetUserId = userId || auth.currentUser?.uid || "demo-user";

  const docRef = doc(db, COLLECTION_NAME, projectId);
  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTION_NAME}/${projectId}`);
  }

  // Update local cache
  try {
    const cacheKey = `datastride_portfolios_${targetUserId}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const list: PortfolioPage[] = JSON.parse(cached);
      const filtered = list.filter(p => p.id !== projectId && p.slug !== projectId);
      localStorage.setItem(cacheKey, JSON.stringify(filtered));
    }
  } catch (e) {
    // ignore
  }
}
