import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

// Optionally import the services that you want to use
// import {...} from 'firebase/database';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCQTjQk6_T3cMusnnq8c56b8VizoKK3q0U",
  authDomain: "mavello-e-commerce-app.firebaseapp.com",
  projectId: "mavello-e-commerce-app",
  storageBucket: "mavello-e-commerce-app.firebasestorage.app",
  messagingSenderId: "276747906024",
  appId: "1:276747906024:web:12978f88c172651457925d"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const db = getFirestore(app)

export { auth, db}

// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
