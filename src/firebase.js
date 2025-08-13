import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { setDoc, doc, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAhUAeH-lSgp9x2cxX6HT9Tvd_hoxBn798",
  authDomain: "netflix-clone-fe676.firebaseapp.com",
  projectId: "netflix-clone-fe676",
  storageBucket: "netflix-clone-fe676.firebasestorage.app",
  messagingSenderId: "823039198290",
  appId: "1:823039198290:web:8380c997051ebf73d1cb8b",
  measurementId: "G-PSMCE90X70"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.error(error);
    toast.error(error.code.split('/')[1].split('-').join(' '));

  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    toast.error(error.code.split('/')[1].split('-').join(' '));
  }
};

const logOut = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    toast.error(error.code.split('/')[1].split('-').join(' '))
  }
};

export { auth, db, login, signUp, logOut };
