import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, firebaseEnabled } from "../lib/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState({ uid: "demo-farmer", email: "demo@cropdoctor.ai" });

  useEffect(() => {
    if (!firebaseEnabled || !auth) return undefined;
    return onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
  }, []);

  const value = useMemo(
    () => ({
      user,
      firebaseEnabled,
      login: async (email, password) => {
        if (!firebaseEnabled || !auth) {
          setUser({ uid: "demo-farmer", email });
          return;
        }
        await signInWithEmailAndPassword(auth, email, password);
      },
      register: async (email, password) => {
        if (!firebaseEnabled || !auth) {
          setUser({ uid: "demo-farmer", email });
          return;
        }
        await createUserWithEmailAndPassword(auth, email, password);
      },
      logout: async () => {
        if (firebaseEnabled && auth) await signOut(auth);
        setUser(null);
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
