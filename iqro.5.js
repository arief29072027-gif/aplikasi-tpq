
"use strict";

/* ==========================================
   1. DATA MATERI
========================================== */

const chapters = [
  {
    title: "Pengenalan Tasydid",
    subtitle: "Tekanan huruf ganda",
    description: "Kenali tanda tasydid dan latih tekanan konsonan ganda secara mantap.",
    rows: [
      [
        ["رَبِّ", "Ba bertasydid dengan kasrah. Tekan konsonan ba dengan mantap.", "tasydid"],
        ["رَبَّ", "Ba bertasydid dengan fathah.", "tasydid"],
        ["رَبُّ", "Ba bertasydid dengan dhammah.", "tasydid"]
      ],
      [
        ["رَبَّنَا", "Perhatikan ba bertasydid lalu sambungkan ke na.", "tasydid"],
        ["عَدُوٌّ", "Waw bertasydid dengan dhammah dan tanwin.", "tasydid"],
        ["حَقٌّ", "Qaf bertasydid dengan dhammah dan tanwin.", "tasydid"]
      ],
      [
        ["يُسَبِّحُ", "Ba bertasydid. Jangan memisahkan dua bunyi ba.", "tasydid"],
        ["مُحَمَّدٌ", "Perhatikan tasydid pada mim kedua.", "tasydid"],
        ["شَدِيدٌ", "Baca rangkaian huruf dengan jelas.", "tasydid"]
      ],
      [
        ["مَرَّ", "Ra bertasydid.", "tasydid"],
        ["مَسَّ", "Sin bertasydid.", "tasydid"],
        ["جَدٌّ", "Dal bertasydid.", "tasydid"]
      ]
    ],
    quiz: [
      {
        q: "Apa fungsi tanda tasydid (ّ)?",
        arab: "رَبَّ",
        options: ["Menunjukkan huruf rangkap", "Menunjukkan huruf panjang", "Menunjukkan waqaf", "Menunjukkan tanwin"],
        answer: 0,
        explain: "Tasydid menandakan huruf rangkap: huruf pertama sukun dan huruf kedua berharakat."
      },
      {
        q: "Pada kata berikut, huruf apa yang bertasydid?",
        arab: "يُسَبِّحُ",
        options: ["Ya", "Sin", "Ba", "Ha"],
        answer: 2,
        explain: "Tanda tasydid terdapat pada huruf ba."
      },
      {
        q: "Bagaimana membaca huruf bertasydid?",
        arab: "رَبِّ",
        options: ["Dilewati", "Ditekan dengan mantap", "Dipanjangkan enam harakat", "Dihilangkan"],
        answer: 1,
        explain: "Huruf bertasydid dibaca dengan tekanan konsonan yang jelas dan wajar."
      }
    ]
  },

  {
    title: "Alif Lam Qamariyah",
    subtitle: "Lam sukun dibaca jelas",
    description: "Latih membaca lam sukun pada Alif Lam Qamariyah dengan jelas.",
    rows: [
      [
        ["الْحَمْدُ", "Lam sukun dibaca jelas: al-ḥamdu.", "qamari"],
        ["الْأَرْضِ", "Lam dibaca jelas sebelum hamzah.", "qamari"],
        ["الْكِتَابُ", "Lam dibaca jelas sebelum kaf.", "qamari"]
      ],
      [
        ["الْعَلِيمُ", "Lam dibaca jelas sebelum ain.", "qamari"],
        ["الْقَمَرُ", "Lam dibaca jelas sebelum qaf.", "qamari"],
        ["الْبَيْتُ", "Lam dibaca jelas sebelum ba.", "qamari"]
      ],
      [
        ["الْفَجْرِ", "Lam dibaca jelas sebelum fa.", "qamari"],
        ["الْغَفُورُ", "Lam dibaca jelas sebelum ghain.", "qamari"],
        ["الْمُؤْمِنُ", "Lam dibaca jelas sebelum mim.", "qamari"]
      ],
      [
        ["الْحَقُّ", "Lam dibaca jelas, kemudian qaf bertasydid.", "qamari"],
        ["الْوَلَدُ", "Lam dibaca jelas sebelum waw.", "qamari"],
        ["الْيَوْمُ", "Lam dibaca jelas sebelum ya.", "qamari"]
      ]
    ],
    quiz: [
      {
        q: "Bagaimana lam pada Alif Lam Qamariyah dibaca?",
        arab: "الْحَمْدُ",
        options: ["Dibaca jelas", "Dilebur", "Tidak dibaca sama sekali", "Dipanjangkan"],
        answer: 0,
        explain: "Pada Qamariyah, lam sukun dibaca jelas."
      },
      {
        q: "Manakah contoh Alif Lam Qamariyah?",
        arab: "",
        options: ["الشَّمْسُ", "النَّاسُ", "الْكِتَابُ", "الرَّحْمَٰنُ"],
        answer: 2,
        explain: "الْكِتَابُ termasuk Qamariyah karena lam dibaca jelas."
      },
      {
        q: "Apa tanda pada lam dalam contoh ini?",
        arab: "الْقَمَرُ",
        options: ["Sukun", "Kasrah", "Dhammah", "Tanwin"],
        answer: 0,
        explain: "Lam pada contoh tersebut berharakat sukun."
      }
    ]
  },

  {
    title: "Alif Lam Syamsiyah",
    subtitle: "Lam melebur",
    description: "Kenali lam yang tidak dibaca terpisah karena melebur ke huruf Syamsiyah.",
    rows: [
      [
        ["الشَّمْسُ", "Lam melebur ke syin yang bertasydid.", "syamsi"],
        ["الرَّحْمَٰنُ", "Lam melebur ke ra yang bertasydid.", "syamsi"],
        ["النَّاسِ", "Lam melebur ke nun yang bertasydid.", "syamsi"]
      ],
      [
        ["الصَّالِحَاتُ", "Lam melebur ke shad bertasydid.", "syamsi"],
        ["السَّمَاءُ", "Lam melebur ke sin bertasydid.", "syamsi"],
        ["التَّوْبَةُ", "Lam melebur ke ta bertasydid.", "syamsi"]
      ],
      [
        ["الدِّينُ", "Lam melebur ke dal bertasydid.", "syamsi"],
        ["الطَّارِقُ", "Lam melebur ke tha bertasydid.", "syamsi"],
        ["الزَّيْتُونُ", "Lam melebur ke zai bertasydid.", "syamsi"]
      ],
      [
        ["الثَّمَرَاتُ", "Lam melebur ke tsa bertasydid.", "syamsi"],
        ["الذِّكْرُ", "Lam melebur ke dzal bertasydid.", "syamsi"],
        ["الشَّاكِرِينَ", "Lam melebur ke syin bertasydid.", "syamsi"]
      ]
    ],
    quiz: [
      {
        q: "Apa yang terjadi pada bunyi lam dalam Alif Lam Syamsiyah?",
        arab: "الشَّمْسُ",
        options: ["Dibaca jelas", "Melebur ke huruf setelahnya", "Dibaca panjang", "Dihentikan"],
        answer: 1,
        explain: "Lam tidak dibaca terpisah. Huruf Syamsiyah setelahnya dibaca bertasydid."
      },
      {
        q: "Manakah contoh Alif Lam Syamsiyah?",
        arab: "",
        options: ["الْقَمَرُ", "الْبَيْتُ", "الشَّمْسُ", "الْكِتَابُ"],
        answer: 2,
        explain: "الشَّمْسُ adalah contoh Alif Lam Syamsiyah."
      },
      {
        q: "Huruf apa yang bertasydid pada kata ini?",
        arab: "النَّاسِ",
        options: ["Alif", "Lam", "Nun", "Sin"],
        answer: 2,
        explain: "Nun setelah Alif Lam dibaca bertasydid."
      }
    ]
  },

  {
    title: "Ghunnah Nun & Mim",
    subtitle: "Dengung نّ dan مّ",
    description: "Latih dengung pada Nun dan Mim bertasydid dengan suara yang stabil.",
    rows: [
      [
        ["إِنَّ", "Nun bertasydid dibaca dengan ghunnah.", "ghunnah"],
        ["ثُمَّ", "Mim bertasydid dibaca dengan ghunnah.", "ghunnah"],
        ["عَمَّ", "Mim bertasydid dengan fathah.", "ghunnah"]
      ],
      [
        ["أَنَّ", "Nun bertasydid. Jaga dengung tetap stabil.", "ghunnah"],
        ["إِنَّا", "Nun bertasydid dilanjutkan alif.", "ghunnah"],
        ["مِمَّا", "Mim bertasydid. Perhatikan sambungan bunyi.", "ghunnah"]
      ],
      [
        ["جَنَّةٌ", "Nun bertasydid di tengah kata.", "ghunnah"],
        ["مَنَّاعٍ", "Nun bertasydid di tengah kata.", "ghunnah"],
        ["حَمَّالَةَ", "Mim bertasydid di tengah kata.", "ghunnah"]
      ],
      [
        ["إِنَّهُ", "Nun bertasydid disambung ke ha.", "ghunnah"],
        ["عَمَّا", "Mim bertasydid dilanjutkan alif.", "ghunnah"],
        ["ثُمَّ إِنَّ", "Perhatikan dua bagian ghunnah dalam rangkaian.", "ghunnah"]
      ]
    ],
    quiz: [
      {
        q: "Huruf apakah yang dibaca ghunnah pada kata ini?",
        arab: "إِنَّ",
        options: ["Alif", "Nun", "Hamzah", "Ra"],
        answer: 1,
        explain: "Nun bertasydid dibaca dengan dengung."
      },
      {
        q: "Manakah contoh Mim bertasydid?",
        arab: "",
        options: ["إِنَّ", "ثُمَّ", "الْحَمْدُ", "الْقَمَرُ"],
        answer: 1,
        explain: "Pada ثُمَّ terdapat Mim bertasydid."
      },
      {
        q: "Apa yang perlu dijaga saat membaca ghunnah?",
        arab: "عَمَّ",
        options: ["Dengung stabil", "Menghilangkan mim", "Memutus bacaan", "Membaca tanpa suara"],
        answer: 0,
        explain: "Latih dengung dengan stabil dan tidak terburu-buru."
      }
    ]
  },

  {
    title: "Sambung Kalimat",
    subtitle: "Membaca tanpa mengeja",
    description: "Latih perpindahan dari satu kata ke kata berikutnya secara mengalir.",
    rows: [
      [
        ["رَبُّنَا غَفُورٌ", "Sambungkan kata tanpa jeda yang tidak diperlukan.", "tasydid"],
        ["إِنَّ اللَّهَ", "Perhatikan ghunnah pada nun bertasydid.", "ghunnah"],
        ["الْحَمْدُ لِلَّهِ", "Baca Qamariyah dan lanjutkan ke kata berikutnya.", "qamari"]
      ],
      [
        ["الشَّمْسُ وَالْقَمَرُ", "Bedakan Syamsiyah dan Qamariyah dalam satu rangkaian.", "syamsi"],
        ["إِنَّ رَبَّنَا", "Perhatikan nun dan ba bertasydid.", "ghunnah"],
        ["ثُمَّ يَرْجِعُونَ", "Jaga ghunnah kemudian lanjutkan bacaan.", "ghunnah"]
      ],
      [
        ["رَبَّنَا اغْفِرْ لَنَا", "Baca rangkaian kata dengan alur yang terjaga.", "tasydid"],
        ["الْكِتَابُ وَالْحَقُّ", "Perhatikan Qamariyah dan tasydid pada qaf.", "qamari"],
        ["إِنَّ الْإِنْسَانَ", "Sambungkan ghunnah ke kata berikutnya.", "ghunnah"]
      ],
      [
        ["وَاللَّهُ غَفُورٌ رَحِيمٌ", "Latih kelancaran rangkaian kata.", "syamsi"],
        ["ثُمَّ إِنَّ رَبَّكَ", "Perhatikan sambungan dua bacaan ghunnah.", "ghunnah"],
        ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "Latihan rangkaian panjang. Baca perlahan dan jelas.", "qamari"]
      ]
    ],
    quiz: [
      {
        q: "Apa tujuan latihan sambung kalimat?",
        arab: "الْحَمْدُ لِلَّهِ",
        options: ["Mengeja satu per satu", "Membaca mengalir tanpa mengeja", "Memutus setiap huruf", "Menghilangkan harakat"],
        answer: 1,
        explain: "Tujuannya melatih kelancaran membaca rangkaian kata."
      },
      {
        q: "Kata mana yang memiliki ghunnah?",
        arab: "إِنَّ رَبَّنَا",
        options: ["إِنَّ", "رَبَّنَا saja", "Keduanya tidak", "Alif saja"],
        answer: 0,
        explain: "إِنَّ memiliki Nun bertasydid yang dibaca ghunnah."
      },
      {
        q: "Apa yang harus dijaga ketika menyambung bacaan?",
        arab: "الشَّمْسُ وَالْقَمَرُ",
        options: ["Kelancaran dan ketepatan kaidah", "Kecepatan saja", "Menghilangkan tasydid", "Mengabaikan harakat"],
        answer: 0,
        explain: "Bacaan harus lancar tanpa mengabaikan kaidah."
      }
    ]
  },

  {
    title: "Evaluasi Akhir Iqro' 5",
    subtitle: "Uji kemampuan keseluruhan",
    description: "Gabungkan pemahaman tasydid, Alif Lam, ghunnah, dan kelancaran membaca.",
    rows: [
      [
        ["رَبِّ الْعَالَمِينَ", "Perhatikan tasydid dan Alif Lam Qamariyah.", "tasydid"],
        ["الشَّمْسُ وَالْقَمَرُ", "Bedakan Syamsiyah dan Qamariyah.", "syamsi"],
        ["إِنَّ رَبَّنَا", "Perhatikan ghunnah dan tasydid.", "ghunnah"]
      ],
      [
        ["الْحَقُّ", "Lam Qamariyah diikuti qaf bertasydid.", "qamari"],
        ["الرَّحْمَٰنِ الرَّحِيمِ", "Perhatikan Alif Lam Syamsiyah.", "syamsi"],
        ["ثُمَّ إِنَّا", "Latih dua bagian ghunnah.", "ghunnah"]
      ],
      [
        ["يُسَبِّحُ لِلَّهِ", "Perhatikan tasydid dan kelancaran sambungan.", "tasydid"],
        ["إِنَّ اللَّهَ سَمِيعٌ", "Latih ghunnah dan rangkaian kata.", "ghunnah"],
        ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "Baca utuh tanpa mengeja.", "qamari"]
      ]
    ],
    quiz: [
      {
        q: "Tentukan jenis Alif Lam pada bacaan berikut.",
        arab: "الْحَمْدُ",
        options: ["Qamariyah", "Syamsiyah", "Ghunnah", "Tasydid saja"],
        answer: 0,
        explain: "Lam sukun dibaca jelas, sehingga termasuk Qamariyah."
      },
      {
        q: "Tentukan jenis Alif Lam pada bacaan berikut.",
        arab: "الشَّمْسُ",
        options: ["Qamariyah", "Syamsiyah", "Mad", "Tanwin"],
        answer: 1,
        explain: "Lam melebur ke syin yang bertasydid."
      },
      {
        q: "Apa hukum bacaan Nun pada kata berikut?",
        arab: "إِنَّ",
        options: ["Nun mati", "Nun bertasydid dengan ghunnah", "Nun tanpa harakat", "Nun panjang"],
        answer: 1,
        explain: "Nun bertasydid dibaca dengan ghunnah."
      },
      {
        q: "Huruf apa yang bertasydid pada kata berikut?",
        arab: "حَقٌّ",
        options: ["Ha", "Qaf", "Tanwin", "Alif"],
        answer: 1,
        explain: "Tanda tasydid berada pada huruf qaf."
      },
      {
        q: "Apa tujuan akhir latihan Iqro' 5?",
        arab: "رَبَّنَا غَفُورٌ",
        options: ["Menghafal nama huruf saja", "Membaca lancar dengan tepat", "Membaca tanpa harakat", "Membaca secepat mungkin"],
        answer: 1,
        explain: "Ketepatan kaidah dan kelancaran harus berjalan bersama."
      }
    ]
  }
];


