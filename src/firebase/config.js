import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBXGWKP8iKVBuKCie7iwkbwwM2Tk_aebR8",
  authDomain: "web-blog-89062.firebaseapp.com",
  projectId: "web-blog-89062",
  storageBucket: "web-blog-89062.firebasestorage.app",
  messagingSenderId: "160306941375",
  appId: "1:160306941375:web:e6953cf82cf7874887a50a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
