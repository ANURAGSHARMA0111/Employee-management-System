
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpo1YBAC13nipmd7Z5F51UNaNESJQWkDA",
  authDomain: "emsystem-8f99d.firebaseapp.com",
  projectId: "emsystem-8f99d",
  storageBucket: "emsystem-8f99d.firebasestorage.app",
  messagingSenderId: "498685429726",
  appId: "1:498685429726:web:e1f50af406a472ac6f3f4f"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)