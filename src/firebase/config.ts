import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

let isFirebaseSupported = false;
let appRef: any = null;
let dbRef: any = null;
let authRef: any = null;

// Determine if the config is a real active Firebase config
const hasRealConfig = firebaseConfig && 
  firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== 'placeholder-api-key' &&
  firebaseConfig.projectId && 
  firebaseConfig.projectId !== 'placeholder-project';

if (hasRealConfig) {
  try {
    if (!getApps().length) {
      appRef = initializeApp(firebaseConfig);
    } else {
      appRef = getApp();
    }
    // Set up database (handling custom databaseId if provided)
    const dbId = (firebaseConfig as any).firestoreDatabaseId;
    dbRef = getFirestore(appRef, dbId);
    authRef = getAuth(appRef);
    isFirebaseSupported = true;
    console.log("Firebase initialized successfully with real configuration.");
  } catch (err) {
    console.warn("Firebase initialization failed. Falling back to local state.", err);
    isFirebaseSupported = false;
  }
} else {
  console.log("Firebase running in Local Emulation Mode (Configuration is placeholder).");
}

export const isFirebaseActive = isFirebaseSupported;
export const app = appRef;
export const db = dbRef;
export const auth = authRef;

// Connection test helper according to SKILL.md guidelines
export async function testConnection() {
  if (!isFirebaseActive || !db) return false;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration: Client is offline.");
    }
    return false;
  }
}

if (isFirebaseActive) {
  testConnection();
}

// Error handlers as defined in SKILL.md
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
      userId: authRef?.currentUser?.uid,
      email: authRef?.currentUser?.email,
      emailVerified: authRef?.currentUser?.emailVerified,
      isAnonymous: authRef?.currentUser?.isAnonymous,
      tenantId: authRef?.currentUser?.tenantId,
      providerInfo: authRef?.currentUser?.providerData?.map((provider: any) => ({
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
