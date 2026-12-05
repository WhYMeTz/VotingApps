// ============================================================================
// APP.JS — LOGIKA APLIKASI VOTING DESAIN KEMASAN CIBZY (ES MODULES)
// ============================================================================

import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js?v=3.0';

// Firebase v11 CDN (Modular SDK)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

// ============================================================================
// 1. DEFINISI 4 KATEGORI RASA & OPSI DESAIN KEMASAN
// ============================================================================
export const CATEGORIES = [
  {
    id: 'butterSweet',
    name: 'Butter Sweet',
    shortName: 'Butter Sweet',
    folder: 'assets/1_Butter_Sweet',
    catalogImage: 'assets/0_Katalog_Siap_Share_WA/Katalog_1_Butter_Sweet.jpg',
    filePrefix: 'ButterSweet_Opsi_',
    optionsCount: 10, // A s/d J
    options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
    theme: {
      accent: 'amber',
      headerBg: 'bg-gradient-to-r from-amber-500 to-yellow-500',
      headerText: 'text-white',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
      activeBorder: 'border-amber-500 ring-2 ring-amber-400/40 bg-amber-50/20',
      selectedRadio: 'bg-amber-500 border-amber-500 text-white',
      dotColor: 'bg-amber-500 border-amber-600',
      progressFill: 'bg-amber-500',
      cardTag: 'bg-amber-50 text-amber-800',
      champBorder: 'border-amber-300 bg-amber-50/50',
    }
  },
  {
    id: 'originalAsin',
    name: 'Original / Asin / Salted',
    shortName: 'Original / Asin',
    folder: 'assets/2_Original_Asin_Salted',
    catalogImage: 'assets/0_Katalog_Siap_Share_WA/Katalog_2_Original_Asin_Salted.jpg',
    filePrefix: 'OriginalAsin_Opsi_',
    optionsCount: 8, // A s/d H
    options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
    theme: {
      accent: 'blue',
      headerBg: 'bg-gradient-to-r from-blue-600 to-sky-500',
      headerText: 'text-white',
      badgeBg: 'bg-blue-100 text-blue-900 border-blue-300',
      activeBorder: 'border-blue-600 ring-2 ring-blue-500/40 bg-blue-50/20',
      selectedRadio: 'bg-blue-600 border-blue-600 text-white',
      dotColor: 'bg-blue-600 border-blue-700',
      progressFill: 'bg-blue-600',
      cardTag: 'bg-blue-50 text-blue-800',
      champBorder: 'border-blue-300 bg-blue-50/50',
    }
  },
  {
    id: 'barbeque',
    name: 'Barbeque',
    shortName: 'Barbeque',
    folder: 'assets/3_Barbeque',
    catalogImage: 'assets/0_Katalog_Siap_Share_WA/Katalog_3_Barbeque.jpg',
    filePrefix: 'Barbeque_Opsi_',
    optionsCount: 3, // A s/d C
    options: ['A', 'B', 'C'],
    theme: {
      accent: 'red',
      headerBg: 'bg-gradient-to-r from-red-600 to-orange-500',
      headerText: 'text-white',
      badgeBg: 'bg-red-100 text-red-900 border-red-300',
      activeBorder: 'border-red-600 ring-2 ring-red-500/40 bg-red-50/20',
      selectedRadio: 'bg-red-600 border-red-600 text-white',
      dotColor: 'bg-red-600 border-red-700',
      progressFill: 'bg-red-600',
      cardTag: 'bg-red-50 text-red-800',
      champBorder: 'border-red-300 bg-red-50/50',
    }
  },
  {
    id: 'spicySmokedBeef',
    name: 'Spicy Smoked Beef',
    shortName: 'Spicy Smoked Beef',
    folder: 'assets/4_Spicy_Smoked_Beef',
    catalogImage: 'assets/0_Katalog_Siap_Share_WA/Katalog_4_Spicy_Smoked_Beef.jpg',
    filePrefix: 'SpicySmokedBeef_Opsi_',
    optionsCount: 2, // A s/d B
    options: ['A', 'B'],
    theme: {
      accent: 'purple',
      headerBg: 'bg-gradient-to-r from-purple-600 to-fuchsia-600',
      headerText: 'text-white',
      badgeBg: 'bg-purple-100 text-purple-900 border-purple-300',
      activeBorder: 'border-purple-600 ring-2 ring-purple-500/40 bg-purple-50/20',
      selectedRadio: 'bg-purple-600 border-purple-600 text-white',
      dotColor: 'bg-purple-600 border-purple-700',
      progressFill: 'bg-purple-600',
      cardTag: 'bg-purple-50 text-purple-800',
      champBorder: 'border-purple-300 bg-purple-50/50',
    }
  }
];

export const CATEGORIES_BATCH_2 = [
  {
    id: 'balado',
    name: 'Balado',
    shortName: 'Balado',
    emoji: '🌶️',
    badgeShort: 'BLD',
    folder: 'assets_batch2/1_Balado',
    catalogImage: 'assets_batch2/0_Katalog_Siap_Share_WA/Katalog_1_Balado.jpg',
    filePrefix: 'Balado_Opsi_',
    optionsCount: 9, // A s/d I
    options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
    theme: {
      accent: 'orange',
      headerBg: 'bg-gradient-to-r from-orange-600 to-amber-500',
      headerText: 'text-white',
      badgeBg: 'bg-orange-100 text-orange-900 border-orange-300',
      activeBorder: 'border-orange-600 ring-2 ring-orange-500/40 bg-orange-50/20',
      selectedRadio: 'bg-orange-600 border-orange-600 text-white',
      dotColor: 'bg-orange-600 border-orange-700',
      progressFill: 'bg-orange-600',
      cardTag: 'bg-orange-50 text-orange-800',
      champBorder: 'border-orange-300 bg-orange-50/50',
    }
  },
  {
    id: 'barbeque',
    name: 'Barbeque',
    shortName: 'Barbeque',
    emoji: '🍖',
    badgeShort: 'BBQ',
    folder: 'assets_batch2/2_Barbeque',
    catalogImage: 'assets_batch2/0_Katalog_Siap_Share_WA/Katalog_2_Barbeque.jpg',
    filePrefix: 'Barbeque_Opsi_',
    optionsCount: 8, // A s/d H
    options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
    theme: {
      accent: 'red',
      headerBg: 'bg-gradient-to-r from-red-600 to-orange-500',
      headerText: 'text-white',
      badgeBg: 'bg-red-100 text-red-900 border-red-300',
      activeBorder: 'border-red-600 ring-2 ring-red-500/40 bg-red-50/20',
      selectedRadio: 'bg-red-600 border-red-600 text-white',
      dotColor: 'bg-red-600 border-red-700',
      progressFill: 'bg-red-600',
      cardTag: 'bg-red-50 text-red-800',
      champBorder: 'border-red-300 bg-red-50/50',
    }
  },
  {
    id: 'spicySmokedBeef',
    name: 'Spicy Smoked Beef',
    shortName: 'Spicy Beef',
    emoji: '🥩',
    badgeShort: 'Spicy',
    folder: 'assets_batch2/3_Spicy_Smoked_Beef',
    catalogImage: 'assets_batch2/0_Katalog_Siap_Share_WA/Katalog_3_Spicy_Smoked_Beef.jpg',
    filePrefix: 'SpicySmokedBeef_Opsi_',
    optionsCount: 7, // A s/d G
    options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
    theme: {
      accent: 'purple',
      headerBg: 'bg-gradient-to-r from-purple-600 to-fuchsia-600',
      headerText: 'text-white',
      badgeBg: 'bg-purple-100 text-purple-900 border-purple-300',
      activeBorder: 'border-purple-600 ring-2 ring-purple-500/40 bg-purple-50/20',
      selectedRadio: 'bg-purple-600 border-purple-600 text-white',
      dotColor: 'bg-purple-600 border-purple-700',
      progressFill: 'bg-purple-600',
      cardTag: 'bg-purple-50 text-purple-800',
      champBorder: 'border-purple-300 bg-purple-50/50',
    }
  },
  {
    id: 'butterSweet',
    name: 'Butter Sweet',
    shortName: 'Butter Sweet',
    emoji: '🧈',
    badgeShort: 'BS',
    folder: 'assets_batch2/4_Butter_Sweet',
    catalogImage: 'assets_batch2/0_Katalog_Siap_Share_WA/Katalog_4_Butter_Sweet.jpg',
    filePrefix: 'ButterSweet_Opsi_',
    optionsCount: 5, // A s/d E
    options: ['A', 'B', 'C', 'D', 'E'],
    theme: {
      accent: 'amber',
      headerBg: 'bg-gradient-to-r from-amber-500 to-yellow-500',
      headerText: 'text-white',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
      activeBorder: 'border-amber-500 ring-2 ring-amber-400/40 bg-amber-50/20',
      selectedRadio: 'bg-amber-500 border-amber-500 text-white',
      dotColor: 'bg-amber-500 border-amber-600',
      progressFill: 'bg-amber-500',
      cardTag: 'bg-amber-50 text-amber-800',
      champBorder: 'border-amber-300 bg-amber-50/50',
    }
  }
];

export const BATCHES = {
  batch1: {
    id: 'batch1',
    label: 'Batch 1',
    collectionName: 'votes',
    storageKeyVote: 'cibzy_voted_session',
    categories: CATEGORIES
  },
  batch2: {
    id: 'batch2',
    label: 'Batch 2 (Kemasan Baru)',
    collectionName: 'votes_batch2',
    storageKeyVote: 'cibzy_voted_batch2',
    categories: CATEGORIES_BATCH_2
  }
};

const CATEGORY_META_DEFAULTS = {
  butterSweet: { emoji: '🧈', badgeShort: 'BS' },
  originalAsin: { emoji: '🌊', badgeShort: 'Ori' },
  barbeque: { emoji: '🍖', badgeShort: 'BBQ' },
  spicySmokedBeef: { emoji: '🥩', badgeShort: 'Spicy' },
  balado: { emoji: '🌶️', badgeShort: 'BLD' }
};

const DEFAULT_ADMIN_PIN = 'cibzy50';
const DEFAULT_TARGET_VOTERS = 50;
const STORAGE_KEY_LOCAL_VOTES = 'cibzy_mock_votes_v2';
const STORAGE_KEY_LOCAL_SETTINGS = 'cibzy_mock_settings';

// ============================================================================
// 2. STATE APLIKASI
// ============================================================================
const state = {
  activeTab: 'voting', // 'voting' | 'results' | 'admin'
  currentBatch: 'batch1', // 'batch1' | 'batch2'
  isAdminLoggedIn: false,
  isTestMode: false,
  isFirebaseActive: false,

  // Data dari Firestore per Batch
  votesByBatch: {
    batch1: [],
    batch2: []
  },
  settings: {
    isOpen: true,
    targetVoters: DEFAULT_TARGET_VOTERS,
    adminPin: DEFAULT_ADMIN_PIN,
    batch2Public: false // Terkunci untuk publik secara default!
  },

  // Input User per Batch
  voterName: '',
  selectedChoicesByBatch: {
    batch1: {
      butterSweet: null,
      originalAsin: null,
      barbeque: null,
      spicySmokedBeef: null
    },
    batch2: {
      balado: null,
      barbeque: null,
      spicySmokedBeef: null,
      butterSweet: null
    }
  },

  // Lightbox State
  lightbox: {
    isOpen: false,
    isCatalogMode: false,
    catIndex: 0,
    optIndex: 0,
    zoom: 1,
    posX: 0,
    posY: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    initialPinchDist: 0,
    initialZoom: 1,
    lastTapTime: 0
  }
};

