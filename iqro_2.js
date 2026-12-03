// ==========================================
// NGAJIYUK - IQRO' JILID 2
// ==========================================

// DATA HURUF DAN BENTUK SAMBUNG
// Bentuk awal, tengah, dan akhir ditampilkan
// sebagai contoh visual posisi huruf.

const letters = {
  alif: {
    name: "Alif", char: "اَ", sound: "أَ",
    isolated: "ا", initial: "ا", medial: "ـا", final: "ـا",
    canJoinLeft: false,
    rule: "Alif dapat menerima sambungan dari kanan, tetapi tidak menyambung ke huruf berikutnya di sebelah kiri.",
    makhraj: "Rongga tenggorokan dan mulut (al-jauf)."
  },
  ba: {
    name: "Ba", char: "بَ", sound: "بَ",
    isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب",
    canJoinLeft: true,
    rule: "Ba dapat menyambung dengan huruf sebelum dan sesudahnya.",
    makhraj: "Kedua bibir dirapatkan."
  },
  ta: {
    name: "Ta", char: "تَ", sound: "تَ",
    isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت",
    canJoinLeft: true,
    rule: "Ta dapat menyambung ke kanan dan ke kiri.",
    makhraj: "Ujung lidah bertemu pangkal gigi seri atas."
  },
  tsa: {
    name: "Tsa", char: "ثَ", sound: "ثَ",
    isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث",
    canJoinLeft: true,
    rule: "Tsa dapat menyambung ke kanan dan ke kiri.",
    makhraj: "Ujung lidah sedikit keluar di antara gigi."
  },
  jim: {
    name: "Jim", char: "جَ", sound: "جَ",
    isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج",
    canJoinLeft: true,
    rule: "Jim memiliki bentuk lengkung dan dapat menyambung ke dua arah.",
    makhraj: "Tengah lidah bertemu langit-langit."
  },
  ha: {
    name: "Ha", char: "حَ", sound: "حَ",
    isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح",
    canJoinLeft: true,
    rule: "Ha memiliki bentuk dasar seperti jim, tetapi tanpa titik.",
    makhraj: "Tengah tenggorokan."
  },
  kho: {
    name: "Kho", char: "خَ", sound: "خَ",
    isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ",
    canJoinLeft: true,
    rule: "Kho memiliki bentuk dasar seperti jim dengan satu titik di atas.",
    makhraj: "Pangkal tenggorokan bagian atas."
  },
  dal: {
    name: "Dal", char: "دَ", sound: "دَ",
    isolated: "د", initial: "د", medial: "ـد", final: "ـد",
    canJoinLeft: false,
    rule: "Dal menerima sambungan dari kanan, tetapi memutus sambungan ke huruf berikutnya di sebelah kiri.",
    makhraj: "Ujung lidah bertemu pangkal gigi seri atas."
  },
  dzal: {
    name: "Dzal", char: "ذَ", sound: "ذَ",
    isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ",
    canJoinLeft: false,
    rule: "Dzal memiliki bentuk seperti dal dengan satu titik di atas.",
    makhraj: "Ujung lidah di antara gigi."
  },
  ro: {
    name: "Ro", char: "رَ", sound: "رَ",
    isolated: "ر", initial: "ر", medial: "ـر", final: "ـر",
    canJoinLeft: false,
    rule: "Ro menerima sambungan dari kanan, tetapi tidak menyambung ke kiri.",
    makhraj: "Ujung lidah dekat gusi gigi atas."
  },
  zai: {
    name: "Zai", char: "زَ", sound: "زَ",
    isolated: "ز", initial: "ز", medial: "ـز", final: "ـز",
    canJoinLeft: false,
    rule: "Zai memiliki bentuk seperti ro dengan satu titik di atas.",
    makhraj: "Ujung lidah dekat gigi seri bawah."
  },
  sin: {
    name: "Sin", char: "سَ", sound: "سَ",
    isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس",
    canJoinLeft: true,
    rule: "Sin memiliki tiga gigi dan dapat menyambung ke dua arah.",
    makhraj: "Ujung lidah dekat gigi seri bawah."
  },
  syin: {
    name: "Syin", char: "شَ", sound: "شَ",
    isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش",
    canJoinLeft: true,
    rule: "Syin memiliki bentuk seperti sin dengan tiga titik di atas.",
    makhraj: "Tengah lidah bertemu langit-langit."
  },
  shod: {
    name: "Shod", char: "صَ", sound: "صَ",
    isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص",
    canJoinLeft: true,
    rule: "Shod memiliki bentuk melengkung dan dibaca tebal.",
    makhraj: "Ujung lidah dekat gigi seri bawah."
  },
  dhod: {
    name: "Dhod", char: "ضَ", sound: "ضَ",
    isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض",
    canJoinLeft: true,
    rule: "Dhod memiliki bentuk seperti shod dengan satu titik di atas.",
    makhraj: "Sisi lidah bertemu geraham atas."
  },
  tho: {
    name: "Tho", char: "طَ", sound: "طَ",
    isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط",
    canJoinLeft: true,
    rule: "Tho dapat menyambung ke dua arah dan dibaca tebal.",
    makhraj: "Ujung lidah bertemu pangkal gigi seri atas."
  },
  zho: {
    name: "Zho", char: "ظَ", sound: "ظَ",
    isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ",
    canJoinLeft: true,
    rule: "Zho memiliki bentuk seperti tho dengan satu titik di atas.",
    makhraj: "Ujung lidah di antara gigi."
  },
  ain: {
    name: "'Ain", char: "عَ", sound: "عَ",
    isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع",
    canJoinLeft: true,
    rule: "'Ain berubah bentuk ketika berada di awal, tengah, dan akhir.",
    makhraj: "Tengah tenggorokan."
  },
  ghoin: {
    name: "Ghoin", char: "غَ", sound: "غَ",
    isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ",
    canJoinLeft: true,
    rule: "Ghoin memiliki bentuk seperti 'ain dengan satu titik di atas.",
    makhraj: "Pangkal tenggorokan bagian atas."
  },
  fa: {
    name: "Fa", char: "فَ", sound: "فَ",
    isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف",
    canJoinLeft: true,
    rule: "Fa dapat menyambung ke dua arah.",
    makhraj: "Bagian dalam bibir bawah bertemu gigi atas."
  },
  qof: {
    name: "Qof", char: "قَ", sound: "قَ",
    isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق",
    canJoinLeft: true,
    rule: "Qof dapat menyambung ke dua arah.",
    makhraj: "Pangkal lidah bertemu langit-langit lunak."
  },
  kaf: {
    name: "Kaf", char: "كَ", sound: "كَ",
    isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك",
    canJoinLeft: true,
    rule: "Kaf memiliki bentuk yang berubah sesuai posisinya dalam sambungan.",
    makhraj: "Pangkal lidah sedikit di depan makhraj qof."
  },
  lam: {
    name: "Lam", char: "لَ", sound: "لَ",
    isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل",
    canJoinLeft: true,
    rule: "Lam dapat menyambung ke dua arah.",
    makhraj: "Tepi lidah sampai ujungnya bertemu gusi atas."
  },
  mim: {
    name: "Mim", char: "مَ", sound: "مَ",
    isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم",
    canJoinLeft: true,
    rule: "Mim dapat menyambung ke dua arah.",
    makhraj: "Kedua bibir dirapatkan."
  },
  nun: {
    name: "Nun", char: "نَ", sound: "نَ",
    isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن",
    canJoinLeft: true,
    rule: "Nun dapat menyambung ke dua arah.",
    makhraj: "Ujung lidah bertemu gusi gigi seri atas."
  },
  wawu: {
    name: "Wawu", char: "وَ", sound: "وَ",
    isolated: "و", initial: "و", medial: "ـو", final: "ـو",
    canJoinLeft: false,
    rule: "Wawu menerima sambungan dari kanan, tetapi tidak menyambung ke huruf berikutnya di sebelah kiri.",
    makhraj: "Kedua bibir membulat."
  },
  ha2: {
    name: "Ha", char: "هَ", sound: "هَ",
    isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه",
    canJoinLeft: true,
    rule: "Ha dapat menyambung ke dua arah dan bentuk akhirnya memiliki lengkungan khas.",
    makhraj: "Pangkal tenggorokan."
  },
  hamzah: {
    name: "Hamzah", char: "ءَ", sound: "ءَ",
    isolated: "ء", initial: "ء", medial: "ء", final: "ء",
    canJoinLeft: false,
    rule: "Hamzah berdiri sendiri atau berada di atas/bawah kursi huruf. Bentuknya tidak menyambung seperti huruf biasa.",
    makhraj: "Pangkal tenggorokan bagian bawah."
  },
  ya: {
    name: "Ya", char: "يَ", sound: "يَ",
    isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي",
    canJoinLeft: true,
    rule: "Ya dapat menyambung ke dua arah.",
    makhraj: "Tengah lidah bertemu langit-langit."
  }
};

