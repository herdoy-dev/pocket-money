import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyB5J61FU4iPYkStW8nGJgDSmafKftZ3c5I",
  authDomain: "pocket-money-71e00.firebaseapp.com",
  projectId: "pocket-money-71e00",
  storageBucket: "pocket-money-71e00.firebasestorage.app",
  messagingSenderId: "224255662818",
  appId: "1:224255662818:android:b7a1eafe65639c527adcbb",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export default app;
