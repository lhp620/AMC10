// ─── Firebase Configuration ────────────────────────────────────────────────
// To enable Google login and cross-device progress sync:
//
//  1. Go to https://console.firebase.google.com/ and create a project
//  2. Click "Add app" → Web → register the app → copy the config below
//  3. In Firebase console: Authentication → Sign-in method → enable Google
//  4. In Firebase console: Firestore Database → Create database (production mode)
//  5. In Firestore: Rules tab → paste the contents of firestore.rules and publish
//  6. Replace the placeholder values below with your project's actual values
//
// Leave apiKey as "YOUR_API_KEY" to disable auth (site works fine without it).
// ───────────────────────────────────────────────────────────────────────────
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyD7bmWZolqtO5IWNveW3l7CrqJ036pbrgU",
    authDomain: "highschool-learning.firebaseapp.com",
    projectId: "highschool-learning",
    storageBucket: "highschool-learning.firebasestorage.app",
    messagingSenderId: "348666069413",
    appId: "1:348666069413:web:d81689272cd94d2f2c284c",
    measurementId: "G-GQGFN31BLQ"
};
