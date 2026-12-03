
"use strict";

/* =========================================
   NGAJIYUK - IQRO' JILID 4
   ========================================= */

// ---------- DATA MATERI ----------

const lessons = [
  {
    id: 1,
    title: "Mengenal Bacaan Tanwin",
    subtitle: "Fathatain, kasratain, dan dhammatain",
    description: "Mengenali bunyi an, in, dan un pada akhir huruf.",
    rule: "Tanwin adalah tanda baca berupa dua harakat. Fathatain berbunyi an (ـً), kasratain berbunyi in (ـٍ), dan dhammatain berbunyi un (ـٌ).",
    examples: [
      ["بًا", "Ba dengan fathatain"],
      ["بٍ", "Ba dengan kasratain"],
      ["بٌ", "Ba dengan dhammatain"],
      ["تًا", "Ta dengan fathatain"],
      ["مٍ", "Mim dengan kasratain"],
      ["نٌ", "Nun dengan dhammatain"]
    ],
    tip: "Perhatikan dua tanda harakat di atas atau di bawah huruf. Jangan membaca tanwin sebagai satu harakat biasa."
  },
  {
    id: 2,
    title: "Latihan Bacaan Sukun",
    subtitle: "Mengenali huruf mati",
    description: "Membaca huruf yang memiliki tanda sukun dengan tepat.",
    rule: "Sukun (ْ) menunjukkan bahwa huruf tidak memiliki bunyi vokal sendiri. Bunyi huruf sukun dibaca menyatu dengan huruf sebelumnya.",
    examples: [
      ["أَبْ", "Alif, ba sukun"],
      ["أَتْ", "Alif, ta sukun"],
      ["يَكْ", "Ya, kaf sukun"],
      ["مِنْ", "Mim, nun sukun"],
      ["عَنْ", "Ain, nun sukun"],
      ["هَلْ", "Ha, lam sukun"]
    ],
    tip: "Jangan menambahkan bunyi 'a', 'i', atau 'u' setelah huruf yang bersukun."
  },
  {
    id: 3,
    title: "Mengenal Bacaan Tasydid",
    subtitle: "Huruf yang dibaca rangkap",
    description: "Melatih ketelitian membaca huruf dengan tanda tasydid.",
    rule: "Tasydid (ّ) menunjukkan huruf dibaca rangkap atau ditekan. Secara sederhana, huruf pertama sukun dan huruf kedua berharakat.",
    examples: [
      ["رَبِّ", "Ba bertasydid kasrah"],
      ["إِنَّ", "Nun bertasydid fathah"],
      ["ثُمَّ", "Mim bertasydid fathah"],
      ["مُدَّ", "Dal bertasydid fathah"],
      ["حَقٌّ", "Qaf bertasydid"],
      ["أُمِّي", "Mim bertasydid kasrah"]
    ],
    tip: "Jangan menghilangkan tekanan pada huruf bertasydid. Dengarkan contoh bacaan guru dan tirukan dengan cermat."
  },
  {
    id: 4,
    title: "Latihan Bacaan Mad",
    subtitle: "Membaca bunyi panjang",
    description: "Mengenali huruf mad dan membedakan bunyi pendek dengan panjang.",
    rule: "Mad asli atau mad thabi'i secara umum dibaca dua harakat. Alif setelah fathah, ya sukun setelah kasrah, dan wau sukun setelah dhammah merupakan bentuk huruf mad.",
    examples: [
      ["بَا", "Ba panjang dengan alif"],
      ["بِي", "Bi panjang dengan ya"],
      ["بُو", "Bu panjang dengan wau"],
      ["نُورٌ", "Contoh bunyi panjang wau"],
      ["قِيلَ", "Contoh bunyi panjang ya"],
      ["قَالَ", "Contoh bunyi panjang alif"]
    ],
    tip: "Panjangkan bacaan secara teratur. Jangan terlalu pendek atau berlebihan."
  },
  {
    id: 5,
    title: "Membaca Rangkaian Kata",
    subtitle: "Menggabungkan beberapa kaidah",
    description: "Membaca rangkaian huruf dan harakat dengan lebih lancar.",
    rule: "Ketika beberapa tanda baca muncul dalam satu rangkaian, perhatikan setiap harakat, sukun, tasydid, dan mad. Bacalah secara berurutan.",
    examples: [
      ["بِسْمِ", "Contoh rangkaian bacaan"],
      ["مِنْهُمْ", "Contoh nun sukun"],
      ["رَبِّنَا", "Contoh tasydid dan mad"],
      ["عَلِيمٌ", "Contoh mad dan tanwin"],
      ["سَمِيعٌ", "Contoh mad dan tanwin"],
      ["كَتَبُوا", "Contoh rangkaian huruf"]
    ],
    tip: "Baca dari awal sampai akhir tanpa terburu-buru. Pastikan setiap huruf tetap terdengar jelas."
  },
  {
    id: 6,
    title: "Evaluasi dan Penguatan",
    subtitle: "Uji kemampuan membaca",
    description: "Mengulang materi dan mengukur pemahaman sebelum melanjutkan.",
    rule: "Gabungkan kemampuan mengenali harakat, tanwin, sukun, tasydid, dan mad. Utamakan ketepatan makhraj serta kelancaran.",
    examples: [
      ["بِسْمِ اللَّهِ", "Latihan rangkaian bacaan"],
      ["إِنَّ اللَّهَ", "Latihan tasydid"],
      ["مِنْ عِلْمٍ", "Latihan sukun dan tanwin"],
      ["قَالُوا", "Latihan mad"],
      ["رَبِّ الْعَالَمِينَ", "Latihan rangkaian"],
      ["سَمِيعٌ عَلِيمٌ", "Latihan tanwin"]
    ],
    tip: "Jika masih ada bacaan yang terasa sulit, ulangi materi sebelumnya dan minta guru menyimak bacaanmu."
  }
];

