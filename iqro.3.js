
/* =========================================
   NGAJIYUK - IQRO' JILID 3
   Interactive Learning System
========================================= */

/* DATA MATERI */

const chapters = [
  {
    title: "Harakat Kasrah",
    description: "Mengenal bunyi i yang jelas dan pendek.",
    rows: [
      ["بِ", "تِ", "ثِ", "جِ", "حِ", "خِ"],
      ["دِ", "ذِ", "رِ", "زِ", "سِ", "شِ"],
      ["صِ", "ضِ", "طِ", "ظِ", "عِ", "غِ"],
      ["فِ", "قِ", "كِ", "لِ", "مِ", "نِ"],
      ["وِ", "هِ", "يِ"]
    ],
    latin: [
      ["bi", "ti", "tsi", "ji", "hi", "khi"],
      ["di", "dzi", "ri", "zi", "si", "syi"],
      ["shi", "dhi", "thi", "zhi", "'i", "ghi"],
      ["fi", "qi", "ki", "li", "mi", "ni"],
      ["wi", "hi", "yi"]
    ]
  },
  {
    title: "Harakat Dhammah",
    description: "Mengenal bunyi u dengan posisi bibir membulat.",
    rows: [
      ["بُ", "تُ", "ثُ", "جُ", "حُ", "خُ"],
      ["دُ", "ذُ", "رُ", "زُ", "سُ", "شُ"],
      ["صُ", "ضُ", "طُ", "ظُ", "عُ", "غُ"],
      ["فُ", "قُ", "كُ", "لُ", "مُ", "نُ"],
      ["وُ", "هُ", "يُ"]
    ],
    latin: [
      ["bu", "tu", "tsu", "ju", "hu", "khu"],
      ["du", "dzu", "ru", "zu", "su", "syu"],
      ["shu", "dhu", "thu", "zhu", "'u", "ghu"],
      ["fu", "qu", "ku", "lu", "mu", "nu"],
      ["wu", "hu", "yu"]
    ]
  },
  {
    title: "Campuran Fathah, Kasrah & Dhammah",
    description: "Melatih perpindahan bunyi a, i, dan u dalam rangkaian.",
    rows: [
      ["بَ", "بِ", "بُ"],
      ["تَ", "تِ", "تُ"],
      ["جَ", "جِ", "جُ"],
      ["سَ", "سِ", "سُ"],
      ["كَ", "كِ", "كُ"],
      ["مَ", "مِ", "مُ"],
      ["نَ", "نِ", "نُ"]
    ],
    latin: [
      ["ba", "bi", "bu"],
      ["ta", "ti", "tu"],
      ["ja", "ji", "ju"],
      ["sa", "si", "su"],
      ["ka", "ki", "ku"],
      ["ma", "mi", "mu"],
      ["na", "ni", "nu"]
    ]
  },
  {
    title: "Fathah + Alif & Kasrah + Ya",
    description: "Membedakan bacaan pendek dan panjang pada bunyi a dan i.",
    rows: [
      ["بَ", "بَا", "بِ", "بِيْ"],
      ["تَ", "تَا", "تِ", "تِيْ"],
      ["جَ", "جَا", "جِ", "جِيْ"],
      ["سَ", "سَا", "سِ", "سِيْ"],
      ["كَ", "كَا", "كِ", "كِيْ"],
      ["مَ", "مَا", "مِ", "مِيْ"]
    ],
    latin: [
      ["ba", "baa", "bi", "bii"],
      ["ta", "taa", "ti", "tii"],
      ["ja", "jaa", "ji", "jii"],
      ["sa", "saa", "si", "sii"],
      ["ka", "kaa", "ki", "kii"],
      ["ma", "maa", "mi", "mii"]
    ]
  },
  {
    title: "Dhammah + Wawu",
    description: "Melatih bacaan panjang dengan dhammah dan wawu sukun.",
    rows: [
      ["بُ", "بُوْ"],
      ["تُ", "تُوْ"],
      ["جُ", "جُوْ"],
      ["سُ", "سُوْ"],
      ["كَ", "كُوْ"],
      ["مُ", "مُوْ"],
      ["نُ", "نُوْ"]
    ],
    latin: [
      ["bu", "buu"],
      ["tu", "tuu"],
      ["ju", "juu"],
      ["su", "suu"],
      ["ku", "kuu"],
      ["mu", "muu"],
      ["nu", "nuu"]
    ]
  },
  {
    title: "Latihan Gabungan Iqro' 3",
    description: "Menggabungkan harakat, sambungan, dan bacaan panjang.",
    rows: [
      ["بَ", "بِ", "بُ", "بَا", "بِيْ", "بُوْ"],
      ["تَ", "تِ", "تُ", "تَا", "تِيْ", "تُوْ"],
      ["جَ", "جِ", "جُ", "جَا", "جِيْ", "جُوْ"],
      ["سَ", "سِ", "سُ", "سَا", "سِيْ", "سُوْ"],
      ["كَ", "كِ", "كُ", "كَا", "كِيْ", "كُوْ"],
      ["مَ", "مِ", "مُ", "مَا", "مِيْ", "مُوْ"]
    ],
    latin: [
      ["ba", "bi", "bu", "baa", "bii", "buu"],
      ["ta", "ti", "tu", "taa", "tii", "tuu"],
      ["ja", "ji", "ju", "jaa", "jii", "juu"],
      ["sa", "si", "su", "saa", "sii", "suu"],
      ["ka", "ki", "ku", "kaa", "kii", "kuu"],
      ["ma", "mi", "mu", "maa", "mii", "muu"]
    ]
  }
];