/* ==========================================
   2. STATE DAN PENYIMPANAN
========================================== */

const STORAGE_KEY = "ngajiyuk-iqro5-final";

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (error) {
    return {};
  }
}

const saved = loadSaved();

const state = {
  chapter: 0,
  mode: "reading",
  row: 0,
  selectedWord: null,

  color: saved.color !== false,
  pure: saved.pure === true,
  dark: saved.dark === true,

  completed: Array.isArray(saved.completed)
    ? saved.completed.filter(n => Number.isInteger(n) && n >= 0 && n < 6)
    : [],

  points: Math.max(0, Number(saved.points) || 0),

  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,

  practiceTimer: null,
  practiceSeconds: 0,

  audioToken: 0
};

const $ = id => document.getElementById(id);

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      color: state.color,
      pure: state.pure,
      dark: state.dark,
      completed: state.completed,
      points: state.points
    }));
  } catch (error) {
    toast("Penyimpanan browser tidak tersedia.");
  }
}

let toastTimer;

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2400);
}

function addPoints(amount, message) {
  state.points += amount;
  $("points").textContent = state.points;
  saveState();

  if (message) toast(`${message} +${amount} poin`);
}


/* ==========================================
   3. AUDIO WEB SPEECH + WEB AUDIO
========================================== */

