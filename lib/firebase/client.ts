import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

export function getFirebaseApp() {
  return getApps().some(app => app.name === '[DEFAULT]') ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

// Firestore rules deny browser reads/writes; reservations must use validated server routes.
export function getFirebaseDb() {
  return getFirestore(getFirebaseApp());
}

// Analytics is intentionally not initialized here; wire it only after consent.