// ---------- DATA LATIHAN MEMBACA ----------

const readingData = [
  { text: "بًا", category: "tanwin", note: "Fathatain" },
  { text: "بٍ", category: "tanwin", note: "Kasratain" },
  { text: "بٌ", category: "tanwin", note: "Dhammatain" },
  { text: "عَلِيمٌ", category: "tanwin", note: "Mad dan dhammatain" },
  { text: "كِتَابًا", category: "tanwin", note: "Fathatain di akhir" },
  { text: "أَبْ", category: "sukun", note: "Ba sukun" },
  { text: "مِنْ", category: "sukun", note: "Nun sukun" },
  { text: "هَلْ", category: "sukun", note: "Lam sukun" },
  { text: "عَنْهُ", category: "sukun", note: "Nun sukun" },
  { text: "إِنَّ", category: "tasydid", note: "Nun bertasydid" },
  { text: "رَبِّ", category: "tasydid", note: "Ba bertasydid" },
  { text: "ثُمَّ", category: "tasydid", note: "Mim bertasydid" },
  { text: "قَالَ", category: "mad", note: "Mad dengan alif" },
  { text: "قِيلَ", category: "mad", note: "Mad dengan ya" },
  { text: "يَقُولُ", category: "mad", note: "Mad dengan wau" },
  { text: "رَبِّنَا", category: "campuran", note: "Tasydid dan mad" },
  { text: "سَمِيعٌ", category: "campuran", note: "Mad dan tanwin" },
  { text: "مِنْهُمْ", category: "campuran", note: "Sukun dan rangkaian huruf" }
];

// ---------- DATA LATIHAN SAMBUNG ----------

