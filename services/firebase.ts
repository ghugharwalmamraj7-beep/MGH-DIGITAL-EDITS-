import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from '../config';

let auth: Auth | null = null;
let db: Firestore | null = null;

// Initialize Firebase only if the config has been filled out
if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
  try {
    let app: FirebaseApp;
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApps()[0];
    }
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.warn("Firebase is not configured. Please update config.ts with your project details. Auth and Firestore features will be disabled.");
}

export { auth, db };
