
"use strict";

/* =====================================================
   NGAJIYUK — IQRO' JILID 6
   Final interactive learning application
===================================================== */

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "ngajiyuk_iqro6_complete_v2";

/* =====================================================
   1. DATA MATERI
===================================================== */

const chapters = [
  {
    title: "Rangkaian Ayat & Ketukan Panjang",
    description: "Membaca rangkaian lebih panjang secara langsung, menjaga kelancaran, dan memperhatikan bacaan mad.",
    focus: "Kelancaran dan mad",
    target: "Baca langsung tanpa mengeja",
    rows: [
      {
        arabic: "بِسْمِ اللّٰهِ الرَّحْمَٰنِ الرَّحِيْمِ",
        type: "Rangkaian bacaan",
        focus: "Kelancaran",
        target: "Baca satu rangkaian",
        note: "Baca rangkaian secara utuh. Perhatikan bacaan panjang pada الرَّحْمَٰنِ dan الرَّحِيْمِ. Jangan memutus bacaan di tengah kata.",
        color: "flow"
      },
      {
        arabic: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ",
        type: "Bacaan panjang",
        focus: "Mad",
        target: "Jaga durasi bacaan",
        note: "Baca dengan alur stabil. Perhatikan panjang pada الْعَالَمِيْنَ dan jangan mempercepat bagian akhir.",
        color: "long"
      },
      {
        arabic: "الرَّحْمَٰنِ الرَّحِيْمِ مَالِكِ يَوْمِ الدِّيْنِ",
        type: "Rangkaian kata",
        focus: "Kelancaran",
        target: "Jaga kesinambungan",
        note: "Baca secara bersambung dengan tempo nyaman. Perhatikan panjang bacaan pada الرَّحْمَٰنِ, الرَّحِيْمِ, dan مَالِكِ.",
        color: "flow"
      },
      {
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ",
        type: "Latihan rangkaian",
        focus: "Mad dan kelancaran",
        target: "Tidak terburu-buru",
        note: "Baca langsung tanpa mengeja. Perhatikan panjang pada إِيَّاكَ dan نَسْتَعِيْنُ.",
        color: "long"
      }
    ],
    labs: [
      {
        title: "Menjaga bacaan panjang",
        desc: "Latih kestabilan bacaan panjang. Jangan memendekkan atau memanjangkan bacaan tanpa dasar kaidah.",
        arabic: "الرَّحْمَٰنِ الرَّحِيْمِ",
        tip: "Jaga panjang sesuai kaidah tajwid dan contoh guru."
      },
      {
        title: "Membaca satu rangkaian",
        desc: "Latih mata mengikuti susunan kata dari awal sampai akhir tanpa mengeja satu huruf demi satu huruf.",
        arabic: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ",
        tip: "Jaga alur suara dan ambil napas pada tempat yang tepat."
      },
      {
        title: "Membaca tanpa tergesa",
        desc: "Baca dengan tempo yang nyaman dan tetap menjaga kejelasan setiap kata.",
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ",
        tip: "Lancar bukan berarti cepat. Utamakan ketepatan."
      }
    ],
    questions: [
      ["Apa sasaran utama latihan rangkaian ayat?", ["Mengeja setiap huruf", "Membaca lancar tanpa mengeja", "Membaca secepat mungkin", "Menghafal nama huruf"], 1, "Iqro' 6 menekankan kemampuan membaca rangkaian secara langsung dan lancar."],
      ["Apa yang perlu dijaga ketika membaca mad?", ["Durasi sesuai kaidah", "Kecepatan setinggi mungkin", "Menghilangkan harakat", "Berhenti di tengah kata"], 0, "Panjang bacaan harus dijaga sesuai kaidah tajwid."],
      ["Bagaimana sikap yang tepat saat membaca rangkaian?", ["Terburu-buru", "Terputus setiap huruf", "Lancar dan terarah", "Mengabaikan tanda baca"], 2, "Bacaan perlu lancar, jelas, dan tetap mengikuti kaidah."],
      ["Apa arti membaca tanpa mengeja?", ["Membaca langsung rangkaian kata", "Menyebut nama setiap huruf", "Membaca huruf secara acak", "Menghilangkan tanda baca"], 0, "Santri dilatih mengenali dan membaca rangkaian secara langsung."]
    ]
  },
  {
    title: "Waqaf vs Washal",
    description: "Membedakan cara membaca ketika berhenti dan ketika menyambung bacaan ke kata berikutnya.",
    focus: "Waqaf dan washal",
    target: "Kenali perubahan akhir kata",
    rows: [
      {
        arabic: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ",
        type: "Latihan waqaf",
        focus: "Waqaf",
        target: "Perhatikan akhir kata",
        note: "Jika berhenti pada الْعَالَمِيْنَ, pelajari perubahan bunyi akhir kata ketika waqaf. Jangan menyamakan cara waqaf dengan washal.",
        color: "stop"
      },
      {
        arabic: "الرَّحْمَٰنِ الرَّحِيْمِ مَالِكِ يَوْمِ الدِّيْنِ",
        type: "Latihan washal",
        focus: "Washal",
        target: "Sambung dengan tepat",
        note: "Ketika disambung, harakat akhir kata dibaca sesuai hubungan dengan kata berikutnya.",
        color: "flow"
      },
      {
        arabic: "مِنْ شَرِّ مَا خَلَقَ",
        type: "Akhir potongan",
        focus: "Tempat berhenti",
        target: "Berhenti dengan benar",
        note: "Latih berhenti pada akhir potongan. Perhatikan perubahan akhir kata sesuai aturan waqaf.",
        color: "stop"
      },
      {
        arabic: "وَاللّٰهُ غَفُوْرٌ رَحِيْمٌ",
        type: "Berhenti dan lanjut",
        focus: "Perbandingan",
        target: "Bedakan waqaf dan washal",
        note: "Bandingkan cara membaca akhir kata ketika berhenti dan ketika diteruskan. Perhatikan konteks dan tanda waqaf.",
        color: "special"
      }
    ],
    labs: [
      {
        title: "Mengenali tempat berhenti",
        desc: "Pahami bahwa berhenti harus mempertimbangkan tanda dan susunan makna, bukan dilakukan sembarangan.",
        arabic: "رَبِّ الْعَالَمِيْنَ",
        tip: "Latih waqaf dengan bimbingan guru."
      },
      {
        title: "Menyambung bacaan",
        desc: "Pertahankan alur bacaan ketika kata diteruskan ke kata berikutnya.",
        arabic: "الرَّحْمَٰنِ الرَّحِيْمِ",
        tip: "Jangan membuat jeda yang tidak diperlukan."
      },
      {
        title: "Membandingkan akhir kata",
        desc: "Amati perbedaan bunyi akhir kata saat berhenti dan saat menyambung.",
        arabic: "الْعَالَمِينَ الرَّحْمَٰنِ",
        tip: "Perubahan akhir kata mengikuti kaidah waqaf dan washal."
      }
    ],
    questions: [
      ["Apa yang dimaksud waqaf?", ["Menyambung bacaan", "Menghentikan bacaan pada tempat tertentu", "Memanjangkan semua huruf", "Mengulang satu ayat"], 1, "Waqaf berarti berhenti pada tempat tertentu dengan memperhatikan kaidahnya."],
      ["Apa yang dimaksud washal?", ["Menyambung bacaan", "Menghapus harakat", "Mengulang bacaan", "Memutus kata"], 0, "Washal adalah meneruskan bacaan ke bagian berikutnya."],
      ["Saat waqaf, apa yang harus diperhatikan?", ["Selalu membaca harakat akhir", "Aturan perubahan akhir kata saat berhenti", "Mempercepat bacaan", "Mengabaikan tanda"], 1, "Cara membaca akhir kata ketika berhenti dapat berbeda dari ketika disambung."],
      ["Apakah semua tanda waqaf memiliki hukum yang sama?", ["Ya, semuanya sama", "Tidak, ada jenis dan ketentuannya", "Semua berarti wajib berhenti", "Semua berarti dilarang berhenti"], 1, "Tanda waqaf memiliki jenis dan ketentuan yang perlu dipelajari."]
    ]
  },
  {
    title: "Tanda Baca & Huruf Khusus",
    description: "Meningkatkan kepekaan terhadap alif kecil, tanda panjang, tanda berhenti, dan bentuk penulisan khusus.",
    focus: "Tanda khusus",
    target: "Teliti sebelum membaca",
    rows: [
      {
        arabic: "هٰذَا كِتَابٌ أَنْزَلْنَاهُ إِلَيْكَ",
        type: "Alif kecil",
        focus: "Alif kecil",
        target: "Kenali tanda di atas huruf",
        note: "Perhatikan alif kecil pada هٰذَا. Tanda tersebut berkaitan dengan cara membaca panjang.",
        color: "special"
      },
      {
        arabic: "اللّٰهُ نُوْرُ السَّمٰوَاتِ وَالْأَرْضِ",
        type: "Tanda panjang",
        focus: "Tanda bacaan",
        target: "Jangan lewatkan tanda",
        note: "Cermati alif kecil dan tanda panjang. Baca berdasarkan kaidah serta riwayat bacaan yang dipelajari.",
        color: "long"
      },
      {
        arabic: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        type: "Susunan huruf",
        focus: "Ketelitian",
        target: "Perhatikan setiap tanda",
        note: "Perhatikan susunan huruf dan tanda baca. Jangan menambahkan bunyi yang tidak sesuai kaidah.",
        color: "special"
      },
      {
        arabic: "مَالِكِ يَوْمِ الدِّيْنِ",
        type: "Bacaan panjang",
        focus: "Mad",
        target: "Jaga durasi bacaan",
        note: "Kenali huruf mad dan jaga durasi bacaannya sesuai kaidah.",
        color: "long"
      }
    ],
    labs: [
      {
        title: "Mengenali alif kecil",
        desc: "Amati tanda alif kecil di atas huruf dan pelajari cara membacanya.",
        arabic: "هٰذَا",
        tip: "Jangan melewatkan tanda kecil di atas huruf."
      },
      {
        title: "Mencermati tanda panjang",
        desc: "Perhatikan tanda yang memengaruhi panjang bacaan.",
        arabic: "السَّمٰوَاتِ",
        tip: "Durasi bacaan mengikuti kaidah, bukan perkiraan semata."
      },
      {
        title: "Membaca dengan teliti",
        desc: "Lihat keseluruhan susunan huruf dan tanda sebelum mulai membaca.",
        arabic: "وَلَمْ يَكُنْ لَهُ",
        tip: "Utamakan ketelitian daripada kecepatan."
      }
    ],
    questions: [
      ["Apa fungsi alif kecil pada contoh هٰذَا?", ["Hiasan tulisan", "Petunjuk bacaan panjang", "Tanda berhenti mutlak", "Pengganti semua harakat"], 1, "Alif kecil merupakan tanda yang berkaitan dengan bacaan panjang."],
      ["Apa kebiasaan yang baik saat menemukan tanda khusus?", ["Mengabaikannya", "Membaca tanpa melihat", "Memperhatikan dan mengikuti kaidah", "Mengganti tanda sesuka hati"], 2, "Tanda khusus perlu dikenali dan dibaca sesuai kaidah."],
      ["Mengapa tanda baca perlu diperhatikan?", ["Agar bacaan tepat", "Agar cepat selesai", "Agar tidak perlu guru", "Agar semua bacaan sama"], 0, "Ketelitian tanda membantu menjaga ketepatan bacaan."],
      ["Apa yang harus dilakukan jika tidak memahami tanda khusus?", ["Menebak sendiri", "Mengabaikan tanda", "Bertanya kepada guru", "Mengubah bacaannya"], 2, "Tanda khusus perlu dipelajari bersama guru."]
    ]
  },
  {
    title: "Napas & Ritme Ayat Menengah",
    description: "Melatih pengaturan napas, kesinambungan bacaan, dan ritme pada rangkaian yang lebih panjang.",
    focus: "Napas dan ritme",
    target: "Jaga alur bacaan",
    rows: [
      {
        arabic: "قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اَللّٰهُ الصَّمَدُ",
        type: "Ritme ayat",
        focus: "Waqaf dan ritme",
        target: "Jaga alur ayat",
        note: "Baca dengan tenang. Perhatikan akhir ayat dan jangan memaksakan napas hingga merusak bacaan.",
        color: "flow"
      },
      {
        arabic: "لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        type: "Rangkaian menengah",
        focus: "Kesinambungan",
        target: "Baca secara terarah",
        note: "Jaga alur antarkata. Tanda ۝ menunjukkan akhir ayat dalam contoh ini.",
        color: "special"
      },
      {
        arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        type: "Kestabilan napas",
        focus: "Napas",
        target: "Jangan tergesa",
        note: "Baca dengan ritme teratur. Jangan mempercepat bagian akhir karena kehabisan napas.",
        color: "flow"
      },
      {
        arabic: "وَالضُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ",
        type: "Panjang bacaan",
        focus: "Mad",
        target: "Jaga ketukan",
        note: "Perhatikan tanda panjang dan jeda akhir ayat. Berlatihlah dengan tempo nyaman.",
        color: "long"
      }
    ],
    labs: [
      {
        title: "Mengatur napas",
        desc: "Siapkan napas sebelum membaca rangkaian dan hindari memutus kata.",
        arabic: "قُلْ هُوَ اللّٰهُ أَحَدٌ",
        tip: "Berhenti pada tempat yang tepat ketika perlu mengambil napas."
      },
      {
        title: "Menjaga ritme",
        desc: "Pertahankan tempo yang nyaman dari awal sampai akhir.",
        arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
        tip: "Tidak perlu cepat; utamakan ketepatan."
      },
      {
        title: "Mengikuti akhir ayat",
        desc: "Kenali batas ayat dan jaga kesinambungan bacaan.",
        arabic: "وَالضُّحَىٰ وَاللَّيْلِ",
        tip: "Perhatikan tanda akhir ayat dan aturan waqaf."
      }
    ],
    questions: [
      ["Kapan sebaiknya mengambil napas?", ["Di tengah kata", "Pada tempat berhenti yang tepat", "Saat membaca huruf mad", "Kapan saja tanpa aturan"], 1, "Pengaturan napas perlu mempertimbangkan tempat berhenti dan makna bacaan."],
      ["Apa yang perlu dijaga pada rangkaian ayat menengah?", ["Ritme dan kesinambungan", "Kecepatan saja", "Suara paling keras", "Berhenti setiap kata"], 0, "Ritme dan kesinambungan membantu bacaan tetap tartil."],
      ["Jika napas hampir habis, apa yang sebaiknya dilakukan?", ["Memaksakan suara", "Mempercepat semua bacaan", "Berhenti pada tempat yang tepat", "Menghilangkan harakat"], 2, "Berhenti perlu dilakukan pada tempat yang tepat, bukan sembarangan."],
      ["Apa arti membaca tartil?", ["Membaca tergesa-gesa", "Membaca jelas dan teratur sesuai kaidah", "Membaca tanpa memperhatikan huruf", "Membaca sekeras mungkin"], 1, "Tartil mengutamakan kejelasan, ketenangan, dan ketepatan."]
    ]
  },
  {
    title: "Potongan Ayat Pilihan",
    description: "Menerapkan kelancaran, panjang bacaan, dan ketelitian tanda pada potongan ayat yang lebih utuh.",
    focus: "Penerapan",
    target: "Baca rangkaian dengan lancar",
    rows: [
      {
        arabic: "وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
        type: "Potongan ayat",
        focus: "Kelancaran",
        target: "Baca tanpa mengeja",
        note: "Baca rangkaian secara utuh. Perhatikan batas ayat dan tempat berhenti.",
        color: "flow"
      },
      {
        arabic: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ",
        type: "Rangkaian panjang",
        focus: "Mad dan tasydid",
        target: "Jaga ketepatan",
        note: "Jaga alur bacaan dan jangan mengeja. Perhatikan panjang pada آمَنُوا serta tasydid pada الَّذِينَ.",
        color: "long"
      },
      {
        arabic: "وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
        type: "Kesinambungan",
        focus: "Tasydid",
        target: "Baca dengan jelas",
        note: "Baca dengan stabil. Perhatikan tasydid dan susunan kata.",
        color: "special"
      },
      {
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        type: "Pengulangan ayat",
        focus: "Kelancaran",
        target: "Jaga setiap pengulangan",
        note: "Jangan sampai pengulangan membuat bacaan terburu-buru. Jaga setiap kata dengan cermat.",
        color: "flow"
      }
    ],
    labs: [
      {
        title: "Baca satu rangkaian",
        desc: "Usahakan membaca potongan secara langsung, jelas, dan tidak mengeja.",
        arabic: "وَالْعَصْرِ إِنَّ الْإِنْسَانَ",
        tip: "Bacalah sesuai tempat waqaf."
      },
      {
        title: "Cermati tasydid",
        desc: "Perhatikan huruf bertasydid saat membaca rangkaian.",
        arabic: "فَإِنَّ مَعَ الْعُسْرِ",
        tip: "Jangan menghilangkan penekanan tasydid."
      },
      {
        title: "Latihan pengulangan",
        desc: "Baca pengulangan ayat dengan ketelitian yang sama.",
        arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        tip: "Jangan mempercepat bacaan karena merasa sudah mengenal teks."
      }
    ],
    questions: [
      ["Apa prioritas pada latihan potongan ayat?", ["Kecepatan", "Kelancaran dan ketepatan", "Menghafal terjemahan saja", "Menghilangkan jeda"], 1, "Latihan menggabungkan kelancaran dan ketepatan bacaan."],
      ["Apa yang perlu diperhatikan ketika menemukan tasydid?", ["Huruf dibaca tanpa penekanan", "Penekanan huruf sesuai kaidah", "Huruf dihilangkan", "Berhenti sebelum huruf"], 1, "Tasydid menunjukkan penekanan/penggandaan huruf sesuai kaidah."],
      ["Bagaimana membaca ayat yang berulang?", ["Asal cepat", "Mengabaikan akhir kata", "Tetap teliti pada setiap pengulangan", "Mengubah harakat"], 2, "Setiap pengulangan tetap harus dibaca dengan teliti."],
      ["Apa yang perlu dilakukan sebelum membaca potongan ayat?", ["Melihat susunan dan tanda baca", "Menutup sebagian teks", "Mengeja semua huruf", "Membaca secepatnya"], 0, "Amati susunan bacaan dan tanda sebelum mulai membaca."]
    ]
  },
  {
    title: "Evaluasi Akhir & Kesiapan Al-Qur'an",
    description: "Gabungkan semua kemampuan sebagai persiapan melangkah menuju pembelajaran Al-Qur'an.",
    focus: "Evaluasi menyeluruh",
    target: "Tartil dan percaya diri",
    rows: [
      {
        arabic: "الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ",
        type: "Evaluasi kelancaran",
        focus: "Kelancaran",
        target: "Baca langsung",
        note: "Baca langsung dengan lancar. Perhatikan bacaan panjang dan tempat berhenti.",
        color: "flow"
      },
      {
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ مَالِكِ يَوْمِ الدِّينِ",
        type: "Evaluasi panjang",
        focus: "Mad",
        target: "Jaga durasi",
        note: "Jaga durasi bacaan panjang sesuai kaidah. Jangan tergesa-gesa.",
        color: "long"
      },
      {
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        type: "Evaluasi rangkaian",
        focus: "Kesinambungan",
        target: "Jelas dan stabil",
        note: "Pertahankan kesinambungan dan kejelasan setiap kata.",
        color: "flow"
      },
      {
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        type: "Evaluasi akhir",
        focus: "Ketelitian",
        target: "Baca dengan tartil",
        note: "Baca dengan tenang, teliti, dan sesuai kaidah. Mintalah guru menyimak bacaanmu.",
        color: "special"
      }
    ],
    labs: [
      {
        title: "Tartil dan percaya diri",
        desc: "Satukan kelancaran, ketepatan, dan ketenangan saat membaca.",
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        tip: "Minta guru menyimak hasil bacaan."
      },
      {
        title: "Pemeriksaan akhir",
        desc: "Periksa panjang bacaan, tanda, dan tempat berhenti.",
        arabic: "الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ",
        tip: "Jadikan ketelitian sebagai kebiasaan."
      },
      {
        title: "Siap menuju Al-Qur'an",
        desc: "Bangun kebiasaan belajar yang konsisten dan terbuka terhadap koreksi guru.",
        arabic: "رَبِّ زِدْنِي عِلْمًا",
        tip: "Terus belajar, berlatih, dan memperbaiki bacaan."
      }
    ],
    questions: [
      ["Apa bekal utama sebelum mulai membaca Al-Qur'an?", ["Hanya membaca cepat", "Kelancaran dan ketepatan sesuai kaidah", "Menghafal semua nama surah", "Membaca tanpa guru"], 1, "Kesiapan membaca Al-Qur'an membutuhkan kelancaran, ketepatan, dan bimbingan."],
      ["Apa yang dilakukan jika belum yakin dengan tempat waqaf?", ["Berhenti sembarangan", "Bertanya dan belajar kepada guru", "Mengabaikan tanda", "Mengubah bacaan"], 1, "Tanda dan tempat waqaf perlu dipelajari dengan bimbingan."],
      ["Apa sikap terbaik setelah menyelesaikan Iqro' 6?", ["Berhenti belajar", "Merasa sempurna", "Melanjutkan belajar Al-Qur'an dengan guru", "Mengabaikan tajwid"], 2, "Iqro' 6 adalah tahap persiapan; pembelajaran Al-Qur'an tetap memerlukan bimbingan."],
      ["Siapa yang sebaiknya menyimak bacaan santri?", ["Tidak perlu siapa pun", "Guru atau pembimbing yang kompeten", "Hanya teman sebaya", "Aplikasi saja"], 1, "Pemeriksaan bacaan oleh guru membantu memastikan makhraj dan kaidah."]
    ]
  }
];

