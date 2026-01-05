import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcESZEDDHIEDkHVyYA62TEWLodJ6RfVjA",
  authDomain: "tappay-10a13.firebaseapp.com",
  projectId: "tappay-10a13",
  storageBucket: "tappay-10a13.firebasestorage.app",
  messagingSenderId: "715459537068",
  appId: "1:715459537068:web:be904556d28ec296b1d709"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