let audioContext = null;

function getAudioContext() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }

  return audioContext;
}

function syntheticCue(type = "tap") {
  const ctx = getAudioContext();

  if (!ctx) {
    toast("Browser tidak mendukung audio sintetis.");
    return;
  }

  const frequencies = type === "ghunnah"
    ? [420, 420]
    : [620];

  const now = ctx.currentTime;

  frequencies.forEach((frequency, index) => {
    const start = now + index * 0.24;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(start);
    oscillator.stop(start + 0.18);
  });
}

function getArabicVoice() {
  if (!("speechSynthesis" in window)) return null;

  const voices = speechSynthesis.getVoices();

  return voices.find(voice =>
    voice.lang.toLowerCase() === "ar-sa"
  ) || voices.find(voice =>
    voice.lang.toLowerCase().startsWith("ar")
  ) || null;
}

function stopAudio(showMessage = false) {
  state.audioToken++;

  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }

  document.querySelectorAll(".reading-row").forEach(row => {
    row.classList.remove("active");
  });

  if (showMessage) toast("Pemutaran dihentikan.");
}

function speakArabic(text, type = "tap") {
  if (!text) return Promise.resolve(false);

  stopAudio(false);

  const token = state.audioToken;
  const voice = getArabicVoice();

  if (voice) {
    return new Promise(resolve => {
      const utterance = new SpeechSynthesisUtterance(text);

      utterance.voice = voice;
      utterance.lang = voice.lang || "ar-SA";
      utterance.rate = Number($("speechSpeed").value || 0.85);
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onend = () => resolve(token === state.audioToken);

      utterance.onerror = () => {
        if (token === state.audioToken) {
          syntheticCue(type);
          toast("Suara Arab gagal diputar. Bunyi penanda digunakan.");
        }
        resolve(false);
      };

      speechSynthesis.speak(utterance);
    });
  }

  syntheticCue(type);
  toast("Suara Arab tidak tersedia. Bunyi ini hanya penanda latihan.");

  return Promise.resolve(false);
}

