// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAnDK5Zb2u5XrWp5tWanQ6FOi6Td9cgZDQ",
    authDomain: "contrastes-ab0f4.firebaseapp.com",
    projectId: "contrastes-ab0f4",
    storageBucket: "contrastes-ab0f4.firebasestorage.app",
    messagingSenderId: "997623152176",
    appId: "1:997623152176:web:8bfecd74ce51860d3e37f5",
    measurementId: "G-4E945H5SFD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);