// ==========================================
// DATA BAB
// Tiap baris adalah unit latihan.
// Teks Arab ditampilkan apa adanya agar
// bentuk sambungan mengikuti tulisan Arab.
// ==========================================

const chapters = [
  {
    title: "Huruf Sambung & Putus Kiri",
    description: "Mengenali sambungan huruf dan enam huruf yang tidak menyambung ke kiri.",
    letters: ["ba", "ta", "jim", "dal", "ro", "wawu", "alif", "zai"],
    rows: [
      [
        { arabic: "بَتَ", latin: "ba-ta", audio: "بَتَ" },
        { arabic: "تَبَ", latin: "ta-ba", audio: "تَبَ" },
        { arabic: "بَدَ", latin: "ba-da", audio: "بَدَ" }
      ],
      [
        { arabic: "دَرَ", latin: "da-ra", audio: "دَرَ" },
        { arabic: "رَبَ", latin: "ra-ba", audio: "رَبَ" },
        { arabic: "بَرَ", latin: "ba-ra", audio: "بَرَ" }
      ],
      [
        { arabic: "بَازَ", latin: "baa-za", audio: "بَازَ" },
        { arabic: "تَابَ", latin: "taa-ba", audio: "تَابَ" },
        { arabic: "دَارَ", latin: "daa-ra", audio: "دَارَ" }
      ],
      [
        { arabic: "بَزَ", latin: "ba-za", audio: "بَزَ" },
        { arabic: "تَرَ", latin: "ta-ra", audio: "تَرَ" },
        { arabic: "وَرَ", latin: "wa-ra", audio: "وَرَ" }
      ]
    ]
  },
  {
    title: "Perubahan Bentuk Huruf",
    description: "Melihat bentuk huruf di awal, tengah, dan akhir sambungan.",
    letters: ["ba", "ta", "jim", "ha", "sin", "ain", "fa", "mim", "nun", "ya"],
    rows: [
      [
        { arabic: "بَتَ", latin: "ba-ta", audio: "بَتَ" },
        { arabic: "تَبَ", latin: "ta-ba", audio: "تَبَ" },
        { arabic: "جَبَ", latin: "ja-ba", audio: "جَبَ" }
      ],
      [
        { arabic: "سَبَ", latin: "sa-ba", audio: "سَبَ" },
        { arabic: "مَنَ", latin: "ma-na", audio: "مَنَ" },
        { arabic: "نَبَ", latin: "na-ba", audio: "نَبَ" }
      ],
      [
        { arabic: "عَبَ", latin: "'a-ba", audio: "عَبَ" },
        { arabic: "فَتَ", latin: "fa-ta", audio: "فَتَ" },
        { arabic: "يَسَ", latin: "ya-sa", audio: "يَسَ" }
      ],
      [
        { arabic: "جَمَلَ", latin: "ja-ma-la", audio: "جَمَلَ" },
        { arabic: "كَتَبَ", latin: "ka-ta-ba", audio: "كَتَبَ" },
        { arabic: "نَزَلَ", latin: "na-za-la", audio: "نَزَلَ" }
      ]
    ]
  },
  {
    title: "Rangkaian Sambung 2–3 Huruf",
    description: "Membaca rangkaian huruf berharakat fathah dengan lancar.",
    letters: ["ba", "ta", "jim", "dal", "sin", "lam", "mim", "nun", "kaf"],
    rows: [
      [
        { arabic: "بَتَ", latin: "ba-ta", audio: "بَتَ" },
        { arabic: "جَلَ", latin: "ja-la", audio: "جَلَ" },
        { arabic: "كَتَ", latin: "ka-ta", audio: "كَتَ" }
      ],
      [
        { arabic: "كَتَبَ", latin: "ka-ta-ba", audio: "كَتَبَ" },
        { arabic: "جَلَسَ", latin: "ja-la-sa", audio: "جَلَسَ" },
        { arabic: "نَزَلَ", latin: "na-za-la", audio: "نَزَلَ" }
      ],
      [
        { arabic: "سَمَعَ", latin: "sa-mi-'a", audio: "سَمَعَ" },
        { arabic: "دَخَلَ", latin: "da-kha-la", audio: "دَخَلَ" },
        { arabic: "فَتَحَ", latin: "fa-ta-ha", audio: "فَتَحَ" }
      ],
      [
        { arabic: "رَجَعَ", latin: "ra-ja-'a", audio: "رَجَعَ" },
        { arabic: "عَمَلَ", latin: "'a-ma-la", audio: "عَمَلَ" },
        { arabic: "حَمَلَ", latin: "ha-ma-la", audio: "حَمَلَ" }
      ]
    ]
  },
  {
    title: "Huruf Sambung Bentuk Khas",
    description: "Latihan perubahan bentuk pada kelompok jim, ha, kho, 'ain, ghoin, dan lainnya.",
    letters: ["jim", "ha", "kho", "ain", "ghoin", "kaf", "lam", "mim", "nun", "ha2", "ya"],
    rows: [
      [
        { arabic: "جَحَ", latin: "ja-ha", audio: "جَحَ" },
        { arabic: "حَجَ", latin: "ha-ja", audio: "حَجَ" },
        { arabic: "خَجَ", latin: "kho-ja", audio: "خَجَ" }
      ],
      [
        { arabic: "عَمَلَ", latin: "'a-ma-la", audio: "عَمَلَ" },
        { arabic: "غَفَرَ", latin: "gho-fa-ra", audio: "غَفَرَ" },
        { arabic: "حَمَلَ", latin: "ha-ma-la", audio: "حَمَلَ" }
      ],
      [
        { arabic: "كَتَبَ", latin: "ka-ta-ba", audio: "كَتَبَ" },
        { arabic: "نَجَحَ", latin: "na-ja-ha", audio: "نَجَحَ" },
        { arabic: "مَنَعَ", latin: "ma-na-'a", audio: "مَنَعَ" }
      ],
      [
        { arabic: "يَجْعَلُ", latin: "contoh lanjutan", audio: "يَجْعَلُ" },
        { arabic: "لَعِبَ", latin: "contoh lanjutan", audio: "لَعِبَ" },
        { arabic: "هَجَرَ", latin: "ha-ja-ra", audio: "هَجَرَ" }
      ]
    ]
  },
  {
    title: "Awal Bacaan Panjang",
    description: "Mengenal fathah yang diikuti alif sebagai bacaan lebih panjang.",
    letters: ["ba", "ta", "jim", "dal", "ro", "sin", "mim", "lam", "fa", "kaf"],
    rows: [
      [
        { arabic: "بَا", latin: "baa", audio: "بَا" },
        { arabic: "تَا", latin: "taa", audio: "تَا" },
        { arabic: "جَا", latin: "jaa", audio: "جَا" }
      ],
      [
        { arabic: "دَا", latin: "daa", audio: "دَا" },
        { arabic: "رَا", latin: "raa", audio: "رَا" },
        { arabic: "سَا", latin: "saa", audio: "سَا" }
      ],
      [
        { arabic: "بَابَ", latin: "baa-ba", audio: "بَابَ" },
        { arabic: "تَابَ", latin: "taa-ba", audio: "تَابَ" },
        { arabic: "دَارَ", latin: "daa-ra", audio: "دَارَ" }
      ],
      [
        { arabic: "مَالَ", latin: "maa-la", audio: "مَالَ" },
        { arabic: "قَالَ", latin: "qaa-la", audio: "قَالَ" },
        { arabic: "كَانَ", latin: "kaa-na", audio: "كَانَ" }
      ]
    ]
  },
  {
    title: "Latihan Baris Sambung & Panjang",
    description: "Menggabungkan latihan sambungan huruf dan pengenalan bacaan panjang.",
    letters: ["ba", "ta", "jim", "dal", "ro", "sin", "ain", "fa", "qof", "mim", "nun", "ya"],
    rows: [
      [
        { arabic: "كَتَبَ", latin: "ka-ta-ba", audio: "كَتَبَ" },
        { arabic: "جَلَسَ", latin: "ja-la-sa", audio: "جَلَسَ" },
        { arabic: "دَخَلَ", latin: "da-kha-la", audio: "دَخَلَ" }
      ],
      [
        { arabic: "بَابَ", latin: "baa-ba", audio: "بَابَ" },
        { arabic: "قَالَ", latin: "qaa-la", audio: "قَالَ" },
        { arabic: "مَالَ", latin: "maa-la", audio: "مَالَ" }
      ],
      [
        { arabic: "سَمَعَ", latin: "sa-mi-'a", audio: "سَمَعَ" },
        { arabic: "رَجَعَ", latin: "ra-ja-'a", audio: "رَجَعَ" },
        { arabic: "فَتَحَ", latin: "fa-ta-ha", audio: "فَتَحَ" }
      ],
      [
        { arabic: "نَامَ", latin: "naa-ma", audio: "نَامَ" },
        { arabic: "زَادَ", latin: "zaa-da", audio: "زَادَ" },
        { arabic: "بَاعَ", latin: "baa-'a", audio: "بَاعَ" }
      ],
      [
        { arabic: "عَادَ", latin: "'aa-da", audio: "عَادَ" },
        { arabic: "حَارَ", latin: "haa-ra", audio: "حَارَ" },
        { arabic: "خَافَ", latin: "khaa-fa", audio: "خَافَ" }
      ]
    ]
  }
];

