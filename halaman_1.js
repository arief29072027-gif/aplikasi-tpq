
/* ==========================================
   NGajiYuk - MAIN JAVASCRIPT
========================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];


// ==========================================
// 1. UTILITIES
// ==========================================

function notify(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function refreshIcons() {
    if (window.lucide) lucide.createIcons();
}

function speakArabic(text) {
    if (!("speechSynthesis" in window)) {
        notify("Browser tidak mendukung audio.");
        return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar-SA";
    utterance.rate = 0.75;

    speechSynthesis.speak(utterance);
}

function safeText(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// ==========================================
// 2. DATE
// ==========================================

function updateDate() {
    $("#todayDate").textContent =
        new Intl.DateTimeFormat("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(new Date());

    $("#attendanceDate").value =
        new Date().toLocaleDateString("en-CA");
}

updateDate();


// ==========================================
// 3. MAIN NAVIGATION
// ==========================================

const pageNames = {
    learn: "Belajar",
    games: "Mini Game",
    exam: "Uji Kemampuan",
    students: "Data Santri"
};

function navigateTo(page) {

    if (!pageNames[page]) return;

    $$(".page").forEach(item => {
        item.classList.remove("active");
    });

    $("#" + page).classList.add("active");

    $$(".nav-item").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });

    $("#pageTitle").textContent = pageNames[page];

    $("#sidebar").classList.remove("open");

    $$(".bottom-nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (page === "students") renderStudents();
}

$$(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });
});

$("#mobileMenu").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
});


// Bottom navigation dibuat otomatis di mobile

const bottomNav = document.createElement("nav");
bottomNav.className = "bottom-nav";

const navigationItems = [
    ["learn", "book-open", "Belajar"],
    ["games", "gamepad-2", "Game"],
    ["exam", "clipboard-check", "Ujian"],
    ["students", "users", "Santri"]
];

navigationItems.forEach(([page, icon, label]) => {

    const button = document.createElement("button");

    button.dataset.page = page;
    button.innerHTML = `
        <i data-lucide="${icon}"></i>
        <span>${label}</span>
    `;

    if (page === "learn") button.classList.add("active");

    button.addEventListener("click", () => navigateTo(page));

    bottomNav.appendChild(button);

});

document.body.appendChild(bottomNav);
refreshIcons();


// ==========================================
// 4. LEVEL LEARNING
// ==========================================

$$(".level-tab").forEach(button => {

    button.addEventListener("click", () => {

        const level = button.dataset.level;

        $$(".level-tab").forEach(tab =>
            tab.classList.remove("active")
        );

        button.classList.add("active");

        $$(".level-content").forEach(content =>
            content.classList.remove("active")
        );

        $("#level-" + level).classList.add("active");

    });

});


// ==========================================
// 5. IQRA' LETTERS
// ==========================================

const hijaiyah = [
    {name:"Alif", char:"اَ", sound:"A", makhraj:"Rongga mulut (Al-Jauf) untuk huruf mad."},
    {name:"Ba", char:"بَ", sound:"Ba", makhraj:"Kedua bibir dirapatkan."},
    {name:"Ta", char:"تَ", sound:"Ta", makhraj:"Ujung lidah menyentuh pangkal gigi seri atas."},
    {name:"Tsa", char:"ثَ", sound:"Tsa", makhraj:"Ujung lidah sedikit keluar di antara gigi."},
    {name:"Jim", char:"جَ", sound:"Ja", makhraj:"Tengah lidah bertemu langit-langit."},
    {name:"Ha", char:"حَ", sound:"Ha", makhraj:"Tengah tenggorokan."},
    {name:"Kha", char:"خَ", sound:"Kha", makhraj:"Tenggorokan bagian atas."},
    {name:"Dal", char:"دَ", sound:"Da", makhraj:"Ujung lidah pada pangkal gigi seri atas."},
    {name:"Dzal", char:"ذَ", sound:"Dza", makhraj:"Ujung lidah sedikit keluar di antara gigi."},
    {name:"Ra", char:"رَ", sound:"Ra", makhraj:"Ujung lidah dekat gusi gigi atas."},
    {name:"Zai", char:"زَ", sound:"Za", makhraj:"Ujung lidah dekat gigi seri bawah."},
    {name:"Sin", char:"سَ", sound:"Sa", makhraj:"Ujung lidah dekat gigi seri bawah."},
    {name:"Syin", char:"شَ", sound:"Sya", makhraj:"Tengah lidah dengan langit-langit."},
    {name:"Shad", char:"صَ", sound:"Sha", makhraj:"Ujung lidah dekat gigi seri bawah."},
    {name:"Dhad", char:"ضَ", sound:"Dha", makhraj:"Salah satu tepi lidah bertemu geraham."},
    {name:"Tha", char:"طَ", sound:"Tha", makhraj:"Ujung lidah pada pangkal gigi seri atas."},
    {name:"Zha", char:"ظَ", sound:"Zha", makhraj:"Ujung lidah keluar di antara gigi."},
    {name:"Ain", char:"عَ", sound:"A", makhraj:"Tengah tenggorokan."},
    {name:"Ghain", char:"غَ", sound:"Gha", makhraj:"Tenggorokan bagian atas."},
    {name:"Fa", char:"فَ", sound:"Fa", makhraj:"Bibir bawah bertemu ujung gigi seri atas."},
    {name:"Qaf", char:"قَ", sound:"Qa", makhraj:"Pangkal lidah dekat langit-langit."},
    {name:"Kaf", char:"كَ", sound:"Ka", makhraj:"Pangkal lidah sedikit di depan makhraj Qaf."},
    {name:"Lam", char:"لَ", sound:"La", makhraj:"Tepi depan lidah sampai ujung lidah."},
    {name:"Mim", char:"مَ", sound:"Ma", makhraj:"Kedua bibir."},
    {name:"Nun", char:"نَ", sound:"Na", makhraj:"Ujung lidah dekat gusi gigi atas."},
    {name:"Ha", char:"هَ", sound:"Ha", makhraj:"Pangkal tenggorokan."},
    {name:"Wau", char:"وَ", sound:"Wa", makhraj:"Kedua bibir membulat."},
    {name:"Ya", char:"يَ", sound:"Ya", makhraj:"Tengah lidah bertemu langit-langit."}
];

let selectedLetter = 0;
let currentJilid = 1;

function renderLetters() {

    const grid = $("#letterGrid");

    grid.innerHTML = "";

    hijaiyah.forEach((letter, index) => {

        const button = document.createElement("button");

        button.className = "letter-card";
        if (index === selectedLetter) button.classList.add("active");

        button.innerHTML = `
            <span class="arabic">${letter.char}</span>
            <small>${letter.name}</small>
        `;

        button.addEventListener("click", () => {

            selectedLetter = index;
            updateLetterDetail();
            renderLetters();

        });

        grid.appendChild(button);

    });

    $("#letterCounter").textContent = hijaiyah.length + " Huruf";
}

function updateLetterDetail() {

    const letter = hijaiyah[selectedLetter];

    $("#selectedLetter").textContent = letter.char;
    $("#letterName").textContent = letter.name;
    $("#letterSound").textContent = "Bunyi: " + letter.sound;
    $("#letterMakharij").textContent =
        "Makharij: " + letter.makharij;

}

renderLetters();
updateLetterDetail();

$("#letterPlay").addEventListener("click", () => {
    speakArabic(hijaiyah[selectedLetter].char);
});


// Jilid Iqra'

const jilidDescriptions = {
    1: "Pengenalan huruf tunggal berharakat fathah.",
    2: "Mempelajari huruf sambung dan variasi bentuk.",
    3: "Pengenalan harakat kasrah, dhammah, dan sukun.",
    4: "Latihan tanwin dan bacaan panjang pendek.",
    5: "Latihan bacaan sambung dan hukum bacaan.",
    6: "Pemantapan membaca dan persiapan Al-Qur'an."
};

$$(".book-btn").forEach(button => {

    button.addEventListener("click", () => {

        $$(".book-btn").forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        currentJilid = Number(button.dataset.jilid);

        $("#iqraDescription").textContent =
            jilidDescriptions[currentJilid];

        if (currentJilid === 2) {
            $("#iqraDescription").textContent +=
                " Pilih huruf untuk latihan bentuk sambung.";
        }

        notify("Berhasil membuka Iqra' jilid " + currentJilid);

    });

});


// ==========================================
// 6. QURAN LEARNING
// ==========================================

// Contoh materi ayat untuk demonstrasi.
// Bukan pengganti mushaf dan sumber bacaan resmi.

const surahData = {

    112: {
        name: "Al-Ikhlas",
        info: "Surah ke-112 • 4 Ayat",
        verses: [
            {
                arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
                latin: "Qul huwallāhu aḥad.",
                meaning: "Katakanlah (Muhammad), Dialah Allah, Yang Maha Esa."
            },
            {
                arabic: "اللَّهُ الصَّمَدُ",
                latin: "Allāhuṣ-ṣamad.",
                meaning: "Allah tempat meminta segala sesuatu."
            },
            {
                arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
                latin: "Lam yalid wa lam yūlad.",
                meaning: "Dia tidak beranak dan tidak pula diperanakkan."
            },
            {
                arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
                latin: "Wa lam yakul lahū kufuwan aḥad.",
                meaning: "Dan tidak ada sesuatu yang setara dengan Dia."
            }
        ]
    },

    1: {
        name: "Al-Fatihah",
        info: "Surah ke-1 • 7 Ayat",
        verses: [
            {
                arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
                latin: "Bismillāhir-raḥmānir-raḥīm.",
                meaning: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang."
            },
            {
                arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
                latin: "Alḥamdu lillāhi rabbil-‘ālamīn.",
                meaning: "Segala puji bagi Allah, Tuhan seluruh alam."
            },
            {
                arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
                latin: "Ar-raḥmānir-raḥīm.",
                meaning: "Yang Maha Pengasih, Maha Penyayang."
            },
            {
                arabic: "مَالِكِ يَوْمِ الدِّينِ",
                latin: "Māliki yaumid-dīn.",
                meaning: "Pemilik hari pembalasan."
            },
            {
                arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
                latin: "Iyyāka na‘budu wa iyyāka nasta‘īn.",
                meaning: "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan."
            },
            {
                arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
                latin: "Ihdinaṣ-ṣirāṭal-mustaqīm.",
                meaning: "Tunjukilah kami jalan yang lurus."
            },
            {
                arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",
                latin: "Ṣirāṭallażīna an‘amta ‘alaihim.",
                meaning: "Yaitu jalan orang-orang yang telah Engkau beri nikmat."
            }
        ]
    },

    113: {
        name: "Al-Falaq",
        info: "Surah ke-113 • 5 Ayat",
        verses: [
            {
                arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
                latin: "Qul a‘ūżu birabbil-falaq.",
                meaning: "Katakanlah, Aku berlindung kepada Tuhan yang menguasai subuh."
            },
            {
                arabic: "مِنْ شَرِّ مَا خَلَقَ",
                latin: "Min syarri mā khalaq.",
                meaning: "Dari kejahatan makhluk yang Dia ciptakan."
            }
        ]
    },

    114: {
        name: "An-Nas",
        info: "Surah ke-114 • 6 Ayat",
        verses: [
            {
                arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
                latin: "Qul a‘ūżu birabbin-nās.",
                meaning: "Katakanlah, Aku berlindung kepada Tuhan manusia."
            },
            {
                arabic: "مَلِكِ النَّاسِ",
                latin: "Malikin-nās.",
                meaning: "Raja manusia."
            }
        ]
    },

    108: {
        name: "Al-Kautsar",
        info: "Surah ke-108 • 3 Ayat",
        verses: [
            {
                arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
                latin: "Innā a‘ṭainākal-kauṡar.",
                meaning: "Sesungguhnya Kami telah memberimu nikmat yang banyak."
            },
            {
                arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
                latin: "Faṣalli lirabbika wanḥar.",
                meaning: "Maka laksanakanlah salat karena Tuhanmu dan berkurbanlah."
            },
            {
                arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
                latin: "Inna syāni'aka huwal-abtar.",
                meaning: "Sesungguhnya orang yang membencimu, dialah yang terputus."
            }
        ]
    }

};

let currentVerse = 0;

function renderVerse() {

    const id = $("#surahSelect").value;
    const surah = surahData[id];

    if (!surah) return;

    currentVerse = Math.min(
        currentVerse,
        surah.verses.length - 1
    );

    const verse = surah.verses[currentVerse];

    $("#surahName").textContent = surah.name;
    $("#surahInfo").textContent = surah.info;
    $("#verseNumber").textContent = currentVerse + 1;
    $("#verseText").textContent = verse.arabic;
    $("#latinText").textContent = verse.latin;
    $("#translationText").textContent = verse.meaning;

    $("#latinText").hidden = !$("#showLatin").checked;
    $("#translationText").hidden =
        !$("#showTranslation").checked;

}

$("#surahSelect").addEventListener("change", () => {
    currentVerse = 0;
    renderVerse();
});

$("#juzSelect").addEventListener("change", () => {
    notify("Filter materi: " + $("#juzSelect").value);
});

$("#showLatin").addEventListener("change", renderVerse);
$("#showTranslation").addEventListener("change", renderVerse);

$("#prevVerse").addEventListener("click", () => {

    if (currentVerse > 0) {
        currentVerse--;
        renderVerse();
    } else {
        notify("Ini merupakan ayat pertama.");
    }

});

$("#nextVerse").addEventListener("click", () => {

    const surah = surahData[$("#surahSelect").value];

    if (currentVerse < surah.verses.length - 1) {
        currentVerse++;
        renderVerse();
    } else {
        notify("Materi contoh untuk surah ini selesai.");
    }

});

$("#quranPlay").addEventListener("click", () => {

    const verse = surahData[$("#surahSelect").value]
        .verses[currentVerse];

    speakArabic(verse.arabic);

});

renderVerse();


// ==========================================
// 7. KITAB & ARAB GUNDUL
// ==========================================

const kitabContents = {

    jalalain: {
        title: "Tafsir Jalalain",
        harakat: "قُلْ هُوَ اللَّهُ أَحَدٌ أَيْ قُلْ يَا مُحَمَّدُ هُوَ اللَّهُ الْوَاحِدُ",
        meaning: "Penjelasan: Katakanlah wahai Muhammad, Dialah Allah Yang Maha Esa."
    },

    nahwu: {
        title: "Nahwu Dasar",
        harakat: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ",
        meaning: "Kalam adalah lafaz yang tersusun, memberikan faedah, dan digunakan menurut ketentuan bahasa."
    },

    shorof: {
        title: "Shorof Dasar",
        harakat: "الْفِعْلُ مَا دَلَّ عَلَى مَعْنًى فِي نَفْسِهِ مُقْتَرِنٍ بِزَمَانٍ",
        meaning: "Fi'il adalah kata yang menunjukkan makna pada dirinya dan berkaitan dengan waktu."
    }

};

let currentKitab = "jalalain";
let kitabMode = "harakat";

function removeHarakat(text) {
    return text.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "");
}

function renderKitab() {

    const data = kitabContents[currentKitab];

    $("#kitabTitle").textContent = data.title;

    $("#kitabText").textContent =
        kitabMode === "harakat"
            ? data.harakat
            : removeHarakat(data.harakat);

    $("#kitabMeaning").textContent = data.meaning;

}

$("#kitabSelect").addEventListener("change", () => {
    currentKitab = $("#kitabSelect").value;
    renderKitab();
});

$$(".toggle-btn").forEach(button => {

    button.addEventListener("click", () => {

        kitabMode = button.dataset.script;

        $$(".toggle-btn").forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        renderKitab();

    });

});

renderKitab();


// ==========================================
// 8. MINI GAME DATA
// ==========================================

const games = {

    iqra: {
        title: "Tebak Huruf Hijaiyah",
        questions: [
            {
                prompt: "بَ",
                instruction: "Pilih nama huruf yang benar.",
                options: ["Ba", "Ta", "Tsa", "Jim"],
                answer: "Ba",
                audio: "بَ"
            },
            {
                prompt: "مَ",
                instruction: "Huruf apakah ini?",
                options: ["Nun", "Mim", "Lam", "Fa"],
                answer: "Mim",
                audio: "مَ"
            },
            {
                prompt: "قَ",
                instruction: "Pilih nama huruf yang benar.",
                options: ["Kaf", "Fa", "Qaf", "Jim"],
                answer: "Qaf",
                audio: "قَ"
            },
            {
                prompt: "شَ",
                instruction: "Huruf apakah ini?",
                options: ["Sin", "Syin", "Shad", "Zai"],
                answer: "Syin",
                audio: "شَ"
            }
        ]
    },

    quran: {
        title: "Tebak Hukum Tajwid",
        questions: [
            {
                prompt: "نَّ",
                instruction: "Apa hukum bacaan nun bertasydid?",
                options: ["Izhar", "Ghunnah", "Qalqalah", "Mad"],
                answer: "Ghunnah",
                audio: "نَّ"
            },
            {
                prompt: "قْ",
                instruction: "Huruf qalqalah yang sukun dibaca bagaimana?",
                options: ["Mendengung", "Memantul", "Panjang", "Samar"],
                answer: "Memantul",
                audio: "قْ"
            },
            {
                prompt: "مِنْ بَعْدِ",
                instruction: "Apa hukum nun sukun bertemu Ba?",
                options: ["Idgham", "Ikhfa", "Iqlab", "Izhar"],
                answer: "Iqlab",
                audio: "مِنْ بَعْدِ"
            },
            {
                prompt: "قَالَ",
                instruction: "Apa hukum mad pada contoh ini?",
                options: ["Mad Thabi'i", "Mad Wajib", "Mad Lazim", "Ikhfa"],
                answer: "Mad Thabi'i",
                audio: "قَالَ"
            }
        ]
    },

    kitab: {
        title: "Tantangan Nahwu Dasar",
        questions: [
            {
                prompt: "كِتَابٌ",
                instruction: "Manakah kategori kata ini?",
                options: ["Fi'il", "Isim", "Harf", "Jumlah"],
                answer: "Isim",
                audio: "كِتَابٌ"
            },
            {
                prompt: "يَكْتُبُ",
                instruction: "Manakah kategori kata ini?",
                options: ["Isim", "Harf", "Fi'il", "Dhamir"],
                answer: "Fi'il",
                audio: "يَكْتُبُ"
            },
            {
                prompt: "مِنْ",
                instruction: "Manakah kategori kata ini?",
                options: ["Isim", "Fi'il", "Harf", "Khabar"],
                answer: "Harf",
                audio: "مِنْ"
            },
            {
                prompt: "مُحَمَّدٌ",
                instruction: "Apa kategori kata ini?",
                options: ["Fi'il", "Isim", "Harf", "Amr"],
                answer: "Isim",
                audio: "مُحَمَّدٌ"
            }
        ]
    }

};

let activeGame = "iqra";
let gameIndex = 0;
let gameScore = 0;
let gameLives = 3;
let gameStreak = 0;
let gameAnswered = false;

function renderGame() {

    const data = games[activeGame];
    const question = data.questions[gameIndex];

    $("#gameTitle").textContent = data.title;
    $("#questionCount").textContent =
        `Soal ${gameIndex + 1} / ${data.questions.length}`;

    $("#gameInstruction").textContent = question.instruction;
    $("#gamePrompt").textContent = question.prompt;

    $("#gameOptions").innerHTML = "";

    $("#gameFeedback").textContent =
        "Pilih jawaban yang menurutmu benar.";

    $("#gameFeedback").className = "game-feedback";

    gameAnswered = false;

    question.options.forEach(option => {

        const button = document.createElement("button");

        button.className = "game-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            answerGame(button, option, question.answer);
        });

        $("#gameOptions").appendChild(button);

    });

    $("#nextGame").disabled = true;
    $("#nextGame").style.opacity = ".5";

    $("#gameScore").textContent = gameScore;
    $("#gameStreak").textContent = gameStreak;
    $("#gameLives").textContent = gameLives + " Nyawa";

}

function answerGame(button, selected, answer) {

    if (gameAnswered) return;

    gameAnswered = true;

    const buttons = $$(".game-option");

    buttons.forEach(item => {
        item.disabled = true;
        if (item.textContent === answer) {
            item.classList.add("correct");
        }
    });

    if (selected === answer) {

        gameScore += 10;
        gameStreak++;

        $("#gameFeedback").textContent =
            "MasyaAllah! Jawaban benar. +10 poin 🎉";

        $("#gameFeedback").classList.add("success");

    } else {

        gameLives = Math.max(0, gameLives - 1);
        gameStreak = 0;

        button.classList.add("wrong");

        $("#gameFeedback").textContent =
            "Belum tepat. Jawaban yang benar: " + answer;

        $("#gameFeedback").classList.add("error");

    }

    $("#nextGame").disabled = false;
    $("#nextGame").style.opacity = "1";

    $("#gameScore").textContent = gameScore;
    $("#gameStreak").textContent = gameStreak;
    $("#gameLives").textContent = gameLives + " Nyawa";

    if (gameLives === 0) {
        $("#gameFeedback").textContent +=
            " Nyawa habis! Kamu bisa mengulang permainan.";
        $("#nextGame").disabled = true;
    }

}

function resetGame() {

    gameIndex = 0;
    gameScore = 0;
    gameLives = 3;
    gameStreak = 0;

    renderGame();

}

$$(".game-level").forEach(button => {

    button.addEventListener("click", () => {

        $$(".game-level").forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        activeGame = button.dataset.game;

        resetGame();

    });

});

$("#nextGame").addEventListener("click", () => {

    if (gameLives <= 0) return;

    const total = games[activeGame].questions.length;

    if (gameIndex < total - 1) {
        gameIndex++;
        renderGame();
    } else {
        notify("MasyaAllah! Permainan selesai. Skor: " + gameScore);
        resetGame();
    }

});

$("#resetGame").addEventListener("click", resetGame);

$("#gameListen").addEventListener("click", () => {

    speakArabic(games[activeGame].questions[gameIndex].audio);

});

renderGame();


// ==========================================
// 9. EXAM SYSTEM
// ==========================================

const exams = {

    iqra: {
        title: "Ujian Iqra' Dasar",
        questions: [
            {
                question: "Manakah huruf Ba dengan harakat fathah?",
                options: ["بَ", "تَ", "ثَ", "جَ"],
                answer: 0
            },
            {
                question: "Huruf apakah yang memiliki satu titik di atas?",
                options: ["Ba", "Ta", "Nun", "Jim"],
                answer: 1
            },
            {
                question: "Manakah huruf Mim?",
                options: ["نَ", "مَ", "لَ", "فَ"],
                answer: 1
            },
            {
                question: "Bunyi harakat kasrah adalah?",
                options: ["A", "U", "I", "An"],
                answer: 2
            },
            {
                question: "Huruf Qaf memiliki berapa titik?",
                options: ["Satu", "Dua", "Tiga", "Tidak ada"],
                answer: 1
            }
        ]
    },

    quran: {
        title: "Ujian Tilawah & Tajwid",
        questions: [
            {
                question: "Nun bertasydid dibaca dengan hukum?",
                options: ["Ghunnah", "Izhar", "Qalqalah", "Mad"],
                answer: 0
            },
            {
                question: "Nun sukun bertemu Ba disebut?",
                options: ["Idgham", "Iqlab", "Izhar", "Ikhfa"],
                answer: 1
            },
            {
                question: "Huruf qalqalah berjumlah?",
                options: ["3", "4", "5", "6"],
                answer: 2
            },
            {
                question: "Mad Thabi'i dibaca sepanjang?",
                options: ["1 harakat", "2 harakat", "4 harakat", "6 harakat"],
                answer: 1
            },
            {
                question: "Huruf Ikhfa berjumlah?",
                options: ["10", "12", "15", "17"],
                answer: 2
            }
        ]
    },

    kitab: {
        title: "Ujian Al-Qur'an & Kitab",
        questions: [
            {
                question: "Apa pengertian Isim?",
                options: [
                    "Kata benda/nama",
                    "Kata kerja",
                    "Kata sambung",
                    "Kata larangan"
                ],
                answer: 0
            },
            {
                question: "Manakah contoh Fi'il Mudhari'?",
                options: ["كِتَابٌ", "يَكْتُبُ", "مِنْ", "فِي"],
                answer: 1
            },
            {
                question: "مِنْ termasuk kelompok?",
                options: ["Isim", "Fi'il", "Harf", "Dhamir"],
                answer: 2
            },
            {
                question: "Apa kedudukan kata setelah Mubtada'?",
                options: ["Khabar", "Fa'il", "Maf'ul", "Harf"],
                answer: 0
            },
            {
                question: "Fi'il Madhi menunjukkan waktu?",
                options: ["Sekarang", "Masa depan", "Lampau", "Perintah"],
                answer: 2
            }
        ]
    }

};

let activeExam = "iqra";
let examIndex = 0;
let examAnswers = [];
let examFinished = false;

function renderExam() {

    const data = exams[activeExam];
    const question = data.questions[examIndex];

    $("#examTitle").textContent = data.title;

    $("#examNumber").textContent =
        `PERTANYAAN ${examIndex + 1} DARI ${data.questions.length}`;

    $("#examQuestion").textContent = question.question;

    $("#examProgressBar").style.width =
        ((examIndex + 1) / data.questions.length * 100) + "%";

    $("#examOptions").innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "exam-option";
        button.textContent = option;

        if (examAnswers[examIndex] === index) {
            button.classList.add("correct");
        }

        button.addEventListener("click", () => {

            if (examFinished) return;

            examAnswers[examIndex] = index;

            $$(".exam-option").forEach(item => {
                item.classList.remove("correct");
            });

            button.classList.add("correct");

        });

        $("#examOptions").appendChild(button);

    });

    $("#nextExam").textContent =
        examIndex === data.questions.length - 1
            ? "Selesaikan Ujian"
            : "Jawab & Lanjutkan";

}

function startExam() {

    examIndex = 0;
    examAnswers = [];
    examFinished = false;

    $(".exam-card").classList.remove("finished");
    renderExam();

}

function finishExam() {

    const data = exams[activeExam];

    let correct = 0;

    data.questions.forEach((question, index) => {
        if (examAnswers[index] === question.answer) {
            correct++;
        }
    });

    const score = Math.round(
        correct / data.questions.length * 100
    );

    examFinished = true;

    $("#finalScore").textContent = score;

    $("#resultNote").textContent =
        `${correct} dari ${data.questions.length} jawaban benar. ` +
        (score >= 80
            ? "Alhamdulillah, hasil sangat baik!"
            : "Terus berlatih agar kemampuan semakin meningkat.");

    $(".exam-card").classList.add("finished");

    notify("Evaluasi selesai. Nilai: " + score);

}

$$(".exam-package").forEach(button => {

    button.addEventListener("click", () => {

        $$(".exam-package").forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        activeExam = button.dataset.exam;

        startExam();

    });

});

$("#nextExam").addEventListener("click", () => {

    if (examAnswers[examIndex] === undefined) {
        notify("Silakan pilih jawaban terlebih dahulu.");
        return;
    }

    if (examIndex < exams[activeExam].questions.length - 1) {
        examIndex++;
        renderExam();
    } else {
        finishExam();
    }

});

$("#retryExam").addEventListener("click", startExam);

$("#examListen").addEventListener("click", () => {
    speakArabic("بَ");
});

$("#certificateBtn").addEventListener("click", () => {

    notify("Simulasi sertifikat: fitur penerbitan resmi belum terhubung.");

});


// Timer demo ujian

let examSeconds = 15 * 60;

function updateExamTimer() {

    const minutes = Math.floor(examSeconds / 60);
    const seconds = examSeconds % 60;

    $("#examTimer").textContent =
        String(minutes).padStart(2,"0") + ":" +
        String(seconds).padStart(2,"0");

}

updateExamTimer();

setInterval(() => {

    if (
        $("#exam").classList.contains("active") &&
        !examFinished &&
        examSeconds > 0
    ) {
        examSeconds--;
        updateExamTimer();
    }

}, 1000);

$$(".exam-package").forEach(button => {
    button.addEventListener("click", () => {
        examSeconds = 15 * 60;
        updateExamTimer();
    });
});


// ==========================================
// 10. AUDIO RECORDING
// ==========================================

let mediaRecorder = null;
let recordedChunks = [];
let recordingStream = null;
let recording = false;

$("#recordButton").addEventListener("click", async () => {

    if (recording && mediaRecorder) {

        mediaRecorder.stop();
        recording = false;

        $("#recordButton").classList.remove("recording");
        $("#recordButton").innerHTML =
            '<i data-lucide="mic"></i> Mulai Rekam';

        $("#recordStatus").textContent = "Menyelesaikan rekaman...";

        $("#waveform").classList.remove("recording");

        refreshIcons();
        return;
    }

    if (!navigator.mediaDevices?.getUserMedia ||
        !window.MediaRecorder) {

        notify("Browser tidak mendukung perekaman suara.");
        return;

    }

    try {

        recordingStream =
            await navigator.mediaDevices.getUserMedia({
                audio: true
            });

        recordedChunks = [];

        mediaRecorder = new MediaRecorder(recordingStream);

        mediaRecorder.ondataavailable = event => {

            if (event.data.size > 0) {
                recordedChunks.push(event.data);
            }

        };

        mediaRecorder.onstop = () => {

            const audioBlob = new Blob(recordedChunks, {
                type: mediaRecorder.mimeType || "audio/webm"
            });

            const audioURL = URL.createObjectURL(audioBlob);

            $("#recordedAudio").src = audioURL;
            $("#recordedAudio").hidden = false;

            $("#recordStatus").textContent =
                "Rekaman selesai. Silakan dengarkan.";

            recordingStream.getTracks().forEach(track =>
                track.stop()
            );

        };

        mediaRecorder.start();

        recording = true;

        $("#recordButton").classList.add("recording");

        $("#recordButton").innerHTML =
            '<i data-lucide="square"></i> Hentikan Rekaman';

        $("#recordStatus").textContent =
            "Sedang merekam suara...";

        $("#waveform").classList.add("recording");

        refreshIcons();

    } catch (error) {

        notify("Akses mikrofon ditolak atau tidak tersedia.");

    }

});


// ==========================================
// 11. STUDENT DATA
// ==========================================

const defaultStudents = [

    {
        id: 1,
        name: "Ahmad Fauzan",
        level: "iqra",
        progress: 75,
        phone: "081234567801",
        note: "Sudah memahami huruf hijaiyah dan harakat fathah.",
        attendance: "Hadir"
    },

    {
        id: 2,
        name: "Siti Aisyah",
        level: "quran",
        progress: 60,
        phone: "081234567802",
        note: "Perlu latihan konsistensi panjang pendek bacaan.",
        attendance: "Hadir"
    },

    {
        id: 3,
        name: "Muhammad Rizky",
        level: "iqra",
        progress: 45,
        phone: "081234567803",
        note: "Sedang belajar Iqra' jilid 3.",
        attendance: "Izin"
    },

    {
        id: 4,
        name: "Fatimah Zahra",
        level: "kitab",
        progress: 90,
        phone: "081234567804",
        note: "Sedang mempelajari dasar Nahwu.",
        attendance: "Hadir"
    },

    {
        id: 5,
        name: "Abdul Rahman",
        level: "quran",
        progress: 80,
        phone: "081234567805",
        note: "Hafalan surah pendek sudah baik.",
        attendance: "Sakit"
    },

    {
        id: 6,
        name: "Khadijah Putri",
        level: "iqra",
        progress: 30,
        phone: "081234567806",
        note: "Sedang latihan pengenalan huruf.",
        attendance: "Hadir"
    },

    {
        id: 7,
        name: "Hasan Basri",
        level: "kitab",
        progress: 65,
        phone: "081234567807",
        note: "Sedang mempelajari tarkib dasar.",
        attendance: "Hadir"
    }

];

let students;

try {

    const saved = localStorage.getItem("ngajiyuk_students");

    students = saved
        ? JSON.parse(saved)
        : structuredClone(defaultStudents);

    if (!Array.isArray(students)) {
        students = structuredClone(defaultStudents);
    }

} catch (error) {

    students = structuredClone(defaultStudents);

}

function saveStudentsToStorage() {

    localStorage.setItem(
        "ngajiyuk_students",
        JSON.stringify(students)
    );

}

function levelName(level) {

    return {
        iqra: "Iqra'",
        quran: "Al-Qur'an",
        kitab: "Kitab"
    }[level] || level;

}

function renderStudentStats() {

    const total = students.length;

    const hadir = students.filter(
        s => s.attendance === "Hadir"
    ).length;

    const iqra = students.filter(
        s => s.level === "iqra"
    ).length;

    const advanced = students.filter(
        s => s.level === "quran" || s.level === "kitab"
    ).length;

    const percent = total
        ? Math.round(hadir / total * 100)
        : 0;

    $("#totalStudents").textContent = total;
    $("#attendancePercent").textContent = percent + "%";
    $("#attendanceCount").textContent = hadir + " Santri Hadir";
    $("#iqraCount").textContent = iqra;
    $("#advancedCount").textContent = advanced;

}

function renderStudents() {

    const tbody = $("#studentTable");

    const search = $("#searchStudent").value
        .toLowerCase()
        .trim();

    const filter = $("#filterLevel").value;

    const filtered = students.filter(student => {

        const matchName =
            student.name.toLowerCase().includes(search);

        const matchLevel =
            filter === "all" || student.level === filter;

        return matchName && matchLevel;

    });

    tbody.innerHTML = "";

    filtered.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>

            <td>
                <div class="student-name">
                    <div class="student-initial">
                        ${safeText(student.name.charAt(0).toUpperCase())}
                    </div>
                    ${safeText(student.name)}
                </div>
            </td>

            <td>
                <span class="level-badge">
                    ${levelName(student.level)}
                </span>
            </td>

            <td>
                <div class="progress-cell">
                    <span>${student.progress}%</span>
                    <div class="progress-track">
                        <div style="width:${student.progress}%"></div>
                    </div>
                </div>
            </td>

            <td>
                <div class="attendance-buttons">
                    ${["Hadir","Izin","Sakit","Alpa"].map(status => `
                        <button
                            class="att-btn ${student.attendance === status ? "selected" : ""}"
                            data-status="${status}"
                            data-id="${student.id}">
                            ${status}
                        </button>
                    `).join("")}
                </div>
            </td>

            <td>
                <button class="detail-btn" data-detail="${student.id}">
                    Detail →
                </button>
            </td>
        `;

        tbody.appendChild(row);

    });

    $("#tableInfo").textContent =
        `Menampilkan ${filtered.length} dari ${students.length} santri`;

    renderStudentStats();

}


// Event delegation untuk tombol absensi

$("#studentTable").addEventListener("click", event => {

    const attendanceButton =
        event.target.closest(".att-btn");

    if (attendanceButton) {

        const id = Number(attendanceButton.dataset.id);
        const status = attendanceButton.dataset.status;

        const student = students.find(s => s.id === id);

        if (!student) return;

        student.attendance = status;

        renderStudents();

        return;

    }

    const detailButton =
        event.target.closest("[data-detail]");

    if (detailButton) {

        const id = Number(detailButton.dataset.detail);

        showStudentDetail(id);

    }

});

function showStudentDetail(id) {

    const student = students.find(s => s.id === id);

    if (!student) return;

    $("#detailName").textContent = student.name;

    $("#detailContent").innerHTML = `
        <p><strong>Tingkat:</strong> ${levelName(student.level)}</p>
        <p><strong>Progres:</strong> ${student.progress}%</p>
        <p><strong>Nomor Wali:</strong> ${safeText(student.phone || "-")}</p>
        <p><strong>Kehadiran:</strong> ${student.attendance}</p>
        <p><strong>Catatan Ngaji:</strong></p>
        <p>${safeText(student.note || "Belum ada catatan.")}</p>
    `;

    $("#detailModal").classList.add("show");

}


// Search & filter

$("#searchStudent").addEventListener("input", renderStudents);

$("#filterLevel").addEventListener("change", renderStudents);

$("#attendanceDate").addEventListener("change", () => {

    notify("Tanggal absensi: " + $("#attendanceDate").value);

});


// Tambah santri

$("#addStudent").addEventListener("click", () => {
    $("#addModal").classList.add("show");
});

$("#studentForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = $("#newName").value.trim();
    const level = $("#newLevel").value;
    const phone = $("#newPhone").value.trim();

    if (!name) return;

    students.push({

        id: Date.now(),
        name,
        level,
        progress: 0,
        phone,
        note: "Santri baru. Belum ada catatan pembelajaran.",
        attendance: "Izin"

    });

    saveStudentsToStorage();

    $("#studentForm").reset();

    $("#addModal").classList.remove("show");

    renderStudents();

    notify("Santri berhasil ditambahkan!");

});


// Simpan absensi

$("#saveAttendance").addEventListener("click", () => {

    saveStudentsToStorage();

    notify("Data absensi berhasil disimpan di browser!");

});


// Reset filter

$("#resetAttendance").addEventListener("click", () => {

    $("#searchStudent").value = "";
    $("#filterLevel").value = "all";

    renderStudents();

    notify("Filter berhasil direset.");

});


// Modal close

$$("[data-close]").forEach(button => {

    button.addEventListener("click", () => {

        $("#" + button.dataset.close).classList.remove("show");

    });

});

$$(".modal-overlay").forEach(overlay => {

    overlay.addEventListener("click", event => {

        if (event.target === overlay) {
            overlay.classList.remove("show");
        }

    });

});

renderStudents();


// ==========================================
// 12. INITIALIZE
// ==========================================

navigateTo("learn");

refreshIcons();

console.log("NgajiYuk Dashboard berhasil dijalankan!");