/* DATA KUIS */

const quizData = [
  [
    {
      question: "Manakah yang berbunyi BI?",
      options: ["بَ", "بِ", "بُ"],
      answer: 1,
      explanation: "Kasrah menghasilkan bunyi i pendek."
    },
    {
      question: "Kasrah terletak di bagian mana?",
      options: ["Di atas huruf", "Di bawah huruf", "Di samping huruf"],
      answer: 1,
      explanation: "Kasrah ditulis di bawah huruf."
    },
    {
      question: "Bagaimana membaca تِ?",
      options: ["Ta", "Ti", "Tu"],
      answer: 1,
      explanation: "Ta dengan kasrah dibaca ti."
    }
  ],
  [
    {
      question: "Manakah yang berbunyi BU?",
      options: ["بَ", "بِ", "بُ"],
      answer: 2,
      explanation: "Dhammah menghasilkan bunyi u."
    },
    {
      question: "Dhammah terletak di bagian mana?",
      options: ["Di atas huruf", "Di bawah huruf", "Di samping huruf"],
      answer: 0,
      explanation: "Dhammah berada di atas huruf."
    },
    {
      question: "Bagaimana posisi bibir ketika mengucapkan dhammah?",
      options: ["Membulat sewajarnya", "Melebar seperti senyum", "Menutup rapat"],
      answer: 0,
      explanation: "Bibir membulat sewajarnya untuk menghasilkan bunyi u."
    }
  ],
  [
    {
      question: "Bagaimana membaca بَ بِ بُ?",
      options: ["Ba-bi-bu", "Bi-ba-bu", "Bu-bi-ba"],
      answer: 0,
      explanation: "Bacalah langsung sesuai urutan harakat."
    },
    {
      question: "Manakah yang berbunyi TU?",
      options: ["تَ", "تِ", "تُ"],
      answer: 2,
      explanation: "Dhammah pada ta menghasilkan bunyi tu."
    },
    {
      question: "Kasrah menghasilkan bunyi ...",
      options: ["A", "I", "U"],
      answer: 1,
      explanation: "Kasrah menghasilkan bunyi i."
    }
  ],
  [
    {
      question: "Fathah bertemu alif menghasilkan bacaan ...",
      options: ["Pendek", "Panjang", "Dengung"],
      answer: 1,
      explanation: "Fathah + alif merupakan bentuk bacaan mad."
    },
    {
      question: "Berapa ketukan dasar mad thabi'i?",
      options: ["1 ketukan", "2 ketukan", "4 ketukan"],
      answer: 1,
      explanation: "Mad thabi'i dibaca dua harakat."
    },
    {
      question: "Manakah contoh kasrah + ya sukun?",
      options: ["بَا", "بِيْ", "بُوْ"],
      answer: 1,
      explanation: "Kasrah + ya sukun menghasilkan bunyi panjang i."
    }
  ],
  [
    {
      question: "Dhammah bertemu wawu sukun menghasilkan ...",
      options: ["Bacaan panjang u", "Bacaan panjang a", "Bacaan pendek i"],
      answer: 0,
      explanation: "Dhammah + wawu sukun merupakan bentuk mad."
    },
    {
      question: "Bacaan mad thabi'i dibaca ...",
      options: ["1 ketukan", "2 ketukan", "5 ketukan"],
      answer: 1,
      explanation: "Panjang dasarnya adalah dua harakat."
    },
    {
      question: "Manakah contoh dhammah + wawu sukun?",
      options: ["بَا", "بِيْ", "بُوْ"],
      answer: 2,
      explanation: "Dhammah + wawu sukun menghasilkan bunyi panjang u."
    }
  ],
  [
    {
      question: "Manakah urutan bunyi yang benar?",
      options: ["Ba-bi-bu", "Bi-bu-ba", "Bu-ba-bi"],
      answer: 0,
      explanation: "Fathah, kasrah, kemudian dhammah."
    },
    {
      question: "Berapa ketukan untuk mad thabi'i?",
      options: ["1", "2", "3"],
      answer: 1,
      explanation: "Mad thabi'i dibaca dua harakat."
    },
    {
      question: "Apa prinsip membaca Iqro'?",
      options: ["Mengeja nama harakat", "Membaca langsung bunyinya", "Menghafal nama huruf saja"],
      answer: 1,
      explanation: "Bacalah langsung sesuai bunyi huruf dan harakat."
    }
  ]
];


