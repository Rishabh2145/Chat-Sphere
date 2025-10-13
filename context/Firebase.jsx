import { initializeApp } from 'firebase/app'
import { createContext, useContext } from 'react'
import { getDatabase, ref, set } from 'firebase/database'
import { getFirestore} from 'firebase/firestore'
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'next/router'
export const Context = createContext(null)

export const useFirebase = () => {
    return useContext(Context)
}

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
    databaseURL: process.env.NEXT_PUBLIC_DATABASE_URL
}

export const Firebase = initializeApp(firebaseConfig);

export const auth = getAuth(Firebase);
export const db = getFirestore(Firebase);
const provider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        return result.user;
    } catch (error) {
        console.error("Google login error:", error.message);
        throw error;
    }
}

export const signUpWithEmail = async (email, password) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        console.error("Email signup error:", error.message);
        throw error;
    }
}

export const signInWithEmail = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        console.error("Email login error:", error.message);
        throw error;
    }
}

export const writeDatabase = (userId, name, email, phone) => {
    const db = getDatabase();
    set(ref(db, 'users/' + userId), {
        username: name,
        email: email,
        phone: phone
    });
}

export const FirebaseProvider = ({ children }) => {
    const router = useRouter()
    return (
        <Context.Provider value={{ signInWithGoogle, signInWithEmail, signUpWithEmail, writeDatabase }}>
            {children}
        </Context.Provider>
    )
}