const connectionQuestions = [
  {
    letters: ["بَ", "يْ", "تٌ"],
    options: ["بَيْتٌ", "بَتْيٌ", "يَبْتٌ", "تَيْبٌ"],
    answer: 0,
    hint: "Susun huruf ba, ya, dan ta sesuai urutan."
  },
  {
    letters: ["كِ", "تَا", "بٌ"],
    options: ["كَتِبٌ", "كِتَابٌ", "بِكَاتٌ", "تَكِبٌ"],
    answer: 1,
    hint: "Perhatikan urutan kaf, ta, alif, dan ba."
  },
  {
    letters: ["نُ", "وْ", "رٌ"],
    options: ["رُونٌ", "نَوْرٌ", "نُورٌ", "وَنُرٌ"],
    answer: 2,
    hint: "Wau sukun mengikuti dhammah pada nun."
  },
  {
    letters: ["قَ", "لَ", "مٌ"],
    options: ["قَلَمٌ", "لَقَمٌ", "مَقَلٌ", "قَمَلٌ"],
    answer: 0,
    hint: "Mulai dari huruf qaf, kemudian lam, lalu mim."
  },
  {
    letters: ["مِ", "فْ", "تَا", "حٌ"],
    options: ["مَفْتِحٌ", "مِفْتَاحٌ", "تَمِفْحٌ", "مُفْتَحٌ"],
    answer: 1,
    hint: "Ingat susunan mim, fa, ta, alif, dan ha."
  }
];

// ---------- DATA KUIS ----------

const quizQuestions = [
  {
    question: "Tanda fathatain memiliki bunyi...",
    arabic: "بً",
    options: ["Bi", "Ba", "Ban / an", "Bu"],
    answer: 2,
    explanation: "Fathatain (ـً) secara umum menghasilkan bunyi tanwin 'an'."
  },
  {
    question: "Tanda sukun menunjukkan bahwa huruf...",
    arabic: "بْ",
    options: ["Dibaca panjang", "Tidak memiliki vokal sendiri", "Dibaca rangkap", "Dibaca dua harakat"],
    answer: 1,
    explanation: "Sukun menandakan huruf mati atau tidak memiliki harakat vokal sendiri."
  },
  {
    question: "Apa fungsi tanda tasydid?",
    arabic: "رَبِّ",
    options: ["Memanjangkan huruf", "Menghilangkan huruf", "Menunjukkan huruf rangkap", "Menunjukkan tanwin"],
    answer: 2,
    explanation: "Tasydid menunjukkan bahwa huruf dibaca rangkap atau ditekan."
  },
  {
    question: "Mad thabi'i umumnya dibaca sepanjang...",
    arabic: "قَالَ",
    options: ["Satu harakat", "Dua harakat", "Empat harakat", "Enam harakat"],
    answer: 1,
    explanation: "Mad thabi'i dibaca dua harakat."
  },
  {
    question: "Manakah contoh bacaan dengan nun bertasydid?",
    arabic: "Pilih contoh yang tepat.",
    options: ["مِنْ", "إِنَّ", "بَا", "كِتَابٌ"],
    answer: 1,
    explanation: "Pada إِنَّ terdapat huruf nun yang memiliki tanda tasydid."
  },
  {
    question: "Huruf mad berupa ya sukun biasanya didahului oleh harakat...",
    arabic: "بِي",
    options: ["Fathah", "Kasrah", "Dhammah", "Sukun"],
    answer: 1,
    explanation: "Ya sukun menjadi huruf mad apabila didahului kasrah."
  },
  {
    question: "Tanda dhammatain menghasilkan bunyi...",
    arabic: "بٌ",
    options: ["Ban", "Bin", "Bun", "Ba"],
    answer: 2,
    explanation: "Dhammatain (ـٌ) menghasilkan bunyi tanwin 'un'."
  },
  {
    question: "Apa yang perlu diperhatikan saat membaca rangkaian huruf?",
    arabic: "رَبِّنَا",
    options: [
      "Hanya membaca huruf pertama",
      "Mengabaikan tanda baca",
      "Membaca cepat tanpa memperhatikan harakat",
      "Memperhatikan huruf dan tanda bacanya"
    ],
    answer: 3,
    explanation: "Ketepatan membaca bergantung pada pengenalan huruf dan tanda baca."
  }
];

// ---------- STATE DAN PENYIMPANAN ----------

const STORAGE_KEY = "ngajiyuk_iqro4_v1";