/* STATE */

let currentChapter = 0;
let currentMode = "sheet";

let pureMode = false;
let focusMode = false;

let currentLetter = "ب";
let currentHaraka = "َ";

let currentMadType = "fathah";
let tempo = 500;

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

let autoReading = false;
let autoTimer = null;
let rhythmTimer = null;
let toastTimer = null;

let completedChapters = loadCompleted();


/* ELEMENT HELPER */

const $ = id => document.getElementById(id);


/* LOCAL STORAGE */

function loadCompleted() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("ngajiyuk_iqro3_completed") || "[]"
    );

    return Array.isArray(saved)
      ? saved.filter(n => Number.isInteger(n) && n >= 0 && n < 6)
      : [];
  } catch {
    return [];
  }
}

function saveCompleted() {
  localStorage.setItem(
    "ngajiyuk_iqro3_completed",
    JSON.stringify(completedChapters)
  );
}


/* TOAST NOTIFICATION */

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}


/* AUDIO */

function speak(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Browser belum mendukung fitur suara.");
    return;
  }

  stopSpeech();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = "ar-SA";
  utterance.rate = Number($("speedSelect")?.value || 0.8);
  utterance.pitch = 1;

  speechSynthesis.speak(utterance);
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
}


/* PROGRESS */

function updateProgress() {
  const total = 6;
  const completed = completedChapters.length;
  const percent = (completed / total) * 100;

  $("progressText").textContent =
    `${completed} dari ${total} bab selesai`;

  $("progressBar").style.width = `${percent}%`;

  if (completed === 6) {
    $("achievementText").textContent =
      "Masyaallah! Kamu berhasil menyelesaikan seluruh bab Iqro' 3.";
    $("achievementCard").style.background = "#FFF7DD";
  } else {
    $("achievementText").textContent =
      `Selesaikan ${6 - completed} bab lagi untuk mendapatkan penghargaan.`;
    $("achievementCard").style.background = "";
  }
}


/* CHAPTER NAVIGATION */

