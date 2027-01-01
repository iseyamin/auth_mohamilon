// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
//danger
const firebaseConfig = {
  apiKey: "AIzaSyCS2FTdUBQVPBQ4M-jFhopSama0XUz5i0w",
  authDomain: "auth-mohamilon-4d1e3.firebaseapp.com",
  projectId: "auth-mohamilon-4d1e3",
  storageBucket: "auth-mohamilon-4d1e3.firebasestorage.app",
  messagingSenderId: "363914479695",
  appId: "1:363914479695:web:867359d278f0608d84823a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);