// ==========================================
// DATA LATIHAN PENDEK DAN PANJANG
// ==========================================

const lengthPairs = [
  { short: "بَ", long: "بَا", name: "Ba" },
  { short: "تَ", long: "تَا", name: "Ta" },
  { short: "جَ", long: "جَا", name: "Jim" },
  { short: "دَ", long: "دَا", name: "Dal" },
  { short: "سَ", long: "سَا", name: "Sin" },
  { short: "مَ", long: "مَا", name: "Mim" },
  { short: "كَ", long: "كَا", name: "Kaf" },
  { short: "نَ", long: "نَا", name: "Nun" }
];

// ==========================================
// STATE DAN ELEMEN
// ==========================================

const chapterList = document.getElementById("chapterList");
const letterPicker = document.getElementById("letterPicker");
const formExamples = document.getElementById("formExamples");
const readingRows = document.getElementById("readingRows");
const rowSelector = document.getElementById("rowSelector");
const lengthPairsContainer = document.getElementById("lengthPairs");

let currentChapter = 0;
let selectedLetter = "ba";
let selectedRow = 0;
let activeAudio = null;

let completedChapters = JSON.parse(
  localStorage.getItem("ngajiyuk_iqro2_completed") || "[]"
);

// ==========================================
// AUDIO SIMULASI
// ==========================================

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function speakArabic(text) {
  if (!("speechSynthesis" in window)) {
    alert("Browser ini belum mendukung fitur suara.");
    return Promise.resolve();
  }

  stopSpeech();

  return new Promise(resolve => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar";
    utterance.rate = 0.72;
    utterance.pitch = 1;

    utterance.onend = resolve;
    utterance.onerror = resolve;

    window.speechSynthesis.speak(utterance);
  });
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ==========================================
// NAVIGASI BAB
// ==========================================