/* =====================================================
   2. DATA PERBANDINGAN WAQAF-WASHAL
===================================================== */

const waqafExamples = [
  {
    stop: "الْعَالَمِينْ",
    join: "الْعَالَمِينَ الرَّحْمَٰنِ",
    stopText: "Contoh tampilan berhenti pada akhir الْعَالَمِينَ. Perhatikan perubahan akhir kata saat waqaf dan kemungkinan mad 'aridh lis-sukun sesuai pilihan panjang bacaan.",
    joinText: "Ketika disambung, akhir الْعَالَمِينَ dibaca sesuai harakat dan hubungan dengan kata berikutnya."
  },
  {
    stop: "الرَّحِيمْ",
    join: "الرَّحِيمِ مَالِكِ",
    stopText: "Ketika berhenti pada الرَّحِيمِ, akhir kata dibaca dengan ketentuan waqaf. Perhatikan kemungkinan mad 'aridh lis-sukun.",
    joinText: "Ketika diteruskan ke مَالِكِ, harakat akhir dibaca sesuai kaidah washal."
  },
  {
    stop: "نَسْتَعِينْ",
    join: "نَسْتَعِينُ اهْدِنَا",
    stopText: "Contoh visual waqaf pada akhir نَسْتَعِينُ. Perhatikan perubahan akhir kata ketika berhenti.",
    joinText: "Ketika bacaan diteruskan, akhir kata mengikuti kaidah washal dan susunan bacaan berikutnya."
  }
];