/* Pemutar berurutan tidak membatalkan suara sebelumnya. */
function speakSequenceWord(text, token, type = "tap") {
  return new Promise(resolve => {
    if (token !== state.audioToken) {
      resolve(false);
      return;
    }

    const voice = getArabicVoice();

    if (!voice) {
      syntheticCue(type);
      setTimeout(() => resolve(token === state.audioToken), 450);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.voice = voice;
    utterance.lang = voice.lang || "ar-SA";
    utterance.rate = Number($("speechSpeed").value || 0.85);
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => resolve(token === state.audioToken);

    utterance.onerror = () => {
      if (token === state.audioToken) syntheticCue(type);
      resolve(token === state.audioToken);
    };

    speechSynthesis.speak(utterance);
  });
}


/* ==========================================
   4. RENDER TAMPILAN
========================================== */

function renderAll() {
  document.body.classList.toggle("dark", state.dark);
  document.body.classList.toggle("pure-mode", state.pure);
  document.body.classList.toggle("no-color", !state.color);

  $("points").textContent = state.points;

  $("colorToggle").textContent =
    `🎨 Warna Hukum: ${state.color ? "ON" : "OFF"}`;

  $("pureToggle").textContent =
    `📖 Baca Murni: ${state.pure ? "ON" : "OFF"}`;

  $("themeToggle").textContent =
    state.dark ? "☀️ Mode Terang" : "🌙 Mode Malam";

  $("colorToggle").classList.toggle("active", state.color);
  $("pureToggle").classList.toggle("active", state.pure);
  $("themeToggle").classList.toggle("active", state.dark);

  renderProgress();
  renderChapterNav();
  renderChapter();
  renderMode();
}

function renderProgress() {
  const count = state.completed.length;
  const percent = Math.round(count / chapters.length * 100);

  $("progressBar").style.width = `${percent}%`;
  $("progressPercent").textContent = `${percent}%`;
  $("progressText").textContent = `${count} dari 6 bab selesai`;

  $("chapterPosition").textContent =
    `Bab ${state.chapter + 1} dari 6`;

  $("completeChapter").textContent =
    state.completed.includes(state.chapter)
      ? "✓ Sudah Selesai"
      : "✓ Tandai Selesai";

  $("completionBanner").hidden = count !== chapters.length;
}

function renderChapterNav() {
  $("chapterNav").innerHTML = chapters.map((chapter, index) => {
    const done = state.completed.includes(index);

    return `
      <button
        class="chapter-link ${index === state.chapter ? "active" : ""}"
        data-chapter="${index}"
        type="button">

        <span class="chapter-index">${done ? "✓" : index + 1}</span>

        <span>
          ${chapter.title}
          <small>${chapter.subtitle}</small>
        </span>
      </button>
    `;
  }).join("");
}

function renderChapter() {
  const chapter = chapters[state.chapter];

  const arabicNumbers = ["١", "٢", "٣", "٤", "٥", "٦"];

  $("chapterKicker").textContent =
    `BAB ${state.chapter + 1} • ${chapter.subtitle.toUpperCase()}`;

  $("chapterTitle").textContent = chapter.title;
  $("chapterDescription").textContent = chapter.description;
  $("chapterNumber").textContent = arabicNumbers[state.chapter];

  state.row = Math.min(state.row, chapter.rows.length - 1);

  renderSheet();
  renderQuiz();
  renderProgress();
}

function renderMode() {
  document.querySelectorAll(".mode-tab").forEach(button => {
    const active = button.dataset.mode === state.mode;

    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });

  document.querySelectorAll(".mode-panel").forEach(panel => {
    panel.hidden = panel.id !== `mode-${state.mode}`;
  });
}


/* ==========================================
   5. MODE 1: LEMBARAN BACAAN
========================================== */

function renderSheet() {
  const chapter = chapters[state.chapter];
  const rows = chapter.rows;

  $("sheetCounter").textContent =
    `Baris ${state.row + 1} dari ${rows.length}`;

  $("previousSheet").disabled = state.row === 0;
  $("nextSheet").disabled = state.row === rows.length - 1;

  $("readingSheet").innerHTML = rows.map((row, rowIndex) => `
    <div
      class="reading-row ${rowIndex === state.row ? "active" : ""}"
      data-row="${rowIndex}"
      dir="rtl">

      <span class="row-number">${rowIndex + 1}</span>

      ${row.map((word, wordIndex) => `
        <button
          class="word-button ${state.color ? `rule-${word[2]}` : ""}"
          data-row="${rowIndex}"
          data-word="${wordIndex}"
          type="button"
          dir="rtl"
          aria-label="Latihan ${word[0]}">

          ${word[0]}
        </button>
      `).join("")}
    </div>
  `).join("");

  if (state.selectedWord) {
    $("inspectorArabic").textContent = state.selectedWord.text;
    $("inspectorDescription").textContent = state.selectedWord.description;
    $("inspectorType").textContent = state.selectedWord.label;
  } else {
    $("inspectorArabic").textContent = "اِخْتَرْ كَلِمَةً";
    $("inspectorDescription").textContent =
      "Klik salah satu kata untuk melihat penjelasan dan mencoba pelafalannya.";
    $("inspectorType").textContent = "Pilih kata";
  }
}

function selectWord(rowIndex, wordIndex) {
  const word = chapters[state.chapter].rows[rowIndex][wordIndex];

  const labels = {
    tasydid: "Tasydid",
    qamari: "Qamariyah",
    syamsi: "Syamsiyah",
    ghunnah: "Ghunnah"
  };

  state.row = rowIndex;

  state.selectedWord = {
    text: word[0],
    description: word[1],
    type: word[2],
    label: labels[word[2]] || "Latihan"
  };

  $("inspectorArabic").textContent = word[0];
  $("inspectorDescription").textContent = word[1];
  $("inspectorType").textContent = state.selectedWord.label;

  renderSheet();
}

async function playCurrentRow() {
  stopAudio(false);

  const token = state.audioToken;
  const rowIndex = state.row;
  const row = chapters[state.chapter].rows[rowIndex];

  const element = document.querySelector(
    `.reading-row[data-row="${rowIndex}"]`
  );

  element?.classList.add("active");

  for (const word of row) {
    if (token !== state.audioToken) return;

    await speakSequenceWord(
      word[0],
      token,
      word[2] === "ghunnah" ? "ghunnah" : "tap"
    );
  }

  if (token === state.audioToken) {
    element?.classList.remove("active");
    toast("Baris selesai diputar.");
  }
}

async function playAllRows() {
  stopAudio(false);

  const token = state.audioToken;
  const rows = chapters[state.chapter].rows;

  for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
    if (token !== state.audioToken) return;

    state.row = rowIndex;
    renderSheet();

    const element = document.querySelector(
      `.reading-row[data-row="${rowIndex}"]`
    );

    element?.classList.add("active");

    for (const word of rows[rowIndex]) {
      if (token !== state.audioToken) return;

      await speakSequenceWord(
        word[0],
        token,
        word[2] === "ghunnah" ? "ghunnah" : "tap"
      );
    }

    element?.classList.remove("active");
  }

  if (token === state.audioToken) {
    toast("Semua baris selesai diputar.");
  }
}


