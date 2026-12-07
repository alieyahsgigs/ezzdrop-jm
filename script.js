import { initializeApp } from 'firebase/app'
import { getAuth,createUserWithEmailAndPassword ,onAuthStateChange } from 'firebase/auth'
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC8TIHX-USEkqJbSXA5hUm9hLa4Gs-PMig",
  authDomain: "yaaddrop-45a09.firebaseapp.com",
  databaseURL: "https://yaaddrop-45a09-default-rtdb.firebaseio.com",
  projectId: "yaaddrop-45a09",
  storageBucket: "yaaddrop-45a09.firebasestorage.app",
  messagingSenderId: "843264405646",
  appId: "1:843264405646:web:2945628a07e81b77ad99df",
  measurementId: "G-BRWPSTKPZF"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
