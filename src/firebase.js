// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCSJl48pvAuQwchQgT7rZbA2y9swusbQOQ",
    authDomain: "study-flow-7db7e.firebaseapp.com",
    projectId: "study-flow-7db7e",
    storageBucket: "study-flow-7db7e.firebasestorage.app",
    messagingSenderId: "847065137213",
    appId: "1:847065137213:web:928a0fe52dd6ac21e9ea54",
    measurementId: "G-PRCKXKQLKV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;