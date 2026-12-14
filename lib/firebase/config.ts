import type { FirebaseOptions } from 'firebase/app';

// Public web configuration. Data access is controlled by Firebase rules and server authorization.
export const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyDrTVbOGdyt7Snfq98AdelaQPAWmWAlOz8',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'body-flow-507ed.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'body-flow-507ed',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'body-flow-507ed.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '959368818334',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:959368818334:web:25503e96f7b7fc85b2158f',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-MJTBQ1R407',
};