function renderChapterList() {
  chapterList.innerHTML = "";

  chapters.forEach((chapter, index) => {
    const button = document.createElement("button");
    const done = completedChapters.includes(index);

    button.className =
      "chapter-item " + (index === currentChapter ? "active" : "");

    button.innerHTML = `
      <span class="chapter-number">${index + 1}</span>
      <span class="chapter-name">${chapter.title}</span>
      ${done ? '<span class="chapter-check">✓</span>' : ""}
    `;

    button.addEventListener("click", () => openChapter(index));
    chapterList.appendChild(button);
  });
}

function openChapter(index) {
  if (index < 0 || index >= chapters.length) return;

  stopSpeech();

  currentChapter = index;
  selectedRow = 0;

  const chapter = chapters[index];

  document.getElementById("chapterNumber").textContent =
    `BAB ${index + 1}`;

  document.getElementById("chapterTitle").textContent =
    chapter.title;

  document.getElementById("chapterDescription").textContent =
    chapter.description;

  document.getElementById("footerStatus").textContent =
    `Bab ${index + 1} dari ${chapters.length}`;

  const status = document.getElementById("chapterStatus");

  if (completedChapters.includes(index)) {
    status.textContent = "Sudah selesai ✓";
    status.classList.add("done");
  } else {
    status.textContent = "Belum selesai";
    status.classList.remove("done");
  }

  selectedLetter = chapter.letters[0];

  renderChapterList();
  renderLetterPicker();
  renderReadingRows();
  renderRowSelector();
  renderLengthPairs();
  updateProgress();

  document.getElementById("hideGuide").checked = false;
  document.getElementById("previousChapter").disabled = index === 0;

  switchTab("forms");
}