function renderChapterList() {
  $("chapterList").innerHTML = chapters.map((chapter, index) => {
    const isActive = currentChapter === index;
    const isCompleted = completedChapters.includes(index);

    return `
      <button class="chapter-item
        ${isActive ? "active" : ""}
        ${isCompleted ? "completed" : ""}"
        data-chapter="${index}">

        <span class="chapter-icon">
          ${isCompleted ? "✓" : String(index + 1).padStart(2, "0")}
        </span>

        <span class="chapter-text">
          <strong>Bab ${index + 1}</strong>
          <small>${chapter.title}</small>
        </span>
      </button>
    `;
  }).join("");

  document.querySelectorAll(".chapter-item").forEach(button => {
    button.addEventListener("click", () => {
      openChapter(Number(button.dataset.chapter));
    });
  });

  updateProgress();
}


function openChapter(index) {
  stopSpeech();
  stopAutoReading();
  stopRhythm();

  currentChapter = Math.max(0, Math.min(5, index));

  const chapter = chapters[currentChapter];

  $("chapterBadge").textContent =
    `BAB ${String(currentChapter + 1).padStart(2, "0")}`;

  $("chapterTitle").textContent = chapter.title;
  $("chapterDescription").textContent = chapter.description;

  $("paperChapter").textContent =
    `HALAMAN ${String(currentChapter + 1).padStart(2, "0")}`;

  $("chapterIndicator").textContent =
    `${String(currentChapter + 1).padStart(2, "0")} / 06`;

  $("previousChapter").disabled = currentChapter === 0;
  $("nextChapter").disabled = currentChapter === 5;

  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  renderChapterList();
  renderReadingSheet();
  renderQuiz();

  setMode(currentMode);
}


function previousChapter() {
  if (currentChapter > 0) {
    openChapter(currentChapter - 1);
  }
}


function nextChapter() {
  if (currentChapter < 5) {
    openChapter(currentChapter + 1);
  }
}


function markComplete() {
  if (!completedChapters.includes(currentChapter)) {
    completedChapters.push(currentChapter);
    saveCompleted();
    renderChapterList();

    showToast("Alhamdulillah! Bab berhasil diselesaikan.");
  } else {
    showToast("Bab ini sudah ditandai selesai.");
  }

  if (currentChapter === 5 && completedChapters.length === 6) {
    showToast("🏆 Masyaallah! Semua bab selesai!");
    return;
  }

  if (currentChapter < 5) {
    openChapter(currentChapter + 1);
  }
}


/* MODE NAVIGATION */

function setMode(mode) {
  currentMode = mode;

  document.querySelectorAll(".mode-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.mode === mode
    );
  });

  document.querySelectorAll(".mode-panel").forEach(panel => {
    panel.classList.add("hidden");
  });

  $("panel-" + mode).classList.remove("hidden");
}


/* PURE READING MODE */

function togglePureMode() {
  pureMode = !pureMode;

  document.body.classList.toggle("pure-mode", pureMode);

  $("pureLabel").textContent = pureMode
    ? "Mode Baca Aktif"
    : "Mode Baca Murni";

  showToast(
    pureMode
      ? "Petunjuk Latin disembunyikan."
      : "Petunjuk Latin ditampilkan kembali."
  );
}


/* READING SHEET */

function renderReadingSheet() {
  const chapter = chapters[currentChapter];

  $("readingSheet").innerHTML = chapter.rows.map((row, rowIndex) => {
    const latinRow = chapter.latin[rowIndex] || [];

    return `
      <div class="reading-row" id="reading-row-${rowIndex}">
        <span class="row-number">${rowIndex + 1}</span>

        ${row.map((word, wordIndex) => `
          <div class="reading-unit">
            <span
              class="reading-word"
              data-row="${rowIndex}"
              data-word="${wordIndex}"
              data-reading="${word}"
              data-latin="${latinRow[wordIndex] || ""}">
              ${word}
            </span>

            <small class="latin">${latinRow[wordIndex] || ""}</small>
          </div>
        `).join("")}

        <button class="row-play" data-play-row="${rowIndex}">
          ▶ Baris
        </button>
      </div>
    `;
  }).join("");

  document.querySelectorAll(".reading-word").forEach(word => {
    word.addEventListener("click", () => {
      selectReading(word);
    });
  });

  document.querySelectorAll("[data-play-row]").forEach(button => {
    button.addEventListener("click", () => {
      playRow(Number(button.dataset.playRow));
    });
  });

  $("inspectorArabic").textContent = "اِ";
  $("inspectorTitle").textContent = "Pilih bacaan untuk dianalisis";
  $("inspectorDescription").textContent =
    "Penjelasan harakat dan panjang pendek akan muncul di sini.";
}