/* =====================================================
   3. STATE & LOCAL STORAGE
===================================================== */

function defaultState() {
  return {
    points: 0,
    completed: Array(6).fill(false),
    color: true,
    pure: false,
    dark: false,
    sound: true,
    bestScores: Array(6).fill(0),
    quizPassed: Array(6).fill(false)
  };
}

function loadState() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!data || !Array.isArray(data.completed) || data.completed.length !== 6) {
      return defaultState();
    }
    const base = defaultState();
    return {
      ...base,
      ...data,
      completed: data.completed,
      bestScores: Array.isArray(data.bestScores) ? data.bestScores : base.bestScores,
      quizPassed: Array.isArray(data.quizPassed) ? data.quizPassed : base.quizPassed
    };
  } catch (error) {
    console.warn("Data tersimpan tidak dapat dibaca.", error);
    return defaultState();
  }
}

const saved = loadState();

const state = {
  ...saved,
  chapter: 0,
  row: 0,
  mode: "reading",
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizFinished: false,
  studioAnswered: false,
  labIndex: 0,
  audioToken: 0,
  practiceTimer: null,
  practiceRemaining: 30,
  practiceActive: false,
  beatTimer: null,
  toastTimer: null
};

function persist() {
  const data = {
    points: state.points,
    completed: state.completed,
    color: state.color,
    pure: state.pure,
    dark: state.dark,
    sound: state.sound,
    bestScores: state.bestScores,
    quizPassed: state.quizPassed
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Penyimpanan lokal tidak tersedia.", error);
  }
}

