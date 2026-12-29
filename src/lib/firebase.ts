import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { firebaseConfig } from "./firebase-config";

// 이 파일은 auth.tsx에서 필요할 때만 불러온다. 첫 화면 용량을 늘리지 않기 위해서다.
const auth = getAuth(initializeApp(firebaseConfig));

// 개발할 때만: 진짜 Google 계정 없이 Firebase Emulator로 시험한다.
if (import.meta.env.DEV && import.meta.env.VITE_AUTH_EMULATOR) {
  connectAuthEmulator(auth, import.meta.env.VITE_AUTH_EMULATOR);
}

export function watchUser(onChange: (user: User | null) => void) {
  return onAuthStateChanged(auth, onChange);
}

export async function openGoogleLogin() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  await signInWithPopup(auth, provider);
}

export function logout() {
  return signOut(auth);
}
