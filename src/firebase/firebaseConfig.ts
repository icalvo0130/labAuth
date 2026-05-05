// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAvfEho3D6-Fv_RWMUMpTDZvENq7fl6SDs",
  authDomain: "websito-53d92.firebaseapp.com",
  projectId: "websito-53d92",
  storageBucket: "websito-53d92.firebasestorage.app",
  messagingSenderId: "85305713738",
  appId: "1:85305713738:web:a079d87d3723aae74eb2b3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const authService = getAuth(app);