function selectReading(element) {
  const allWords = document.querySelectorAll(".reading-word");

  allWords.forEach(word => {
    word.classList.remove("selected", "focus-active");
    word.classList.toggle("focus-dim", focusMode);
  });

  element.classList.remove("focus-dim");
  element.classList.add("selected");

  if (focusMode) {
    element.classList.add("focus-active");
  }

  const word = element.dataset.reading;

  $("inspectorArabic").textContent = word;
  $("inspectorTitle").textContent = "Bacaan terpilih";
  $("inspectorDescription").textContent = explainReading(word);

  speak(word);
}


function explainReading(word) {
  if (word.includes("َا")) {
    return "Fathah bertemu alif. Bacaan ini dipanjangkan dua harakat.";
  }

  if (word.includes("ِي")) {
    return "Kasrah bertemu ya sukun. Baca bunyi i panjang dua harakat.";
  }

  if (word.includes("ُو")) {
    return "Dhammah bertemu wawu sukun. Baca bunyi u panjang dua harakat.";
  }

  if (word.includes("ِ")) {
    return "Terdapat kasrah. Baca bunyi i dengan jelas dan pendek.";
  }

  if (word.includes("ُ")) {
    return "Terdapat dhammah. Baca bunyi u dengan bibir membulat sewajarnya.";
  }

  if (word.includes("َ")) {
    return "Terdapat fathah. Baca bunyi a secara pendek.";
  }

  return "Baca langsung sesuai bunyi huruf dan harakat.";
}


function playRow(rowIndex) {
  const row = chapters[currentChapter].rows[rowIndex];

  speak(row.join(" "));
}


function playAll() {
  const rows = chapters[currentChapter].rows;

  const all = rows
    .map(row => row.join(" "))
    .join(" ");

  speak(all);
}


/* SPOTLIGHT */

function toggleFocus() {
  focusMode = !focusMode;

  $("focusButton").textContent = focusMode
    ? "◎ Matikan Spotlight"
    : "◎ Spotlight";

  document.querySelectorAll(".reading-word").forEach(word => {
    const selected = word.classList.contains("selected");

    word.classList.toggle(
      "focus-dim",
      focusMode && !selected
    );

    word.classList.toggle(
      "focus-active",
      focusMode && selected
    );
  });
}


/* AUTO READING */

function stopAutoReading() {
  autoReading = false;

  clearTimeout(autoTimer);

  $("autoButton").textContent = "↻ Auto Reading";
}


function startAutoReading() {
  const words = [...document.querySelectorAll(".reading-word")];

  if (!words.length) return;

  autoReading = true;
  $("autoButton").textContent = "Ⅱ Hentikan Auto";

  let index = 0;

  function readNext() {
    if (!autoReading || index >= words.length) {
      stopAutoReading();

      if (index >= words.length) {
        showToast("Auto Reading selesai.");
      }

      return;
    }

    const element = words[index];

    document.querySelectorAll(".reading-word").forEach(word => {
      word.classList.remove("selected", "focus-active");
      word.classList.toggle("focus-dim", focusMode);
    });

    element.classList.remove("focus-dim");
    element.classList.add("selected");

    if (focusMode) {
      element.classList.add("focus-active");
    }

    $("inspectorArabic").textContent = element.dataset.reading;
    $("inspectorTitle").textContent = "Auto Reading";
    $("inspectorDescription").textContent =
      explainReading(element.dataset.reading);

    speak(element.dataset.reading);

    index++;

    const delay = 1500 / Number($("speedSelect").value);

    autoTimer = setTimeout(readNext, delay);
  }

  readNext();
}


/* HARAKA LAB */