function getCurrentBatchId() {
  if (state.currentBatch === 'batch2' && (state.settings.batch2Public || state.isAdminLoggedIn)) {
    return 'batch2';
  }
  return 'batch1';
}

function getCurrentBatch() {
  return BATCHES[getCurrentBatchId()];
}

function getActiveCategories() {
  return getCurrentBatch().categories;
}

function getActiveVotes() {
  return state.votesByBatch[getCurrentBatchId()] || [];
}

function getActiveChoices() {
  return state.selectedChoicesByBatch[getCurrentBatchId()];
}

let db = null;
let unsubscribeVotesBatch1 = null;
let unsubscribeVotesBatch2 = null;
let unsubscribeSettings = null;

// ============================================================================
// 3. INISIALISASI & FIREBASE INTEGRATION
// ============================================================================
async function initApp() {
  const loadingEl = document.getElementById('app-loading');
  const demoBanner = document.getElementById('firebase-demo-banner');

  // Cek apakah konfigurasi Firebase valid
  if (isFirebaseConfigured(firebaseConfig)) {
    try {
      const app = initializeApp(firebaseConfig);
      db = getFirestore(app);
      state.isFirebaseActive = true;
      demoBanner.classList.add('hidden');
      listenToFirestore();
    } catch (err) {
      console.warn('Gagal inisialisasi Firebase, beralih ke local storage mode:', err);
      showToast('Koneksi Firebase bermasalah. Menggunakan penyimpanan lokal.', 'warning');
      initLocalMode();
    }
  } else {
    // Mode demo lokal
    demoBanner.classList.remove('hidden');
    initLocalMode();
  }

  // Render Struktur Kategori Voting & UI Dinamis
  renderQuickNavPills();
  renderStickyDots();
  renderResultsCatalogButtons();
  renderVotingCategories();

  // Setup Event Listeners
  setupEventListeners();

  // Cek Status LocalStorage (Anti Double-Vote Sederhana) & Auto-fill Nama
  autoFillSavedVoterName();
  renderVoterQuickPick();
  checkLocalVotedStatus();
  updateBatchUI();

  // Sembunyikan Loading Screen
  if (loadingEl) loadingEl.classList.add('hidden');

  // Buka Tab Awal (Voting)
  navigateToTab('voting');
}

/**
 * Helper untuk membuat listener real-time Firestore per Batch
 */
function attachVotesListener(batchId, collectionName) {
  try {
    const votesColRef = collection(db, collectionName);
    return onSnapshot(votesColRef, (snapshot) => {
      const votesList = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        votesList.push({
          id: docSnap.id,
          voterName: d.voterName || 'Anonim',
          choices: d.choices || {},
          createdAt: d.createdAt ? (d.createdAt.toDate ? d.createdAt.toDate() : new Date(d.createdAt)) : new Date()
        });
      });

      votesList.sort((a, b) => b.createdAt - a.createdAt);
      state.votesByBatch[batchId] = votesList;

      if (batchId === 'batch1') {
        renderVoterQuickPick();
      }

      if (getCurrentBatchId() === batchId) {
        renderResultsTab();
        updateHeaderBadges();
      }
    }, (error) => {
      console.error(`Error Firestore onSnapshot (${collectionName}):`, error);
      if (batchId === 'batch1') {
        showToast('Gagal memuat snapshot votes real-time: ' + error.message, 'error');
      }
    });
  } catch (e) {
    console.error(`Error attaching listener (${collectionName}):`, e);
    return null;
  }
}

/**
 * Setup Real-time Listener ke Firestore (Collection `votes`, `votes_batch2` & Doc `settings/votingStatus`)
 */
function listenToFirestore() {
  if (!db) return;

  // 1. Listener Settings Sesi
  let hasLoadedSettingsOnce = false;
  try {
    const settingsDocRef = doc(db, 'settings', 'votingStatus');
    unsubscribeSettings = onSnapshot(settingsDocRef, (snap) => {
      const prevBatch2Public = state.settings.batch2Public;

      if (snap.exists()) {
        const data = snap.data();
        state.settings.isOpen = data.isOpen ?? true;
        // Prioritaskan target 50 jika di database belum ada atau masih nilai lama
        state.settings.targetVoters = (data.targetVoters && data.targetVoters !== 20) ? data.targetVoters : DEFAULT_TARGET_VOTERS;
        state.settings.adminPin = data.adminPin || DEFAULT_ADMIN_PIN;
        state.settings.batch2Public = data.batch2Public ?? false;
      } else {
        // Buat default doc jika belum ada (hanya settings, data votes sama sekali tidak disentuh)
        setDoc(settingsDocRef, {
          isOpen: true,
          targetVoters: DEFAULT_TARGET_VOTERS,
          adminPin: DEFAULT_ADMIN_PIN,
          batch2Public: false
        }, { merge: true }).catch(() => { });
        state.settings.isOpen = true;
        state.settings.targetVoters = DEFAULT_TARGET_VOTERS;
        state.settings.adminPin = DEFAULT_ADMIN_PIN;
        state.settings.batch2Public = false;
      }

      // Notif real-time jika Batch 2 baru saja dipublish saat halaman sedang terbuka
      if (hasLoadedSettingsOnce && !prevBatch2Public && state.settings.batch2Public && !state.isAdminLoggedIn) {
        state.batch2NotifDismissed = false;
        showToast('🎉 Voting Batch 2 (Kemasan Baru) baru saja dibuka! Klik tombol di atas untuk memilih.', 'success');
      }
      hasLoadedSettingsOnce = true;

      // Jika Batch 2 baru dikunci dan user non-admin sedang melihat Batch 2, kembalikan ke Batch 1
      if (!state.settings.batch2Public && !state.isAdminLoggedIn && state.currentBatch === 'batch2') {
        state.currentBatch = 'batch1';
        renderQuickNavPills();
        renderStickyDots();
        renderResultsCatalogButtons();
        renderVotingCategories();
        checkLocalVotedStatus();
      }

      const targetInput = document.getElementById('target-voters-input');
      if (targetInput && document.activeElement !== targetInput) {
        targetInput.value = state.settings.targetVoters;
      }

      updateVotingSessionUI();
      updateBatchUI();
      renderResultsTab();
      updateHeaderBadges();
    }, (error) => {
      console.warn('Listener settings error:', error);
    });
  } catch (e) {
    console.error('Error attaching settings listener:', e);
  }

  // 2. Listener Votes Batch 1 & Batch 2 (Real-time snapshot)
  unsubscribeVotesBatch1 = attachVotesListener('batch1', BATCHES.batch1.collectionName);
  unsubscribeVotesBatch2 = attachVotesListener('batch2', BATCHES.batch2.collectionName);
}

/**
 * Fallback In-Memory / LocalStorage Mode jika Firebase belum dipasang
 */
function initLocalMode() {
  state.isFirebaseActive = false;

  // Baca settings lokal
  try {
    const savedSettings = localStorage.getItem(STORAGE_KEY_LOCAL_SETTINGS);
    if (savedSettings) {
      state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
    }
  } catch (e) { }

  // Baca votes lokal
  try {
    const savedVotes = localStorage.getItem(STORAGE_KEY_LOCAL_VOTES);
    if (savedVotes) {
      const parsed = JSON.parse(savedVotes);
      state.votesByBatch = {
        batch1: (parsed.batch1 || []).map(v => ({ ...v, createdAt: new Date(v.createdAt) })),
        batch2: (parsed.batch2 || []).map(v => ({ ...v, createdAt: new Date(v.createdAt) }))
      };
    }
  } catch (e) { }

  updateVotingSessionUI();
  updateBatchUI();
  renderResultsTab();
  updateHeaderBadges();
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY_LOCAL_SETTINGS, JSON.stringify(state.settings));
    localStorage.setItem(STORAGE_KEY_LOCAL_VOTES, JSON.stringify(state.votesByBatch));
  } catch (e) { }
}

/**
 * Pindah Edisi Batch (Batch 1 vs Batch 2)
 */
window.switchBatch = function(batchId) {
  if (batchId === 'batch2' && !state.settings.batch2Public && !state.isAdminLoggedIn) {
    showToast('Batch 2 masih dikunci oleh Admin.', 'warning');
    return;
  }

  state.currentBatch = batchId;
  renderQuickNavPills();
  renderStickyDots();
  renderResultsCatalogButtons();
  renderVotingCategories();
  autoFillSavedVoterName();
  renderVoterQuickPick();
  checkLocalVotedStatus();
  renderResultsTab();
  updateHeaderBadges();
  updateBatchUI();
};

/**
 * Isi otomatis nama pemilih dari voting sebelumnya di perangkat/browser yang sama
 */
function autoFillSavedVoterName() {
  const nameInput = document.getElementById('voter-name-input');
  const nameStatus = document.getElementById('voter-name-status');
  const autofillBadge = document.getElementById('voter-autofill-badge');
  if (!nameInput) return;

  let savedName = '';
  try {
    savedName = localStorage.getItem('cibzy_last_voter_name') || '';
    if (!savedName) {
      const batch1Record = localStorage.getItem(BATCHES.batch1.storageKeyVote);
      if (batch1Record) {
        savedName = JSON.parse(batch1Record)?.voterName || '';
      }
    }
  } catch (e) { }

  if (savedName && !nameInput.value.trim()) {
    nameInput.value = savedName;
    state.voterName = savedName;
    if (nameStatus) nameStatus.classList.remove('hidden');
    if (autofillBadge) autofillBadge.classList.remove('hidden');
  }
}

/**
 * Tampilkan daftar nama pemilih dari Batch 1 agar tinggal klik tanpa ketik ulang (tanpa registrasi)
 */
function renderVoterQuickPick() {
  const box = document.getElementById('voter-quickpick-box');
  const listEl = document.getElementById('voter-quickpick-list');
  if (!box || !listEl) return;

  const batch1Votes = state.votesByBatch.batch1 || [];
  // Ambil nama unik dari Batch 1
  const seen = new Set();
  const uniqueNames = [];
  batch1Votes.forEach(v => {
    const clean = (v.voterName || '').trim();
    const key = clean.toLowerCase();
    if (clean && clean !== 'Anonim' && !seen.has(key)) {
      seen.add(key);
      uniqueNames.push(clean);
    }
  });

  if (uniqueNames.length === 0) {
    box.classList.add('hidden');
    return;
  }

  box.classList.remove('hidden');
  const currentVal = (document.getElementById('voter-name-input')?.value || '').trim().toLowerCase();

  listEl.innerHTML = uniqueNames.map(name => {
    const isSelected = currentVal === name.toLowerCase();
    return `
      <button
        type="button"
        onclick="window.pickRegisteredVoterName('${escapeHtml(name).replace(/'/g, "\\'")}')"
        class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 border ${
          isSelected
            ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
            : 'bg-slate-50 hover:bg-orange-50 text-slate-700 hover:text-orange-700 border-slate-200 hover:border-orange-300'
        }"
      >
        ${isSelected ? '✓ ' : ''}${escapeHtml(name)}
      </button>
    `;
  }).join('');
}

window.pickRegisteredVoterName = function (name) {
  const nameInput = document.getElementById('voter-name-input');
  const nameStatus = document.getElementById('voter-name-status');
  const nameError = document.getElementById('voter-name-error');
  const autofillBadge = document.getElementById('voter-autofill-badge');

  if (nameInput) {
    nameInput.value = name;
  }
  state.voterName = name;
  if (nameStatus) nameStatus.classList.remove('hidden');
  if (nameError) nameError.classList.add('hidden');
  if (autofillBadge) autofillBadge.classList.add('hidden');

  renderVoterQuickPick();
  updateStickyBar();
  showToast(`Nama dipilih: ${name}`, 'info');
};

window.goToBatch2Now = function () {
  window.switchBatch('batch2');
  window.navigateToTab('voting');
  showToast('Menampilkan Voting Batch 2 (Kemasan Baru)!', 'info');
};

window.dismissBatch2Notif = function () {
  state.batch2NotifDismissed = true;
  const banner = document.getElementById('batch2-published-banner');
  if (banner) banner.classList.add('hidden');
};

function updateBatchUI() {
  const switcherBar = document.getElementById('batch-switcher-bar');
  const lockBadge = document.getElementById('batch-lock-badge');
  const btnBatch1 = document.getElementById('btn-batch-1');
  const btnBatch2 = document.getElementById('btn-batch-2');
  const btnBatch2LockIcon = document.getElementById('btn-batch-2-lock-icon');
  const previewBanner = document.getElementById('admin-preview-batch2-banner');
  const publishedBanner = document.getElementById('batch2-published-banner');

  const isBatch2Open = Boolean(state.settings.batch2Public);
  const canSeeBatch2 = isBatch2Open || state.isAdminLoggedIn;
  const activeBatchId = getCurrentBatchId();

  // Tampilkan notifikasi banner Batch 2 Publish jika sudah dibuka, user belum vote Batch 2, dan sedang di Batch 1
  if (publishedBanner) {
    let hasVotedBatch2 = false;
    try {
      hasVotedBatch2 = Boolean(localStorage.getItem(BATCHES.batch2.storageKeyVote));
    } catch (e) { }

    if (isBatch2Open && activeBatchId === 'batch1' && !hasVotedBatch2 && !state.batch2NotifDismissed) {
      publishedBanner.classList.remove('hidden');
    } else {
      publishedBanner.classList.add('hidden');
    }
  }

  // Tampilkan switcher hanya jika Batch 2 sudah dibuka untuk publik ATAU Admin sedang login
  if (switcherBar) {
    if (canSeeBatch2) {
      switcherBar.classList.remove('hidden');
    } else {
      switcherBar.classList.add('hidden');
    }
  }

  if (lockBadge) {
    if (!isBatch2Open && state.isAdminLoggedIn) {
      lockBadge.classList.remove('hidden');
    } else {
      lockBadge.classList.add('hidden');
    }
  }

  if (btnBatch2LockIcon) {
    btnBatch2LockIcon.textContent = isBatch2Open ? '🆕' : '🔒';
  }

  if (btnBatch1 && btnBatch2) {
    const activeCls = 'flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-black transition-all bg-white text-orange-600 shadow-sm flex items-center justify-center gap-1.5';
    const inactiveCls = 'flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1.5';
    btnBatch1.className = activeBatchId === 'batch1' ? activeCls : inactiveCls;
    btnBatch2.className = activeBatchId === 'batch2' ? activeCls : inactiveCls;
  }

  // Banner mode preview Admin saat melihat Batch 2 yang masih terkunci
  if (previewBanner) {
    if (activeBatchId === 'batch2' && !isBatch2Open && state.isAdminLoggedIn) {
      previewBanner.classList.remove('hidden');
    } else {
      previewBanner.classList.add('hidden');
    }
  }

  // Update Kontrol Batch 2 di Admin Panel
  const adminBadge = document.getElementById('admin-batch2-status-badge');
  const adminToggleBtn = document.getElementById('admin-toggle-batch2-btn');
  const adminToggleText = document.getElementById('admin-toggle-batch2-text');

  if (adminBadge) {
    if (isBatch2Open) {
      adminBadge.textContent = '🔓 Dibuka untuk Publik';
      adminBadge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30';
    } else {
      adminBadge.textContent = '🔒 Terkunci (Hanya Admin)';
      adminBadge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-400/30';
    }
  }

  if (adminToggleBtn && adminToggleText) {
    if (isBatch2Open) {
      adminToggleBtn.className = 'px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-lg transition-all flex items-center justify-center gap-1.5';
      adminToggleText.textContent = '🔒 Kunci Kembali Batch 2';
    } else {
      adminToggleBtn.className = 'px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-lg transition-all flex items-center justify-center gap-1.5';
      adminToggleText.textContent = '🔓 Buka Batch 2 untuk Publik';
    }
  }
}

function renderQuickNavPills() {
  const container = document.getElementById('quick-nav-pills-container');
  if (!container) return;

  const cats = getActiveCategories();
  container.innerHTML = cats.map((cat) => {
    const meta = CATEGORY_META_DEFAULTS[cat.id] || { emoji: '📦' };
    const emoji = cat.emoji || meta.emoji;
    return `
      <a href="#cat-${cat.id}" class="px-3 py-1.5 rounded-xl text-xs font-black ${cat.theme.badgeBg} hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shadow-sm border flex items-center gap-1.5">
        <span>${emoji}</span> ${escapeHtml(cat.shortName)}
      </a>
    `;
  }).join('');
}

function renderStickyDots() {
  const container = document.getElementById('sticky-dots-container');
  if (!container) return;

  const cats = getActiveCategories();
  container.innerHTML = cats.map((cat) => `
    <span id="dot-${cat.id}" class="w-3 h-3 rounded-full bg-slate-200 border border-slate-300 transition-colors" title="${escapeHtml(cat.shortName)}"></span>
  `).join('');
}

function renderResultsCatalogButtons() {
  const container = document.getElementById('results-catalog-buttons');
  if (!container) return;

  const cats = getActiveCategories();
  container.innerHTML = cats.map((cat, idx) => {
    const meta = CATEGORY_META_DEFAULTS[cat.id] || { emoji: '📦' };
    const emoji = cat.emoji || meta.emoji;
    return `
      <button onclick="window.openCatalogLightbox(${idx}, event)" class="px-3 py-1.5 rounded-xl text-xs font-black ${cat.theme.badgeBg} hover:opacity-90 active:scale-95 transition-all whitespace-nowrap border flex items-center gap-1 shadow-2xs">
        ${emoji} ${escapeHtml(cat.shortName)} (${cat.optionsCount})
      </button>
    `;
  }).join('');
}

// ============================================================================
// 4. RENDERING TAB VOTING
// ============================================================================

/**
 * Buat elemen kartu desain untuk tiap kategori rasa
 */
function renderVotingCategories() {
  const container = document.getElementById('voting-categories-container');
  if (!container) return;

  const cats = getActiveCategories();
  const choices = getActiveChoices();

  container.innerHTML = cats.map((cat, catIdx) => {
    return `
      <section id="cat-${cat.id}" class="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden transition-all scroll-mt-24">
        <!-- Header Kategori -->
        <div class="${cat.theme.headerBg} p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white font-black text-sm">
              0${catIdx + 1}
            </span>
            <div>
              <h3 class="text-base sm:text-lg font-black text-white leading-snug">
                Rasa: ${escapeHtml(cat.name)}
              </h3>
              <p class="text-xs text-white/85 font-medium">Tersedia ${cat.optionsCount} varian kemasan (${cat.options[0]} s/d ${cat.options[cat.options.length - 1]})</p>
            </div>
          </div>
          <!-- Action & Status Pilihan -->
          <div class="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            <button 
              type="button" 
              onclick="window.openCatalogLightbox(${catIdx}, event)" 
              class="px-3 py-1.5 rounded-full text-xs font-black bg-white/20 hover:bg-white text-white hover:text-slate-900 backdrop-blur-md border border-white/30 transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
              title="Lihat semua varian dalam satu lembar poster (bisa zoom in/out)"
            >
              <span>🖼️</span> <span>Lihat Semua Opsi (${cat.optionsCount})</span>
            </button>
            <div id="choice-status-${cat.id}" class="px-3 py-1.5 rounded-full text-xs font-bold bg-black/20 text-white backdrop-blur-sm">
              Belum Dipilih
            </div>
          </div>
        </div>

        <!-- Grid Kartu Desain Kemasan (Mobile Optimized) -->
        <div class="p-3.5 sm:p-6">
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4">
            ${cat.options.map((optLetter, optIdx) => {
      const imagePath = `${cat.folder}/${cat.filePrefix}${optLetter}.jpeg`;
      const isSelected = choices[cat.id] === optLetter;

      return `
                <div 
                  id="card-${cat.id}-${optLetter}"
                  class="group relative bg-white rounded-2xl border ${isSelected ? cat.theme.activeBorder : 'border-slate-200/90'} p-2 sm:p-3 flex flex-col transition-all duration-200 hover:shadow-lg hover:border-slate-300"
                >
                  <!-- Badge Label Opsi & Quick Zoom Icon -->
                  <div class="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                    <span class="inline-flex items-center justify-center px-2 py-0.5 rounded-lg text-[11px] sm:text-xs font-black ${isSelected ? cat.theme.selectedRadio : cat.theme.badgeBg}">
                      Opsi ${optLetter}
                    </span>
                    <button 
                      type="button"
                      onclick="window.openLightbox(${catIdx}, ${optIdx}, event)"
                      class="p-1 rounded-lg text-slate-400 hover:text-orange-600 hover:bg-orange-50 active:scale-95 transition-all"
                      title="Perbesar gambar"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                      </svg>
                    </button>
                  </div>

                  <!-- Container Gambar Kemasan (Klik Langsung untuk Zoom Fullscreen) -->
                  <div 
                    onclick="window.openLightbox(${catIdx}, ${optIdx}, event)"
                    class="relative aspect-[3/4] bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center p-1 sm:p-2 mb-2 sm:mb-3 border border-slate-100 cursor-zoom-in"
                  >
                    <img 
                      src="${imagePath}" 
                      alt="${cat.name} Opsi ${optLetter}" 
                      loading="lazy"
                      onerror="window.handleImageError(this, '${escapeHtml(cat.name)}', '${optLetter}')"
                      class="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                    
                    <!-- Overlay Hint Zoom di Mobile -->
                    <div class="absolute bottom-1.5 inset-x-1.5 sm:inset-x-2 text-center py-0.5 sm:py-1 rounded-lg bg-black/60 backdrop-blur-sm text-white text-[9px] sm:text-[10px] font-bold opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                      <span>🔍</span> <span>Lihat Detail</span>
                    </div>
                  </div>

                  <!-- Tombol Pilih Opsi (Thumb Friendly) -->
                  <button 
                    type="button"
                    onclick="window.selectChoice('${cat.id}', '${optLetter}')"
                    class="w-full mt-auto py-2 sm:py-2.5 px-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 active:scale-95 ${isSelected
          ? `${cat.theme.selectedRadio} shadow-md`
          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
        }"
                  >
                    ${isSelected ? `
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
                      <span>Dipilih</span>
                    ` : `
                      <span>Pilih Opsi ${optLetter}</span>
                    `}
                  </button>
                </div>
              `;
    }).join('')}
          </div>
        </div>
      </section>
    `;
  }).join('');
}

/**
 * Error handler jika gambar di assets/ belum di-copy oleh user
 */
window.handleImageError = function (imgElement, catName, optLetter) {
  // Gantikan dengan SVG placeholder cantik
  const placeholderSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="260" viewBox="0 0 200 260" fill="none">
      <rect width="200" height="260" rx="12" fill="#F8FAFC"/>
      <rect x="20" y="20" width="160" height="220" rx="8" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="4 4" fill="#FFFFFF"/>
      <circle cx="100" cy="95" r="32" fill="#FEF3C7"/>
      <text x="100" y="105" font-family="Inter, sans-serif" font-size="28" font-weight="900" fill="#D97706" text-anchor="middle">${optLetter}</text>
      <text x="100" y="150" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">Opsi ${optLetter}</text>
      <text x="100" y="170" font-family="Inter, sans-serif" font-size="10" font-weight="500" fill="#94A3B8" text-anchor="middle">${catName.substring(0, 18)}</text>
      <rect x="40" y="195" width="120" height="22" rx="6" fill="#F1F5F9"/>
      <text x="100" y="210" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#64748B" text-anchor="middle">File .jpeg di assets/</text>
    </svg>
  `;
  imgElement.onerror = null;
  imgElement.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(placeholderSvg);
};

/**
 * Pemilihan Opsi pada Kategori
 */
window.selectChoice = function (catId, optLetter) {
  const choices = getActiveChoices();
  choices[catId] = optLetter;
  updateCategoryCardStyles(catId);
  updateStickyBar();
};

/**
 * Refresh visual border dan checkmark pada kategori terkait
 */
function updateCategoryCardStyles(catId) {
  const cats = getActiveCategories();
  const cat = cats.find(c => c.id === catId);
  if (!cat) return;

  const choices = getActiveChoices();
  const currentSelection = choices[catId];

  // Update badge di header kategori
  const headerStatusEl = document.getElementById(`choice-status-${catId}`);
  if (headerStatusEl) {
    if (currentSelection) {
      headerStatusEl.textContent = `✓ Opsi ${currentSelection} Dipilih`;
      headerStatusEl.className = `self-start sm:self-auto px-3 py-1 rounded-full text-xs font-black bg-white text-slate-900 shadow-sm`;
    } else {
      headerStatusEl.textContent = 'Belum Dipilih';
      headerStatusEl.className = `self-start sm:self-auto px-3 py-1 rounded-full text-xs font-bold bg-black/20 text-white backdrop-blur-sm`;
    }
  }

  // Update kartu dalam kategori
  cat.options.forEach((optLetter) => {
    const cardEl = document.getElementById(`card-${catId}-${optLetter}`);
    if (!cardEl) return;

    const isSelected = currentSelection === optLetter;
    if (isSelected) {
      cardEl.className = `group relative bg-white rounded-2xl border ${cat.theme.activeBorder} p-2 sm:p-3 flex flex-col transition-all duration-200 shadow-md`;
    } else {
      cardEl.className = `group relative bg-white rounded-2xl border border-slate-200/90 p-2 sm:p-3 flex flex-col transition-all duration-200 hover:shadow-lg hover:border-slate-300`;
    }

    // Update tombol pilih di bawah kartu
    const selectBtn = cardEl.querySelector('button[onclick*="selectChoice"]');
    if (selectBtn) {
      if (isSelected) {
        selectBtn.className = `w-full mt-auto py-2 sm:py-2.5 px-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 active:scale-95 ${cat.theme.selectedRadio} shadow-md`;
        selectBtn.innerHTML = `
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
          <span>Dipilih</span>
        `;
      } else {
        selectBtn.className = `w-full mt-auto py-2 sm:py-2.5 px-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 active:scale-95 bg-slate-100 hover:bg-slate-200 text-slate-700`;
        selectBtn.innerHTML = `<span>Pilih Opsi ${optLetter}</span>`;
      }
    }
  });
}

/**
 * Update Status Bar Sticky di Bawah Layar
 */
function updateStickyBar() {
  const stickyBar = document.getElementById('voting-sticky-bar');
  if (!stickyBar) return;

  // Cek apakah voting sedang aktif
  if (state.activeTab !== 'voting' || hasUserAlreadyVoted() || !state.settings.isOpen) {
    stickyBar.classList.add('hidden');
    return;
  }

  stickyBar.classList.remove('hidden');

  const cats = getActiveCategories();
  const choices = getActiveChoices();

  let chosenCount = 0;
  cats.forEach((cat) => {
    const isChosen = Boolean(choices[cat.id]);
    if (isChosen) chosenCount++;

    const dot = document.getElementById(`dot-${cat.id}`);
    if (dot) {
      if (isChosen) {
        dot.className = `w-3 h-3 rounded-full ${cat.theme.dotColor} transition-all scale-110`;
      } else {
        dot.className = `w-3 h-3 rounded-full bg-slate-200 border border-slate-300 transition-colors`;
      }
    }
  });

  const progressText = document.getElementById('sticky-progress-text');
  const hintText = document.getElementById('sticky-hint-text');
  const submitBtn = document.getElementById('btn-submit-voting');
  const submitLabel = document.getElementById('btn-submit-label');

  if (progressText) progressText.textContent = `${chosenCount} / ${cats.length} Kategori Dipilih`;
  if (submitLabel && submitLabel.textContent !== 'Mengirim voting...') {
    submitLabel.textContent = state.isTestMode ? '🧪 Kirim Simulasi Voting (Tes)' : 'Kirim Semua Voting';
  }

  const voterName = (document.getElementById('voter-name-input')?.value || '').trim();
  const allCategoriesChosen = chosenCount === cats.length;
  const isNameFilled = voterName.length >= 2;

  if (submitBtn) {
    if (allCategoriesChosen && isNameFilled) {
      submitBtn.removeAttribute('disabled');
      if (hintText) {
        hintText.textContent = state.isTestMode
          ? 'Mode Tes Aktif: Klik untuk uji coba koneksi (tidak masuk hasil).'
          : 'Semua lengkap! Klik tombol kirim untuk submit.';
      }
    } else {
      submitBtn.setAttribute('disabled', 'true');
      if (hintText) {
        if (!isNameFilled && allCategoriesChosen) {
          hintText.textContent = 'Mohon isi nama pemilih di bagian atas.';
        } else if (!allCategoriesChosen) {
          const unchosen = cats.filter(c => !choices[c.id]).map(c => c.shortName).join(', ');
          hintText.textContent = `Belum dipilih: ${unchosen}`;
        }
      }
    }
  }
}

// ============================================================================
// 5. PROSES SUBMIT VOTING (ANTI DOUBLE-VOTE & REAL-TIME FIRESTORE)
// ============================================================================
window.submitAllVotes = async function () {
  const nameInput = document.getElementById('voter-name-input');
  const nameError = document.getElementById('voter-name-error');
  const voterName = (nameInput?.value || '').trim();

  // Validasi Nama
  if (!voterName || voterName.length < 2) {
    if (nameError) nameError.classList.remove('hidden');
    nameInput?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Silakan masukkan nama Anda terlebih dahulu.', 'warning');
    return;
  } else {
    if (nameError) nameError.classList.add('hidden');
  }

  const batch = getCurrentBatch();
  const cats = batch.categories;
  const choices = getActiveChoices();

  // Validasi Semua Kategori
  const unselectedCats = cats.filter(c => !choices[c.id]);
  if (unselectedCats.length > 0) {
    showToast(`Mohon pilih desain untuk: ${unselectedCats.map(c => c.name).join(', ')}`, 'warning');
    const firstUnselectedEl = document.getElementById(`cat-${unselectedCats[0].id}`);
    if (firstUnselectedEl) firstUnselectedEl.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  // Cek Status Sesi (kecuali sedang Mode Tes Admin)
  if (!state.settings.isOpen && !state.isTestMode) {
    showToast('Maaf, sesi voting sudah ditutup oleh Admin.', 'error');
    return;
  }

  const submitBtn = document.getElementById('btn-submit-voting');
  const submitLabel = document.getElementById('btn-submit-label');

  // Loading State tombol submit
  if (submitBtn) submitBtn.setAttribute('disabled', 'true');
  if (submitLabel) submitLabel.textContent = state.isTestMode ? 'Mengetes koneksi...' : 'Mengirim voting...';

  const cleanChoices = {};
  cats.forEach(c => {
    cleanChoices[c.id] = choices[c.id];
  });

  const votePayload = {
    voterName: voterName,
    choices: cleanChoices,
    createdAt: new Date()
  };

  try {
    // JIKA MODE UJI COBA / SIMULASI ADMIN
    if (state.isTestMode) {
      if (state.isFirebaseActive && db) {
        // Uji tulis sungguhan ke Firestore untuk memverifikasi Rules, lalu langsung hapus!
        const testDocRef = await addDoc(collection(db, batch.collectionName), {
          ...votePayload,
          voterName: `[TES] ${voterName}`,
          createdAt: serverTimestamp()
        });
        await deleteDoc(testDocRef);
      }

      // Reset pilihan form tes agar bisa dites ulang
      cats.forEach(c => {
        state.selectedChoicesByBatch[batch.id][c.id] = null;
        updateCategoryCardStyles(c.id);
      });

      showToast(
        `✅ Tes Voting (${batch.label}) BERHASIL! Koneksi & izin database normal, data tes otomatis dihapus & tidak masuk hasil.`,
        'success'
      );
      return;
    }

    // VOTING NYATA (PUBLIK)
    if (state.isFirebaseActive && db) {
      // Simpan ke Firestore sesuai koleksi Batch aktif
      await addDoc(collection(db, batch.collectionName), {
        ...votePayload,
        createdAt: serverTimestamp()
      });
    } else {
      // Simpan ke local mock votes
      votePayload.id = 'vote_' + Date.now();
      state.votesByBatch[batch.id].unshift(votePayload);
      saveLocalState();
      renderResultsTab();
      updateHeaderBadges();
    }

    // Simpan status pemilih di localStorage (Anti Double-Vote Sederhana per Batch)
    const voteRecord = {
      voterName: voterName,
      choices: votePayload.choices,
      votedAt: new Date().toISOString()
    };
    localStorage.setItem(batch.storageKeyVote, JSON.stringify(voteRecord));
    localStorage.setItem('cibzy_last_voter_name', voterName);

    showToast(`Terima kasih, ${voterName}! Voting (${batch.label}) berhasil disimpan.`, 'success');

    // Tampilkan banner sudah memilih & buka Tab Hasil
    checkLocalVotedStatus();
    navigateToTab('results');

  } catch (err) {
    console.error('Error saat submit voting:', err);
    const prefix = state.isTestMode ? '❌ Tes Voting GAGAL' : 'Gagal mengirim voting';
    showToast(`${prefix}: ${err.message}`, 'error');
  } finally {
    if (submitBtn) submitBtn.removeAttribute('disabled');
    if (submitLabel) submitLabel.textContent = state.isTestMode ? '🧪 Kirim Simulasi Voting (Tes)' : 'Kirim Semua Voting';
    updateStickyBar();
  }
};

/**
 * Cek apakah browser ini sudah vote pada Batch aktif
 */
function hasUserAlreadyVoted() {
  if (state.isTestMode) return false;
  try {
    return Boolean(localStorage.getItem(getCurrentBatch().storageKeyVote));
  } catch (e) {
    return false;
  }
}

function checkLocalVotedStatus() {
  const alreadyVotedBanner = document.getElementById('already-voted-banner');
  const votingFormSection = document.getElementById('voting-form-section');
  const detailEl = document.getElementById('already-voted-detail');
  const batch = getCurrentBatch();

  if (hasUserAlreadyVoted()) {
    try {
      const record = JSON.parse(localStorage.getItem(batch.storageKeyVote));
      if (alreadyVotedBanner) alreadyVotedBanner.classList.remove('hidden');
      if (votingFormSection) votingFormSection.classList.add('opacity-40', 'pointer-events-none');
      if (detailEl && record) {
        const summary = batch.categories
          .map(c => `${c.shortName} (${record.choices?.[c.id] || '-'})`)
          .join(', ');
        detailEl.textContent = `Atas nama "${record.voterName}" (${batch.label}). Pilihan Anda: ${summary}.`;
      }
    } catch (e) {
      if (alreadyVotedBanner) alreadyVotedBanner.classList.remove('hidden');
    }
  } else {
    if (alreadyVotedBanner) alreadyVotedBanner.classList.add('hidden');
    if (votingFormSection) votingFormSection.classList.remove('opacity-40', 'pointer-events-none');
  }
  updateStickyBar();
}

/**
 * Reset vote record user di browser (untuk testing)
 */
window.clearUserVoteRecord = function () {
  try {
    const batch = getCurrentBatch();
    localStorage.removeItem(batch.storageKeyVote);
    batch.categories.forEach(c => {
      state.selectedChoicesByBatch[batch.id][c.id] = null;
      updateCategoryCardStyles(c.id);
    });
    checkLocalVotedStatus();
    showToast(`Status vote (${batch.label}) Anda telah di-reset. Anda dapat memilih kembali.`, 'info');
  } catch (e) { }
};

// ============================================================================
// 6. RENDERING TAB HASIL (REAL-TIME SNAPSHOT)
// ============================================================================
function renderResultsTab() {
  const votes = getActiveVotes();
  const cats = getActiveCategories();
  const totalVotes = votes.length;
  const target = state.settings.targetVoters || DEFAULT_TARGET_VOTERS;
  const percentage = Math.min(100, Math.round((totalVotes / target) * 100));

  // Progress Bar & Ratio
  const ratioEl = document.getElementById('results-voters-ratio');
  const barEl = document.getElementById('results-progress-bar');
  const noteEl = document.getElementById('results-progress-note');
  const mobileCountEl = document.getElementById('mobile-voter-count');

  if (ratioEl) ratioEl.textContent = `${totalVotes} / ${target} Orang Sudah Memilih`;
  if (barEl) barEl.style.width = `${percentage}%`;
  if (noteEl) noteEl.textContent = `${percentage}% dari target ~${target} pemilih tercapai`;
  if (mobileCountEl) mobileCountEl.textContent = totalVotes;
  const mobileTargetEl = document.getElementById('mobile-target-count');
  if (mobileTargetEl) mobileTargetEl.textContent = target;

  // Hitung Agregasi Suara per Kategori & Opsi
  const stats = {};
  cats.forEach((cat) => {
    stats[cat.id] = {};
    cat.options.forEach((opt) => {
      stats[cat.id][opt] = 0;
    });
  });

  votes.forEach((v) => {
    if (v.choices) {
      cats.forEach((cat) => {
        const choice = v.choices[cat.id];
        if (choice && stats[cat.id][choice] !== undefined) {
          stats[cat.id][choice]++;
        }
      });
    }
  });

  // 1. Render Kartu Juara 1 Sementara
  renderLeaderCards(stats, totalVotes);

  // 2. Render Peringkat Lengkap per Rasa
  renderRankingsList(stats, totalVotes);

  // 3. Render Tabel Pemilih
  renderVotersList();
}

/**
 * Render Kartu Juara 1 Sementara
 */
function renderLeaderCards(stats, totalVotes) {
  const container = document.getElementById('results-leaders-grid');
  if (!container) return;

  const cats = getActiveCategories();
  container.innerHTML = cats.map((cat, catIdx) => {
    const catStats = stats[cat.id];

    // Cari perolehan suara terbanyak
    let maxVotes = 0;
    let leaders = [];

    cat.options.forEach((opt) => {
      const count = catStats[opt] || 0;
      if (count > maxVotes) {
        maxVotes = count;
        leaders = [opt];
      } else if (count === maxVotes && maxVotes > 0) {
        leaders.push(opt);
      }
    });

    const hasVotes = maxVotes > 0;
    const champOption = hasVotes ? leaders[0] : '-';
    const champOptIdx = hasVotes ? cat.options.indexOf(champOption) : 0;
    const isTie = leaders.length > 1;
    const champPercent = (hasVotes && totalVotes > 0) ? Math.round((maxVotes / totalVotes) * 100) : 0;
    const champImagePath = hasVotes ? `${cat.folder}/${cat.filePrefix}${champOption}.jpeg` : '';

    return `
      <div class="bg-white rounded-3xl border ${hasVotes ? cat.theme.champBorder : 'border-slate-200'} p-4 sm:p-5 shadow-sm flex flex-col justify-between transition-all hover:shadow-md">
        <!-- Header Kartu -->
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-black ${cat.theme.badgeBg}">
              ${escapeHtml(cat.shortName)}
            </span>
            <span class="text-xs font-extrabold ${hasVotes ? 'text-amber-500' : 'text-slate-400'} flex items-center gap-1">
              👑 ${hasVotes ? (isTie ? 'Seri' : 'Juara 1') : 'Belum Ada'}
            </span>
          </div>

          <!-- Thumbnail Gambar Juara (Bisa di-Zoom In / Out) -->
          <div 
            ${hasVotes ? `onclick="window.openLightbox(${catIdx}, ${champOptIdx}, event)" title="Klik untuk zoom kemasan juara"` : ''}
            class="relative aspect-[4/3] bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center p-2 mb-3 border border-slate-100 ${hasVotes ? 'cursor-zoom-in group hover:border-amber-400 shadow-xs' : ''}"
          >
            ${hasVotes ? `
              <img 
                src="${champImagePath}" 
                alt="${cat.name} Opsi ${champOption}" 
                onerror="window.handleImageError(this, '${escapeHtml(cat.name)}', '${champOption}')"
                class="w-full h-full object-contain group-hover:scale-105 transition-transform"
              />
              <span class="absolute top-2 right-2 px-2 py-0.5 rounded-md text-xs font-black bg-slate-900 text-white shadow-sm">
                Opsi ${champOption}
              </span>
              <div class="absolute bottom-1.5 inset-x-2 text-center py-0.5 rounded-lg bg-black/60 text-white text-[10px] font-bold opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                🔍 Klik untuk Zoom
              </div>
            ` : `
              <div class="text-center text-slate-300">
                <svg class="w-10 h-10 mx-auto mb-1" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                <span class="text-[11px] font-semibold text-slate-400">Menunggu Suara</span>
              </div>
            `}
          </div>
        </div>

        <!-- Detail Suara Juara -->
        <div class="border-t border-slate-100 pt-3">
          <div class="flex items-baseline justify-between">
            <span class="text-xl font-black text-slate-900">
              ${hasVotes ? `Opsi ${leaders.join(' & ')}` : 'Belum Memilih'}
            </span>
            <span class="text-xs font-black ${cat.theme.cardTag} px-2 py-0.5 rounded-full">
              ${maxVotes} Suara (${champPercent}%)
            </span>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden mt-2">
            <div class="${cat.theme.progressFill} h-full rounded-full transition-all duration-500" style="width: ${champPercent}%"></div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Render Peringkat Lengkap per Rasa (Dengan Gambar Thumbnail & Fitur Zoom In/Out)
 */
function renderRankingsList(stats, totalVotes) {
  const container = document.getElementById('results-rankings-container');
  if (!container) return;

  const cats = getActiveCategories();
  container.innerHTML = cats.map((cat, catIdx) => {
    const catStats = stats[cat.id];

    // Siapkan list opsi terurut DESC
    const sortedOptions = [...cat.options].map((opt) => {
      const votesCount = catStats[opt] || 0;
      const pct = totalVotes > 0 ? Math.round((votesCount / totalVotes) * 100) : 0;
      return { opt, count: votesCount, percentage: pct };
    }).sort((a, b) => b.count - a.count);

    return `
      <div class="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100 mb-4 gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-3 h-3 rounded-full ${cat.theme.dotColor}"></span>
            <h4 class="font-black text-base text-slate-900">${escapeHtml(cat.name)}</h4>
          </div>
          <button 
            type="button" 
            onclick="window.openCatalogLightbox(${catIdx}, event)" 
            class="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-2xs"
            title="Lihat semua varian ${cat.name} dalam satu lembar poster"
          >
            <span>🖼️</span> <span>Katalog (${cat.optionsCount})</span>
          </button>
        </div>

        <div class="space-y-2.5">
          ${sortedOptions.map((item, rankIdx) => {
      const isLeader = rankIdx === 0 && item.count > 0;
      const optLetter = item.opt;
      const optIdx = cat.options.indexOf(optLetter);
      const imagePath = `${cat.folder}/${cat.filePrefix}${optLetter}.jpeg`;

      return `
              <div class="flex items-center gap-2.5 sm:gap-3 p-1.5 rounded-2xl hover:bg-slate-50 transition-colors">
                <!-- Peringkat # -->
                <span class="w-6 text-center text-xs font-extrabold ${isLeader ? 'text-amber-600 font-black' : 'text-slate-400'} shrink-0">
                  ${isLeader ? '🏆' : `#${rankIdx + 1}`}
                </span>

                <!-- Thumbnail Gambar Opsi (Bisa Diklik & Zoom In/Out) -->
                <div 
                  onclick="window.openLightbox(${catIdx}, ${optIdx}, event)"
                  class="relative w-11 h-14 sm:w-12 sm:h-16 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-0.5 shrink-0 cursor-zoom-in group shadow-xs hover:border-orange-500 hover:shadow-md transition-all"
                  title="Klik untuk zoom kemasan Opsi ${optLetter}"
                >
                  <img 
                    src="${imagePath}" 
                    alt="${cat.name} Opsi ${optLetter}" 
                    loading="lazy"
                    onerror="window.handleImageError(this, '${escapeHtml(cat.name)}', '${optLetter}')"
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform"
                  />
                  <span class="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold">
                    🔍
                  </span>
                </div>

                <!-- Label & Bar -->
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between mb-1">
                    <button 
                      type="button"
                      onclick="window.openLightbox(${catIdx}, ${optIdx}, event)"
                      class="text-xs sm:text-sm font-black text-slate-800 hover:text-orange-600 flex items-center gap-1.5 truncate text-left"
                    >
                      <span>Opsi ${optLetter}</span>
                      <span class="text-[10px] text-slate-400 font-normal hidden sm:inline">(zoom 🔍)</span>
                    </button>
                    <div class="text-right shrink-0">
                      <span class="text-xs sm:text-sm font-black text-slate-900">${item.count}</span>
                      <span class="text-[11px] text-slate-400 font-semibold">(${item.percentage}%)</span>
                    </div>
                  </div>
                  <!-- Progress Bar Suara -->
                  <div class="w-full bg-slate-100 rounded-full h-2.5 sm:h-3 overflow-hidden">
                    <div class="${cat.theme.progressFill} h-full rounded-full transition-all duration-500" style="width: ${item.percentage}%"></div>
                  </div>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Render Tabel Nama Pemilih
 */
function renderVotersList() {
  const emptyEl = document.getElementById('voters-list-empty');
  const tableWrapperEl = document.getElementById('voters-list-table-wrapper');
  const tbodyEl = document.getElementById('voters-list-tbody');
  const counterEl = document.getElementById('voter-list-counter');

  const votes = getActiveVotes();
  const cats = getActiveCategories();

  if (counterEl) counterEl.textContent = `Total ${votes.length} Pemilih`;

  if (votes.length === 0) {
    if (emptyEl) emptyEl.classList.remove('hidden');
    if (tableWrapperEl) tableWrapperEl.classList.add('hidden');
    return;
  }

  if (emptyEl) emptyEl.classList.add('hidden');
  if (tableWrapperEl) tableWrapperEl.classList.remove('hidden');

  if (tbodyEl) {
    tbodyEl.innerHTML = votes.map((v, idx) => {
      const dateStr = formatDateTime(v.createdAt);
      const choiceBadges = cats.map((cat) => {
        const val = v.choices?.[cat.id] || '-';
        const meta = CATEGORY_META_DEFAULTS[cat.id] || { badgeShort: cat.shortName };
        const shortLabel = cat.badgeShort || meta.badgeShort;
        return `
          <button type="button" onclick="window.openLightboxByChoice('${cat.id}', '${val}')" class="px-2 py-0.5 rounded-md text-[10px] font-black ${cat.theme.badgeBg} hover:opacity-80 transition-colors cursor-pointer" title="Klik untuk lihat gambar ${escapeHtml(cat.name)} Opsi ${val}">
            ${shortLabel}: ${val}
          </button>
        `;
      }).join('');

      return `
        <tr class="hover:bg-slate-50/80 transition-colors">
          <td class="py-3 px-3 font-bold text-slate-400">${idx + 1}</td>
          <td class="py-3 px-3 font-black text-slate-900">
            ${escapeHtml(v.voterName)}
          </td>
          <td class="py-3 px-3 text-slate-500 font-medium text-xs">
            ${dateStr}
          </td>
          <td class="py-3 px-3 text-right">
            <div class="flex items-center justify-end gap-1.5 flex-wrap">
              ${choiceBadges}
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }
}

function updateHeaderBadges() {
  const votes = getActiveVotes();
  const countBadge = document.getElementById('nav-badge-count');
  if (countBadge) countBadge.textContent = votes.length;

  const mobileCountEl = document.getElementById('mobile-voter-count');
  if (mobileCountEl) mobileCountEl.textContent = votes.length;
}

function updateVotingSessionUI() {
  const isOpen = state.settings.isOpen;
  const headerStatusEl = document.getElementById('header-voting-status');
  const closedBannerEl = document.getElementById('voting-closed-banner');
  const adminStatusTitleEl = document.getElementById('admin-session-status-title');
  const adminToggleBtn = document.getElementById('admin-toggle-session-btn');
  const adminToggleText = document.getElementById('admin-toggle-btn-text');

  if (headerStatusEl) {
    if (isOpen) {
      headerStatusEl.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200';
      headerStatusEl.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Voting Dibuka';
    } else {
      headerStatusEl.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200';
      headerStatusEl.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-red-500"></span> Voting Ditutup';
    }
  }

  if (closedBannerEl) {
    if (isOpen) {
      closedBannerEl.classList.add('hidden');
    } else {
      closedBannerEl.classList.remove('hidden');
    }
  }

  if (adminStatusTitleEl) {
    adminStatusTitleEl.textContent = isOpen ? 'Voting Sedang Dibuka' : 'Voting Sedang Ditutup';
  }

  if (adminToggleBtn && adminToggleText) {
    if (isOpen) {
      adminToggleBtn.className = 'w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all text-white bg-red-600 hover:bg-red-700 shadow-sm flex items-center justify-center gap-2';
      adminToggleText.textContent = 'Tutup Sesi Voting';
    } else {
      adminToggleBtn.className = 'w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm flex items-center justify-center gap-2';
      adminToggleText.textContent = 'Buka Kembali Sesi Voting';
    }
  }

  updateStickyBar();
}

// ============================================================================
// 7. TAB ADMIN & KONTROL (PIN PROTECTED)
// ============================================================================

/**
 * Handle form login PIN Admin
 */
function setupAdminLogin() {
  const form = document.getElementById('admin-login-form');
  const pinInput = document.getElementById('admin-pin-input');
  const pinError = document.getElementById('admin-pin-error');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredPin = (pinInput?.value || '').trim();
      const activePin = state.settings.adminPin || DEFAULT_ADMIN_PIN;

      if (enteredPin === activePin || enteredPin === DEFAULT_ADMIN_PIN) {
        state.isAdminLoggedIn = true;
        if (pinError) pinError.classList.add('hidden');
        renderAdminDashboard();
        showToast('Login Pengelola berhasil!', 'success');
      } else {
        if (pinError) pinError.classList.remove('hidden');
        if (pinInput) pinInput.value = '';
        pinInput?.focus();
      }
    });
  }
}

function renderAdminDashboard() {
  const loginCard = document.getElementById('admin-login-card');
  const dashboard = document.getElementById('admin-dashboard');
  const navAdminBtn = document.getElementById('nav-btn-admin');

  if (state.isAdminLoggedIn) {
    if (loginCard) loginCard.classList.add('hidden');
    if (dashboard) dashboard.classList.remove('hidden');
    if (navAdminBtn) navAdminBtn.classList.remove('hidden');
    updateVotingSessionUI();
  } else {
    if (loginCard) loginCard.classList.remove('hidden');
    if (dashboard) dashboard.classList.add('hidden');
    if (navAdminBtn) navAdminBtn.classList.add('hidden');
  }
  updateBatchUI();
}

window.adminLogout = function () {
  state.isAdminLoggedIn = false;
  if (state.isTestMode) {
    window.toggleTestMode(false);
  }
  if (!state.settings.batch2Public && state.currentBatch === 'batch2') {
    window.switchBatch('batch1');
  }
  renderAdminDashboard();
  window.navigateToTab('voting');
  showToast('Anda telah keluar dari panel Admin.', 'info');
};

/**
 * Toggle Mode Uji Coba / Simulasi Voting (Admin Only — data langsung dihapus otomatis)
 */
window.toggleTestMode = function (forceVal) {
  const newVal = typeof forceVal === 'boolean' ? forceVal : !state.isTestMode;
  if (newVal && !state.isAdminLoggedIn) {
    showToast('Harus login sebagai Admin untuk mengaktifkan Mode Tes.', 'warning');
    return;
  }

  state.isTestMode = newVal;
  const testBanner = document.getElementById('test-mode-banner');
  if (testBanner) {
    if (newVal) {
      testBanner.classList.remove('hidden');
    } else {
      testBanner.classList.add('hidden');
    }
  }

  checkLocalVotedStatus();
  updateStickyBar();

  if (newVal) {
    showToast('🧪 Mode Uji Coba aktif! Kirim voting hanya untuk tes koneksi & tidak masuk hasil.', 'info');
  } else {
    showToast('Mode Uji Coba dimatikan.', 'info');
  }
};

window.startTestVoting = function (batchId = 'batch2') {
  if (!state.isAdminLoggedIn) {
    showToast('Harus login sebagai Admin.', 'warning');
    return;
  }
  window.switchBatch(batchId);
  window.toggleTestMode(true);
  window.navigateToTab('voting');
};

/**
 * Preview Batch 2 sebagai Admin (sebelum dibuka untuk publik)
 */
window.previewBatch2AsAdmin = function () {
  if (!state.isAdminLoggedIn) {
    showToast('Harus login sebagai Admin untuk preview Batch 2.', 'warning');
    return;
  }
  window.switchBatch('batch2');
  window.navigateToTab('voting');
  showToast('Menampilkan Preview Batch 2 (hanya terlihat oleh Admin).', 'info');
};

/**
 * Toggle Kunci / Buka Batch 2 untuk Publik
 */
window.toggleBatch2Public = async function () {
  if (!state.isAdminLoggedIn) {
    showToast('Hanya Admin yang dapat mengubah status Batch 2.', 'error');
    return;
  }
  const newStatus = !state.settings.batch2Public;

  try {
    if (state.isFirebaseActive && db) {
      await setDoc(doc(db, 'settings', 'votingStatus'), {
        batch2Public: newStatus,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } else {
      state.settings.batch2Public = newStatus;
      saveLocalState();
      updateBatchUI();
    }

    state.settings.batch2Public = newStatus;
    updateBatchUI();
    showToast(
      newStatus
        ? '🔓 Batch 2 sekarang DIBUKA untuk publik! Semua pemilih dapat melihat & vote Batch 2.'
        : '🔒 Batch 2 dikunci kembali. Hanya Admin yang dapat melihatnya.',
      newStatus ? 'success' : 'info'
    );
  } catch (err) {
    console.error('Gagal toggle Batch 2:', err);
    showToast('Gagal mengubah status Batch 2: ' + err.message, 'error');
  }
};

/**
 * Atur Kuota Target Pemilih (Tersimpan aman di settings, data suara tetap utuh)
 */
window.changeTargetVoters = async function () {
  const targetInput = document.getElementById('target-voters-input');
  const targetVal = parseInt(targetInput?.value, 10);
  if (!targetVal || targetVal < 1) {
    showToast('Masukkan jumlah kuota yang valid!', 'warning');
    return;
  }
  try {
    if (state.isFirebaseActive && db) {
      await setDoc(doc(db, 'settings', 'votingStatus'), {
        targetVoters: targetVal,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } else {
      state.settings.targetVoters = targetVal;
      saveLocalState();
    }
    state.settings.targetVoters = targetVal;
    renderResultsTab();
    showToast(`Target kuota diubah menjadi ${targetVal} pemilih!`, 'success');
  } catch (err) {
    showToast('Gagal mengubah kuota: ' + err.message, 'error');
  }
};

/**
 * Ubah PIN Pengelola / Admin
 */
window.changeAdminPin = async function () {
  const pinInput = document.getElementById('new-admin-pin-input');
  const newPin = (pinInput?.value || '').trim();
  if (!newPin || newPin.length < 4) {
    showToast('PIN minimal 4 karakter!', 'warning');
    return;
  }
  try {
    if (state.isFirebaseActive && db) {
      await setDoc(doc(db, 'settings', 'votingStatus'), {
        adminPin: newPin,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } else {
      state.settings.adminPin = newPin;
      saveLocalState();
    }
    state.settings.adminPin = newPin;
    showToast(`PIN Admin berhasil diperbarui! Simpan PIN baru Anda: "${newPin}"`, 'success');
    if (pinInput) pinInput.value = '';
  } catch (err) {
    showToast('Gagal mengubah PIN: ' + err.message, 'error');
  }
};

/**
 * Toggle Status Buka / Tutup Sesi Voting
 */
window.toggleVotingSession = async function () {
  const newStatus = !state.settings.isOpen;

  try {
    if (state.isFirebaseActive && db) {
      await setDoc(doc(db, 'settings', 'votingStatus'), {
        isOpen: newStatus,
        targetVoters: state.settings.targetVoters || DEFAULT_TARGET_VOTERS,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } else {
      state.settings.isOpen = newStatus;
      saveLocalState();
      updateVotingSessionUI();
    }

    showToast(newStatus ? 'Sesi voting berhasil dibuka!' : 'Sesi voting berhasil ditutup.', 'info');
  } catch (err) {
    console.error('Gagal toggle sesi voting:', err);
    showToast('Gagal mengubah status sesi: ' + err.message, 'error');
  }
};

/**
 * Export Hasil ke CSV (Rekap per Rasa & Detail Siapa Memilih Apa)
 */
window.exportResultsToCSV = function () {
  const batch = getCurrentBatch();
  const cats = batch.categories;
  const votes = getActiveVotes();

  if (votes.length === 0) {
    showToast(`Belum ada data voting (${batch.label}) untuk di-export.`, 'warning');
    return;
  }

  // 1. Rekap Suara per Kategori & Opsi
  const stats = {};
  cats.forEach((cat) => {
    stats[cat.id] = {};
    cat.options.forEach((opt) => {
      stats[cat.id][opt] = 0;
    });
  });

  votes.forEach((v) => {
    if (v.choices) {
      cats.forEach((cat) => {
        const choice = v.choices[cat.id];
        if (choice && stats[cat.id][choice] !== undefined) {
          stats[cat.id][choice]++;
        }
      });
    }
  });

  const total = votes.length;
  let csvContent = '\uFEFF'; // UTF-8 BOM untuk kompatibilitas Excel

  csvContent += `LAPORAN REKAP VOTING DESAIN KEMASAN CIBZY (${batch.label.toUpperCase()})\r\n`;
  csvContent += `Tanggal Export: "${formatDateTime(new Date())}"\r\n`;
  csvContent += `Total Responden Pemilih: ${total}\r\n\r\n`;

  // Bagian A: Rekap Suara per Kategori
  csvContent += '=== REKAP PEROLEHAN SUARA PER KATEGORI RASA ===\r\n';
  csvContent += 'Kategori Rasa,Opsi Kemasan,Jumlah Suara,Persentase\r\n';

  cats.forEach((cat) => {
    cat.options.forEach((opt) => {
      const count = stats[cat.id][opt] || 0;
      const pct = total > 0 ? ((count / total) * 100).toFixed(1) : 0;
      csvContent += `"${cat.name}","Opsi ${opt}",${count},"${pct}%"\r\n`;
    });
  });

  csvContent += '\r\n';

  // Bagian B: Detail Suara per Responden
  csvContent += '=== DETAIL PILIHAN SETIAP PEMILIH ===\r\n';
  const catHeaders = cats.map(c => `"${c.name}"`).join(',');
  csvContent += `No,Nama Pemilih,Waktu Submit,${catHeaders}\r\n`;

  votes.forEach((v, idx) => {
    const timeStr = formatDateTime(v.createdAt);
    const catCols = cats.map(c => `"Opsi ${v.choices?.[c.id] || '-'}"`).join(',');
    csvContent += `${idx + 1},"${escapeCsv(v.voterName)}","${timeStr}",${catCols}\r\n`;
  });

  // Download Trigger
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const nowStr = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  link.setAttribute('href', url);
  link.setAttribute('download', `Hasil_Voting_Cibzy_${batch.id}_${nowStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast(`File CSV (${batch.label}) berhasil diunduh.`, 'success');
};

/**
 * Reset Semua Suara pada Batch Aktif (Dengan Modal Konfirmasi)
 */
window.promptResetVotes = function () {
  const batch = getCurrentBatch();
  const votes = getActiveVotes();
  openConfirmModal(
    `Reset Data Voting (${batch.label})?`,
    `Tindakan ini akan menghapus permanen seluruh ${votes.length} data suara responden pada ${batch.label} dari database. Pastikan Anda sudah mengekspor file CSV terlebih dahulu.`,
    async () => {
      await executeResetVotes();
    }
  );
};

async function executeResetVotes() {
  const batch = getCurrentBatch();
  try {
    if (state.isFirebaseActive && db) {
      // Hapus seluruh dokumen di koleksi batch aktif
      const snapshot = await getDocs(collection(db, batch.collectionName));
      const deletePromises = snapshot.docs.map((docSnap) => deleteDoc(doc(db, batch.collectionName, docSnap.id)));
      await Promise.all(deletePromises);
    } else {
      state.votesByBatch[batch.id] = [];
      saveLocalState();
      renderResultsTab();
      updateHeaderBadges();
    }

    // Reset status vote local user jika ada
    localStorage.removeItem(batch.storageKeyVote);
    checkLocalVotedStatus();

    showToast(`Semua data voting (${batch.label}) berhasil di-reset!`, 'info');
  } catch (err) {
    console.error('Gagal reset votes:', err);
    showToast('Gagal mereset data: ' + err.message, 'error');
  }
}

// ============================================================================
// 8. LIGHTBOX ZOOM INTERAKTIF & DETAIL KEMASAN (PINCH, PAN, SWIPE)
// ============================================================================
window.openLightbox = function (catIdx, optIdx, event) {
  if (event) event.stopPropagation();

  state.lightbox.isOpen = true;
  state.lightbox.isCatalogMode = false;
  state.lightbox.catIndex = catIdx;
  state.lightbox.optIndex = optIdx;

  // Tampilkan tombol pilih dan navigasi jika sempat disembunyikan
  const selectBtn = document.getElementById('lightbox-select-btn');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (selectBtn) selectBtn.classList.remove('hidden');
  if (prevBtn) prevBtn.classList.remove('hidden');
  if (nextBtn) nextBtn.classList.remove('hidden');

  // Reset Zoom dan Posisi
  window.resetLightboxZoom(false);

  updateLightboxContent();

  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
};

/**
 * Buka Lembar Poster Katalog Semua Desain (Dengan Zoom In / Out Lengkap)
 */
window.openCatalogLightbox = function (catIdx, event) {
  if (event) event.stopPropagation();
  const cat = getActiveCategories()[catIdx];
  if (!cat) return;

  state.lightbox.isOpen = true;
  state.lightbox.isCatalogMode = true;
  state.lightbox.catIndex = catIdx;
  state.lightbox.optIndex = 0;

  window.resetLightboxZoom(false);

  const badgeEl = document.getElementById('lightbox-cat-badge');
  const titleEl = document.getElementById('lightbox-title');
  const imgEl = document.getElementById('lightbox-img');
  const metaEl = document.getElementById('lightbox-meta');
  const selectBtn = document.getElementById('lightbox-select-btn');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (badgeEl) {
    badgeEl.textContent = 'Katalog Semua Opsi';
    badgeEl.className = `px-2.5 py-1 rounded-lg text-xs font-black ${cat.theme.badgeBg}`;
  }

  if (titleEl) {
    titleEl.textContent = `Poster Lengkap: ${cat.name} (${cat.optionsCount} Varian)`;
  }

  if (imgEl) {
    imgEl.src = cat.catalogImage;
    imgEl.alt = `Katalog ${cat.name}`;
    imgEl.onerror = () => window.handleImageError(imgEl, cat.name, 'ALL');
  }

  if (metaEl) {
    metaEl.textContent = `Menampilkan semua varian ${cat.name} • Gunakan tombol + / - atau cubit layar untuk zoom in/out detail kemasan`;
  }

  if (selectBtn) selectBtn.classList.add('hidden');
  if (prevBtn) prevBtn.classList.add('hidden');
  if (nextBtn) nextBtn.classList.add('hidden');

  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
};

/**
 * Buka Lightbox berdasarkan Kategori & Pilihan Opsi
 */
window.openLightboxByChoice = function (catId, optLetter, event) {
  if (event) event.stopPropagation();
  if (!optLetter || optLetter === '-') return;
  const cats = getActiveCategories();
  const catIdx = cats.findIndex(c => c.id === catId);
  if (catIdx === -1) return;
  const optIdx = cats[catIdx].options.indexOf(optLetter);
  if (optIdx === -1) return;
  window.openLightbox(catIdx, optIdx, event);
};

window.closeLightbox = function (event) {
  if (event && event.target !== event.currentTarget) return;

  state.lightbox.isOpen = false;
  state.lightbox.isCatalogMode = false;
  window.resetLightboxZoom(false);

  const selectBtn = document.getElementById('lightbox-select-btn');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (selectBtn) selectBtn.classList.remove('hidden');
  if (prevBtn) prevBtn.classList.remove('hidden');
  if (nextBtn) nextBtn.classList.remove('hidden');

  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
};

window.navigateLightbox = function (step) {
  if (state.lightbox.isCatalogMode) return;
  const cat = getActiveCategories()[state.lightbox.catIndex];
  if (!cat) return;

  let newOptIdx = state.lightbox.optIndex + step;
  if (newOptIdx < 0) {
    newOptIdx = cat.options.length - 1;
  } else if (newOptIdx >= cat.options.length) {
    newOptIdx = 0;
  }

  state.lightbox.optIndex = newOptIdx;
  window.resetLightboxZoom(false);
  updateLightboxContent();
};

window.zoomLightbox = function (delta) {
  const newZoom = Math.max(1, Math.min(4, +(state.lightbox.zoom + delta).toFixed(2)));
  state.lightbox.zoom = newZoom;
  if (newZoom === 1) {
    state.lightbox.posX = 0;
    state.lightbox.posY = 0;
  }
  applyLightboxTransform(true);
};

window.resetLightboxZoom = function (smooth = true) {
  state.lightbox.zoom = 1;
  state.lightbox.posX = 0;
  state.lightbox.posY = 0;
  applyLightboxTransform(smooth);
};

function applyLightboxTransform(smooth = true) {
  const container = document.getElementById('lightbox-img-container');
  const zoomBadge = document.getElementById('lightbox-zoom-level');
  if (!container) return;

  container.style.transition = smooth ? 'transform 0.18s cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
  container.style.transform = `translate3d(${state.lightbox.posX}px, ${state.lightbox.posY}px, 0) scale(${state.lightbox.zoom})`;

  if (zoomBadge) {
    zoomBadge.textContent = `${Math.round(state.lightbox.zoom * 100)}%`;
  }
}

function updateLightboxContent() {
  const cat = getActiveCategories()[state.lightbox.catIndex];
  if (!cat) return;

  const optLetter = cat.options[state.lightbox.optIndex];
  const imagePath = `${cat.folder}/${cat.filePrefix}${optLetter}.jpeg`;
  const isSelected = getActiveChoices()[cat.id] === optLetter;

  const badgeEl = document.getElementById('lightbox-cat-badge');
  const titleEl = document.getElementById('lightbox-title');
  const imgEl = document.getElementById('lightbox-img');
  const metaEl = document.getElementById('lightbox-meta');
  const selectBtn = document.getElementById('lightbox-select-btn');

  if (badgeEl) {
    badgeEl.textContent = cat.name;
    badgeEl.className = `px-2.5 py-1 rounded-lg text-xs font-black ${cat.theme.badgeBg}`;
  }

  if (titleEl) {
    titleEl.textContent = `Opsi ${optLetter} (${state.lightbox.optIndex + 1} dari ${cat.options.length})`;
  }

  if (imgEl) {
    imgEl.src = imagePath;
    imgEl.alt = `${cat.name} Opsi ${optLetter}`;
    imgEl.onerror = () => window.handleImageError(imgEl, cat.name, optLetter);
  }

  if (metaEl) {
    metaEl.textContent = `Varian ${cat.name} • Kemasan Opsi ${optLetter}`;
  }

  if (selectBtn) {
    selectBtn.classList.remove('hidden');
    if (isSelected) {
      selectBtn.innerHTML = `
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
        <span>✓ Desain Ini Sudah Dipilih</span>
      `;
      selectBtn.className = 'flex-1 sm:flex-initial px-6 py-3 rounded-xl text-xs sm:text-sm font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg transition-all flex items-center justify-center gap-2';
    } else {
      selectBtn.innerHTML = `
        <span>Pilih Opsi ${optLetter}</span>
      `;
      selectBtn.className = `flex-1 sm:flex-initial px-6 py-3 rounded-xl text-xs sm:text-sm font-black text-white ${cat.theme.progressFill} hover:opacity-90 shadow-lg transition-all flex items-center justify-center gap-2`;
    }
  }
}

window.selectCurrentLightboxOption = function () {
  const cat = getActiveCategories()[state.lightbox.catIndex];
  if (!cat) return;
  const optLetter = cat.options[state.lightbox.optIndex];

  window.selectChoice(cat.id, optLetter);
  updateLightboxContent();
  showToast(`Opsi ${optLetter} dipilih untuk kategori ${cat.shortName}`, 'success');
};

/**
 * Setup Gestur Touch & Mouse untuk Zooming & Panning di HP
 */
function setupLightboxGestures() {
  const viewport = document.getElementById('lightbox-viewport');
  if (!viewport) return;

  let isTouching = false;
  let startX = 0;
  let startY = 0;
  let initialPosX = 0;
  let initialPosY = 0;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let lastTapTime = 0;

  // Touch Start
  viewport.addEventListener('touchstart', (e) => {
    if (!state.lightbox.isOpen) return;

    if (e.touches.length === 2) {
      // Mulai Pinch Zoom (2 Jari)
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist = Math.hypot(dx, dy);
      pinchStartZoom = state.lightbox.zoom;
      isTouching = true;
    } else if (e.touches.length === 1) {
      // 1 Jari: Cek Double Tap atau Drag/Pan
      const now = Date.now();
      if (now - lastTapTime < 320) {
        // Double Tap: Toggle Zoom 1x <-> 2.3x
        if (state.lightbox.zoom > 1) {
          window.resetLightboxZoom(true);
        } else {
          state.lightbox.zoom = 2.3;
          applyLightboxTransform(true);
        }
        lastTapTime = 0;
        return;
      }
      lastTapTime = now;

      isTouching = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      initialPosX = state.lightbox.posX;
      initialPosY = state.lightbox.posY;
    }
  }, { passive: true });

  // Touch Move
  viewport.addEventListener('touchmove', (e) => {
    if (!isTouching || !state.lightbox.isOpen) return;

    if (e.touches.length === 2 && pinchStartDist > 0) {
      // Proses Pinch Zoom
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const scaleFactor = dist / pinchStartDist;
      state.lightbox.zoom = Math.max(1, Math.min(4, +(pinchStartZoom * scaleFactor).toFixed(2)));
      applyLightboxTransform(false);
    } else if (e.touches.length === 1) {
      const deltaX = e.touches[0].clientX - startX;
      const deltaY = e.touches[0].clientY - startY;

      if (state.lightbox.zoom > 1) {
        // Mode Pan saat gambar di-zoom
        state.lightbox.posX = initialPosX + deltaX;
        state.lightbox.posY = initialPosY + deltaY;
        applyLightboxTransform(false);
      }
    }
  }, { passive: true });

  // Touch End
  viewport.addEventListener('touchend', (e) => {
    if (!isTouching) return;
    isTouching = false;

    // Jika di 1x zoom dan user swipe ke kiri/kanan > 50px -> navigasi next/prev
    if (state.lightbox.zoom === 1 && e.changedTouches && e.changedTouches.length > 0) {
      const deltaX = e.changedTouches[0].clientX - startX;
      if (deltaX < -55) {
        window.navigateLightbox(1);
      } else if (deltaX > 55) {
        window.navigateLightbox(-1);
      }
    } else if (state.lightbox.zoom > 1) {
      // Batasi pan agar gambar tidak hilang keluar layar
      const maxPan = 280 * (state.lightbox.zoom - 1);
      state.lightbox.posX = Math.max(-maxPan, Math.min(maxPan, state.lightbox.posX));
      state.lightbox.posY = Math.max(-maxPan, Math.min(maxPan, state.lightbox.posY));
      applyLightboxTransform(true);
    }
  });

  // Mouse Wheel Zoom di Desktop
  viewport.addEventListener('wheel', (e) => {
    if (!state.lightbox.isOpen) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    window.zoomLightbox(delta);
  }, { passive: false });

  // Mouse Drag di Desktop
  let isMouseDown = false;
  let mouseStartX = 0;
  let mouseStartY = 0;

  viewport.addEventListener('mousedown', (e) => {
    if (!state.lightbox.isOpen) return;
    isMouseDown = true;
    mouseStartX = e.clientX - state.lightbox.posX;
    mouseStartY = e.clientY - state.lightbox.posY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isMouseDown || state.lightbox.zoom <= 1) return;
    state.lightbox.posX = e.clientX - mouseStartX;
    state.lightbox.posY = e.clientY - mouseStartY;
    applyLightboxTransform(false);
  });

  window.addEventListener('mouseup', () => {
    isMouseDown = false;
  });
}

// Keyboard listener untuk Lightbox (Esc, Panah Kiri, Panah Kanan, + dan -)
window.addEventListener('keydown', (e) => {
  if (!state.lightbox.isOpen) return;
  if (e.key === 'Escape') {
    window.closeLightbox();
  } else if (e.key === 'ArrowLeft') {
    window.navigateLightbox(-1);
  } else if (e.key === 'ArrowRight') {
    window.navigateLightbox(1);
  } else if (e.key === '+' || e.key === '=') {
    window.zoomLightbox(0.3);
  } else if (e.key === '-') {
    window.zoomLightbox(-0.3);
  }
});

// ============================================================================
// 9. MODAL KONFIRMASI KUSTOM
// ============================================================================
let confirmCallback = null;

function openConfirmModal(title, message, onConfirm) {
  const modal = document.getElementById('confirm-modal');
  const titleEl = document.getElementById('confirm-title');
  const msgEl = document.getElementById('confirm-message');
  const cancelBtn = document.getElementById('confirm-cancel-btn');
  const okBtn = document.getElementById('confirm-ok-btn');

  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;

  confirmCallback = onConfirm;

  if (cancelBtn) {
    cancelBtn.onclick = () => {
      modal?.classList.add('hidden');
      confirmCallback = null;
    };
  }

  if (okBtn) {
    okBtn.onclick = async () => {
      modal?.classList.add('hidden');
      if (confirmCallback) {
        await confirmCallback();
        confirmCallback = null;
      }
    };
  }

  modal?.classList.remove('hidden');
}

// ============================================================================
// 10. NAVIGASI TAB UTAMA
// ============================================================================
window.navigateToTab = function (tabName) {
  state.activeTab = tabName;

  const tabVoting = document.getElementById('tab-voting');
  const tabResults = document.getElementById('tab-results');
  const tabAdmin = document.getElementById('tab-admin');

  const navVoting = document.getElementById('nav-btn-voting');
  const navResults = document.getElementById('nav-btn-results');
  const navAdmin = document.getElementById('nav-btn-admin');

  // Reset Visibility
  [tabVoting, tabResults, tabAdmin].forEach(el => el?.classList.add('hidden'));

  // Reset Nav Styles
  [navVoting, navResults, navAdmin].forEach(btn => {
    if (btn) {
      btn.className = 'flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 text-slate-600 hover:text-slate-900';
    }
  });

  if (tabName === 'voting') {
    tabVoting?.classList.remove('hidden');
    if (navVoting) {
      navVoting.className = 'flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 bg-white text-orange-600 shadow-sm';
    }
    updateStickyBar();
  } else if (tabName === 'results') {
    tabResults?.classList.remove('hidden');
    if (navResults) {
      navResults.className = 'flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 bg-white text-orange-600 shadow-sm';
    }
    renderResultsTab();
    updateStickyBar();
  } else if (tabName === 'admin') {
    tabAdmin?.classList.remove('hidden');
    if (navAdmin) {
      navAdmin.className = 'flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 bg-white text-orange-600 shadow-sm';
    }
    renderAdminDashboard();
    updateStickyBar();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ============================================================================
// 11. TOAST NOTIFICATION SYSTEM
// ============================================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const typeStyles = {
    success: 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-900/20',
    error: 'bg-red-600 text-white border-red-500 shadow-red-900/20',
    warning: 'bg-amber-600 text-white border-amber-500 shadow-amber-900/20',
    info: 'bg-slate-900 text-white border-slate-700 shadow-slate-900/20'
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border text-xs sm:text-sm font-bold shadow-xl transition-all duration-300 transform translate-y-2 opacity-0 ${typeStyles[type] || typeStyles.info}`;
  toast.innerHTML = `
    <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 text-xs">${icons[type] || '•'}</span>
    <span class="flex-1">${escapeHtml(message)}</span>
    <button class="text-white/60 hover:text-white shrink-0 font-bold ml-1" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);

  // Animasi masuk
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });

  // Auto remove setelah 4.5 detik
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

// ============================================================================
// 12. UTILITY HELPERS
// ============================================================================
function setupEventListeners() {
  // Input nama pemilih listener
  const nameInput = document.getElementById('voter-name-input');
  const nameStatus = document.getElementById('voter-name-status');
  const nameError = document.getElementById('voter-name-error');

  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      state.voterName = val;
      if (val.length >= 2) {
        if (nameStatus) nameStatus.classList.remove('hidden');
        if (nameError) nameError.classList.add('hidden');
      } else {
        if (nameStatus) nameStatus.classList.add('hidden');
      }
      updateStickyBar();
    });
  }

  // Admin Login Setup
  setupAdminLogin();

  // Lightbox Touch Gestures (Pinch-to-zoom, Pan, Swipe)
  setupLightboxGestures();

  // Pintasan Rahasia: Klik Logo 3x Cepat untuk Buka Admin
  let logoClicks = 0;
  let logoTimer = null;
  const brandLogo = document.getElementById('brand-logo');
  if (brandLogo) {
    brandLogo.addEventListener('click', () => {
      logoClicks++;
      clearTimeout(logoTimer);
      if (logoClicks >= 3) {
        logoClicks = 0;
        window.navigateToTab('admin');
        showToast('Membuka Akses Pengelola...', 'info');
      } else {
        logoTimer = setTimeout(() => { logoClicks = 0; }, 800);
      }
    });
  }

  // Cek apakah URL memuat parameter ?admin
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('admin')) {
      window.navigateToTab('admin');
    }
  } catch (e) { }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeCsv(str) {
  if (!str) return '';
  return String(str).replace(/"/g, '""');
}

function formatDateTime(date) {
  if (!date) return '-';
  try {
    const d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return '-';

    return d.toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  } catch (e) {
    return String(date);
  }
}

// Jalankan saat DOM siap
document.addEventListener('DOMContentLoaded', initApp);
