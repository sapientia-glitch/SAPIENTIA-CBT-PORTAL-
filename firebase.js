
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCgJIHDebrCT01hiGS3HF-IkqNmpyNftvM",
    authDomain: "sapientia-cbt-portal.firebaseapp.com",
    projectId: "sapientia-cbt-portal",
    storageBucket: "sapientia-cbt-portal.firebasestorage.app",
    messagingSenderId: "313424548188",
    appId: "1:313424548188:web:c78ec279ae6e0e529d3199"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