// ==========================================
// MODE 1: BEDAH BENTUK HURUF
// ==========================================

function renderLetterPicker() {
  const chapter = chapters[currentChapter];

  letterPicker.innerHTML = "";

  chapter.letters.forEach(key => {
    const letter = letters[key];
    const button = document.createElement("button");

    button.className =
      "letter-pick " + (selectedLetter === key ? "selected" : "");

    button.innerHTML = `
      <span class="arabic" dir="rtl">${letter.char}</span>
      <small>${letter.name}</small>
    `;

    button.addEventListener("click", () => {
      selectedLetter = key;
      renderLetterPicker();
      showLetterForms(key);
      speakArabic(letter.sound);
    });

    letterPicker.appendChild(button);
  });

  showLetterForms(selectedLetter);
}

function showLetterForms(key) {
  const letter = letters[key];

  if (!letter) return;

  document.getElementById("formLetterName").textContent = letter.name;
  document.getElementById("selectedLetterArabic").textContent = letter.char;
  document.getElementById("formRuleTitle").textContent =
    `Bentuk huruf ${letter.name}`;

  document.getElementById("formRuleDescription").textContent =
    letter.rule;

  document.getElementById("formMakhraj").textContent =
    letter.makhraj;

  const badge = document.getElementById("joinBadge");

  if (letter.canJoinLeft) {
    badge.textContent = "Bisa menyambung";
    badge.classList.remove("no-join");
  } else {
    badge.textContent = "Tidak menyambung ke kiri";
    badge.classList.add("no-join");
  }

  const examples = [
    { label: "Terpisah", value: letter.isolated },
    { label: "Awal", value: letter.initial },
    { label: "Tengah", value: letter.medial },
    { label: "Akhir", value: letter.final }
  ];

  formExamples.innerHTML = "";

  examples.forEach(example => {
    const button = document.createElement("button");
    button.className = "form-example";

    button.innerHTML = `
      <span class="arabic" dir="rtl">${example.value}</span>
      <small>${example.label}</small>
    `;

    button.addEventListener("click", () => {
      speakArabic(letter.sound);
    });

    formExamples.appendChild(button);
  });
}

