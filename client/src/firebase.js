import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

// All values come from client/.env. The API key, authDomain and projectId
// must belong to the SAME Firebase project, otherwise Google sign-in fails.
const env = import.meta.env
const projectId = env.VITE_FIREBASE_PROJECT_ID

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || (projectId && `${projectId}.firebaseapp.com`),
  projectId,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

let auth = null
let provider = null

if (firebaseConfig.apiKey && firebaseConfig.authDomain) {
  const app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: "select_account" })
} else {
  console.warn("Firebase is not configured. Set VITE_FIREBASE_API_KEY and VITE_FIREBASE_PROJECT_ID in client/.env to enable Google sign-in.")
}

export { auth, provider }
