// Firebase Configuration for DietBloom project
const firebaseConfig = {
  apiKey: "AIzaSyCGdTeetxwF59s7hWJATFV-qHNOJMHFAxM",
  authDomain: "dietbloom.firebaseapp.com",
  databaseURL: "https://dietbloom-default-rtdb.firebaseio.com",
  projectId: "dietbloom",
  storageBucket: "dietbloom.firebasestorage.app",
  messagingSenderId: "547047021583",
  appId: "1:547047021583:web:f9a8fedafef9ca7a81177a",
  measurementId: "G-VRXN9VJ0EW"
};

// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