const defaultState = {
  points: 0,
  completedLessons: [],
  quizBest: 0,
  quizAttempts: 0,
  connectSolved: [],
  settings: {
    dark: false,
    helper: true,
    sound: true
  }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return structuredClone(defaultState);

    return {
      ...structuredClone(defaultState),
      ...saved,
      settings: {
        ...defaultState.settings,
        ...(saved.settings || {})
      }
    };
  } catch (error) {
    return structuredClone(defaultState);
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Progres tidak dapat disimpan.", error);
  }
}

// ---------- ELEMEN DOM ----------

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const toastElement = $("#toast");
let toastTimeout;

function toast(message) {
  toastElement.textContent = message;
  toastElement.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastElement.classList.remove("show");
  }, 2400);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// ---------- POIN ----------

function addPoints(amount, message) {
  state.points += amount;
  saveState();
  updateDashboard();

  if (message) toast(message);
}

// ---------- NAVIGASI ----------

function showSection(sectionName) {
  $$(".page-section").forEach(section => {
    section.classList.toggle("active", section.id === `section-${sectionName}`);
  });

  $$(".nav-item[data-section]").forEach(button => {
    button.classList.toggle("active", button.dataset.section === sectionName);
  });

  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (sectionName === "pencapaian") renderAchievements();
  if (sectionName === "materi") renderLessonList();
  if (sectionName === "latihan") renderReadingList();
}

$$(".nav-item[data-section]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

$$("[data-goto]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.goto);
  });
});

$("#mobileMenu").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

$("#startLearning").addEventListener("click", () => {
  showSection("materi");
  openLesson(1);
});

// ---------- DASHBOARD ----------

function updateDashboard() {
  const completed = state.completedLessons.length;
  const percent = Math.round((completed / lessons.length) * 100);

  $("#points").textContent = state.points;
  $("#statLessons").textContent = `${completed} / ${lessons.length}`;
  $("#statPoints").textContent = state.points;
  $("#statQuiz").textContent = state.quizAttempts;
  $("#dailyPercent").textContent = `${percent}%`;
  $("#dailyRing").style.background =
    `conic-gradient(var(--gold) ${percent * 3.6}deg, #e1e7df 0deg)`;

  $("#achievementPoints").textContent = state.points;
  $("#achievementPercent").textContent = `${percent}%`;
  $("#achievementBar").style.width = `${percent}%`;
  $("#achievementText").textContent =
    completed === lessons.length
      ? "Hebat! Semua materi telah kamu selesaikan."
      : `Kamu sudah menyelesaikan ${completed} dari ${lessons.length} materi.`;

  renderHomeLessons();
}

// ---------- KARTU MATERI ----------

function renderHomeLessons() {
  $("#homeLessonGrid").innerHTML = lessons.map(lesson => {
    const done = state.completedLessons.includes(lesson.id);

    return `
      <article class="lesson-card" data-open-lesson="${lesson.id}">
        <div class="lesson-card-top">
          <div class="lesson-number">${String(lesson.id).padStart(2, "0")}</div>
          <span class="lesson-status">${done ? "✓ SELESAI" : "BELUM DIPERLAJARI"}</span>
        </div>
        <h3>${escapeHTML(lesson.title)}</h3>
        <p>${escapeHTML(lesson.subtitle)}</p>
        <div class="mini-progress">
          <span style="width:${done ? 100 : 0}%"></span>
        </div>
      </article>
    `;
  }).join("");

  $$("[data-open-lesson]").forEach(card => {
    card.addEventListener("click", () => {
      showSection("materi");
      openLesson(Number(card.dataset.openLesson));
    });
  });
}

// ---------- HALAMAN MATERI ----------

function renderLessonList() {
  $("#lessonList").innerHTML = lessons.map(lesson => {
    const done = state.completedLessons.includes(lesson.id);

    return `
      <button class="lesson-select" data-lesson-id="${lesson.id}">
        <span class="lesson-number">${lesson.id}</span>
        <span>
          <strong>${escapeHTML(lesson.title)}</strong>
          <small>${done ? "✓ Sudah diselesaikan" : escapeHTML(lesson.subtitle)}</small>
        </span>
      </button>
    `;
  }).join("");

  $$("[data-lesson-id]").forEach(button => {
    button.addEventListener("click", () => {
      openLesson(Number(button.dataset.lessonId));
    });
  });
}

