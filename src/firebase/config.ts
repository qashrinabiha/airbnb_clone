// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmL8qN1duaKKCozgDDuAS-MpdRwXGlACY",
  authDomain: "airbnb-clone-dec80.firebaseapp.com",
  projectId: "airbnb-clone-dec80",
  storageBucket: "airbnb-clone-dec80.firebasestorage.app",
  messagingSenderId: "520894379061",
  appId: "1:520894379061:web:92d1cc9a19815b578d2d7c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth: Auth = getAuth(app);