/* ==========================================
   6. TIMER LATIHAN MANDIRI
========================================== */

function stopPracticeTimer() {
  if (state.practiceTimer) {
    clearInterval(state.practiceTimer);
    state.practiceTimer = null;
  }

  state.practiceSeconds = 0;
  $("practiceSpeak").textContent = "⏱ Mulai Latihan";
}

function startPractice() {
  if (state.practiceTimer) {
    clearInterval(state.practiceTimer);
    state.practiceTimer = null;

    $("practiceSpeak").textContent = "⏱ Mulai Latihan";
    $("practiceStatus").textContent = "Latihan dihentikan.";

    addPoints(2, "Poin latihan");
    return;
  }

  state.practiceSeconds = 0;
  $("practiceSpeak").textContent = "Selesaikan Latihan";
  $("practiceStatus").textContent = "Latihan mandiri: 00:00";

  state.practiceTimer = setInterval(() => {
    state.practiceSeconds++;

    const minutes = String(
      Math.floor(state.practiceSeconds / 60)
    ).padStart(2, "0");

    const seconds = String(
      state.practiceSeconds % 60
    ).padStart(2, "0");

    $("practiceStatus").textContent =
      `Latihan mandiri: ${minutes}:${seconds}`;

    if (state.practiceSeconds >= 60) {
      clearInterval(state.practiceTimer);
      state.practiceTimer = null;

      $("practiceSpeak").textContent = "⏱ Mulai Latihan";
      $("practiceStatus").textContent =
        "Bagus! Satu menit latihan selesai.";

      addPoints(5, "Latihan selesai");
    }
  }, 1000);
}