function awardPoints(amount, message) {
  state.points += amount;
  $("points").textContent = state.points;
  persist();
  if (message) toast(message);
}

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* =====================================================
   4. UTILITAS
===================================================== */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function arabicNumber(number) {
  return String(number).replace(/\d/g, digit => "٠١٢٣٤٥٦٧٨٩"[digit]);
}

function getCurrentChapter() {
  return chapters[state.chapter];
}

function getCurrentRow() {
  return getCurrentChapter().rows[state.row];
}

/* =====================================================
   5. AUDIO ENGINE
===================================================== */

let audioContext = null;

function getArabicVoice() {
  if (!("speechSynthesis" in window)) return null;

  const voices = window.speechSynthesis.getVoices();
  return voices.find(voice => voice.lang.toLowerCase() === "ar-sa") ||
    voices.find(voice => voice.lang.toLowerCase().startsWith("ar")) ||
    null;
}

function updateAudioStatus(message, busy = false, mode = "") {
  $("audioStatus").textContent = message;
  $("audioStatusDot").classList.toggle("busy", busy);
  if (mode) $("audioModeLabel").textContent = mode;
}

function stopAudio(silent = false) {
  state.audioToken++;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  document.querySelectorAll(".reading-row.playing").forEach(row => {
    row.classList.remove("playing");
  });

  $("wave")?.classList.remove("active");

  updateAudioStatus(
    silent ? "Audio siap digunakan" : "Pemutaran dihentikan",
    false
  );
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function playTone(duration = 650, frequency = 500) {
  if (!state.sound) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      updateAudioStatus("Audio tidak didukung browser", false);
      return;
    }

    if (!audioContext || audioContext.state === "closed") {
      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(180, frequency * 0.72),
      now + duration / 1000
    );

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.10, now + 0.035);
    gain.gain.setValueAtTime(0.10, now + duration / 1000 - 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + duration / 1000);

    await wait(duration + 40);
  } catch (error) {
    console.warn("Web Audio tidak tersedia:", error);
    updateAudioStatus("Audio perangkat tidak dapat diputar", false);
  }
}

