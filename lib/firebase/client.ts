import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

export function getFirebaseApp() {
  const required = ['apiKey', 'authDomain', 'projectId', 'appId'] as const;
  if (required.some(key => !firebaseConfig[key])) {
    throw new Error('Missing Firebase environment variables. Set NEXT_PUBLIC_FIREBASE_* in the deployment environment.');
  }
  return getApps().some(app => app.name === '[DEFAULT]') ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

// Firestore rules deny browser reads/writes; reservations must use validated server routes.
export function getFirebaseDb() {
  return getFirestore(getFirebaseApp());
}

// Analytics is initialized only after consent.
