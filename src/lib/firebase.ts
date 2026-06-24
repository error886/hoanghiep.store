/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Credentials derived from firebase-applet-config.json with environment variable override support
const metaEnv = (import.meta as any).env || {};
const firebaseConfig = {
  apiKey: metaEnv.VITE_FIREBASE_API_KEY || "AIzaSyDxLEdrHQLM3XIVPnhGzpSzO9ZbpZBxaCE",
  authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || "gen-lang-client-0488701404.firebaseapp.com",
  projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || "gen-lang-client-0488701404",
  storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || "gen-lang-client-0488701404.firebasestorage.app",
  messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || "556451921944",
  appId: metaEnv.VITE_FIREBASE_APP_ID || "1:556451921944:web:f6b7c319266a403e0a836d"
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore with the custom database ID from config or environment variable
const dbId = metaEnv.VITE_FIREBASE_DATABASE_ID || "ai-studio-60272412-8a62-44a7-ae4a-8c632ca31961";
export const db = getFirestore(app, dbId);

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