function speakText(text, token, rate) {
  return new Promise(async resolve => {
    if (token !== state.audioToken) {
      resolve();
      return;
    }

    if (!state.sound) {
      resolve();
      return;
    }

    const voice = getArabicVoice();

    if ("speechSynthesis" in window && voice) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ar-SA";
      utterance.voice = voice;
      utterance.rate = rate;
      utterance.pitch = 1;

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        resolve();
      };

      utterance.onend = finish;
      utterance.onerror = finish;

      try {
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        console.warn("Speech synthesis gagal:", error);
        finish();
      }
      return;
    }

    updateAudioStatus("Suara Arab tidak tersedia — ketukan latihan aktif", true, "WEB AUDIO");
    await playTone(650, 520);
    if (token === state.audioToken) await playTone(350, 420);
    resolve();
  });
}

async function playSingleText(text) {
  stopAudio(true);
  const token = state.audioToken;
  const rate = Number($("speechSpeed").value);
  const voice = getArabicVoice();

  updateAudioStatus(
    voice ? "Sedang memutar suara Arab..." : "Memutar ketukan latihan...",
    true,
    voice ? "ARABIC VOICE" : "WEB AUDIO"
  );

  await speakText(text, token, rate);

  if (token === state.audioToken) {
    updateAudioStatus("Audio selesai", false);
  }
}

async function playReadingRows(all = false) {
  stopAudio(true);
  const token = state.audioToken;
  const chapter = getCurrentChapter();
  const start = all ? 0 : state.row;
  const end = all ? chapter.rows.length : state.row + 1;
  const rate = Number($("speechSpeed").value);

  for (let index = start; index < end; index++) {
    if (token !== state.audioToken) break;

    state.row = index;
    renderReadingSheet();

    const row = document.querySelector(`[data-row-index="${index}"]`);
    row?.classList.add("playing");
    row?.scrollIntoView({ behavior: "smooth", block: "nearest" });

    updateAudioStatus(
      `Memutar baris ${index + 1} dari ${chapter.rows.length}`,
      true,
      getArabicVoice() ? "ARABIC VOICE" : "WEB AUDIO"
    );

    await speakText(chapter.rows[index].arabic, token, rate);

    if (token !== state.audioToken) break;

    row?.classList.remove("playing");
    if (index < end - 1) await wait(300);
  }

  if (token === state.audioToken) {
    updateAudioStatus("Pemutaran selesai", false);
  }
}

/* =====================================================
   6. RENDER PROGRES & NAVIGASI
===================================================== */

function renderProgress() {
  const completedCount = state.completed.filter(Boolean).length;
  const percentage = Math.round(completedCount / 6 * 100);

  $("progressPercent").textContent = `${percentage}%`;
  $("progressBar").style.width = `${percentage}%`;
  $("progressText").textContent = `${completedCount} dari 6 bab selesai`;
  $("bottomChapter").textContent = `Bab ${state.chapter + 1} dari 6`;
  $("points").textContent = state.points;

  $("streakText").textContent = completedCount === 6
    ? "Seluruh bab telah diselesaikan!"
    : "Sedikit demi sedikit, terus maju.";

  $("completeChapter").disabled = state.completed[state.chapter];
  $("completeChapter").textContent = state.completed[state.chapter]
    ? "✓ Bab selesai"
    : "✓ Tandai selesai";

  $("previousChapter").disabled = state.chapter === 0;
  $("nextChapter").disabled = state.chapter === 5;

  $("graduationCard").classList.toggle("hidden", completedCount !== 6);
}

function renderChapterNav() {
  $("chapterNav").innerHTML = chapters.map((chapter, index) => `
    <button class="chapter-link ${index === state.chapter ? "active" : ""}"
      data-chapter-index="${index}" type="button">
      <span class="chapter-number-small">${String(index + 1).padStart(2, "0")}</span>
      <span class="chapter-name">
        <b>Bab ${index + 1}</b>
        <small>${escapeHTML(chapter.title)}</small>
      </span>
      ${state.completed[index] ? '<span class="chapter-done">✓</span>' : ""}
    </button>
  `).join("");
}

