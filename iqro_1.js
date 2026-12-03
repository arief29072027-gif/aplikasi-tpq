
/* =====================================================
   NGAJIYUK - BELAJAR IQRO' JILID 1
   JavaScript Interaktif
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. DATA HURUF HIJAIYAH
  // ==========================================

  const letters = {
    "اَ": {
      name: "Alif",
      sound: "a",
      makhraj: "Rongga mulut. Dalam latihan ini dibaca dengan bunyi pendek."
    },
    "بَ": {
      name: "Ba",
      sound: "ba",
      makhraj: "Kedua bibir dirapatkan kemudian dilepaskan."
    },
    "تَ": {
      name: "Ta",
      sound: "ta",
      makhraj: "Ujung lidah menyentuh pangkal gigi seri atas."
    },
    "ثَ": {
      name: "Tsa",
      sound: "tsa",
      makhraj: "Ujung lidah sedikit keluar di antara gigi seri."
    },
    "جَ": {
      name: "Jim",
      sound: "ja",
      makhraj: "Tengah lidah bertemu langit-langit bagian tengah."
    },
    "حَ": {
      name: "Ha",
      sound: "ha",
      makhraj: "Tengah tenggorokan."
    },
    "خَ": {
      name: "Kho",
      sound: "kho",
      makhraj: "Tenggorokan bagian atas."
    },
    "دَ": {
      name: "Dal",
      sound: "da",
      makhraj: "Ujung lidah menyentuh pangkal gigi seri atas."
    },
    "ذَ": {
      name: "Dzal",
      sound: "dza",
      makhraj: "Ujung lidah sedikit keluar di antara gigi seri."
    },
    "رَ": {
      name: "Ro",
      sound: "ra",
      makhraj: "Ujung lidah dekat gusi gigi seri atas."
    },
    "زَ": {
      name: "Zai",
      sound: "za",
      makhraj: "Ujung lidah dekat gigi seri bawah."
    },
    "سَ": {
      name: "Sin",
      sound: "sa",
      makhraj: "Ujung lidah dekat gigi seri bawah dengan desisan."
    },
    "شَ": {
      name: "Syin",
      sound: "sya",
      makhraj: "Tengah lidah mendekati langit-langit."
    },
    "صَ": {
      name: "Shod",
      sound: "sho",
      makhraj: "Ujung lidah dekat gigi seri bawah, dengan suara tebal."
    },
    "ضَ": {
      name: "Dhod",
      sound: "dho",
      makhraj: "Sisi lidah menyentuh geraham atas."
    },
    "طَ": {
      name: "Tho",
      sound: "tho",
      makhraj: "Ujung lidah menyentuh pangkal gigi seri atas dengan suara tebal."
    },
    "ظَ": {
      name: "Zho",
      sound: "zho",
      makhraj: "Ujung lidah sedikit keluar di antara gigi seri dengan suara tebal."
    },
    "عَ": {
      name: "'Ain",
      sound: "a",
      makhraj: "Tengah tenggorokan."
    },
    "غَ": {
      name: "Ghoin",
      sound: "gho",
      makhraj: "Tenggorokan bagian atas."
    },
    "فَ": {
      name: "Fa",
      sound: "fa",
      makhraj: "Bagian dalam bibir bawah menyentuh ujung gigi seri atas."
    },
    "قَ": {
      name: "Qof",
      sound: "qo",
      makhraj: "Pangkal lidah menyentuh langit-langit lunak."
    },
    "كَ": {
      name: "Kaf",
      sound: "ka",
      makhraj: "Pangkal lidah sedikit di depan makhraj Qof."
    },
    "لَ": {
      name: "Lam",
      sound: "la",
      makhraj: "Tepi depan lidah menyentuh gusi gigi atas."
    },
    "مَ": {
      name: "Mim",
      sound: "ma",
      makhraj: "Kedua bibir dirapatkan."
    },
    "نَ": {
      name: "Nun",
      sound: "na",
      makhraj: "Ujung lidah menyentuh gusi gigi seri atas."
    },
    "وَ": {
      name: "Wawu",
      sound: "wa",
      makhraj: "Kedua bibir membulat tanpa dirapatkan."
    },
    "هَ": {
      name: "Ha",
      sound: "ha",
      makhraj: "Tenggorokan bagian bawah."
    },
    "ءَ": {
      name: "Hamzah",
      sound: "a",
      makhraj: "Pangkal tenggorokan."
    },
    "يَ": {
      name: "Ya",
      sound: "ya",
      makhraj: "Tengah lidah mendekati langit-langit."
    }
  };

  const allLetters = Object.keys(letters);

  // ==========================================
  // 2. DATA TUJUH BAB
  // ==========================================

  const chapters = [
    {
      title: "Huruf Awal",
      description: "Mengenal huruf pertama dengan harakat fathah.",
      letters: ["اَ", "بَ", "تَ", "ثَ"],
      rows: [
        ["اَ", "بَ", "تَ", "ثَ"],
        ["بَ", "تَ", "ثَ", "اَ"],
        ["تَ", "ثَ", "اَ", "بَ"],
        ["ثَ", "اَ", "بَ", "تَ"],
        ["بَ", "بَ", "تَ", "تَ", "ثَ", "ثَ"]
      ]
    },

    {
      title: "Kelompok Jim, Ha, Kho",
      description: "Mengenal huruf Jim, Ha, dan Kho serta perbedaan bentuknya.",
      letters: ["جَ", "حَ", "خَ"],
      rows: [
        ["جَ", "حَ", "خَ"],
        ["خَ", "جَ", "حَ"],
        ["حَ", "خَ", "جَ"],
        ["بَ", "جَ", "تَ", "حَ", "ثَ", "خَ"],
        ["جَ", "جَ", "حَ", "حَ", "خَ", "خَ"]
      ]
    },

    {
      title: "Kelompok Dal sampai Zai",
      description: "Mengenal Dal, Dzal, Ro, dan Zai.",
      letters: ["دَ", "ذَ", "رَ", "زَ"],
      rows: [
        ["دَ", "ذَ", "رَ", "زَ"],
        ["زَ", "رَ", "ذَ", "دَ"],
        ["دَ", "رَ", "ذَ", "زَ"],
        ["بَ", "دَ", "جَ", "ذَ", "رَ", "زَ"],
        ["ذَ", "ذَ", "دَ", "دَ", "رَ", "زَ"]
      ]
    },

    {
      title: "Kelompok Sin sampai Dhod",
      description: "Mengenal huruf Sin, Syin, Shod, dan Dhod.",
      letters: ["سَ", "شَ", "صَ", "ضَ"],
      rows: [
        ["سَ", "شَ", "صَ", "ضَ"],
        ["ضَ", "صَ", "شَ", "سَ"],
        ["سَ", "صَ", "شَ", "ضَ"],
        ["بَ", "سَ", "تَ", "شَ", "ثَ", "صَ"],
        ["شَ", "شَ", "سَ", "سَ", "صَ", "ضَ"]
      ]
    },

    {
      title: "Kelompok Tho sampai Ghoin",
      description: "Mengenal huruf Tho, Zho, 'Ain, dan Ghoin.",
      letters: ["طَ", "ظَ", "عَ", "غَ"],
      rows: [
        ["طَ", "ظَ", "عَ", "غَ"],
        ["غَ", "عَ", "ظَ", "طَ"],
        ["طَ", "عَ", "ظَ", "غَ"],
        ["تَ", "طَ", "ذَ", "ظَ", "حَ", "عَ", "خَ", "غَ"],
        ["عَ", "عَ", "غَ", "غَ", "طَ", "ظَ"]
      ]
    },

    {
      title: "Kelompok Huruf Terakhir",
      description: "Mengenal Fa, Qof, Kaf, Lam, Mim, Nun, Wawu, Ha, Hamzah, dan Ya.",
      letters: ["فَ", "قَ", "كَ", "لَ", "مَ", "نَ", "وَ", "هَ", "ءَ", "يَ"],
      rows: [
        ["فَ", "قَ", "كَ", "لَ"],
        ["مَ", "نَ", "وَ", "هَ"],
        ["ءَ", "يَ", "فَ", "قَ"],
        ["كَ", "لَ", "مَ", "نَ", "وَ", "هَ"],
        ["ءَ", "يَ", "قَ", "كَ", "فَ", "لَ"]
      ]
    },

    {
      title: "Latihan Komprehensif",
      description: "Mengulang seluruh huruf Hijaiyah dengan harakat fathah.",
      letters: allLetters,
      rows: [
        ["اَ", "بَ", "تَ", "ثَ", "جَ", "حَ", "خَ"],
        ["دَ", "ذَ", "رَ", "زَ", "سَ", "شَ", "صَ"],
        ["ضَ", "طَ", "ظَ", "عَ", "غَ", "فَ", "قَ"],
        ["كَ", "لَ", "مَ", "نَ", "وَ", "هَ", "ءَ", "يَ"],
        ["تَ", "طَ", "سَ", "ثَ", "صَ", "ذَ", "زَ", "ظَ"],
        ["حَ", "هَ", "قَ", "كَ", "عَ", "غَ", "جَ", "خَ"]
      ]
    }
  ];

  // ==========================================
  // 3. DATA PEMBEDA HURUF
  // ==========================================

  const comparisons = [
    {
      title: "Ta dan Tho",
      letters: ["تَ", "طَ"],
      description: "Ta dibaca tipis, sedangkan Tho dibaca tebal."
    },
    {
      title: "Sin, Tsa, dan Shod",
      letters: ["سَ", "ثَ", "صَ"],
      description: "Sin memiliki desis, Tsa melibatkan ujung lidah di antara gigi, dan Shod dibaca tebal."
    },
    {
      title: "Dzal, Zai, dan Zho",
      letters: ["ذَ", "زَ", "ظَ"],
      description: "Perhatikan letak lidah dan perbedaan suara tipis serta tebal."
    },
    {
      title: "Ha dan Ha",
      letters: ["حَ", "هَ"],
      description: "Ha (ح) keluar dari tengah tenggorokan, sedangkan Ha (ه) dari tenggorokan bagian bawah."
    },
    {
      title: "Qof dan Kaf",
      letters: ["قَ", "كَ"],
      description: "Qof keluar dari pangkal lidah lebih belakang daripada Kaf."
    }
  ];

  // ==========================================
  // 4. VARIABEL APLIKASI
  // ==========================================

  let currentChapter = 0;
  let selectedLetter = "بَ";
  let hideGuide = false;

  let recorder = null;
  let stream = null;
  let recordedUrl = null;

  const STORAGE_KEY = "ngajiyuk_iqro1_completed";

  let completedChapters = [];

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    completedChapters = Array.isArray(saved) ? saved : [];
  } catch {
    completedChapters = [];
  }

  // ==========================================
  // 5. ELEMEN HTML
  // ==========================================

  const chapterList = document.getElementById("chapterList");
  const letterGrid = document.getElementById("letterGrid");
  const readingList = document.getElementById("readingList");
  const comparisonGrid = document.getElementById("comparisonGrid");

  const chapterTitle = document.getElementById("chapterTitle");
  const chapterDescription = document.getElementById("chapterDescription");
  const chapterNumber = document.getElementById("chapterNumber");
  const chapterStatus = document.getElementById("chapterStatus");

  const detailSymbol = document.getElementById("detailSymbol");
  const detailName = document.getElementById("detailName");
  const detailSound = document.getElementById("detailSound");
  const detailMakhraj = document.getElementById("detailMakhraj");

  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");

  // ==========================================
  // 6. FUNGSI BANTU
  // ==========================================

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function saveProgress() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(completedChapters)
    );
  }

  function updateProgress() {
    const total = chapters.length;
    const done = completedChapters.length;
    const percentage = Math.round((done / total) * 100);

    progressText.textContent =
      `${done} dari ${total} bab selesai (${percentage}%)`;

    progressFill.style.width = percentage + "%";
  }

  // ==========================================
  // 7. SIMULASI AUDIO
  // ==========================================

  function speakArabic(symbol) {
    if (!("speechSynthesis" in window)) {
      alert("Browser tidak mendukung fitur audio.");
      return;
    }

    speechSynthesis.cancel();

    const data = letters[symbol];
    if (!data) return;

    const utterance = new SpeechSynthesisUtterance(symbol);

    utterance.lang = "ar-SA";
    utterance.rate = 0.72;
    utterance.pitch = 1;
    utterance.volume = 1;

    speechSynthesis.speak(utterance);
  }

  function speakRow(row) {
    if (!("speechSynthesis" in window)) {
      alert("Browser tidak mendukung fitur audio.");
      return;
    }

    speechSynthesis.cancel();

    // Array disusun dalam urutan baca RTL.
    // Bacakan satu per satu dengan jeda.
    let index = 0;

    function next() {
      if (index >= row.length) return;

      const utterance = new SpeechSynthesisUtterance(row[index]);

      utterance.lang = "ar-SA";
      utterance.rate = 0.72;

      utterance.onend = () => {
        index++;
        setTimeout(next, 250);
      };

      utterance.onerror = () => {
        index++;
        setTimeout(next, 250);
      };

      speechSynthesis.speak(utterance);
    }

    next();
  }

  // ==========================================
  // 8. RENDER SIDEBAR
  // ==========================================

  function renderChapters() {
    chapterList.innerHTML = chapters.map((chapter, index) => {
      const isCompleted = completedChapters.includes(index);

      return `
        <button
          class="chapter-button ${index === currentChapter ? "active" : ""}"
          data-chapter="${index}"
        >
          <span class="chapter-number">${index + 1}</span>

          <span class="chapter-label">
            <strong>Bab ${index + 1}</strong>
            <small>${escapeHTML(chapter.title)}</small>
          </span>

          ${isCompleted ? '<span class="chapter-check">✓</span>' : ""}
        </button>
      `;
    }).join("");

    chapterList.querySelectorAll("[data-chapter]").forEach(button => {
      button.addEventListener("click", () => {
        openChapter(Number(button.dataset.chapter));
      });
    });
  }

  // ==========================================
  // 9. RENDER KARTU HURUF
  // ==========================================

  function renderLetters() {
    const chapter = chapters[currentChapter];

    if (!chapter.letters.includes(selectedLetter)) {
      selectedLetter = chapter.letters[0];
    }

    letterGrid.innerHTML = chapter.letters.map(symbol => {
      const data = letters[symbol];

      return `
        <button
          class="letter-card ${symbol === selectedLetter ? "active" : ""}"
          data-letter="${symbol}"
        >
          <span class="arabic" lang="ar" dir="rtl">${symbol}</span>
          <small>${escapeHTML(data.name)}</small>
        </button>
      `;
    }).join("");

    letterGrid.querySelectorAll("[data-letter]").forEach(button => {
      button.addEventListener("click", () => {
        selectedLetter = button.dataset.letter;

        renderLetters();
        renderLetterDetail();

        speakArabic(selectedLetter);
      });
    });

    renderLetterDetail();
  }

  // ==========================================
  // 10. DETAIL HURUF
  // ==========================================

  function renderLetterDetail() {
    const data = letters[selectedLetter];

    detailSymbol.textContent = selectedLetter;
    detailName.textContent = data.name;
    detailSound.textContent = data.sound;
    detailMakhraj.textContent = data.makhraj;
  }

  document.getElementById("hearLetter").addEventListener("click", () => {
    speakArabic(selectedLetter);
  });

  // ==========================================
  // 11. RENDER LATIHAN BARIS
  // ==========================================

  function renderRows() {
    const chapter = chapters[currentChapter];

    readingList.innerHTML = chapter.rows.map((row, index) => `
      <div class="reading-row">

        <div class="row-letters">
          ${row.map(symbol => `
            <div>
              <button
                class="letter-unit"
                data-say="${symbol}"
                lang="ar"
                dir="rtl"
              >${symbol}</button>

              <div class="unit-latin ${hideGuide ? "guide-hidden" : ""}">
                ${escapeHTML(letters[symbol].sound)}
              </div>
            </div>
          `).join("")}
        </div>

        <button
          class="secondary-button"
          data-play-row="${index}"
          title="Baca satu baris"
        >
          ▶
        </button>

      </div>
    `).join("");

    readingList.querySelectorAll("[data-say]").forEach(button => {
      button.addEventListener("click", () => {
        speakArabic(button.dataset.say);
      });
    });

    readingList.querySelectorAll("[data-play-row]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.playRow);
        speakRow(chapter.rows[index]);
      });
    });
  }

  // ==========================================
  // 12. MODE UJI BACA
  // ==========================================

  const toggleGuide = document.getElementById("toggleGuide");

  // CSS tambahan untuk menyembunyikan panduan.
  const extraStyle = document.createElement("style");

  extraStyle.textContent = `
    .guide-hidden {
      visibility: hidden;
    }
  `;

  document.head.appendChild(extraStyle);

  toggleGuide.addEventListener("click", () => {
    hideGuide = !hideGuide;

    toggleGuide.textContent = hideGuide
      ? "Tampilkan Panduan"
      : "Mode Uji Baca";

    renderRows();
  });

  // ==========================================
  // 13. RENDER PEMBEDA HURUF
  // ==========================================

  function renderComparisons() {
    comparisonGrid.innerHTML = comparisons.map(item => `
      <div class="comparison-card">

        <h4>${escapeHTML(item.title)}</h4>

        <div class="comparison-letters">
          ${item.letters.map(symbol => `
            <button
              class="letter-unit"
              data-compare-say="${symbol}"
              lang="ar"
              dir="rtl"
            >${symbol}</button>
          `).join("")}
        </div>

        <p>${escapeHTML(item.description)}</p>

      </div>
    `).join("");

    comparisonGrid.querySelectorAll("[data-compare-say]").forEach(button => {
      button.addEventListener("click", () => {
        speakArabic(button.dataset.compareSay);
      });
    });
  }

  // ==========================================
  // 14. PINDAH TAB
  // ==========================================

  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      const target = button.dataset.tab;

      tabButtons.forEach(tab => tab.classList.remove("active"));
      tabContents.forEach(content => content.classList.remove("active"));

      button.classList.add("active");

      document.getElementById(target + "Tab").classList.add("active");
    });
  });

  // ==========================================
  // 15. MEMBUKA BAB
  // ==========================================

  function openChapter(index) {
    if (index < 0 || index >= chapters.length) return;

    speechSynthesis?.cancel();

    currentChapter = index;
    selectedLetter = chapters[index].letters[0];
    hideGuide = false;

    toggleGuide.textContent = "Mode Uji Baca";

    chapterTitle.textContent = chapters[index].title;
    chapterDescription.textContent = chapters[index].description;
    chapterNumber.textContent = `BAB ${index + 1} DARI 7`;

    updateChapterStatus();
    renderChapters();
    renderLetters();
    renderRows();
    updateProgress();

    // Kembali ke tab kartu huruf.
    tabButtons.forEach(tab => tab.classList.remove("active"));
    tabContents.forEach(content => content.classList.remove("active"));

    document.querySelector('[data-tab="letters"]').classList.add("active");
    document.getElementById("lettersTab").classList.add("active");
  }

  function updateChapterStatus() {
    const done = completedChapters.includes(currentChapter);

    chapterStatus.textContent = done
      ? "✓ Sudah selesai"
      : "Sedang dipelajari";
  }

  // ==========================================
  // 16. TOMBOL SELESAI
  // ==========================================

  document.getElementById("completeChapter").addEventListener("click", () => {

    if (!completedChapters.includes(currentChapter)) {
      completedChapters.push(currentChapter);
      completedChapters.sort((a, b) => a - b);
      saveProgress();
    }

    updateProgress();
    renderChapters();
    updateChapterStatus();

    if (currentChapter < chapters.length - 1) {
      openChapter(currentChapter + 1);
    } else {
      alert(
        "Masya Allah! Seluruh bab Iqro' Jilid 1 telah kamu tandai selesai."
      );
    }
  });

  // ==========================================
  // 17. NAVIGASI BAB
  // ==========================================

  document.getElementById("prevChapter").addEventListener("click", () => {
    if (currentChapter > 0) {
      openChapter(currentChapter - 1);
    }
  });

  document.getElementById("nextChapter").addEventListener("click", () => {
    if (currentChapter < chapters.length - 1) {
      openChapter(currentChapter + 1);
    }
  });

  // ==========================================
  // 18. REKAM SUARA
  // ==========================================

  const startRecord = document.getElementById("startRecord");
  const stopRecord = document.getElementById("stopRecord");
  const recordStatus = document.getElementById("recordStatus");
  const recordDot = document.getElementById("recordDot");
  const recordedAudio = document.getElementById("recordedAudio");

  startRecord.addEventListener("click", async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        alert("Browser tidak mendukung fitur rekam suara.");
        return;
      }

      stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      const chunks = [];

      recorder = new MediaRecorder(stream);

      recorder.ondataavailable = event => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, {
          type: recorder.mimeType || "audio/webm"
        });

        if (recordedUrl) {
          URL.revokeObjectURL(recordedUrl);
        }

        recordedUrl = URL.createObjectURL(blob);

        recordedAudio.src = recordedUrl;
        recordedAudio.hidden = false;

        recordStatus.textContent = "Rekaman selesai. Silakan dengarkan.";
        recordDot.classList.remove("recording");

        stream.getTracks().forEach(track => track.stop());
        stream = null;
      };

      recorder.start();

      startRecord.disabled = true;
      stopRecord.disabled = false;

      recordStatus.textContent = "Sedang merekam suara...";
      recordDot.classList.add("recording");

    } catch (error) {
      console.error(error);

      alert(
        "Tidak dapat mengakses mikrofon. Pastikan izin mikrofon diberikan."
      );
    }
  });

  stopRecord.addEventListener("click", () => {
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    }

    startRecord.disabled = false;
    stopRecord.disabled = true;
  });

  // ==========================================
  // 19. INISIALISASI APLIKASI
  // ==========================================

  function init() {
    renderChapters();
    renderComparisons();
    updateProgress();
    openChapter(0);
  }

  init();

});
