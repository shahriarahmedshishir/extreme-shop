import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCBmAaZs1g4a_aZ1cjgFJjLWnQoWpt90iA",
  authDomain: "extreme-shop-55fae.firebaseapp.com",
  projectId: "extreme-shop-55fae",
  storageBucket: "extreme-shop-55fae.firebasestorage.app",
  messagingSenderId: "704692823715",
  appId: "1:704692823715:web:957c393bd180a869fcc116",
};
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export default auth;