function updateHarakaLab() {
  const full = currentLetter + currentHaraka;

  const settings = {
    "َ": {
      sound: "A",
      title: "Fathah",
      explanation: "Bunyi a pendek. Mulut terbuka secara wajar.",
      articulation: "Fathah menghasilkan bunyi a. Jangan mengubahnya menjadi bunyi i atau u."
    },

    "ِ": {
      sound: "I",
      title: "Kasrah",
      explanation: "Bunyi i pendek dan jelas.",
      articulation: "Kasrah menghasilkan bunyi i. Posisi mulut sedikit menyempit dan bibir tidak membulat."
    },

    "ُ": {
      sound: "U",
      title: "Dhammah",
      explanation: "Bunyi u pendek dengan bibir membulat.",
      articulation: "Dhammah menghasilkan bunyi u. Bulatkan bibir secara wajar, jangan berlebihan."
    }
  };

  const data = settings[currentHaraka];

  $("labArabic").textContent = full;
  $("labSound").textContent =
    currentLetter + data.sound.toLowerCase();

  $("labExplanation").textContent =
    `${data.title}: ${data.explanation}`;

  $("articulationText").textContent =
    data.articulation;

  document.querySelectorAll(".haraka-option").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.haraka === currentHaraka
    );

    button.querySelector(".arabic").textContent =
      currentLetter + button.dataset.haraka;
  });

  document.querySelectorAll(".letter-choice").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.letter === currentLetter
    );
  });
}


function chooseHaraka(haraka) {
  currentHaraka = haraka;
  updateHarakaLab();
  speak(currentLetter + haraka);
}


function chooseLetter(letter) {
  currentLetter = letter;
  updateHarakaLab();
}


/* MAD STUDIO */

const madTypes = {
  fathah: {
    short: "بَ",
    long: "بَا",
    name: "Fathah + Alif"
  },

  kasrah: {
    short: "بِ",
    long: "بِيْ",
    name: "Kasrah + Ya Sukun"
  },

  dhammah: {
    short: "بُ",
    long: "بُوْ",
    name: "Dhammah + Wawu Sukun"
  }
};


function chooseMadType(type) {
  currentMadType = type;

  const data = madTypes[type];

  $("shortArabic").textContent = data.short;
  $("longArabic").textContent = data.long;

  document.querySelectorAll(".mad-type").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.type === type
    );
  });

  stopRhythm();
}


function playRhythm(type) {
  stopRhythm();

  const isLong = type === "long";
  const beatCount = isLong ? 2 : 1;
  const container = $(isLong ? "longBeat" : "shortBeat");
  const dots = [...container.querySelectorAll(".beat-dot")];

  const text = isLong
    ? madTypes[currentMadType].long
    : madTypes[currentMadType].short;

  speak(text);

  let beatIndex = 0;

  function pulse() {
    dots.forEach(dot => dot.classList.remove("on"));

    if (beatIndex >= beatCount) {
      stopRhythm();
      return;
    }

    dots[beatIndex].classList.add("on");

    beatIndex++;

    rhythmTimer = setTimeout(pulse, tempo);
  }

  pulse();
}


function stopRhythm() {
  clearTimeout(rhythmTimer);

  document.querySelectorAll(".beat-dot").forEach(dot => {
    dot.classList.remove("on");
  });
}


/* QUIZ */

function renderQuiz() {
  const questions = quizData[currentChapter];

  const question = questions[quizIndex];

  $("quizScore").textContent = quizScore;

  $("quizCounter").textContent =
    `SOAL ${quizIndex + 1} / ${questions.length}`;

  $("quizProgress").style.width =
    `${(quizIndex / questions.length) * 100}%`;

  $("nextQuizButton").disabled = true;

  $("nextQuizButton").textContent =
    quizIndex === questions.length - 1
      ? "Lihat Hasil"
      : "Berikutnya →";

  quizAnswered = false;

  $("quizContent").innerHTML = `
    <div class="question-label">PERTANYAAN ${quizIndex + 1}</div>

    <div class="question-text">${question.question}</div>

    <div class="answer-list">
      ${question.options.map((option, index) => `
        <button class="answer-option ${/[ء-ي]/.test(option) ? "question-arabic" : ""}"
          data-answer="${index}">
          <b>${String.fromCharCode(65 + index)}.</b>
          ${option}
        </button>
      `).join("")}
    </div>

    <div id="quizFeedback"></div>
  `;

  document.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => {
      answerQuiz(Number(button.dataset.answer));
    });
  });
}


