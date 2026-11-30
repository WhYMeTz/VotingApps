// ============================================================================
// KONFIGURASI FIREBASE — WEB APP VOTING DESAIN KEMASAN CIBZY
// ============================================================================
// 
// PANDUAN CARA MENDAPATKAN KONFIGURASI INI:
// 1. Buka Firebase Console: https://console.firebase.google.com/
// 2. Klik "Add project" (atau pilih project yang sudah ada), beri nama misal: "cibzy-voting"
// 3. Masuk ke Project Overview > Klik ikon Web (</>) untuk menambahkan Web App.
// 4. Beri nama app (misal: "cibzy-web"), lalu klik "Register app".
// 5. Salin objek `firebaseConfig` yang tampil di layar dan ganti placeholder di bawah ini.
// 6. Masuk ke menu "Build" > "Firestore Database" di sidebar kiri:
//    - Klik "Create database"
//    - Pilih lokasi (misal: `asia-southeast2` Jakarta atau `asia-southeast1` Singapura)
//    - Mulai dalam "Production mode" atau "Test mode"
//    - Jangan lupa update Firestore Security Rules (lihat panduan di README.md).
// ============================================================================

export const firebaseConfig = {
  apiKey: "AIzaSyDa8DbKp8BFbTvP0r3HBImJEG3VFdWhAO4",
  authDomain: "cibzy-voting.firebaseapp.com",
  projectId: "cibzy-voting",
  storageBucket: "cibzy-voting.firebasestorage.app",
  messagingSenderId: "1049813898274",
  appId: "1:1049813898274:web:0df210800869a674ebe67b",
  measurementId: "G-KQ2C5J2WSV"
};

/**
 * Memeriksa apakah konfigurasi Firebase sudah diisi dengan data asli
 * atau masih berupa placeholder default.
 * @param {object} config 
 * @returns {boolean}
 */
export function isFirebaseConfigured(config = firebaseConfig) {
  if (!config) return false;
  const isPlaceholder =
    !config.apiKey ||
    config.apiKey === "YOUR_API_KEY" ||
    config.projectId === "YOUR_PROJECT_ID" ||
    config.projectId.includes("YOUR_PROJECT");
  return !isPlaceholder;
}