/* ==========================================
   7. MODE 2: STUDIO
========================================== */

function playStudioWord(text) {
  speakArabic(text);
  addPoints(1, "Latihan studio");
}


/* ==========================================
   8. MODE 3: LAB
========================================== */

const ghunnahExercises = [
  ["إِنَّ", "Nun bertasydid", "ghunnah"],
  ["ثُمَّ", "Mim bertasydid", "ghunnah"],
  ["عَمَّ", "Mim bertasydid", "ghunnah"],
  ["أَنَّ", "Nun bertasydid", "ghunnah"],
  ["جَنَّةٌ", "Nun bertasydid", "ghunnah"],
  ["مِمَّا", "Mim bertasydid", "ghunnah"]
];

const sentenceExercises = [
  ["إِنَّ اللَّهَ", "Sambungan ghunnah", "ghunnah"],
  ["ثُمَّ يَرْجِعُونَ", "Sambungan setelah mim", "ghunnah"],
  ["الْحَمْدُ لِلَّهِ", "Qamariyah dan sambungan", "qamari"],
  ["الشَّمْسُ وَالْقَمَرُ", "Syamsiyah dan Qamariyah", "syamsi"],
  ["رَبَّنَا اغْفِرْ لَنَا", "Tasydid dan kelancaran", "tasydid"],
  ["إِنَّ رَبَّنَا غَفُورٌ", "Ghunnah dan rangkaian kata", "ghunnah"]
];