function answerQuiz(selected) {
  if (quizAnswered) return;

  quizAnswered = true;

  const question = quizData[currentChapter][quizIndex];

  const buttons = document.querySelectorAll("[data-answer]");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selected && selected !== question.answer) {
      button.classList.add("wrong");
    }
  });

  const feedback = $("quizFeedback");

  if (selected === question.answer) {
    quizScore += 10;

    feedback.className = "quiz-feedback";
    feedback.textContent = "✓ Benar! " + question.explanation;
  } else {
    feedback.className = "quiz-feedback";
    feedback.style.background = "#FFF0F0";
    feedback.style.color = "#A53F3F";
    feedback.textContent = "Belum tepat. " + question.explanation;
  }

  $("quizScore").textContent = quizScore;
  $("nextQuizButton").disabled = false;
}


function nextQuiz() {
  const questions = quizData[currentChapter];

  if (quizIndex < questions.length - 1) {
    quizIndex++;
    renderQuiz();
  } else {
    showQuizResult();
  }
}


function showQuizResult() {
  const questions = quizData[currentChapter];

  $("quizProgress").style.width = "100%";
  $("quizCounter").textContent = "SELESAI";

  $("quizContent").innerHTML = `
    <div class="result-screen">
      <div class="result-trophy">🏆</div>
      <h3>Latihan Selesai!</h3>
      <div class="result-score">${quizScore}</div>
      <p>
        Kamu memperoleh ${quizScore} dari ${questions.length * 10} poin.
        Terus berlatih agar semakin lancar membaca.
      </p>

      <button id="restartQuiz" class="primary-button" style="margin-top:18px">
        ↻ Ulangi Latihan
      </button>
    </div>
  `;

  $("nextQuizButton").disabled = true;

  $("restartQuiz").addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
  });
}


/* EVENT LISTENERS */

document.querySelectorAll(".mode-button").forEach(button => {
  button.addEventListener("click", () => {
    setMode(button.dataset.mode);
  });
});


$("pureToggle").addEventListener("click", togglePureMode);

$("playAllButton").addEventListener("click", playAll);

$("stopButton").addEventListener("click", () => {
  stopSpeech();
  stopAutoReading();
  showToast("Pemutaran dihentikan.");
});

$("focusButton").addEventListener("click", toggleFocus);

$("autoButton").addEventListener("click", () => {
  if (autoReading) {
    stopAutoReading();
    stopSpeech();
  } else {
    startAutoReading();
  }
});

$("labSpeakButton").addEventListener("click", () => {
  speak(currentLetter + currentHaraka);
});

document.querySelectorAll(".letter-choice").forEach(button => {
  button.addEventListener("click", () => {
    chooseLetter(button.dataset.letter);
  });
});

document.querySelectorAll(".haraka-option").forEach(button => {
  button.addEventListener("click", () => {
    chooseHaraka(button.dataset.haraka);
  });
});

document.querySelectorAll(".mad-type").forEach(button => {
  button.addEventListener("click", () => {
    chooseMadType(button.dataset.type);
  });
});

$("playShort").addEventListener("click", () => {
  playRhythm("short");
});

$("playLong").addEventListener("click", () => {
  playRhythm("long");
});

$("tempoRange").addEventListener("input", event => {
  tempo = Number(event.target.value);
  $("tempoLabel").textContent = `${tempo} ms`;
});

$("nextQuizButton").addEventListener("click", nextQuiz);

$("previousChapter").addEventListener("click", previousChapter);

$("nextChapter").addEventListener("click", nextChapter);

$("completeChapter").addEventListener("click", markComplete);


/* INITIALIZATION */

function initializeApp() {
  renderChapterList();
  updateHarakaLab();
  chooseMadType("fathah");
  openChapter(0);
  setMode("sheet");
}

initializeApp();