function renderChapterHeader() {
  const chapter = getCurrentChapter();
  $("chapterKicker").textContent = `BAB ${String(state.chapter + 1).padStart(2, "0")} · IQRO' 6`;
  $("chapterTitle").textContent = chapter.title;
  $("chapterDescription").textContent = chapter.description;
  $("chapterNumber").textContent = String(state.chapter + 1).padStart(2, "0");
  $("paperChapter").textContent = arabicNumber(state.chapter + 1);
}

/* =====================================================
   7. MODE LEMBARAN BACA
===================================================== */

function colorize(text, color) {
  const safe = escapeHTML(text);
  if (!state.color) return safe;

  const classes = {
    flow: "mark-flow",
    long: "mark-long",
    stop: "mark-stop",
    special: "mark-special"
  };

  return `<span class="${classes[color] || "mark-flow"}">${safe}</span>`;
}

function renderReadingSheet() {
  const rows = getCurrentChapter().rows;
  state.row = Math.max(0, Math.min(state.row, rows.length - 1));

  $("readingSheet").innerHTML = rows.map((row, index) => `
    <button class="reading-row ${index === state.row ? "selected" : ""}"
      data-row-index="${index}" type="button" dir="rtl">
      <span class="arabic">${colorize(row.arabic, row.color)}</span>
      <span class="row-index">${arabicNumber(index + 1)}</span>
    </button>
  `).join("");

  $("sheetCounter").textContent = `Baris ${state.row + 1} dari ${rows.length}`;
  $("previousSheet").disabled = state.row === 0;
  $("nextSheet").disabled = state.row === rows.length - 1;

  renderInspector();
}

function renderInspector() {
  const row = getCurrentRow();
  $("inspectorArabic").textContent = row.arabic;
  $("inspectorType").textContent = row.type;
  $("inspectorDescription").textContent = row.note;
  $("inspectorFocus").textContent = row.focus;
  $("inspectorTarget").textContent = row.target;
}

$("readingSheet").addEventListener("click", event => {
  const button = event.target.closest("[data-row-index]");
  if (!button) return;

  const index = Number(button.dataset.rowIndex);
  state.row = index;
  renderReadingSheet();
  playSingleText(getCurrentRow().arabic);
});

$("previousSheet").addEventListener("click", () => {
  if (state.row > 0) {
    stopAudio(true);
    state.row--;
    renderReadingSheet();
  }
});

$("nextSheet").addEventListener("click", () => {
  if (state.row < getCurrentChapter().rows.length - 1) {
    stopAudio(true);
    state.row++;
    renderReadingSheet();
  }
});

$("playRow").addEventListener("click", () => playReadingRows(false));
$("playAll").addEventListener("click", () => playReadingRows(true));
$("stopAudio").addEventListener("click", () => stopAudio(false));
$("repeatWord").addEventListener("click", () => playSingleText(getCurrentRow().arabic));

/* =====================================================
   8. LATIHAN MANDIRI
===================================================== */

function stopPracticeTimer() {
  clearInterval(state.practiceTimer);
  state.practiceTimer = null;
  state.practiceActive = false;
}

function resetPracticeDisplay(message) {
  $("practiceButton").textContent = "Mulai";
  $("practiceStatus").textContent = message;
  $("practiceBar").style.width = "0%";
}

$("practiceButton").addEventListener("click", () => {
  if (state.practiceActive) {
    stopPracticeTimer();
    resetPracticeDisplay("Latihan dihentikan. Kamu bisa memulai sesi baru.");
    toast("Sesi latihan dihentikan.");
    return;
  }

  state.practiceActive = true;
  state.practiceRemaining = 30;
  $("practiceButton").textContent = "Batalkan";
  $("practiceStatus").textContent = "Baca mandiri. Sisa waktu 30 detik.";
  $("practiceBar").style.width = "0%";

  state.practiceTimer = setInterval(() => {
    state.practiceRemaining--;
    const elapsed = 30 - state.practiceRemaining;

    $("practiceStatus").textContent =
      `Baca mandiri. Sisa waktu ${state.practiceRemaining} detik.`;
    $("practiceBar").style.width = `${elapsed / 30 * 100}%`;

    if (state.practiceRemaining <= 0) {
      stopPracticeTimer();
      $("practiceButton").textContent = "Mulai lagi";
      $("practiceStatus").textContent = "Sesi selesai. Bagus, terus latih kelancaranmu!";
      awardPoints(10, "+10 poin latihan mandiri!");
      $("practiceBar").style.width = "100%";
    }
  }, 1000);
});

/* =====================================================
   9. MODE STUDIO WAQAF-WASHAL
===================================================== */

function renderStudio() {
  const index = Number($("waqafExample").value);
  const example = waqafExamples[index];

  $("waqafArabic").textContent = example.stop;
  $("washalArabic").textContent = example.join;
  $("waqafExplanation").textContent = example.stopText;
  $("washalExplanation").textContent = example.joinText;

  state.studioAnswered = false;
  $("studioFeedback").textContent = "";
  document.querySelectorAll(".mini-choice").forEach(button => {
    button.classList.remove("correct", "wrong");
    button.disabled = false;
  });
}

$("waqafExample").addEventListener("change", renderStudio);

$("playWaqaf").addEventListener("click", () => {
  playSingleText($("waqafArabic").textContent);
});

$("playWashal").addEventListener("click", () => {
  playSingleText($("washalArabic").textContent);
});

document.querySelectorAll(".mini-choice").forEach(button => {
  button.addEventListener("click", () => {
    if (state.studioAnswered) return;
    state.studioAnswered = true;

    const correct = button.dataset.studioAnswer === "0";
    document.querySelectorAll(".mini-choice").forEach(choice => {
      choice.disabled = true;
      if (choice.dataset.studioAnswer === "0") choice.classList.add("correct");
      else if (choice === button && !correct) choice.classList.add("wrong");
    });

    $("studioFeedback").textContent = correct
      ? "Benar! Ketika diteruskan, bacaan mengikuti aturan washal."
      : "Belum tepat. Jika bacaan diteruskan, perhatikan aturan washal.";

    if (correct) awardPoints(3, "+3 poin pemahaman!");
  });
});

/* =====================================================
   10. MODE LAB RITME
===================================================== */