function openLesson(id) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return;

  $$(".lesson-select").forEach(button => {
    button.classList.toggle(
      "active",
      Number(button.dataset.lessonId) === id
    );
  });

  const done = state.completedLessons.includes(id);

  $("#lessonDetail").innerHTML = `
    <span class="eyebrow">MATERI ${String(id).padStart(2, "0")} • IQRO' 4</span>
    <h2 class="detail-title">${escapeHTML(lesson.title)}</h2>
    <p class="detail-description">${escapeHTML(lesson.description)}</p>

    <div class="rule-box">
      <strong>Inti pembelajaran</strong><br>
      ${escapeHTML(lesson.rule)}
    </div>

    <h3 class="subheading">Contoh bacaan</h3>
    <div class="arabic-examples">
      ${lesson.examples.map(([arabic, label]) => `
        <div class="arabic-example">
          <div class="arabic">${arabic}</div>
          <small>${escapeHTML(label)}</small>
          <button class="play-button" data-speak="${escapeHTML(arabic)}" aria-label="Dengarkan bacaan">▶</button>
        </div>
      `).join("")}
    </div>

    <div class="rule-box">
      <strong>Tips belajar</strong><br>
      ${escapeHTML(lesson.tip)}
    </div>

    <div class="detail-actions">
      <button class="primary-btn" id="completeLesson" ${done ? "disabled" : ""}>
        ${done ? "✓ Materi sudah selesai" : "Tandai selesai +10 poin"}
      </button>
      <button class="secondary-btn" id="practiceThisLesson">Latihan membaca →</button>
    </div>
  `;

  $$("[data-speak]").forEach(button => {
    button.addEventListener("click", () => speakArabic(button.dataset.speak));
  });

  $("#completeLesson").addEventListener("click", () => {
    if (state.completedLessons.includes(id)) return;

    state.completedLessons.push(id);
    addPoints(10, "Alhamdulillah! Kamu mendapat 10 poin.");
    renderLessonList();
    openLesson(id);
  });

  $("#practiceThisLesson").addEventListener("click", () => {
    showSection("latihan");
    $("#readingCategory").value = "all";
    renderReadingList();
  });

  applyHelperSetting();
}

$("#lessonList").addEventListener("click", event => {
  const button = event.target.closest("[data-lesson-id]");
  if (button) openLesson(Number(button.dataset.lessonId));
});

// ---------- AUDIO ARAB ----------

let speechUtterance = null;

function speakArabic(text) {
  if (!state.settings.sound) {
    toast("Suara sedang dimatikan di pengaturan.");
    return;
  }

  if (!("speechSynthesis" in window)) {
    $("#voiceStatus").textContent = "Browser ini belum mendukung fitur suara.";
    toast("Fitur audio tidak didukung browser.");
    return;
  }

  window.speechSynthesis.cancel();

  speechUtterance = new SpeechSynthesisUtterance(text);
  speechUtterance.lang = "ar-SA";
  speechUtterance.rate = 0.75;
  speechUtterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const arabicVoice = voices.find(voice =>
    voice.lang.toLowerCase().startsWith("ar")
  );

  if (arabicVoice) speechUtterance.voice = arabicVoice;

  speechUtterance.onstart = () => {
    $("#voiceStatus").textContent = "Audio sedang diputar...";
  };

  speechUtterance.onend = () => {
    $("#voiceStatus").textContent = "Audio selesai.";
  };

  speechUtterance.onerror = () => {
    $("#voiceStatus").textContent =
      "Suara Arab tidak tersedia pada perangkat ini.";
  };

  window.speechSynthesis.speak(speechUtterance);
}

$("#stopVoice").addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  $("#voiceStatus").textContent = "Audio dihentikan.";
});

// ---------- LATIHAN SAMBUNG HURUF ----------

let connectIndex = 0;
let connectAnswered = false;

