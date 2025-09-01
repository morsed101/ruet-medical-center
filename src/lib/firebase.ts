// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "new-prototype-xjwep",
  appId: "1:62096319079:web:6ec3b83ffcc958d5c7aac2",
  storageBucket: "new-prototype-xjwep.firebasestorage.app",
  apiKey: "AIzaSyDo4ESpA21RZhivp1RepaZ7nlIR5hkeCaY",
  authDomain: "new-prototype-xjwep.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "62096319079"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