document.getElementById("playSelectedLetter").addEventListener("click", () => {
  speakArabic(letters[selectedLetter].sound);
});

// ==========================================
// MODE 2: LEMBARAN BACA
// ==========================================

function renderRowSelector() {
  const chapter = chapters[currentChapter];

  rowSelector.innerHTML = "";

  chapter.rows.forEach((row, index) => {
    const button = document.createElement("button");

    button.className =
      "row-select-btn " + (index === selectedRow ? "active" : "");

    button.textContent = index + 1;

    button.addEventListener("click", () => {
      selectedRow = index;
      renderRowSelector();
      renderReadingRows();
    });

    rowSelector.appendChild(button);
  });
}

function renderReadingRows() {
  const chapter = chapters[currentChapter];

  readingRows.innerHTML = "";

  chapter.rows.forEach((row, rowIndex) => {
    // Tampilkan semua baris. Baris terpilih diberi highlight.
    const rowElement = document.createElement("div");

    rowElement.className = "reading-row";
    rowElement.dataset.row = rowIndex;

    row.forEach((item, itemIndex) => {
      const button = document.createElement("button");

      button.className = "reading-unit";

      button.innerHTML = `
        <span class="arabic" dir="rtl">${item.arabic}</span>
        <small class="latin-guide">${item.latin}</small>
      `;

      button.addEventListener("click", async () => {
        document.querySelectorAll(".reading-unit").forEach(unit => {
          unit.classList.remove("active");
        });

        button.classList.add("active");
        await speakArabic(item.audio);
      });

      rowElement.appendChild(button);
    });

    readingRows.appendChild(rowElement);
  });

  applyPureReadingMode();
  highlightSelectedRow();
}