function renderConnectionQuestion() {
  const question = connectionQuestions[connectIndex];
  connectAnswered = false;

  $("#connectCounter").textContent =
    `Soal ${connectIndex + 1} dari ${connectionQuestions.length}`;

  $("#letterPieces").innerHTML = question.letters.map(letter =>
    `<span class="letter-piece">${letter}</span>`
  ).join("");

  $("#connectOptions").innerHTML = question.options.map((option, index) => `
    <button class="connect-option" data-connect-option="${index}">
      ${option}
    </button>
  `).join("");

  $("#connectFeedback").textContent = "";
  $("#connectFeedback").className = "answer-feedback";
  $("#connectNext").disabled = true;

  $$("[data-connect-option]").forEach(button => {
    button.addEventListener("click", () => {
      chooseConnection(Number(button.dataset.connectOption));
    });
  });
}

function chooseConnection(selectedIndex) {
  if (connectAnswered) return;

  connectAnswered = true;

  const question = connectionQuestions[connectIndex];
  const correct = selectedIndex === question.answer;

  $$("[data-connect-option]").forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("wrong");
    }
  });

  const feedback = $("#connectFeedback");

  if (correct) {
    feedback.textContent = "✓ Benar! Susunan hurufmu tepat. +5 poin";
    feedback.classList.add("good");

    if (!state.connectSolved.includes(connectIndex)) {
      state.connectSolved.push(connectIndex);
      addPoints(5);
    }
  } else {
    feedback.textContent =
      `Belum tepat. Jawaban yang benar: ${question.options[question.answer]}.`;
    feedback.classList.add("bad");
  }

  $("#connectNext").disabled = false;
}

$("#connectHint").addEventListener("click", () => {
  toast(connectionQuestions[connectIndex].hint);
});

$("#connectNext").addEventListener("click", () => {
  if (!connectAnswered) return;

  connectIndex++;

  if (connectIndex >= connectionQuestions.length) {
    connectIndex = 0;
    toast("Latihan sambung huruf selesai. Coba ulangi untuk berlatih lagi!");
  }

  renderConnectionQuestion();
});

// ---------- LATIHAN MEMBACA ----------

function renderReadingList() {
  const category = $("#readingCategory").value;

  const filtered = category === "all"
    ? readingData
    : readingData.filter(item => item.category === category);

  $("#readingTitle").textContent = category === "all"
    ? "Semua latihan membaca"
    : `Latihan ${category}`;

  $("#readingCount").textContent = `${filtered.length} bacaan`;

  $("#readingList").innerHTML = filtered.map((item, index) => `
    <div class="reading-row">
      <div class="reading-row-left">
        <span class="reading-index">${index + 1}</span>
        <div>
          <div class="reading-arabic">${item.text}</div>
          <div class="reading-note">${escapeHTML(item.note)}</div>
        </div>
      </div>
      <button class="play-button" data-reading-speak="${escapeHTML(item.text)}" aria-label="Dengarkan bacaan">▶</button>
    </div>
  `).join("");

  $$("[data-reading-speak]").forEach(button => {
    button.addEventListener("click", () => {
      speakArabic(button.dataset.readingSpeak);
    });
  });
}

$("#readingCategory").addEventListener("change", renderReadingList);

// ---------- TIMER LATIHAN ----------

let timerSeconds = 0;
let timerInterval = null;

function updateTimerDisplay() {
  const minutes = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const seconds = String(timerSeconds % 60).padStart(2, "0");

  $("#timerDisplay").textContent = `${minutes}:${seconds}`;
}

$("#timerStart").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    $("#timerStart").textContent = "Lanjutkan";
    return;
  }

  $("#timerStart").textContent = "Jeda";

  timerInterval = setInterval(() => {
    timerSeconds++;
    updateTimerDisplay();

    if (timerSeconds === 60) {
      addPoints(5, "Hebat! Kamu sudah berlatih selama satu menit. +5 poin");
    }
  }, 1000);
});

$("#timerReset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 0;
  updateTimerDisplay();
  $("#timerStart").textContent = "Mulai";
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    $("#timerStart").textContent = "Lanjutkan";
  }
});

