
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, getFirestore } from "firebase/firestore";
import { collection } from "firebase/firestore";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";




const firebaseConfig = {
  apiKey: "AIzaSyCf1-gOX9192cDL2nWeIb8Ialy9m87lOEQ",
  authDomain: "netflix-cone-f8621.firebaseapp.com",
  projectId: "netflix-cone-f8621",
  storageBucket: "netflix-cone-f8621.firebasestorage.app",
  messagingSenderId: "265119660569",
  appId: "1:265119660569:web:65e59c3167fec3e5940888"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(name, email, password)=>{
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc (collection(db, "user"), {
        uid: user.uid,
        name,
        authProvider:"local",
        email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const login =async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout = ()=>{
     signOut(auth);
}

export {auth, db, login, signup, logout};