function renderLabCards() {
  $("ghunnahCards").innerHTML = ghunnahExercises.map((item, index) => `
    <button
      class="lab-card"
      data-lab="ghunnah"
      data-index="${index}"
      type="button">

      <strong dir="rtl">${item[0]}</strong>
      <small>${item[1]}</small>
    </button>
  `).join("");

  $("sentenceCards").innerHTML = sentenceExercises.map((item, index) => `
    <button
      class="lab-card"
      data-lab="sentence"
      data-index="${index}"
      type="button">

      <strong dir="rtl">${item[0]}</strong>
      <small>${item[1]}</small>
    </button>
  `).join("");
}

function playLabCard(type, index, button) {
  document.querySelectorAll(".lab-card").forEach(card => {
    card.classList.remove("active");
  });

  button.classList.add("active");

  const item = type === "ghunnah"
    ? ghunnahExercises[index]
    : sentenceExercises[index];

  $("waveLabel").textContent = type === "ghunnah"
    ? "Latihan dengung Nun/Mim bertasydid"
    : "Latihan menyambung rangkaian kata";

  $("wave").classList.add("playing");

  speakArabic(item[0], type === "ghunnah" ? "ghunnah" : "tap");
  addPoints(1, "Latihan lab");

  setTimeout(() => {
    $("wave").classList.remove("playing");
  }, 1800);
}

function playRhythm() {
  const ctx = getAudioContext();

  if (!ctx) {
    toast("Audio tidak didukung browser ini.");
    return;
  }

  const now = ctx.currentTime;

  [0, 0.5].forEach((offset, index) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = index === 0 ? 520 : 420;

    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.18, now + offset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.15);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(now + offset);
    oscillator.stop(now + offset + 0.17);
  });

  $("wave").classList.add("playing");
  $("waveLabel").textContent = "Ketukan pertama — ketukan kedua";

  setTimeout(() => {
    $("wave").classList.remove("playing");
    $("waveLabel").textContent = "Pilih kartu latihan";
  }, 1200);
}


/* ==========================================
   9. MODE 4: KUIS
========================================== */

function resetQuizState() {
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
}

function renderQuiz() {
  const questions = chapters[state.chapter].quiz;
  const index = state.quizIndex;

  $("quizScore").textContent = `Skor: ${state.quizScore}`;

  if (index >= questions.length) {
    const percentage = Math.round(
      state.quizScore / questions.length * 100
    );

    $("quizCounter").textContent = "Kuis selesai";
    $("quizProgress").style.width = "100%";

    $("quizContent").innerHTML = `
      <div class="quiz-question">
        <div class="quiz-arabic" dir="rtl">أَحْسَنْتَ!</div>
        <h4>Kuis selesai.</h4>
        <p>Skor kamu: <strong>${state.quizScore} dari ${questions.length}</strong></p>
        <p>Nilai: <strong>${percentage}%</strong></p>
        <p>${percentage >= 70
          ? "Bagus! Pertahankan ketepatan bacaanmu."
          : "Ayo pelajari kembali materi dan coba lagi."}</p>

        <button class="primary-btn" id="quizFinishRestart" type="button">
          ↻ Coba Lagi
        </button>
      </div>
    `;

    $("quizFinishRestart").addEventListener("click", restartQuiz);
    return;
  }

  const question = questions[index];

  $("quizCounter").textContent =
    `Soal ${index + 1} dari ${questions.length}`;

  $("quizProgress").style.width =
    `${index / questions.length * 100}%`;

  $("quizContent").innerHTML = `
    <div class="quiz-question">
      <h4>${question.q}</h4>

      ${question.arab
        ? `<div class="quiz-arabic" dir="rtl">${question.arab}</div>`
        : ""}

      <div class="quiz-options">
        ${question.options.map((option, optionIndex) => `
          <button
            class="quiz-option"
            data-answer="${optionIndex}"
            type="button">

            ${String.fromCharCode(65 + optionIndex)}. ${option}
          </button>
        `).join("")}
      </div>

      <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>

      <button class="primary-btn" id="nextQuestion" type="button" hidden>
        Soal Berikutnya →
      </button>
    </div>
  `;

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      answerQuestion(Number(button.dataset.answer));
    });
  });
}

function answerQuestion(selected) {
  if (state.quizAnswered) return;

  const question = chapters[state.chapter].quiz[state.quizIndex];
  const correct = selected === question.answer;

  state.quizAnswered = true;

  if (correct) {
    state.quizScore++;
    addPoints(3, "Jawaban benar");
  }

  document.querySelectorAll(".quiz-option").forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selected && !correct) {
      button.classList.add("wrong");
    }
  });

  const feedback = $("quizFeedback");

  feedback.className =
    `quiz-feedback ${correct ? "good" : "bad"}`;

  feedback.textContent =
    `${correct ? "✓ Benar!" : "✗ Belum tepat."} ${question.explain}`;

  $("quizScore").textContent = `Skor: ${state.quizScore}`;
  $("nextQuestion").hidden = false;

  $("nextQuestion").addEventListener("click", nextQuestion);
}

function nextQuestion() {
  if (!state.quizAnswered) return;

  state.quizIndex++;
  state.quizAnswered = false;

  renderQuiz();
}