function highlightSelectedRow() {
  document.querySelectorAll(".reading-row").forEach((row, index) => {
    row.style.background =
      index === selectedRow ? "#fbfaf4" : "transparent";
  });
}

function applyPureReadingMode() {
  const hide = document.getElementById("hideGuide").checked;

  document.querySelectorAll(".latin-guide").forEach(element => {
    element.classList.toggle("guide-hidden", hide);
  });
}

document.getElementById("hideGuide").addEventListener("change", () => {
  applyPureReadingMode();
});

document.getElementById("playOneRow").addEventListener("click", async () => {
  const chapter = chapters[currentChapter];
  const row = chapter.rows[selectedRow];

  if (!row) return;

  stopSpeech();

  const button = document.getElementById("playOneRow");
  button.disabled = true;
  button.textContent = "Sedang memutar...";

  for (let i = 0; i < row.length; i++) {
    const item = row[i];

    const rowElement = document.querySelector(
      `.reading-row[data-row="${selectedRow}"]`
    );

    if (rowElement) {
      const units = rowElement.querySelectorAll(".reading-unit");

      units.forEach(unit => unit.classList.remove("active"));

      if (units[i]) {
        units[i].classList.add("active");
      }
    }

    await speakArabic(item.audio);
    await wait(300);
  }

  button.disabled = false;
  button.textContent = "▶ Putar 1 Baris";
});

// ==========================================
// MODE 3: PENDEK DAN PANJANG
// ==========================================

