import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDllR4lJPW5NF9wIsnc5uxmIGHSBMr2Go8",
  authDomain: "reactlinks-8cce7.firebaseapp.com",
  projectId: "reactlinks-8cce7",
  storageBucket: "reactlinks-8cce7.firebasestorage.app",
  messagingSenderId: "346078773128",
  appId: "1:346078773128:web:4ba31340b76e345612043d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };