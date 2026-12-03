
"use strict";

/* ==========================================
   NGAJIYUK GAMES HUB
   Game engine, score, timer, audio, rewards
========================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const STORAGE_KEY = "ngajiyuk_games_hub_v1";
const IQRO_STORAGE_KEY = "ngajiyuk_iqro4_v1";

const DEFAULT_STATE = {
  points: 0,
  played: 0,
  best: 0,
  badges: [],
  leaderboard: [],
  settings: {
    dark: false,
    sound: true,
    animation: true
  }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      ...DEFAULT_STATE,
      ...(saved || {}),
      settings: {
        ...DEFAULT_STATE.settings,
        ...(saved?.settings || {})
      }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ==========================================
   INTEGRASI POIN DENGAN HALAMAN IQRO'
========================================== */

function readPreviousLearningPoints() {
  try {
    const previous = JSON.parse(localStorage.getItem(IQRO_STORAGE_KEY));
    return Number(previous?.points) || 0;
  } catch {
    return 0;
  }
}

function getTotalPoints() {
  return state.points + readPreviousLearningPoints();
}

function awardPoints(amount, message = "") {
  state.points += amount;
  saveState();
  updateDashboard();

  if (message) showToast(message);
}

function spendPoints(amount) {
  if (getTotalPoints() < amount) {
    showToast("Poinmu belum cukup. Ayo main lagi!");
    return false;
  }

  // Gunakan poin game terlebih dahulu.
  let remaining = amount;

  const fromGames = Math.min(state.points, remaining);
  state.points -= fromGames;
  remaining -= fromGames;

  // Jika masih kurang, gunakan poin dari halaman belajar Iqro'.
  if (remaining > 0) {
    try {
      const previous = JSON.parse(
        localStorage.getItem(IQRO_STORAGE_KEY)
      );

      if (previous && Number(previous.points) >= remaining) {
        previous.points -= remaining;
        localStorage.setItem(
          IQRO_STORAGE_KEY,
          JSON.stringify(previous)
        );
      } else {
        state.points += fromGames;
        return false;
      }
    } catch {
      state.points += fromGames;
      return false;
    }
  }

  saveState();
  updateDashboard();
  return true;
}

/* ==========================================
   TOAST
========================================== */

let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* ==========================================
   AUDIO ENGINE
========================================== */

let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return null;

    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function playTone(frequency = 440, duration = 0.12, type = "sine") {
  if (!state.settings.sound) return;

  const context = getAudioContext();
  if (!context) return;

  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(
    frequency,
    context.currentTime
  );

  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.13,
    context.currentTime + 0.015
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    context.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start();
  oscillator.stop(context.currentTime + duration + 0.02);
}

function playSuccessSound() {
  playTone(523, 0.13);
  setTimeout(() => playTone(659, 0.13), 100);
  setTimeout(() => playTone(784, 0.2), 200);
}

function playErrorSound() {
  playTone(220, 0.2, "triangle");
}

function playVictorySound() {
  [523, 659, 784, 1046].forEach((frequency, index) => {
    setTimeout(() => playTone(frequency, 0.18), index * 130);
  });
}

function speakArabic(text) {
  if (!state.settings.sound) {
    showToast("Suara sedang dimatikan.");
    return;
  }

  if (!("speechSynthesis" in window)) {
    showToast("Browser tidak mendukung suara bahasa Arab.");
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.75;

  const voices = speechSynthesis.getVoices();
  const arabicVoice = voices.find(voice =>
    voice.lang.toLowerCase().startsWith("ar")
  );

  if (arabicVoice) utterance.voice = arabicVoice;

  speechSynthesis.speak(utterance);
}

/* ==========================================
   NAVIGASI
========================================== */

const pageTitles = {
  dashboard: "Games Hub",
  games: "Pilih Arena",
  arena: "Game Arena",
  leaderboard: "Papan Peringkat",
  shop: "Toko Lencana"
};

function showPage(name) {
  $$(".page").forEach(page => {
    page.classList.toggle("active", page.id === `page-${name}`);
  });

  $$(".nav-item[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === name);
  });

  $("#pageHeading").textContent = pageTitles[name] || "NgajiYuk";
  $("#sidebar").classList.remove("open");

  if (name === "leaderboard") renderLeaderboard();
  if (name === "shop") renderShop();
  if (name === "dashboard") updateDashboard();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

$$("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

$$("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

$("#mobileMenu").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

/* ==========================================
   DASHBOARD
========================================== */

function updateDashboard() {
  const total = getTotalPoints();

  $("#headerPoints").textContent = total;
  $("#dashPoints").textContent = total;
  $("#dashPlayed").textContent = state.played;
  $("#dashBadges").textContent = state.badges.length;
  $("#dashBest").textContent = state.best;
  $("#shopPoints").textContent = total;
}

function updateArenaStats() {
  $("#gameScore").textContent = game.score;
  $("#gameLives").textContent =
    "❤️".repeat(Math.max(0, game.lives)) +
    "🖤".repeat(Math.max(0, 3 - game.lives));

  $("#gameHighScore").textContent = state.best;
  $("#gameTimer").textContent = game.timeLeft;
  $("#gameProgress").style.width =
    `${Math.min(100, (game.questionNumber / game.maxQuestions) * 100)}%`;
}

/* ==========================================
   DATA GAME IQRO'
========================================== */

const iqroQuestions = [
  {
    type: "letter",
    prompt: "Pilih huruf Ba.",
    arabic: "بَ",
    options: ["بَ", "تَ", "ثَ", "نَ"],
    answer: 0,
    explanation: "Ini adalah huruf Ba dengan fathah."
  },
  {
    type: "letter",
    prompt: "Manakah huruf Tsa?",
    arabic: "ثَ",
    options: ["تَ", "بَ", "ثَ", "نَ"],
    answer: 2,
    explanation: "Huruf Tsa memiliki tiga titik di atas."
  },
  {
    type: "letter",
    prompt: "Pilih huruf Jim.",
    arabic: "جَ",
    options: ["حَ", "خَ", "جَ", "هَ"],
    answer: 2,
    explanation: "Huruf Jim memiliki satu titik di bawah."
  },
  {
    type: "letter",
    prompt: "Manakah huruf Sin?",
    arabic: "سَ",
    options: ["شَ", "سَ", "صَ", "ضَ"],
    answer: 1,
    explanation: "Huruf Sin tidak memiliki titik."
  },
  {
    type: "letter",
    prompt: "Pilih huruf Mim.",
    arabic: "مَ",
    options: ["نَ", "مَ", "لَ", "كَ"],
    answer: 1,
    explanation: "Huruf Mim memiliki bentuk khas seperti lingkaran."
  },
  {
    type: "letter",
    prompt: "Manakah huruf Qaf?",
    arabic: "قَ",
    options: ["فَ", "قَ", "كَ", "غَ"],
    answer: 1,
    explanation: "Huruf Qaf memiliki dua titik di atas."
  },
  {
    type: "letter",
    prompt: "Pilih bentuk huruf Ta.",
    arabic: "تَ",
    options: ["بَ", "ثَ", "تَ", "نَ"],
    answer: 2,
    explanation: "Huruf Ta memiliki dua titik di atas."
  },
  {
    type: "letter",
    prompt: "Manakah huruf Lam?",
    arabic: "لَ",
    options: ["لَ", "ا", "ك", "د"],
    answer: 0,
    explanation: "Ini adalah huruf Lam."
  },
  {
    type: "letter",
    prompt: "Pilih bentuk kata Baytun.",
    arabic: "بَيْتٌ",
    options: ["بَيْتٌ", "بَابٌ", "قَلَمٌ", "نُورٌ"],
    answer: 0,
    explanation: "بَيْتٌ adalah contoh kata yang tersusun dari ba, ya, dan ta."
  },
  {
    type: "letter",
    prompt: "Manakah bentuk kata Qalamun?",
    arabic: "قَلَمٌ",
    options: ["كِتَابٌ", "قَلَمٌ", "بَيْتٌ", "نُورٌ"],
    answer: 1,
    explanation: "قَلَمٌ tersusun dari qaf, lam, dan mim."
  }
];

const puzzleData = [
  {
    pieces: ["بَ", "تَ", "ا"],
    answer: "بَتَا",
    explanation: "Urutannya adalah Ba, Ta, lalu Alif."
  },
  {
    pieces: ["قَ", "لَ", "مٌ"],
    answer: "قَلَمٌ",
    explanation: "Susun Qaf, Lam, kemudian Mim."
  },
  {
    pieces: ["بَ", "يْ", "تٌ"],
    answer: "بَيْتٌ",
    explanation: "Susun Ba, Ya sukun, dan Ta."
  },
  {
    pieces: ["نُ", "و", "رٌ"],
    answer: "نُورٌ",
    explanation: "Nun, Wau, dan Ra membentuk Nur."
  },
  {
    pieces: ["كِ", "تَ", "ا", "بٌ"],
    answer: "كِتَابٌ",
    explanation: "Susun Kaf, Ta, Alif, dan Ba."
  }
];

/* ==========================================
   DATA GAME TAJWID
========================================== */

const tajwidQuestions = [
  {
    mode: "tajwid",
    prompt: "Perhatikan kata yang disorot. Hukum bacaan pada نَّ adalah...",
    arabic: "إِنَّ اللَّهَ غَفُورٌ",
    highlight: "نَّ",
    options: ["Qalqalah", "Ghunnah", "Mad wajib", "Izhar"],
    answer: 1,
    explanation: "Nun bertasydid dibaca dengan ghunnah atau dengung."
  },
  {
    mode: "tajwid",
    prompt: "Pada bagian قْ dalam contoh berikut, hukum yang dikenali adalah...",
    arabic: "أَقْرَبُ",
    highlight: "قْ",
    options: ["Qalqalah", "Ikhfa", "Idgham", "Mad"],
    answer: 0,
    explanation: "Qaf merupakan huruf qalqalah dan bersukun pada contoh ini."
  },
  {
    mode: "tajwid",
    prompt: "Nun sukun bertemu huruf ت. Hukum bacaannya adalah...",
    arabic: "مِنْ تَحْتِهَا",
    highlight: "نْ تَ",
    options: ["Ikhfa", "Iqlab", "Izhar", "Mad"],
    answer: 0,
    explanation: "Nun sukun bertemu Ta termasuk ikhfa haqiqi."
  },
  {
    mode: "tajwid",
    prompt: "Bacaan panjang pada قَالَ termasuk...",
    arabic: "قَالَ",
    highlight: "قَا",
    options: ["Mad thabi'i", "Qalqalah", "Ghunnah", "Ikhfa"],
    answer: 0,
    explanation: "Fathah diikuti alif merupakan mad thabi'i."
  },
  {
    mode: "tajwid",
    prompt: "Nun sukun bertemu huruf ب. Hukum bacaannya adalah...",
    arabic: "مِنْ بَعْدِ",
    highlight: "نْ بَ",
    options: ["Idgham", "Iqlab", "Ikhfa", "Izhar"],
    answer: 1,
    explanation: "Nun sukun bertemu Ba dibaca iqlab."
  },
  {
    mode: "tajwid",
    prompt: "Mim sukun bertemu Ba termasuk hukum...",
    arabic: "تَرْمِيهِمْ بِحِجَارَةٍ",
    highlight: "مْ بِ",
    options: ["Ikhfa syafawi", "Izhar halqi", "Idgham bighunnah", "Qalqalah"],
    answer: 0,
    explanation: "Mim sukun bertemu Ba dibaca ikhfa syafawi."
  }
];

const ayatPuzzles = [
  {
    pieces: ["اللَّهُ", "هُوَ", "قُلْ"],
    answer: ["قُلْ", "هُوَ", "اللَّهُ"],
    note: "Potongan ini adalah latihan susunan kata, bukan satu ayat lengkap."
  },
  {
    pieces: ["الرَّحِيمِ", "الرَّحْمَٰنِ", "بِسْمِ"],
    answer: ["بِسْمِ", "الرَّحْمَٰنِ", "الرَّحِيمِ"],
    note: "Ini adalah susunan awal basmalah."
  },
  {
    pieces: ["أَحَدٌ", "اللَّهُ", "قُلْ هُوَ"],
    answer: ["قُلْ هُوَ", "اللَّهُ", "أَحَدٌ"],
    note: "Potongan ini mengikuti urutan awal Surah Al-Ikhlas."
  }
];

const audioMatches = [
  {
    text: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    options: [
      "قُلْ هُوَ اللَّهُ أَحَدٌ",
      "اللَّهُ الصَّمَدُ",
      "لَمْ يَلِدْ وَلَمْ يُولَدْ"
    ],
    answer: 0
  },
  {
    text: "اللَّهُ الصَّمَدُ",
    options: [
      "قُلْ هُوَ اللَّهُ أَحَدٌ",
      "اللَّهُ الصَّمَدُ",
      "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"
    ],
    answer: 1
  },
  {
    text: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
    options: [
      "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
      "اللَّهُ الصَّمَدُ",
      "لَمْ يَلِدْ وَلَمْ يُولَدْ"
    ],
    answer: 2
  }
];

/* ==========================================
   DATA NAHWU-SHOROF
========================================== */

const grammarQuestions = [
  {
    prompt: "Klik kata yang berkedudukan sebagai Fi'il (kata kerja).",
    arabic: "ذَهَبَ الطَّالِبُ إِلَى الْمَسْجِدِ",
    words: [
      { text: "ذَهَبَ", type: "fiil" },
      { text: "الطَّالِبُ", type: "isim" },
      { text: "إِلَى", type: "harf" },
      { text: "الْمَسْجِدِ", type: "isim" }
    ],
    answer: "ذَهَبَ",
    explanation: "ذَهَبَ adalah fi'il madhi yang berarti telah pergi."
  },
  {
    prompt: "Klik kata yang berkedudukan sebagai Isim (kata benda).",
    arabic: "كَتَبَ الْوَلَدُ الدَّرْسَ",
    words: [
      { text: "كَتَبَ", type: "fiil" },
      { text: "الْوَلَدُ", type: "isim" },
      { text: "الدَّرْسَ", type: "isim" }
    ],
    answer: "الْوَلَدُ",
    explanation: "الْوَلَدُ adalah isim yang berarti anak laki-laki."
  },
  {
    prompt: "Klik kata yang berkedudukan sebagai Harf (kata tugas).",
    arabic: "الْكِتَابُ فِي الْبَيْتِ",
    words: [
      { text: "الْكِتَابُ", type: "isim" },
      { text: "فِي", type: "harf" },
      { text: "الْبَيْتِ", type: "isim" }
    ],
    answer: "فِي",
    explanation: "فِي adalah harf jar yang bermakna di dalam."
  },
  {
    prompt: "Klik kata yang berkedudukan sebagai Fi'il.",
    arabic: "يَقْرَأُ الْمُعَلِّمُ الْكِتَابَ",
    words: [
      { text: "يَقْرَأُ", type: "fiil" },
      { text: "الْمُعَلِّمُ", type: "isim" },
      { text: "الْكِتَابَ", type: "isim" }
    ],
    answer: "يَقْرَأُ",
    explanation: "يَقْرَأُ adalah fi'il mudhari' yang berarti sedang membaca."
  }
];

const translationQuestions = [
  {
    arabic: "ذَهَبَ الطَّالِبُ",
    words: [
      { arabic: "ذَهَبَ", meaning: "Telah pergi" },
      { arabic: "الطَّالِبُ", meaning: "Seorang murid" }
    ],
    options: ["Seorang murid", "Telah pergi"],
    answer: ["Telah pergi", "Seorang murid"]
  },
  {
    arabic: "فِي الْمَسْجِدِ",
    words: [
      { arabic: "فِي", meaning: "Di dalam" },
      { arabic: "الْمَسْجِدِ", meaning: "Masjid" }
    ],
    options: ["Masjid", "Di dalam"],
    answer: ["Di dalam", "Masjid"]
  },
  {
    arabic: "كَتَبَ الْمُعَلِّمُ الدَّرْسَ",
    words: [
      { arabic: "كَتَبَ", meaning: "Telah menulis" },
      { arabic: "الْمُعَلِّمُ", meaning: "Guru" },
      { arabic: "الدَّرْسَ", meaning: "Pelajaran" }
    ],
    options: ["Pelajaran", "Guru", "Telah menulis"],
    answer: ["Telah menulis", "Guru", "Pelajaran"]
  }
];

const bossQuestions = [
  {
    stages: [
      { text: "الْكَلَامُ", hint: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ" },
      { text: "هُوَ", hint: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ" },
      { text: "اللَّفْظُ", hint: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ" },
      { text: "الْمُرَكَّبُ", hint: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ" }
    ],
    question: "Makna الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ adalah...",
    options: [
      "Kalam adalah lafaz yang tersusun",
      "Isim adalah kata kerja",
      "Fi'il adalah kata benda"
    ],
    answer: 0,
    explanation: "Ini adalah bagian dari definisi kalam dalam pengantar ilmu Nahwu."
  },
  {
    stages: [
      { text: "الِاسْمُ", hint: "الِاسْمُ مَا دَلَّ عَلَى مَعْنًى" },
      { text: "مَا", hint: "الِاسْمُ مَا دَلَّ عَلَى مَعْنًى" },
      { text: "دَلَّ", hint: "الِاسْمُ مَا دَلَّ عَلَى مَعْنًى" },
      { text: "عَلَى مَعْنًى", hint: "الِاسْمُ مَا دَلَّ عَلَى مَعْنًى" }
    ],
    question: "Dalam pembahasan Nahwu, isim secara umum adalah...",
    options: [
      "Kata yang menunjukkan makna",
      "Kata yang menunjukkan pekerjaan pada waktu tertentu",
      "Kata penghubung saja"
    ],
    answer: 0,
    explanation: "Isim adalah kata yang menunjukkan makna tanpa terikat waktu."
  }
];

/* ==========================================
   GAME ENGINE
========================================== */

let game = {
  arena: null,
  mode: null,
  score: 0,
  lives: 3,
  timeLeft: 20,
  questionNumber: 0,
  maxQuestions: 10,
  timer: null,
  locked: false,
  finished: false,
  streak: 0,
  data: [],
  index: 0,
  puzzleSelection: [],
  puzzleData: null,
  bossStage: 0,
  translationSelection: [],
  level: 1
};

function stopGameTimer() {
  if (game.timer) {
    clearInterval(game.timer);
    game.timer = null;
  }
}

function startGameTimer(seconds = 20) {
  stopGameTimer();
  game.timeLeft = seconds;
  updateArenaStats();

  game.timer = setInterval(() => {
    if (game.finished || game.locked) return;

    game.timeLeft--;
    updateArenaStats();

    if (game.timeLeft <= 0) {
      stopGameTimer();
      handleWrongAnswer("Waktu habis! Coba lebih cepat pada soal berikutnya.");
    }
  }, 1000);
}

function startNewGame(arena, mode) {
  stopGameTimer();

  game = {
    ...game,
    arena,
    mode,
    score: 0,
    lives: 3,
    timeLeft: 20,
    questionNumber: 0,
    maxQuestions: 10,
    locked: false,
    finished: false,
    streak: 0,
    index: 0,
    puzzleSelection: [],
    translationSelection: [],
    bossStage: 0,
    level: 1
  };

  showPage("arena");
  updateArenaHeader();
  renderArenaTabs();
  updateArenaStats();

  if (arena === "iqro" && mode === "speed") {
    game.data = shuffle([...iqroQuestions]);
    game.maxQuestions = game.data.length;
    renderSpeedQuestion();
  } else if (arena === "iqro" && mode === "puzzle") {
    game.data = shuffle([...puzzleData]);
    game.maxQuestions = game.data.length;
    renderPuzzle();
  } else if (arena === "tajwid" && mode === "tajwid") {
    game.data = shuffle([...tajwidQuestions]);
    game.maxQuestions = game.data.length;
    renderTajwidQuestion();
  } else if (arena === "tajwid" && mode === "ayat") {
    game.data = shuffle([...ayatPuzzles]);
    game.maxQuestions = game.data.length;
    renderAyatPuzzle();
  } else if (arena === "tajwid" && mode === "audio") {
    game.data = shuffle([...audioMatches]);
    game.maxQuestions = game.data.length;
    renderAudioMatch();
  } else if (arena === "kitab" && mode === "grammar") {
    game.data = shuffle([...grammarQuestions]);
    game.maxQuestions = game.data.length;
    renderGrammarQuestion();
  } else if (arena === "kitab" && mode === "translation") {
    game.data = shuffle([...translationQuestions]);
    game.maxQuestions = game.data.length;
    renderTranslationQuestion();
  } else if (arena === "kitab" && mode === "boss") {
    game.data = shuffle([...bossQuestions]);
    game.maxQuestions = game.data.length;
    renderBossQuestion();
  }

  startGameTimer(arena === "iqro" ? 20 : 30);
}

function updateArenaHeader() {
  const labels = {
    iqro: ["ARENA IQRO'", "Iqro' Speed Challenge", "Kenali huruf dan rangkai bentuknya."],
    tajwid: ["ARENA AL-QUR'AN", "Tajwid Quest", "Jadilah detektif bacaan Al-Qur'an."],
    kitab: ["ARENA KITAB", "Nahwu-Shorof Arena", "Asah kemampuan memahami bahasa Arab."]
  };

  const data = labels[game.arena];

  $("#arenaLabel").textContent = data[0];
  $("#arenaTitle").textContent = data[1];
  $("#arenaDescription").textContent = data[2];
  $("#arenaLevel").textContent = "LEVEL 1";
}

function renderArenaTabs() {
  const tabs = {
    iqro: [
      ["speed", "⚡ Speed Quiz"],
      ["puzzle", "🧩 Puzzle"]
    ],
    tajwid: [
      ["tajwid", "🔎 Detektif Tajwid"],
      ["ayat", "🧩 Ayat Builder"],
      ["audio", "🔊 Audio Match"]
    ],
    kitab: [
      ["grammar", "📜 Analisis Kata"],
      ["translation", "🔤 Terjemah"],
      ["boss", "👑 Boss Level"]
    ]
  };

  $("#arenaTabs").innerHTML = tabs[game.arena].map(([mode, label]) => `
    <button class="arena-tab ${mode === game.mode ? "active" : ""}" data-mode="${mode}">
      ${label}
    </button>
  `).join("");

  $$("#arenaTabs [data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      startNewGame(game.arena, button.dataset.mode);
    });
  });
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function updateQuestionCounter() {
  $("#gameProgress").style.width =
    `${(game.questionNumber / game.maxQuestions) * 100}%`;

  updateArenaStats();
}

function handleCorrectAnswer(message = "Benar! +10 poin") {
  if (game.locked || game.finished) return;

  game.locked = true;
  game.streak++;
  game.score += 10;
  game.questionNumber++;

  awardPoints(10);
  playSuccessSound();

  if (game.arena === "iqro" && game.streak >= 10) {
    unlockBadge("speedMaster");
  }

  if (game.streak > 0 && game.streak % 5 === 0) {
    game.score += 10;
    awardPoints(10);
    showToast("Combo x5! Bonus +10 poin!");
  }

  showFeedback(message, true);
  updateArenaStats();
  updateQuestionCounter();

  stopGameTimer();

  setTimeout(() => {
    if (game.questionNumber >= game.maxQuestions) {
      finishGame(true);
    } else {
      nextQuestion();
    }
  }, 1000);
}

function handleWrongAnswer(message = "Belum tepat!") {
  if (game.finished || game.locked) return;

  game.locked = true;
  game.streak = 0;
  game.lives--;

  playErrorSound();
  showFeedback(message, false);
  updateArenaStats();

  stopGameTimer();

  setTimeout(() => {
    if (game.lives <= 0) {
      finishGame(false);
    } else if (game.questionNumber >= game.maxQuestions - 1) {
      finishGame(false);
    } else {
      game.questionNumber++;
      nextQuestion();
    }
  }, 1100);
}

function showFeedback(message, success) {
  const element = $("#gameContent").querySelector(".feedback");

  if (!element) return;

  element.textContent = message;
  element.className = `feedback ${success ? "good" : "bad"}`;
}

function nextQuestion() {
  game.locked = false;
  game.index++;

  updateArenaStats();
  updateQuestionCounter();

  if (game.arena === "iqro" && game.mode === "speed") {
    renderSpeedQuestion();
  } else if (game.arena === "iqro" && game.mode === "puzzle") {
    renderPuzzle();
  } else if (game.arena === "tajwid" && game.mode === "tajwid") {
    renderTajwidQuestion();
  } else if (game.arena === "tajwid" && game.mode === "ayat") {
    renderAyatPuzzle();
  } else if (game.arena === "tajwid" && game.mode === "audio") {
    renderAudioMatch();
  } else if (game.arena === "kitab" && game.mode === "grammar") {
    renderGrammarQuestion();
  } else if (game.arena === "kitab" && game.mode === "translation") {
    renderTranslationQuestion();
  } else if (game.arena === "kitab" && game.mode === "boss") {
    renderBossQuestion();
  }

  startGameTimer(game.arena === "iqro" ? 20 : 30);
}

function finishGame(victory) {
  if (game.finished) return;

  game.finished = true;
  stopGameTimer();

  state.played++;

  const finalScore = game.score;

  if (finalScore > state.best) {
    state.best = finalScore;
  }

  if (victory) {
    playVictorySound();

    if (game.arena === "iqro") {
      unlockBadge("iqroExplorer");
    }

    if (game.arena === "tajwid") {
      unlockBadge("tajwidExplorer");
    }

    if (game.arena === "kitab") {
      unlockBadge("kitabExplorer");
    }
  }

  state.leaderboard.push({
    name: "Santri NgajiYuk",
    score: finalScore,
    arena: game.arena,
    date: new Date().toLocaleDateString("id-ID")
  });

  state.leaderboard.sort((a, b) => b.score - a.score);
  state.leaderboard = state.leaderboard.slice(0, 10);

  saveState();
  updateDashboard();

  $("#gameContent").innerHTML = `
    <div class="result-screen">
      <div style="font-size:55px;margin:12px">
        ${victory ? "🏆" : "🌱"}
      </div>
      <h2>${victory ? "MasyaAllah! Tantangan Selesai!" : "Tetap Semangat, Santri!"}</h2>
      <p>${victory ? "Kamu berhasil menyelesaikan semua tantangan." : "Belajar membutuhkan proses. Coba lagi dan tingkatkan hasilmu."}</p>
      <div class="result-score">${finalScore}</div>
      <span>POIN PERMAINAN</span>
      <div class="arena-actions">
        <button class="primary-button" id="playAgain">Main Lagi</button>
        <button class="secondary-button" id="returnGames">Pilih Game Lain</button>
      </div>
    </div>
  `;

  $("#playAgain").addEventListener("click", () => {
    startNewGame(game.arena, game.mode);
  });

  $("#returnGames").addEventListener("click", () => {
    showPage("games");
  });

  $("#gameProgress").style.width = "100%";
}

function unlockBadge(id) {
  if (state.badges.includes(id)) return;

  state.badges.push(id);
  saveState();
  updateDashboard();
  showToast("🎖 Lencana baru berhasil dibuka!");
}

/* ==========================================
   IQRO': SPEED QUIZ
========================================== */

function renderSpeedQuestion() {
  const question = game.data[game.index % game.data.length];

  $("#gameContent").innerHTML = `
    <div class="question-meta">
      SOAL ${game.questionNumber + 1} DARI ${game.maxQuestions}
      • BERUNTUN ${game.streak}
    </div>

    <h3 class="question-title">${question.prompt}</h3>

    <div class="question-arabic" dir="rtl">${question.arabic}</div>

    <div class="arena-actions">
      <button class="secondary-button" id="listenQuestion">🔊 Dengarkan</button>
    </div>

    <div class="question-choices">
      ${question.options.map((option, index) => `
        <button class="choice-button" data-choice="${index}" dir="rtl">
          ${option}
        </button>
      `).join("")}
    </div>

    <div class="feedback"></div>
  `;

  $("#listenQuestion").addEventListener("click", () => {
    speakArabic(question.arabic);
  });

  $$("#gameContent [data-choice]").forEach(button => {
    button.addEventListener("click", () => {
      if (game.locked) return;

      const selected = Number(button.dataset.choice);
      const correct = selected === question.answer;

      markChoices(selected, question.answer);

      if (correct) {
        handleCorrectAnswer(question.explanation);
      } else {
        handleWrongAnswer("Jawaban belum tepat. " + question.explanation);
      }
    });
  });
}

function markChoices(selected, answer) {
  $$("#gameContent [data-choice]").forEach((button, index) => {
    button.disabled = true;

    if (index === answer) button.classList.add("correct");
    if (index === selected && selected !== answer) {
      button.classList.add("wrong");
    }
  });
}

/* ==========================================
   IQRO': PUZZLE
========================================== */

function renderPuzzle() {
  const puzzle = game.data[game.index % game.data.length];

  game.puzzleData = puzzle;
  game.puzzleSelection = [];

  const pieces = shuffle(puzzle.pieces.map((text, index) => ({
    text,
    id: index
  })));

  $("#gameContent").innerHTML = `
    <div class="question-meta">
      PUZZLE ${game.questionNumber + 1} DARI ${game.maxQuestions}
    </div>

    <h3 class="question-title">Susun potongan huruf menjadi kata yang benar.</h3>

    <div class="question-arabic" dir="rtl">?</div>

    <div class="puzzle-target" id="puzzleTarget" dir="rtl">
      <span class="puzzle-help">Pilih potongan huruf di bawah ini</span>
    </div>

    <div class="puzzle-pieces" id="puzzlePieces" dir="rtl">
      ${pieces.map(piece => `
        <button class="puzzle-piece" data-piece="${piece.id}">
          ${piece.text}
        </button>
      `).join("")}
    </div>

    <div class="feedback"></div>

    <div class="arena-actions">
      <button class="secondary-button" id="undoPuzzle">↶ Batalkan</button>
      <button class="primary-button" id="checkPuzzle">Periksa Jawaban</button>
    </div>
  `;

  $$("#puzzlePieces [data-piece]").forEach(button => {
    button.addEventListener("click", () => {
      if (game.locked || button.disabled) return;

      const id = Number(button.dataset.piece);
      const piece = pieces.find(item => item.id === id);

      game.puzzleSelection.push(piece);
      button.disabled = true;

      renderPuzzleTarget();
    });
  });

  $("#undoPuzzle").addEventListener("click", undoPuzzle);
  $("#checkPuzzle").addEventListener("click", checkPuzzle);
}

function renderPuzzleTarget() {
  $("#puzzleTarget").innerHTML = game.puzzleSelection.length
    ? game.puzzleSelection.map(piece =>
        `<span class="puzzle-piece">${piece.text}</span>`
      ).join("")
    : `<span class="puzzle-help">Pilih potongan huruf di bawah ini</span>`;
}

function undoPuzzle() {
  if (game.locked || !game.puzzleSelection.length) return;

  const removed = game.puzzleSelection.pop();
  const button = $(`#puzzlePieces [data-piece="${removed.id}"]`);

  if (button) button.disabled = false;

  renderPuzzleTarget();
}

function checkPuzzle() {
  if (game.locked) return;

  const assembled = game.puzzleSelection.map(item => item.text).join("");
  const answer = game.puzzleData.answer;

  if (assembled === answer) {
    handleCorrectAnswer("MasyaAllah! Susunan huruf benar.");
  } else {
    handleWrongAnswer(
      `Belum tepat. Jawaban yang benar: ${answer}`
    );
  }
}

/* ==========================================
   TAJWID: DETEKTIF
========================================== */

function renderTajwidQuestion() {
  const question = game.data[game.index % game.data.length];

  const safeArabic = question.arabic.replace(
    question.highlight,
    `<span style="color:#D4AF37;background:rgba(212,175,55,.15);border-radius:7px;padding:0 5px">${question.highlight}</span>`
  );

  $("#gameContent").innerHTML = `
    <div class="question-meta">
      DETEKTIF TAJWID • SOAL ${game.questionNumber + 1}
    </div>

    <h3 class="question-title">${question.prompt}</h3>

    <div class="question-arabic" dir="rtl">${safeArabic}</div>

    <div class="question-choices">
      ${question.options.map((option, index) => `
        <button class="choice-button" data-choice="${index}">
          ${option}
        </button>
      `).join("")}
    </div>

    <div class="feedback"></div>
  `;

  bindQuestionChoices(question);
}

function bindQuestionChoices(question) {
  $$("#gameContent [data-choice]").forEach(button => {
    button.addEventListener("click", () => {
      if (game.locked) return;

      const selected = Number(button.dataset.choice);
      markChoices(selected, question.answer);

      if (selected === question.answer) {
        handleCorrectAnswer(question.explanation);
      } else {
        handleWrongAnswer(question.explanation);
      }
    });
  });
}

/* ==========================================
   TAJWID: AYAT BUILDER
========================================== */

function renderAyatPuzzle() {
  const puzzle = game.data[game.index % game.data.length];

  game.puzzleData = puzzle;
  game.puzzleSelection = [];

  const pieces = shuffle(puzzle.pieces.map((text, index) => ({
    text,
    id: index
  })));

  $("#gameContent").innerHTML = `
    <div class="question-meta">AYAT BUILDER • SUSUN SESUAI URUTAN</div>
    <h3 class="question-title">Susun potongan teks Arab sesuai urutan yang diminta.</h3>

    <div class="puzzle-target" id="puzzleTarget" dir="rtl">
      <span class="puzzle-help">Pilih potongan untuk menyusun teks.</span>
    </div>

    <div class="puzzle-pieces" id="puzzlePieces" dir="rtl">
      ${pieces.map(piece => `
        <button class="puzzle-piece" data-piece="${piece.id}">
          ${piece.text}
        </button>
      `).join("")}
    </div>

    <p class="puzzle-help">${puzzle.note}</p>
    <div class="feedback"></div>

    <div class="arena-actions">
      <button class="secondary-button" id="undoPuzzle">↶ Batalkan</button>
      <button class="primary-button" id="checkPuzzle">Periksa Susunan</button>
    </div>
  `;

  $$("#puzzlePieces [data-piece]").forEach(button => {
    button.addEventListener("click", () => {
      if (game.locked || button.disabled) return;

      const piece = pieces.find(item =>
        item.id === Number(button.dataset.piece)
      );

      game.puzzleSelection.push(piece);
      button.disabled = true;
      renderPuzzleTarget();
    });
  });

  $("#undoPuzzle").addEventListener("click", undoPuzzle);
  $("#checkPuzzle").addEventListener("click", () => {
    const result = game.puzzleSelection.map(item => item.text);
    const expected = puzzle.answer;

    const correct =
      result.length === expected.length &&
      result.every((word, index) => word === expected[index]);

    if (correct) {
      handleCorrectAnswer("Susunan potongan sudah sesuai.");
    } else {
      handleWrongAnswer("Urutannya belum sesuai. Coba perhatikan susunan teks.");
    }
  });
}

/* ==========================================
   TAJWID: AUDIO MATCH
========================================== */

function renderAudioMatch() {
  const question = game.data[game.index % game.data.length];

  $("#gameContent").innerHTML = `
    <div class="question-meta">AUDIO MUROTTAL MATCH</div>

    <h3 class="question-title">Dengarkan contoh pelafalan, lalu pilih teks yang sesuai.</h3>

    <div class="question-arabic" style="font-size:40px">🔊</div>

    <div class="arena-actions">
      <button class="primary-button" id="playAudioMatch">▶ Putar Suara Arab</button>
    </div>

    <div class="question-choices">
      ${question.options.map((option, index) => `
        <button class="choice-button" data-choice="${index}" dir="rtl">
          ${option}
        </button>
      `).join("")}
    </div>

    <div class="feedback"></div>
    <p class="puzzle-help">Audio menggunakan suara Text-to-Speech Arab pada perangkat jika tersedia.</p>
  `;

  $("#playAudioMatch").addEventListener("click", () => {
    speakArabic(question.text);
  });

  bindQuestionChoices(question);
}

/* ==========================================
   KITAB: ANALISIS KATA
========================================== */

function renderGrammarQuestion() {
  const question = game.data[game.index % game.data.length];

  const targetType = question.prompt.includes("Fi'il")
    ? "fiil"
    : question.prompt.includes("Isim")
      ? "isim"
      : "harf";

  $("#gameContent").innerHTML = `
    <div class="question-meta">ANALISIS KATA • FI'IL / ISIM / HARF</div>

    <h3 class="question-title">${question.prompt}</h3>

    <div class="question-arabic" dir="rtl" style="font-size:38px">
      ${question.arabic}
    </div>

    <p class="puzzle-help">Klik kata yang menurutmu menjadi jawaban.</p>

    <div class="question-choices">
      ${question.words.map((word, index) => `
        <button class="choice-button" data-word="${index}" dir="rtl"
          style="font-family:Amiri,serif;font-size:23px">
          ${word.text}
        </button>
      `).join("")}
    </div>

    <div class="feedback"></div>
  `;

  $$("#gameContent [data-word]").forEach(button => {
    button.addEventListener("click", () => {
      if (game.locked) return;

      const selected = question.words[Number(button.dataset.word)];
      const correct = selected.text === question.answer;

      $$("#gameContent [data-word]").forEach(item => {
        item.disabled = true;
        if (item.textContent.trim() === question.answer) {
          item.classList.add("correct");
        }
      });

      if (!correct) button.classList.add("wrong");

      if (correct) {
        handleCorrectAnswer(question.explanation);
      } else {
        handleWrongAnswer(question.explanation);
      }
    });
  });
}

/* ==========================================
   KITAB: TERJEMAH PER KATA
========================================== */

function renderTranslationQuestion() {
  const question = game.data[game.index % game.data.length];

  game.translationSelection = [];

  const shuffledMeanings = shuffle(question.options);

  $("#gameContent").innerHTML = `
    <div class="question-meta">SUSUN TERJEMAH KITAB</div>

    <h3 class="question-title">Cocokkan arti kata dari kiri ke kanan sesuai urutan Arab.</h3>

    <div class="question-arabic" dir="rtl" style="font-size:39px">
      ${question.arabic}
    </div>

    <div class="translation-rows">
      ${question.words.map((word, index) => `
        <div class="translation-row">
          <span class="arabic-word" dir="rtl">${word.arabic}</span>
          <span class="translation-result" id="translationResult${index}">Pilih arti ↓</span>
        </div>
      `).join("")}
    </div>

    <div class="question-choices">
      ${shuffledMeanings.map((meaning, index) => `
        <button class="choice-button" data-meaning="${index}">
          ${meaning}
        </button>
      `).join("")}
    </div>

    <div class="feedback"></div>

    <div class="arena-actions">
      <button class="primary-button" id="checkTranslation">Periksa Terjemah</button>
    </div>
  `;

  let activeWord = 0;

  function selectMeaning(meaning) {
    if (game.locked || activeWord >= question.words.length) return;

    game.translationSelection.push(meaning);

    const target = $(`#translationResult${activeWord}`);
    target.textContent = meaning;

    activeWord++;

    if (activeWord >= question.words.length) {
      showToast("Semua arti sudah dipilih. Periksa jawabanmu.");
    }
  }

  $$("#gameContent [data-meaning]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.disabled || game.locked) return;

      button.disabled = true;
      selectMeaning(button.textContent.trim());
    });
  });

  $("#checkTranslation").addEventListener("click", () => {
    const expected = question.answer;

    const correct =
      game.translationSelection.length === expected.length &&
      game.translationSelection.every(
        (meaning, index) => meaning === expected[index]
      );

    if (correct) {
      handleCorrectAnswer("MasyaAllah! Terjemah per kata sudah benar.");
    } else {
      handleWrongAnswer("Masih ada arti yang belum sesuai urutan.");
    }
  });
}

/* ==========================================
   KITAB: BOSS LEVEL
========================================== */

function renderBossQuestion() {
  const boss = game.data[game.index % game.data.length];

  game.bossStage = 0;

  $("#gameContent").innerHTML = `
    <div class="question-meta">👑 BOSS LEVEL • TANTANGAN JURUMIYAH</div>

    <h3 class="question-title">Buka harakat kalimat secara bertahap!</h3>

    <div class="question-arabic" id="bossArabic" dir="rtl" style="font-size:38px">
      ${boss.stages.map(() => "ـ").join(" ")}
    </div>

    <div class="arena-actions">
      <button class="primary-button" id="revealBoss">Buka Tahap Berikutnya</button>
    </div>

    <p class="puzzle-help" id="bossProgress">Harakat dan kata akan dibuka satu per satu.</p>

    <div id="bossQuestionArea"></div>
    <div class="feedback"></div>
  `;

  $("#revealBoss").addEventListener("click", () => {
    if (game.locked) return;

    if (game.bossStage < boss.stages.length) {
      const revealed = boss.stages
        .slice(0, game.bossStage + 1)
        .map(item => item.text);

      const hidden = boss.stages
        .slice(game.bossStage + 1)
        .map(() => "ـ");

      $("#bossArabic").textContent = [
        ...revealed,
        ...hidden
      ].join(" ");

      $("#bossArabic").setAttribute("dir", "rtl");

      game.bossStage++;

      $("#bossProgress").textContent =
        `Tahap terbuka: ${game.bossStage} / ${boss.stages.length}`;

      if (game.bossStage === boss.stages.length) {
        $("#revealBoss").textContent = "Lanjut ke pertanyaan";
        $("#bossQuestionArea").innerHTML = `
          <h3 class="question-title">${boss.question}</h3>
          <div class="question-choices">
            ${boss.options.map((option, index) => `
              <button class="choice-button" data-choice="${index}">
                ${option}
              </button>
            `).join("")}
          </div>
        `;

        bindQuestionChoices(boss);
      }
    } else {
      showToast("Semua bagian sudah dibuka. Pilih jawabanmu.");
    }
  });
}

/* ==========================================
   MULAI GAME DARI KARTU
========================================== */

$$("[data-launch]").forEach(button => {
  button.addEventListener("click", () => {
    const arena = button.dataset.launch;

    const defaultMode = {
      iqro: "speed",
      tajwid: "tajwid",
      kitab: "grammar"
    };

    startNewGame(arena, defaultMode[arena]);
  });
});

$("#backToGames").addEventListener("click", () => {
  stopGameTimer();
  showPage("games");
});

/* ==========================================
   LEADERBOARD
========================================== */

function renderLeaderboard() {
  const entries = [...state.leaderboard];

  if (state.played === 0) {
    $("#leaderboardList").innerHTML = `
      <div class="empty-state">
        🏆<br><br>
        Belum ada permainan yang diselesaikan.<br>
        Jadilah santri pertama yang mencatat skor!
      </div>
    `;
    return;
  }

  $("#leaderboardList").innerHTML = entries.map((entry, index) => `
    <div class="leader-row">
      <div class="rank-number">${index + 1}</div>
      <div class="rank-avatar">${index === 0 ? "👑" : "🎓"}</div>
      <div class="rank-name">
        <strong>${entry.name}</strong>
        <small>${entry.arena.toUpperCase()} • ${entry.date}</small>
      </div>
      <div class="rank-score">${entry.score} ✦</div>
    </div>
  `).join("");
}

/* ==========================================
   TOKO HADIAH
========================================== */

const shopItems = [
  {
    id: "iqroExplorer",
    name: "Master Iqro'",
    description: "Lencana untuk penjelajah huruf Hijaiyah.",
    icon: "🔤",
    price: 40
  },
  {
    id: "tajwidExplorer",
    name: "Ahli Tajwid",
    description: "Lencana ketelitian hukum bacaan.",
    icon: "📖",
    price: 60
  },
  {
    id: "kitabExplorer",
    name: "Bintang Kitab",
    description: "Lencana pejuang ilmu Nahwu-Shorof.",
    icon: "📜",
    price: 80
  },
  {
    id: "goldStar",
    name: "Bintang Emas",
    description: "Lencana khusus kolektor poin.",
    icon: "🌟",
    price: 100
  },
  {
    id: "crownSantri",
    name: "Mahkota Santri",
    description: "Lencana spesial untuk santri gigih.",
    icon: "👑",
    price: 150
  },
  {
    id: "diamondScholar",
    name: "Diamond Scholar",
    description: "Lencana eksklusif pecinta ilmu.",
    icon: "💎",
    price: 200
  }
];

function renderShop() {
  $("#shopPoints").textContent = getTotalPoints();

  $("#shopGrid").innerHTML = shopItems.map(item => {
    const owned = state.badges.includes(item.id);

    return `
      <article class="shop-item">
        <div class="badge-art">${item.icon}</div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <span class="badge-price">✦ ${item.price} Poin</span>
        <button
          class="shop-buy ${owned ? "owned" : ""}"
          data-buy="${item.id}"
          ${owned ? "disabled" : ""}
        >
          ${owned ? "✓ Sudah Dimiliki" : "Tukar Poin"}
        </button>
      </article>
    `;
  }).join("");

  $$("[data-buy]").forEach(button => {
    button.addEventListener("click", () => {
      buyBadge(button.dataset.buy);
    });
  });
}

function buyBadge(id) {
  const item = shopItems.find(item => item.id === id);

  if (!item) return;

  if (state.badges.includes(id)) {
    showToast("Lencana ini sudah kamu miliki.");
    return;
  }

  if (!spendPoints(item.price)) {
    showToast("Poin belum mencukupi untuk membeli lencana.");
    return;
  }

  state.badges.push(id);
  saveState();

  renderShop();
  updateDashboard();

  playVictorySound();
  showToast(`Selamat! Kamu mendapatkan ${item.name}!`);
}

/* ==========================================
   PENGATURAN
========================================== */

function applySettings() {
  document.body.classList.toggle("dark", state.settings.dark);
  document.body.classList.toggle(
    "no-animation",
    !state.settings.animation
  );

  $("#themeButton").textContent =
    state.settings.dark ? "☀" : "☾";

  $("#darkSetting").checked = state.settings.dark;
  $("#soundSetting").checked = state.settings.sound;
  $("#animationSetting").checked = state.settings.animation;

  $("#soundToggle").textContent =
    state.settings.sound ? "🔊 Suara Aktif" : "🔇 Suara Mati";
}

$("#themeButton").addEventListener("click", () => {
  state.settings.dark = !state.settings.dark;
  saveState();
  applySettings();
});

$("#soundToggle").addEventListener("click", () => {
  state.settings.sound = !state.settings.sound;
  saveState();
  applySettings();

  showToast(
    state.settings.sound ? "Efek suara diaktifkan." : "Efek suara dimatikan."
  );
});

$("#settingsButton").addEventListener("click", () => {
  $("#settingsModal").classList.remove("hidden");
  applySettings();
});

$("#closeSettings").addEventListener("click", () => {
  $("#settingsModal").classList.add("hidden");
});

$("#settingsModal").addEventListener("click", event => {
  if (event.target === $("#settingsModal")) {
    $("#settingsModal").classList.add("hidden");
  }
});

$("#saveSettings").addEventListener("click", () => {
  state.settings.dark = $("#darkSetting").checked;
  state.settings.sound = $("#soundSetting").checked;
  state.settings.animation = $("#animationSetting").checked;

  saveState();
  applySettings();

  $("#settingsModal").classList.add("hidden");
  showToast("Pengaturan berhasil disimpan.");
});

$("#resetData").addEventListener("click", () => {
  const confirmed = confirm(
    "Yakin ingin menghapus seluruh poin game, rekor, lencana, dan riwayat permainan?"
  );

  if (!confirmed) return;

  stopGameTimer();

  state = structuredClone(DEFAULT_STATE);
  saveState();

  updateDashboard();
  renderShop();
  renderLeaderboard();
  applySettings();

  $("#settingsModal").classList.add("hidden");
  showPage("dashboard");

  showToast("Progres Games Hub berhasil direset.");
});

/* ==========================================
   STYLE TAMBAHAN UNTUK HASIL GAME
========================================== */

const extraStyle = document.createElement("style");

extraStyle.textContent = `
  .result-screen {
    text-align: center;
    padding: 25px 10px;
    animation: pageIn .35s ease;
  }

  .result-screen h2 {
    font-size: 20px;
    margin: 10px 0;
  }

  .result-screen p {
    font-size: 10px;
    color: var(--muted);
    line-height: 1.8;
  }

  .result-score {
    color: var(--primary);
    font-size: 54px;
    font-weight: 800;
    margin-top: 15px;
  }

  .result-screen > span {
    color: var(--gold);
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  .translation-rows {
    max-width: 530px;
    margin: 15px auto;
  }

  .translation-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    border-bottom: 1px solid var(--border);
    padding: 10px;
  }

  .arabic-word {
    font: 24px "Amiri", serif;
    color: var(--primary);
  }

  .translation-result {
    color: var(--muted);
    font-size: 10px;
    text-align: right;
  }

  .no-animation .game-card,
  .no-animation .page,
  .no-animation .result-screen {
    animation: none !important;
    transition: none !important;
  }
`;

document.head.appendChild(extraStyle);

/* ==========================================
   INITIALIZATION
========================================== */

function initialize() {
  updateDashboard();
  applySettings();
  renderLeaderboard();
  renderShop();

  showPage("dashboard");

  // Memuat suara browser bila tersedia.
  if ("speechSynthesis" in window) {
    speechSynthesis.getVoices();
  }
}

initialize();