// ---------- KUIS ----------

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function renderQuiz() {
  const question = quizQuestions[quizIndex];
  quizAnswered = false;

  $("#quizArea").classList.remove("hidden");
  $("#quizResult").classList.add("hidden");

  $("#quizNumber").textContent =
    `Soal ${quizIndex + 1} dari ${quizQuestions.length}`;

  $("#quizProgress").style.width =
    `${(quizIndex / quizQuestions.length) * 100}%`;

  $("#quizQuestion").textContent = question.question;
  $("#quizArabic").textContent = question.arabic;

  $("#quizOptions").innerHTML = question.options.map((option, index) => `
    <button class="quiz-option" data-quiz-option="${index}">
      <strong>${String.fromCharCode(65 + index)}.</strong>
      ${escapeHTML(option)}
    </button>
  `).join("");

  $("#quizFeedback").textContent = "";
  $("#quizFeedback").className = "quiz-feedback";
  $("#quizNext").disabled = true;

  $$("[data-quiz-option]").forEach(button => {
    button.addEventListener("click", () => {
      answerQuiz(Number(button.dataset.quizOption));
    });
  });
}

function answerQuiz(selectedIndex) {
  if (quizAnswered) return;

  quizAnswered = true;

  const question = quizQuestions[quizIndex];
  const correct = selectedIndex === question.answer;

  if (correct) quizScore++;

  $$("[data-quiz-option]").forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("wrong");
    }
  });

  const feedback = $("#quizFeedback");

  if (correct) {
    feedback.textContent = `✓ Jawaban benar! ${question.explanation}`;
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Belum tepat. ${question.explanation}`;
    feedback.classList.add("bad");
  }

  $("#quizNext").disabled = false;
  $("#quizNext").textContent =
    quizIndex === quizQuestions.length - 1
      ? "Lihat hasil kuis"
      : "Pertanyaan berikutnya →";
}

function finishQuiz() {
  const total = quizQuestions.length;
  const percent = Math.round((quizScore / total) * 100);

  state.quizAttempts++;
  state.quizBest = Math.max(state.quizBest, percent);

  // Poin kuis diberikan berdasarkan hasil setiap percobaan.
  const earnedPoints = quizScore * 2;
  state.points += earnedPoints;

  saveState();
  updateDashboard();

  $("#quizArea").classList.add("hidden");
  $("#quizResult").classList.remove("hidden");
  $("#quizProgress").style.width = "100%";

  $("#resultScore").textContent = `${quizScore}/${total}`;
  $("#resultTitle").textContent =
    percent >= 80 ? "MasyaAllah, hebat!" :
    percent >= 60 ? "Bagus, terus berlatih!" :
    "Jangan menyerah!";

  $("#resultMessage").textContent =
    `Nilaimu ${percent}%. Kamu mendapatkan ${earnedPoints} poin. ${percent < 80 ? "Ulangi materi yang masih sulit, lalu coba lagi." : "Pertahankan semangat belajarmu!"}`;

  toast(`Kuis selesai! +${earnedPoints} poin`);
}

$("#quizNext").addEventListener("click", () => {
  if (!quizAnswered) return;

  if (quizIndex < quizQuestions.length - 1) {
    quizIndex++;
    renderQuiz();
  } else {
    finishQuiz();
  }
});

$("#retryQuiz").addEventListener("click", () => {
  startQuiz();
});

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
}

// ---------- PENCAPAIAN ----------

const badges = [
  {
    icon: "🌱",
    title: "Langkah Pertama",
    description: "Selesaikan 1 materi",
    unlocked: () => state.completedLessons.length >= 1
  },
  {
    icon: "📖",
    title: "Pecinta Ilmu",
    description: "Selesaikan 3 materi",
    unlocked: () => state.completedLessons.length >= 3
  },
  {
    icon: "🏅",
    title: "Santri Tekun",
    description: "Selesaikan 6 materi",
    unlocked: () => state.completedLessons.length >= 6
  },
  {
    icon: "⭐",
    title: "Pemburu Poin",
    description: "Kumpulkan 50 poin",
    unlocked: () => state.points >= 50
  },
  {
    icon: "✍️",
    title: "Pintar Menjawab",
    description: "Selesaikan 1 kuis",
    unlocked: () => state.quizAttempts >= 1
  },
  {
    icon: "🎯",
    title: "Nilai Gemilang",
    description: "Raih nilai kuis 80%",
    unlocked: () => state.quizBest >= 80
  },
  {
    icon: "🔤",
    title: "Jago Menyambung",
    description: "Selesaikan 5 latihan sambung",
    unlocked: () => state.connectSolved.length >= 5
  },
  {
    icon: "👑",
    title: "Pejuang Iqro'",
    description: "Kumpulkan 100 poin",
    unlocked: () => state.points >= 100
  }
];

function renderAchievements() {
  const completed = state.completedLessons.length;
  const percent = Math.round((completed / lessons.length) * 100);

  $("#achievementPoints").textContent = state.points;
  $("#achievementPercent").textContent = `${percent}%`;
  $("#achievementBar").style.width = `${percent}%`;

  $("#badgeGrid").innerHTML = badges.map(badge => {
    const unlocked = badge.unlocked();

    return `
      <article class="badge-item ${unlocked ? "" : "locked"}">
        <div class="badge-emoji">${badge.icon}</div>
        <strong>${escapeHTML(badge.title)}</strong>
        <small>${escapeHTML(badge.description)}</small>
        <small>${unlocked ? "✓ Terbuka" : "Belum terbuka"}</small>
      </article>
    `;
  }).join("");

  $("#historyList").innerHTML = lessons.map(lesson => {
    const done = state.completedLessons.includes(lesson.id);

    return `
      <div class="history-row">
        <div>
          <strong>${escapeHTML(lesson.title)}</strong>
          <small>${escapeHTML(lesson.subtitle)}</small>
        </div>
        <span class="lesson-status">${done ? "✓ Selesai" : "Belum"}</span>
      </div>
    `;
  }).join("");
}

// ---------- PENGATURAN ----------

function applyTheme() {
  document.body.classList.toggle("dark", state.settings.dark);
  $("#themeBtn").textContent = state.settings.dark ? "☀" : "☾";
  $("#darkToggle").checked = state.settings.dark;
  $("#helperToggle").checked = state.settings.helper;
  $("#soundToggle").checked = state.settings.sound;
}

function applyHelperSetting() {
  document.body.classList.toggle(
    "helper-hidden",
    !state.settings.helper
  );
}

$("#themeBtn").addEventListener("click", () => {
  state.settings.dark = !state.settings.dark;
  saveState();
  applyTheme();
});

$("#settingsBtn").addEventListener("click", () => {
  $("#settingsModal").classList.remove("hidden");
  applyTheme();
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
  state.settings.dark = $("#darkToggle").checked;
  state.settings.helper = $("#helperToggle").checked;
  state.settings.sound = $("#soundToggle").checked;

  saveState();
  applyTheme();
  applyHelperSetting();

  $("#settingsModal").classList.add("hidden");
  toast("Pengaturan berhasil disimpan.");
});

$("#resetProgress").addEventListener("click", () => {
  const confirmed = window.confirm(
    "Yakin ingin menghapus seluruh progres, poin, dan pencapaian belajar?"
  );

  if (!confirmed) return;

  state = structuredClone(defaultState);
  saveState();

  connectIndex = 0;
  renderConnectionQuestion();
  renderLessonList();
  renderHomeLessons();
  renderAchievements();
  updateDashboard();
  applyTheme();
  applyHelperSetting();

  $("#settingsModal").classList.add("hidden");
  toast("Progres belajar telah direset.");
});

// ---------- INISIALISASI ----------

function initializeApp() {
  renderLessonList();
  renderHomeLessons();
  renderConnectionQuestion();
  renderReadingList();
  startQuiz();

  updateDashboard();
  renderAchievements();

  applyTheme();
  applyHelperSetting();
}

initializeApp();