function renderLengthPairs() {
  lengthPairsContainer.innerHTML = "";

  lengthPairs.forEach((pair, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "length-pair";

    wrapper.innerHTML = `
      <button class="length-option" data-type="short">
        <span class="arabic" dir="rtl">${pair.short}</span>
        <strong>Pendek</strong>
        <small>${pair.name} · 1 ketukan</small>
      </button>

      <button class="length-option" data-type="long">
        <span class="arabic" dir="rtl">${pair.long}</span>
        <strong>Panjang</strong>
        <small>${pair.name} · 2 ketukan</small>
      </button>
    `;

    const shortButton = wrapper.querySelector('[data-type="short"]');
    const longButton = wrapper.querySelector('[data-type="long"]');

    shortButton.addEventListener("click", async () => {
      setLengthActive(shortButton, wrapper);
      await speakArabic(pair.short);
    });

    longButton.addEventListener("click", async () => {
      setLengthActive(longButton, wrapper);
      await speakArabic(pair.long);
    });

    lengthPairsContainer.appendChild(wrapper);
  });
}

function setLengthActive(button, wrapper) {
  wrapper.querySelectorAll(".length-option").forEach(option => {
    option.classList.remove("active");
  });

  button.classList.add("active");
}

document.getElementById("playBeat").addEventListener("click", async () => {
  const dots = document.querySelectorAll(".beat-dot");
  const button = document.getElementById("playBeat");

  button.disabled = true;
  button.textContent = "Sedang memperagakan...";

  // Peragaan visual dua ketukan.
  for (let i = 0; i < dots.length; i++) {
    dots.forEach(dot => dot.classList.remove("active"));
    dots[i].classList.add("active");
    await wait(500);
  }

  dots.forEach(dot => dot.classList.remove("active"));

  await speakArabic("بَ");
  await wait(400);
  await speakArabic("بَا");

  button.disabled = false;
  button.textContent = "▶ Dengarkan Perbandingan";
});

// ==========================================
// NAVIGASI TAB
// ==========================================

function switchTab(tabName) {
  stopSpeech();

  document.querySelectorAll(".tab-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tab === tabName
    );
  });

  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle(
      "active",
      panel.id === `${tabName}Tab`
    );
  });
}

document.querySelectorAll(".tab-btn").forEach(button => {
  button.addEventListener("click", () => {
    switchTab(button.dataset.tab);
  });
});

// ==========================================
// PROGRES BELAJAR
// ==========================================

function updateProgress() {
  const total = chapters.length;
  const done = completedChapters.length;
  const percentage = (done / total) * 100;

  document.getElementById("progressText").textContent =
    `${done} / ${total} Bab`;

  document.getElementById("progressBar").style.width =
    `${percentage}%`;

  document.getElementById("progressCaption").textContent =
    done === total
      ? "Alhamdulillah, seluruh bab selesai!"
      : `${Math.round(percentage)}% materi telah diselesaikan`;
}

document.getElementById("completeChapter").addEventListener("click", () => {
  if (!completedChapters.includes(currentChapter)) {
    completedChapters.push(currentChapter);
  }

  completedChapters.sort((a, b) => a - b);

  localStorage.setItem(
    "ngajiyuk_iqro2_completed",
    JSON.stringify(completedChapters)
  );

  updateProgress();
  renderChapterList();

  const status = document.getElementById("chapterStatus");
  status.textContent = "Sudah selesai ✓";
  status.classList.add("done");

  if (currentChapter < chapters.length - 1) {
    openChapter(currentChapter + 1);
  } else {
    alert(
      "MasyaAllah! Kamu telah menyelesaikan seluruh modul Iqro' Jilid 2."
    );
  }
});

document.getElementById("previousChapter").addEventListener("click", () => {
  if (currentChapter > 0) {
    openChapter(currentChapter - 1);
  }
});

// ==========================================
// MULAI APLIKASI
// ==========================================

openChapter(0);