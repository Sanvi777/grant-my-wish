import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD3JqbC4dT7uMSGrFT-oMd-kFPRFfmyJfIs",
  authDomain: "grant-my-wish.firebaseapp.com",
  projectId: "grant-my-wish",
  storageBucket: "grant-my-wish.firebasestorage.app",
  messagingSenderId: "728018644439",
  appId: "1:728018644439:web:b233330558168d4b87df92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
