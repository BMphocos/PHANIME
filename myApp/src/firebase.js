import { initializeApp } from "firebase/app";
import { addDoc, getFirestore,collection } from "firebase/firestore";
import { createUserWithEmailAndPassword,getAuth,signInWithEmailAndPassword, signOut } from "firebase/auth";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyDNfFaxaGdRVuj9XMRk-JJuQYRemupFMaI",
  authDomain: "phanime-9f019.firebaseapp.com",
  projectId: "phanime-9f019",
  storageBucket: "phanime-9f019.firebasestorage.app",
  messagingSenderId: "916209140403",
  appId: "1:916209140403:web:ac505b5291559f9f6066c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const result = await createUserWithEmailAndPassword(auth, email, password);
       const user = result.user;
       await addDoc(collection(db, "users"), {
        uid: user.uid,
        name,
        authProvider:"local",
        email,
       });
    } catch (error) {
       console.log(error)
       toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

const login = async (email,password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

const logout =()=>{
    signOut(auth);
}

export {auth,db,login,signup,logout};