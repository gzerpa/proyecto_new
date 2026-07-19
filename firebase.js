import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA0EVyI7SQEpwil-9Z_abakL6wCwy93Ja0",
  authDomain: "proyecto-2345.firebaseapp.com",
  projectId: "proyecto-2345",
  storageBucket: "proyecto-2345.firebasestorage.app",
  messagingSenderId: "1049868360429",
  appId: "1:1049868360429:web:ad89c431aaa44e8f740ae4",
  measurementId: "G-XKH2WKJQD0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);