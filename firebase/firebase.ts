import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCUMDz1hDpWbOuNhk_FDEHwFDNat8VbWgE",
  authDomain: "doc-go.firebaseapp.com",
  projectId: "doc-go",
  storageBucket: "doc-go.firebasestorage.app",
  messagingSenderId: "261738403972",
  appId: "1:261738403972:web:6dd0701d219e7293d50ad1",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;