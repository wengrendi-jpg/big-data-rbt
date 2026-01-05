// ==========================================
// db.js - KONEKSI KE DATABASE PUSAT (FIREBASE)
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyAbJbGhnOnQ0Yvb0_8_5LWyMy2sTKAHQ-o",
  authDomain: "big-data-rbt.firebaseapp.com",
  projectId: "big-data-rbt",
  storageBucket: "big-data-rbt.firebasestorage.app",
  messagingSenderId: "553303946130",
  appId: "1:553303946130:web:6409bb17c35966c9d9074b"
};

// Mencegah error koneksi ganda
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore(); // Database Realtime

console.log("🔥 STATUS: TERHUBUNG KE CLOUD (ONLINE)");