function restartQuiz() {
  resetQuizState();
  renderQuiz();
  toast("Kuis dimulai ulang.");
}


/* ==========================================
   10. NAVIGASI BAB DAN MODE
========================================== */

function changeChapter(index) {
  if (index < 0 || index >= chapters.length) return;

  stopAudio(false);
  stopPracticeTimer();

  state.chapter = index;
  state.row = 0;
  state.selectedWord = null;

  resetQuizState();

  renderAll();
}

function setMode(mode) {
  const allowedModes = ["reading", "studio", "lab", "quiz"];

  if (!allowedModes.includes(mode)) return;

  stopAudio(false);
  state.mode = mode;

  renderMode();
}


/* ==========================================
   11. EVENT LISTENERS
========================================== */

// Navigasi bab
$("chapterNav").addEventListener("click", event => {
  const button = event.target.closest("[data-chapter]");

  if (button) {
    changeChapter(Number(button.dataset.chapter));
  }
});

// Tab mode
document.querySelectorAll(".mode-tab").forEach(button => {
  button.addEventListener("click", () => {
    setMode(button.dataset.mode);
  });
});

// Toggle warna hukum
$("colorToggle").addEventListener("click", () => {
  state.color = !state.color;
  saveState();
  renderAll();
});

// Toggle baca murni
$("pureToggle").addEventListener("click", () => {
  state.pure = !state.pure;
  saveState();
  renderAll();

  toast(state.pure
    ? "Mode baca murni aktif."
    : "Bantuan belajar ditampilkan.");
});

// Toggle tema
$("themeToggle").addEventListener("click", () => {
  state.dark = !state.dark;
  saveState();
  renderAll();
});

// Klik bacaan
$("readingSheet").addEventListener("click", event => {
  const button = event.target.closest("[data-word]");

  if (!button) return;

  const rowIndex = Number(button.dataset.row);
  const wordIndex = Number(button.dataset.word);

  selectWord(rowIndex, wordIndex);

  const word = chapters[state.chapter].rows[rowIndex][wordIndex];

  speakArabic(
    word[0],
    word[2] === "ghunnah" ? "ghunnah" : "tap"
  );

  addPoints(1, "Latihan membaca");
});

// Navigasi baris
$("previousSheet").addEventListener("click", () => {
  if (state.row > 0) {
    state.row--;
    renderSheet();
  }
});

$("nextSheet").addEventListener("click", () => {
  const lastRow = chapters[state.chapter].rows.length - 1;

  if (state.row < lastRow) {
    state.row++;
    renderSheet();
  }
});

// Audio lembaran
$("playRow").addEventListener("click", playCurrentRow);
$("playAll").addEventListener("click", playAllRows);
$("stopAudio").addEventListener("click", () => stopAudio(true));

// Ulangi kata
$("repeatWord").addEventListener("click", () => {
  if (!state.selectedWord) {
    toast("Pilih kata terlebih dahulu.");
    return;
  }

  speakArabic(
    state.selectedWord.text,
    state.selectedWord.type === "ghunnah" ? "ghunnah" : "tap"
  );
});

// Latihan mandiri
$("practiceSpeak").addEventListener("click", startPractice);

// Studio: event delegation
$("mode-studio").addEventListener("click", event => {
  const button = event.target.closest("[data-speak]");

  if (!button) return;

  playStudioWord(button.dataset.speak);
});

// Lab: event delegation
$("ghunnahCards").addEventListener("click", event => {
  const button = event.target.closest("[data-lab]");

  if (!button) return;

  playLabCard("ghunnah", Number(button.dataset.index), button);
});

$("sentenceCards").addEventListener("click", event => {
  const button = event.target.closest("[data-lab]");

  if (!button) return;

  playLabCard("sentence", Number(button.dataset.index), button);
});

$("rhythmButton").addEventListener("click", playRhythm);

// Navigasi bab bawah
$("previousChapter").addEventListener("click", () => {
  if (state.chapter > 0) {
    changeChapter(state.chapter - 1);
  } else {
    toast("Ini merupakan bab pertama.");
  }
});

$("nextChapter").addEventListener("click", () => {
  if (state.chapter < chapters.length - 1) {
    changeChapter(state.chapter + 1);
  } else {
    toast("Ini merupakan bab terakhir.");
  }
});

// Tandai bab selesai
$("completeChapter").addEventListener("click", () => {
  if (state.completed.includes(state.chapter)) {
    toast("Bab ini sudah ditandai selesai.");
    return;
  }

  state.completed.push(state.chapter);
  addPoints(10, "Bab berhasil diselesaikan");

  saveState();
  renderAll();
});

// Kuis
$("restartQuiz").addEventListener("click", restartQuiz);


/* ==========================================
   12. INISIALISASI APLIKASI
========================================== */

function initApp() {
  renderLabCards();

  if ("speechSynthesis" in window) {
    speechSynthesis.getVoices();

    speechSynthesis.onvoiceschanged = () => {
      speechSynthesis.getVoices();
    };
  }

  renderAll();
}

initApp();
