import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBGOAo0YRmp01hUos-BsbyPRFjlrxxrNXE",
  authDomain: "lodgemanager.firebaseapp.com",
  projectId: "lodgemanager",
  storageBucket: "lodgemanager.firebasestorage.app",
  messagingSenderId: "1009159400398",
  appId: "1:1009159400398:web:67f17391ac57956a5c199f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