function renderLabCards() {
  const labs = getCurrentChapter().labs;

  $("labCards").innerHTML = labs.map((lab, index) => `
    <button class="lab-card ${index === state.labIndex ? "active" : ""}"
      data-lab-index="${index}" type="button">
      <b>${escapeHTML(lab.title)}</b>
      <small>${escapeHTML(lab.desc)}</small>
      <div class="arabic" dir="rtl">${escapeHTML(lab.arabic)}</div>
    </button>
  `).join("");

  updateLabStage();
}

function updateLabStage() {
  const lab = getCurrentChapter().labs[state.labIndex];
  $("labArabic").textContent = lab.arabic;
  $("labTitle").textContent = lab.title;
  $("labDescription").textContent = `${lab.desc} ${lab.tip}`;
}

$("labCards").addEventListener("click", event => {
  const button = event.target.closest("[data-lab-index]");
  if (!button) return;

  stopBeat();
  state.labIndex = Number(button.dataset.labIndex);
  renderLabCards();
  playSingleText(getCurrentChapter().labs[state.labIndex].arabic);
});

async function playBeat() {
  stopBeat();
  if (!state.sound) {
    toast("Audio sedang dimatikan.");
    return;
  }

  const tempo = Number($("beatTempo").value);
  const token = state.audioToken;
  $("wave").classList.add("active");
  $("beatStatus").textContent = "Ketukan sedang berjalan";

  let count = 0;
  state.beatTimer = setInterval(async () => {
    if (token !== state.audioToken) {
      stopBeat();
      return;
    }

    count++;
    await playTone(110, count % 2 === 0 ? 650 : 470);

    if (count >= 8) {
      stopBeat();
      $("beatStatus").textContent = "Latihan ketukan selesai";
    }
  }, tempo);
}

function stopBeat() {
  clearInterval(state.beatTimer);
  state.beatTimer = null;
  $("wave").classList.remove("active");
  if ($("beatStatus")) $("beatStatus").textContent = "Siap latihan";
}

$("playBeat").addEventListener("click", playBeat);
$("stopBeat").addEventListener("click", stopBeat);

/* =====================================================
   11. MODE KUIS
===================================================== */

function renderQuiz() {
  const questions = getCurrentChapter().questions;
  const total = questions.length;

  $("quizScore").textContent = state.quizScore;
  $("quizPercent").textContent = `${Math.round(state.quizScore / total * 100)}%`;
  $("quizCounter").textContent = state.quizFinished
    ? `${total} / ${total}`
    : `${state.quizIndex + 1} / ${total}`;

  $("quizProgress").style.width =
    `${(state.quizFinished ? total : state.quizIndex) / total * 100}%`;

  if (state.quizFinished) {
    const passed = state.quizScore >= Math.ceil(total * 0.75);
    const best = Math.max(state.bestScores[state.chapter] || 0, state.quizScore);

    state.bestScores[state.chapter] = best;
    if (passed) state.quizPassed[state.chapter] = true;
    persist();

    $("quizContent").innerHTML = `
      <div class="result-card">
        <h4>${passed ? "Masyaallah, hasil bagus!" : "Tetap semangat belajar!"}</h4>
        <p>Kamu memperoleh ${state.quizScore} dari ${total} jawaban benar. Nilai terbaik bab ini: ${best}/${total}. ${passed ? "Kamu mencapai nilai minimal 75%." : "Coba ulangi materi dan kerjakan kuis sekali lagi."}</p>
        <button id="quizRetryInline" class="btn-primary quiz-next" type="button">Ulangi kuis</button>
        ${state.chapter < 5 ? '<button id="quizNextChapter" class="btn-outline quiz-next" type="button">Bab berikutnya →</button>' : ""}
      </div>
    `;

    $("quizProgress").style.width = "100%";
    $("chapterResult").classList.remove("hidden");
    $("chapterResult").innerHTML = `
      <h4>Ringkasan hasil</h4>
      <p>Skor saat ini: ${state.quizScore}/${total}. Skor terbaik: ${best}/${total}. Status: ${passed ? "Lulus latihan bab" : "Perlu latihan kembali"}.</p>
    `;
    return;
  }

  $("chapterResult").classList.add("hidden");
  const question = questions[state.quizIndex];

  $("quizContent").innerHTML = `
    <h3 class="quiz-question">${escapeHTML(question[0])}</h3>
    <div class="quiz-options">
      ${question[1].map((option, index) => `
        <button class="quiz-option" data-quiz-answer="${index}" type="button">
          ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
        </button>
      `).join("")}
    </div>
    <div id="quizFeedback" class="quiz-feedback" aria-live="polite"></div>
    <button id="quizNextQuestion" class="btn-primary quiz-next hidden" type="button">
      ${state.quizIndex === total - 1 ? "Lihat hasil" : "Soal berikutnya →"}
    </button>
  `;
}

function answerQuiz(selected) {
  if (state.quizAnswered || state.quizFinished) return;

  const question = getCurrentChapter().questions[state.quizIndex];
  const correctAnswer = question[2];
  const isCorrect = selected === correctAnswer;
  state.quizAnswered = true;

  document.querySelectorAll(".quiz-option").forEach((button, index) => {
    button.disabled = true;
    if (index === correctAnswer) button.classList.add("correct");
    if (index === selected && !isCorrect) button.classList.add("wrong");
  });

  if (isCorrect) {
    state.quizScore++;
    awardPoints(5, "+5 poin — jawaban benar!");
  } else {
    toast("Belum tepat. Baca pembahasannya, ya.");
  }

  $("quizScore").textContent = state.quizScore;
  $("quizPercent").textContent =
    `${Math.round(state.quizScore / getCurrentChapter().questions.length * 100)}%`;

  const feedback = $("quizFeedback");
  feedback.className = `quiz-feedback show ${isCorrect ? "good" : "bad"}`;
  feedback.innerHTML =
    `<b>${isCorrect ? "Benar!" : "Belum tepat."}</b> ${escapeHTML(question[3])}`;

  $("quizNextQuestion").classList.remove("hidden");
}

