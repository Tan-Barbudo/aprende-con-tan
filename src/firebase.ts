import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';

const isFirebaseConfigured = !!(firebaseConfig && firebaseConfig.apiKey);

let app;
let db: any = null;
let auth: any = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    auth = getAuth(app);
  } catch (error) {
    console.error("Error initializing Firebase");
  }
}

export { app, db, auth, isFirebaseConfigured };

// Standardized error handler matching System Skill requirements
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

// Never log raw errors, account details or document paths in the browser.
export function safeErrorCode(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : null;
  return typeof code === 'string' && /^(?:(?:auth|firestore)\/)?(?:permission-denied|unavailable|unauthenticated|not-found|failed-precondition|aborted|cancelled|deadline-exceeded|resource-exhausted|internal|unknown|network-request-failed|popup-closed-by-user|popup-blocked|unauthorized-domain|cancelled-popup-request|invalid-argument)$/.test(code) ? code : 'unknown';
}
export function handleFirestoreError(error: unknown, operationType: OperationType, _path: string | null) {
  console.error('Firestore Error:', operationType, safeErrorCode(error));
  throw new Error('No se pudo completar la operación.');
}