$("quizContent").addEventListener("click", event => {
  const answer = event.target.closest("[data-quiz-answer]");
  if (answer) {
    answerQuiz(Number(answer.dataset.quizAnswer));
    return;
  }

  if (event.target.closest("#quizNextQuestion")) {
    state.quizIndex++;
    state.quizAnswered = false;
    if (state.quizIndex >= getCurrentChapter().questions.length) {
      state.quizFinished = true;
    }
    renderQuiz();
    return;
  }

  if (event.target.closest("#quizRetryInline")) {
    restartQuiz();
    return;
  }

  if (event.target.closest("#quizNextChapter")) {
    changeChapter(state.chapter + 1);
  }
});

function restartQuiz() {
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
  state.quizFinished = false;
  renderQuiz();
  toast("Kuis dimulai ulang.");
}

$("restartQuiz").addEventListener("click", restartQuiz);

/* =====================================================
   12. MODE & PREFERENSI
===================================================== */

function setMode(mode) {
  const validModes = ["reading", "studio", "lab", "quiz"];
  if (!validModes.includes(mode)) return;

  state.mode = mode;

  document.querySelectorAll(".mode-tab").forEach(button => {
    button.classList.toggle("active", button.dataset.mode === mode);
    button.setAttribute("aria-selected", String(button.dataset.mode === mode));
  });

  document.querySelectorAll(".mode-panel").forEach(panel => {
    panel.classList.add("hidden");
  });

  $(`mode-${mode}`).classList.remove("hidden");
}

document.querySelectorAll(".mode-tab").forEach(button => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

function applyPreferences() {
  document.body.classList.toggle("dark", state.dark);
  document.body.classList.toggle("pure-mode", state.pure);
  document.body.classList.toggle("no-color", !state.color);

  $("colorToggle").classList.toggle("active", state.color);
  $("pureToggle").classList.toggle("active", state.pure);
  $("themeToggle").classList.toggle("active", state.dark);
  $("soundToggle").classList.toggle("active", state.sound);

  $("colorToggle").innerHTML = `🎨 Warna panduan <b>${state.color ? "ON" : "OFF"}</b>`;
  $("pureToggle").innerHTML = `📖 Baca murni <b>${state.pure ? "ON" : "OFF"}</b>`;
  $("themeToggle").textContent = state.dark ? "☀️ Mode terang" : "🌙 Mode malam";
  $("soundToggle").innerHTML = `🔊 Audio <b>${state.sound ? "ON" : "OFF"}</b>`;

  $("dialogColor").textContent = state.color ? "ON" : "OFF";
  $("dialogPure").textContent = state.pure ? "ON" : "OFF";
  $("dialogTheme").textContent = state.dark ? "ON" : "OFF";
  $("dialogSound").textContent = state.sound ? "ON" : "OFF";
}

function togglePreference(key) {
  state[key] = !state[key];
  applyPreferences();
  persist();

  if (key === "color") renderReadingSheet();

  if (key === "sound" && !state.sound) {
    stopAudio(true);
    stopBeat();
  }
}

$("colorToggle").addEventListener("click", () => togglePreference("color"));
$("pureToggle").addEventListener("click", () => togglePreference("pure"));
$("themeToggle").addEventListener("click", () => togglePreference("dark"));
$("soundToggle").addEventListener("click", () => togglePreference("sound"));

$("dialogColor").addEventListener("click", () => togglePreference("color"));
$("dialogPure").addEventListener("click", () => togglePreference("pure"));
$("dialogTheme").addEventListener("click", () => togglePreference("dark"));
$("dialogSound").addEventListener("click", () => togglePreference("sound"));

$("settingsButton").addEventListener("click", () => {
  const dialog = $("settingsDialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else toast("Pengaturan tersedia melalui tombol di halaman utama.");
});

$("resetProgress").addEventListener("click", () => {
  const confirmed = window.confirm(
    "Yakin ingin menghapus seluruh poin, progres bab, dan nilai kuis di perangkat ini?"
  );
  if (!confirmed) return;

  const preferences = {
    color: state.color,
    pure: state.pure,
    dark: state.dark,
    sound: state.sound
  };

  Object.assign(state, defaultState(), preferences);
  state.chapter = 0;
  state.row = 0;
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
  state.quizFinished = false;
  persist();
  applyPreferences();
  renderAll();
  $("settingsDialog").close();
  toast("Progres berhasil direset.");
});

/* =====================================================
   13. NAVIGASI BAB
===================================================== */

function stopAllActivities() {
  stopAudio(true);
  stopBeat();
  stopPracticeTimer();
  resetPracticeDisplay("Baca sendiri, lalu selesaikan sesi untuk mendapatkan poin.");
}

function changeChapter(index) {
  if (index < 0 || index >= chapters.length) return;

  stopAllActivities();

  state.chapter = index;
  state.row = 0;
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
  state.quizFinished = false;
  state.labIndex = 0;

  renderAll();
  setMode("reading");
  toast(`Membuka Bab ${index + 1}`);
}

$("chapterNav").addEventListener("click", event => {
  const button = event.target.closest("[data-chapter-index]");
  if (button) changeChapter(Number(button.dataset.chapterIndex));
});

$("previousChapter").addEventListener("click", () => {
  changeChapter(state.chapter - 1);
});

$("nextChapter").addEventListener("click", () => {
  changeChapter(state.chapter + 1);
});

$("completeChapter").addEventListener("click", () => {
  if (state.completed[state.chapter]) return;

  state.completed[state.chapter] = true;
  persist();
  awardPoints(20, "+20 poin — bab berhasil diselesaikan!");
  renderChapterNav();
  renderProgress();

  if (state.completed.every(Boolean)) {
    toast("Masyaallah! Seluruh bab Iqro' 6 selesai.");
  }
});

/* =====================================================
   14. VISIBILITY & INITIALIZATION
===================================================== */

function renderAll() {
  renderChapterHeader();
  renderChapterNav();
  renderReadingSheet();
  renderStudio();
  renderLabCards();
  renderQuiz();
  renderProgress();
  applyPreferences();
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopAudio(true);
    stopBeat();

    if (state.practiceActive) {
      stopPracticeTimer();
      resetPracticeDisplay("Latihan dijeda karena halaman tidak aktif.");
    }
  }
});

function initApp() {
  renderAll();
  setMode("reading");

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  updateAudioStatus(
    getArabicVoice()
      ? "Suara Arab tersedia"
      : "Suara Arab belum tersedia — fallback ketukan siap",
    false,
    getArabicVoice() ? "ARABIC VOICE" : "WEB AUDIO"
  );
}

initApp();
