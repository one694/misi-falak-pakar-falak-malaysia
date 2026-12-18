import { Language } from '../types/falak';

export interface UIBundle {
  appTitle: string;
  appSubtitle: string;
  appTagline: string;
  nav: {
    home: string;
    intro: string;
    missions: string;
    achievements: string;
    references: string;
    about: string;
    feedback: string;
  };
  languageLabel: string;
  languageNames: Record<Language, string>;
  hero: {
    kicker: string;
    narrative: string;
    audienceHeading: string;
    audiences: string[];
    startAdventureBtn: string;
    learnFalakBtn: string;
    progressLabel: string;
    missionsCompletedOf: string;
    scoreLabel: string;
    officerBadge: string;
  };
  homeSections: {
    overviewHeading: string;
    overviewDesc: string;
    fourPillars: {
      title: string;
      desc: string;
      missionNum: string;
    }[];
    groupHeading: string;
    groupSubtitle: string;
    membersHeading: string;
    matricLabel: string;
  };
  introPage: {
    pageTitle: string;
    pageLead: string;
    definitionTitle: string;
    definitionBody: string;
    worshipTitle: string;
    worshipBody: string;
    applicationsHeading: string;
    applications: {
      title: string;
      body: string;
    }[];
    institutionsHeading: string;
    institutions: {
      name: string;
      role: string;
    }[];
    proceedToMissions: string;
  };
  dashboard: {
    pageTitle: string;
    pageSubtitle: string;
    freeExploreLabel: string;
    freeExploreDesc: string;
    freeExploreOn: string;
    freeExploreOff: string;
    scoringTitle: string;
    scoringRules: string[];
    totalScoreLabel: string;
    overallProgress: string;
    resetProgressBtn: string;
    statusLocked: string;
    statusUnlocked: string;
    statusInProgress: string;
    statusCompleted: string;
    unlockRequirement: string;
    startMission: string;
    continueMission: string;
    revisitMission: string;
    badgeLabel: string;
    missionPrefix: string;
    pointsUnit: string;
    viewCertificateBanner: string;
    viewCertificateBtn: string;
  };
  missionWorkspace: {
    backToDashboard: string;
    missionLabel: string;
    steps: {
      narrative: string;
      objectives: string;
      notes: string;
      simulation: string;
      quiz: string;
      summary: string;
      references: string;
    };
    stepInstructionSim: string;
    stepInstructionQuiz: string;
    quizQuestionOf: string;
    submitAnswer: string;
    retryQuestion: string;
    correctLabel: string;
    incorrectLabel: string;
    nextMissionBtn: string;
    finishToCertificateBtn: string;
    missionCompleteBanner: string;
    simDoneTag: string;
    simPendingTag: string;
    pointsEarnedLabel: string;
    educationalDisclaimer: string;
  };
  achievementsPage: {
    pageTitle: string;
    pageSubtitle: string;
    congratsHeadline: string;
    lockedHeadline: string;
    lockedBody: string;
    goToMissionsBtn: string;
    totalScore: string;
    completionPct: string;
    badgesHeading: string;
    badgeEarned: string;
    badgeLocked: string;
    certificateSectionTitle: string;
    nameInputLabel: string;
    nameInputPlaceholder: string;
    defaultRecipient: string;
    printPdfBtn: string;
    certHeader: string;
    certTitle: string;
    certAwardedTo: string;
    certBody: string;
    certScoreLabel: string;
    certDateLabel: string;
    certCourseLabel: string;
    certDisclaimer: string;
  };
  referencesPage: {
    pageTitle: string;
    pageSubtitle: string;
    filterAll: string;
    missionFilterPrefix: string;
    institutionLabel: string;
    yearLabel: string;
    topicLabel: string;
    visitSource: string;
    academicIntegrityTitle: string;
    academicIntegrityBody: string;
  };
  aboutPage: {
    pageTitle: string;
    pageSubtitle: string;
    courseContextTitle: string;
    courseContextBody: string;
    teamListTitle: string;
    projectGoalsTitle: string;
    projectGoals: string[];
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  resetModal: {
    title: string;
    message: string;
    confirmBtn: string;
    cancelBtn: string;
  };
  toast: {
    badgeUnlocked: string;
    missionUnlocked: string;
    progressReset: string;
  };
  footer: {
    copyright: string;
    disclaimerShort: string;
  };
  feedbackPage: {
    pageTitle: string;
    intro: string;
    privacyNote: string;
    requiredNote: string;
    requiredTag: string;
    optionalTag: string;
    questionPrefix: string;
    q1Title: string;
    starLabels: Record<1 | 2 | 3 | 4 | 5, string>;
    starShort: string;
    q2Title: string;
    q3Title: string;
    q4Title: string;
    q5Title: string;
    likertOptions: {
      strongly_agree: string;
      agree: string;
      neutral: string;
      disagree: string;
      strongly_disagree: string;
    };
    q6Title: string;
    missionOptions: {
      1: string;
      2: string;
      3: string;
      4: string;
    };
    q7Title: string;
    q7Placeholder: string;
    submitBtn: string;
    submittingBtn: string;
    submittedBtn: string;
    validationSummary: string;
    fieldRequiredError: string;
    thankYouTitle: string;
    thankYouMessage: string;
    endpointNotConnectedTitle: string;
    endpointNotConnectedBody: string;
    endpointErrorTitle: string;
    endpointErrorBody: string;
    retrySubmitBtn: string;
    copyBtn: string;
    copiedConfirm: string;
    downloadTxtBtn: string;
    downloadJsonBtn: string;
    downloadedConfirm: string;
    previewHeading: string;
    resetFormBtn: string;
    homeCardCta: string;
    dashboardBannerTitle: string;
    dashboardBannerDesc: string;
    dashboardBannerBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, UIBundle> = {
  bm: {
    appTitle: 'MISI FALAK',
    appSubtitle: 'PAKAR FALAK MALAYSIA',
    appTagline: 'Meneroka Ilmu Falak, Menguasai Rahsia Alam.',
    nav: {
      home: 'Laman Utama',
      intro: 'Pengenalan Ilmu Falak',
      missions: 'Misi Falak',
      achievements: 'Pencapaian',
      references: 'Rujukan',
      about: 'Tentang Kami',
      feedback: 'Maklum Balas',
    },
    languageLabel: 'Bahasa',
    languageNames: {
      bm: 'Bahasa Melayu',
      en: 'English',
      ar: 'العربية',
    },
    hero: {
      kicker: 'Simulasi Akademik Ilmu Falak · UniSZA',
      narrative:
        'Selamat datang, bakal Pegawai Falak! Anda telah dipilih untuk menyertai misi khas bagi menguasai ilmu falak. Selesaikan empat cabaran utama yang berkaitan dengan pengurusan falak di Malaysia. Buktikan kemampuan anda untuk menjadi Pakar Falak Malaysia!',
      audienceHeading: 'Sasaran Pengguna',
      audiences: [
        'Pelajar universiti',
        'Pelajar pengajian Islam & ilmu falak',
        'Masyarakat umum yang berminat dengan astronomi Islam',
        'Pengguna berbahasa Melayu, Inggeris & Arab',
      ],
      startAdventureBtn: 'MULA PENGEMBARAAN',
      learnFalakBtn: 'MENGENALI ILMU FALAK',
      progressLabel: 'Kemajuan Misi Anda',
      missionsCompletedOf: 'misi diselesaikan',
      scoreLabel: 'Jumlah Skor',
      officerBadge: 'Calon Pegawai Falak',
    },
    homeSections: {
      overviewHeading: 'Empat Teras Cabaran Falak di Malaysia',
      overviewDesc:
        'Setiap misi menggabungkan nota ringkas yang sahih, simulasi astronomi interaktif, aktiviti amali dan kuiz penilaian kendiri.',
      fourPillars: [
        {
          missionNum: 'Misi 01',
          title: 'Penentuan Arah Kiblat',
          desc: 'Kuasai konsep azimut dari utara benar, perbezaan utara magnet dan penggunaan teodolit dalam penentuan arah Kaabah di Malaysia.',
        },
        {
          missionNum: 'Misi 02',
          title: 'Penentuan Waktu Solat',
          desc: 'Teroka hubungan kedudukan matahari, ufuk dan panjang bayang terhadap fajar sadiq, syuruk, zuhur, asar, maghrib dan isyak.',
        },
        {
          missionNum: 'Misi 03',
          title: 'Cerapan Anak Bulan (Hilal)',
          desc: 'Fahami konsep hisab, rukyah dan kriteria Imkanur Rukyah MABIMS Malaysia bagi permulaan bulan Hijri.',
        },
        {
          missionNum: 'Misi 04',
          title: 'Fenomena Gerhana',
          desc: 'Siasat penjajaran Matahari–Bumi–Bulan, bayang umbra-penumbra serta kecondongan orbit bulan 5.1° yang mengawal kejadian gerhana.',
        },
      ],
      groupHeading: 'Maklumat Kumpulan Akademik',
      groupSubtitle: 'Dibangunkan sebagai tugasan kumpulan akademik bagi subjek Pengurusan Falak di Malaysia.',
      membersHeading: 'Ahli Kumpulan Projek',
      matricLabel: 'No. Matrik',
    },
    introPage: {
      pageTitle: 'Pengenalan Ilmu Falak',
      pageLead:
        'Ilmu falak merupakan cabang ilmu sains Islam yang mengkaji pergerakan dan kedudukan jasad samawi secara sistematik bagi memenuhi keperluan ibadat serta pengurusan takwim umat Islam.',
      definitionTitle: 'Apakah itu Ilmu Falak?',
      definitionBody:
        'Dari sudut bahasa, perkataan falak bermaksud orbit atau edaran jasad di angkasa. Secara istilah, Ilmu Falak (Astronomi Islam) ialah kajian saintifik tentang jasad langit seperti Matahari, Bulan dan bintang melalui cerapan dan hitungan matematik (hisab) untuk menentukan arah, masa dan fenomena cakerawala.',
      worshipTitle: 'Kaitan Ilmu Falak dengan Ibadat Umat Islam',
      worshipBody:
        'Pelbagai ibadat fardu dan sunat dalam Islam berkait rapat dengan fenomena astronomi yang tepat: menghadap kiblat ketika solat, masuknya lima waktu solat harian berpandukan kedudukan matahari, permulaan puasa Ramadan, Hari Raya Aidilfitri dan Zulhijjah berpandukan peredaran bulan, serta pelaksanaan solat sunat gerhana.',
      applicationsHeading: 'Empat Aplikasi Utama dalam Kehidupan Harian',
      applications: [
        {
          title: 'Penentuan Arah Kiblat',
          body: 'Menggunakan koordinat geografi dan trigonometri sfera bagi mengira sudut azimut tepat menuju Kaabah di Masjidil Haram, Makkah.',
        },
        {
          title: 'Penentuan Waktu Solat',
          body: 'Menjejak kedudukan altitud matahari dan panjang bayang di atas permukaan Bumi untuk menetapkan waktu Subuh, Zuhur, Asar, Maghrib dan Isyak serta waktu Syuruk.',
        },
        {
          title: 'Cerapan Hilal & Takwim Hijri',
          body: 'Menggabungkan kiraan hisab dan cerapan optik (rukyah) berpandukan kriteria Imkanur Rukyah bagi memastikan ketepatan bulan-bulan Hijri.',
        },
        {
          title: 'Ramalan & Cerapan Gerhana',
          body: 'Meramal masa dan laluan gerhana matahari serta gerhana bulan supaya umat Islam dapat bersedia menunaikan solat sunat Kusuf dan Khusuf dengan selamat.',
        },
      ],
      institutionsHeading: 'Peranan Institusi Pengurusan Falak di Malaysia',
      institutions: [
        {
          name: 'Jabatan Kemajuan Islam Malaysia (JAKIM)',
          role: 'Menyelaras dasar falak syarie peringkat kebangsaan, menerbitkan jadual waktu solat rasmi melalui Portal e-Solat, serta menyelaras keputusan takwim Hijri bersama jawatankuasa pakar.',
        },
        {
          name: 'Jabatan Mufti Negeri-negeri Malaysia',
          role: 'Menguruskan unit falak negeri, mengendalikan stesen cerapan hilal rasmi, menentusahkan arah kiblat masjid dan surau, serta mengeluarkan panduan hukum falak negeri.',
        },
        {
          name: 'Jabatan Ukur dan Pemetaan Malaysia (JUPEM)',
          role: 'Membekalkan kepakaran data geodetik, koordinat tepat dan cerapan astronomi daratan bagi menyokong penentuan arah kiblat serta kedudukan stesen cerapan.',
        },
        {
          name: 'Agensi Angkasa Malaysia (MYSA)',
          role: 'Menyokong penyelidikan sains angkasa, pendidikan astronomi awam, dan pemantauan fenomena cakerawala seperti gerhana dan fasa bulan di Malaysia.',
        },
      ],
      proceedToMissions: 'Teruskan ke Papan Misi Falak',
    },
    dashboard: {
      pageTitle: 'Papan Misi: Empat Misi Falak',
      pageSubtitle:
        'Lengkapkan keempat-empat misi di bawah untuk membuka pencapaian tertinggi dan menerima sijil pendidikan Pakar Falak Malaysia.',
      freeExploreLabel: 'Mod Penerokaan Bebas',
      freeExploreDesc:
        'Benarkan akses terus ke semua empat misi tanpa sekatan turutan (sesuai untuk pensyarah dan penilai).',
      freeExploreOn: 'Mod Penerokaan Bebas: Aktif',
      freeExploreOff: 'Mod Turutan Misi: Aktif',
      scoringTitle: 'Sistem Pemarkahan Telus (Maksimum 100 Mata)',
      scoringRules: [
        'Setiap misi menyumbang maksimum 25 mata: 10 mata daripada simulasi interaktif dan 15 mata daripada 5 soalan kuiz (3 mata setiap soalan).',
        'Jawapan yang salah boleh dicuba semula dengan maklum balas serta-merta.',
        'Percubaan berulang tidak menambah mata melebihi had maksimum 25 mata bagi setiap misi.',
        'Lencana pencapaian dianugerahkan apabila simulasi dan semua soalan kuiz misi tersebut telah diselesaikan.',
      ],
      totalScoreLabel: 'Skor Semasa',
      overallProgress: 'Kemajuan Keseluruhan',
      resetProgressBtn: 'Set Semula Kemajuan',
      statusLocked: 'Terkunci',
      statusUnlocked: 'Terbuka',
      statusInProgress: 'Sedang Dijalankan',
      statusCompleted: 'Selesai',
      unlockRequirement: 'Lengkapkan misi sebelumnya atau aktifkan Mod Penerokaan Bebas untuk membuka.',
      startMission: 'Mula Misi',
      continueMission: 'Teruskan Misi',
      revisitMission: 'Ulang Kaji Misi',
      badgeLabel: 'Lencana',
      missionPrefix: 'Misi',
      pointsUnit: 'mata',
      viewCertificateBanner: 'Tahniah! Semua 4 misi telah selesai. Sijil Pendidikan Pakar Falak Malaysia anda telah sedia.',
      viewCertificateBtn: 'Lihat Pencapaian & Sijil',
    },
    missionWorkspace: {
      backToDashboard: 'Kembali ke Papan Misi',
      missionLabel: 'Misi',
      steps: {
        narrative: '1. Pengenalan Misi',
        objectives: '2. Objektif Pembelajaran',
        notes: '3. Nota Ringkas',
        simulation: '4. Simulasi Interaktif',
        quiz: '5–6. Cabaran Kuiz & Maklum Balas',
        summary: '7. Rumusan Pembelajaran',
        references: '8. Rujukan',
      },
      stepInstructionSim: 'Arahan: Lengkapkan aktiviti simulasi di bawah untuk memperoleh 10 mata simulasi bagi misi ini.',
      stepInstructionQuiz:
        'Arahan: Jawab semua 5 soalan kuiz di bawah. Pilih jawapan dan tekan semak untuk menerima penjelasan terperinci.',
      quizQuestionOf: 'Soalan',
      submitAnswer: 'Semak Jawapan',
      retryQuestion: 'Cuba Semula',
      correctLabel: 'Jawapan Tepat',
      incorrectLabel: 'Kurang Tepat — Cuba Lagi',
      nextMissionBtn: 'Teruskan ke Misi Seterusnya',
      finishToCertificateBtn: 'Lihat Sijil & Pencapaian Akhir',
      missionCompleteBanner: 'Misi Diselesaikan! Lencana pencapaian telah direkodkan.',
      simDoneTag: 'Simulasi Selesai (10/10 mata)',
      simPendingTag: 'Simulasi Belum Selesai (0/10 mata)',
      pointsEarnedLabel: 'Mata Misi',
      educationalDisclaimer:
        'Aktiviti simulasi ini direka khusus untuk tujuan pendidikan dan tidak menggantikan ukuran rasmi atau pengisytiharan berautoriti pihak berkuasa falak Malaysia.',
    },
    achievementsPage: {
      pageTitle: 'Pencapaian & Sijil Pendidikan',
      pageSubtitle: 'Rekod lencana kehormat dan pengiktirafan dalam aplikasi bagi calon Pegawai Falak.',
      congratsHeadline:
        'TAHNIAH! ANDA TELAH BERJAYA MENYELESAIKAN MISI FALAK DAN LAYAK DIGELAR PAKAR FALAK MALAYSIA!',
      lockedHeadline: 'Lengkapkan Kesemua Empat Misi Untuk Membuka Sijil Akhir',
      lockedBody:
        'Anda perlu melengkapkan simulasi dan kuiz bagi Misi 1 hingga Misi 4 untuk menjana Sijil Pencapaian Pendidikan Pakar Falak Malaysia.',
      goToMissionsBtn: 'Pergi ke Papan Misi',
      totalScore: 'Jumlah Skor',
      completionPct: 'Peratus Penyiapan',
      badgesHeading: 'Koleksi Lencana Pencapaian Falak',
      badgeEarned: 'Diperoleh',
      badgeLocked: 'Belum Diperoleh',
      certificateSectionTitle: 'Sijil Pencapaian Pendidikan Dalam Aplikasi',
      nameInputLabel: 'Nama Penerima pada Sijil (Pilihan)',
      nameInputPlaceholder: 'Masukkan nama anda di sini',
      defaultRecipient: 'Pegawai Falak Muda Malaysia',
      printPdfBtn: 'Cetak / Simpan sebagai PDF',
      certHeader: 'PENCAPAIAN PENDIDIKAN DALAM APLIKASI · MISI FALAK',
      certTitle: 'SIJIL PENGHARGAAN PAKAR FALAK MALAYSIA',
      certAwardedTo: 'Dengan ini dianugerahkan kepada',
      certBody:
        'kerana telah berjaya menyelesaikan kesemua empat misi pembelajaran interaktif Ilmu Falak merangkumi Penentuan Arah Kiblat, Penentuan Waktu Solat, Cerapan Anak Bulan (Hilal) dan Fenomena Gerhana dalam aplikasi pendidikan Misi Falak.',
      certScoreLabel: 'Skor Akhir',
      certDateLabel: 'Tarikh Tamat',
      certCourseLabel: 'Konteks Akademik',
      certDisclaimer:
        'Penafian Penting: Sijil ini merupakan pengiktirafan pendidikan dalam aplikasi sahaja dan BUKAN kelayakan profesional, tauliah, atau pengesahan rasmi yang dikeluarkan oleh Universiti Sultan Zainal Abidin (UniSZA) mahupun pihak berkuasa agama di Malaysia.',
    },
    referencesPage: {
      pageTitle: 'Rujukan & Sumber Berautoriti',
      pageSubtitle:
        'Senarai sumber institusi rasmi Malaysia dan rujukan saintifik astronomi yang menyokong kandungan pendidikan aplikasi ini.',
      filterAll: 'Semua Misi',
      missionFilterPrefix: 'Misi',
      institutionLabel: 'Institusi / Penerbit',
      yearLabel: 'Tahun',
      topicLabel: 'Liputan Topik',
      visitSource: 'Layari Sumber Rasmi',
      academicIntegrityTitle: 'Komitmen Integriti Akademik',
      academicIntegrityBody:
        'Tajuk penerbitan rasmi dan pautan URL asal dikekalkan tanpa perubahan apabila bahasa ditukar. Bagi sumber garis panduan bercetak atau pekeliling teknikal yang memerlukan rujukan khusus edisi, nota semakan manual disediakan dengan jelas.',
    },
    aboutPage: {
      pageTitle: 'Tentang Kami',
      pageSubtitle: 'Profil akademik pasukan pembangun dan matlamat pendidikan aplikasi Misi Falak.',
      courseContextTitle: 'Konteks Kursus Akademik',
      courseContextBody:
        'Aplikasi web pendidikan pelbagai bahasa ini dibangunkan sebagai projek kumpulan bagi kursus Pengurusan Falak di Malaysia di Universiti Sultan Zainal Abidin (UniSZA) bagi memperkasakan literasi astronomi Islam melalui simulasi interaktif yang tepat dan mesra pengguna.',
      teamListTitle: 'Senarai Ahli Kumpulan',
      projectGoalsTitle: 'Objektif Pembangunan Aplikasi',
      projectGoals: [
        'Menyampaikan asas Ilmu Falak di Malaysia secara tepat, berstruktur dan mudah difahami oleh pelajar universiti serta orang awam.',
        'Menyediakan simulasi interaktif bagi arah kiblat, pergerakan matahari waktu solat, cerapan hilal Imkanur Rukyah MABIMS dan mekanik gerhana.',
        'Menawarkan kebolehcapaian penuh dalam Bahasa Melayu, Bahasa Inggeris dan Bahasa Arab (susun atur RTL tepat) tanpa memerlukan pendaftaran akaun atau sambungan API berbayar.',
      ],
      disclaimerTitle: 'Skop Simulasi Pendidikan',
      disclaimerBody:
        'Semua kiraan dan paparan simulasi di dalam aplikasi ini adalah model pendidikan bagi tujuan pembelajaran konsep. Untuk waktu solat rasmi, pengesahan arah kiblat premis dan pengisytiharan anak bulan di Malaysia, pengguna hendaklah sentiasa merujuk Portal e-Solat JAKIM, Jabatan Mufti Negeri dan Penyimpan Mohor Besar Raja-Raja.',
    },
    resetModal: {
      title: 'Set Semula Semua Kemajuan?',
      message:
        'Tindakan ini akan memadamkan semua skor misi, jawapan kuiz, lencana pencapaian dan status penyiapan yang disimpan dalam pelayar ini. Adakah anda pasti mahu meneruskan?',
      confirmBtn: 'Ya, Set Semula',
      cancelBtn: 'Batal',
    },
    toast: {
      badgeUnlocked: 'Lencana Baharu Diperoleh',
      missionUnlocked: 'Misi Seterusnya Dibuka',
      progressReset: 'Semua kemajuan telah diset semula.',
    },
    footer: {
      copyright: 'Misi Falak: Pakar Falak Malaysia · Projek Akademik Pengurusan Falak di Malaysia (UniSZA)',
      disclaimerShort: 'Simulasi pendidikan kendiri — rujuk JAKIM & Jabatan Mufti untuk data falak rasmi Malaysia.',
    },
    feedbackPage: {
      pageTitle: 'Maklum Balas & Penilaian Pengguna',
      intro:
        'Terima kasih kerana menggunakan aplikasi MISI FALAK: PAKAR FALAK MALAYSIA. Kami menghargai maklum balas anda untuk membantu meningkatkan kualiti aplikasi dan pengalaman pembelajaran ilmu falak.',
      privacyNote:
        'Penilaian ini tidak mengumpul maklumat peribadi sensitif (tidak perlu nama penuh, nombor matrik, nombor telefon atau e-mel).',
      requiredNote: 'Soalan 1 hingga 6 wajib diisi sebelum penghantaran.',
      requiredTag: 'Wajib',
      optionalTag: 'Pilihan',
      questionPrefix: 'Soalan',
      q1Title: 'Bagaimanakah penilaian keseluruhan anda terhadap aplikasi ini?',
      starLabels: {
        1: '1 Bintang: Sangat Tidak Memuaskan',
        2: '2 Bintang: Tidak Memuaskan',
        3: '3 Bintang: Sederhana',
        4: '4 Bintang: Memuaskan',
        5: '5 Bintang: Sangat Memuaskan',
      },
      starShort: 'Bintang',
      q2Title: 'Adakah reka bentuk aplikasi ini menarik dan mudah digunakan?',
      q3Title: 'Adakah kandungan pembelajaran ilmu falak mudah difahami?',
      q4Title: 'Adakah simulasi dan aktiviti interaktif dalam aplikasi ini berfungsi dengan baik?',
      q5Title: 'Adakah aplikasi ini membantu meningkatkan pemahaman anda tentang ilmu falak?',
      likertOptions: {
        strongly_agree: 'Sangat Setuju',
        agree: 'Setuju',
        neutral: 'Neutral',
        disagree: 'Tidak Setuju',
        strongly_disagree: 'Sangat Tidak Setuju',
      },
      q6Title: 'Misi manakah yang paling menarik bagi anda?',
      missionOptions: {
        1: 'Misi 1: Penentuan Arah Kiblat',
        2: 'Misi 2: Penentuan Waktu Solat',
        3: 'Misi 3: Cerapan Anak Bulan (Hilal)',
        4: 'Misi 4: Fenomena Gerhana',
      },
      q7Title: 'Apakah cadangan atau komen anda untuk penambahbaikan aplikasi ini?',
      q7Placeholder: 'Tulis pendapat, cadangan, pujian atau sebarang isu yang ditemui di sini...',
      submitBtn: 'HANTAR MAKLUM BALAS',
      submittingBtn: 'Menghantar maklum balas...',
      submittedBtn: 'Maklum Balas Dihantar',
      validationSummary: 'Sila lengkapkan semua soalan wajib yang ditandakan sebelum menghantar maklum balas.',
      fieldRequiredError: 'Sila pilih satu jawapan bagi soalan ini.',
      thankYouTitle: 'Penghantaran Berjaya',
      thankYouMessage:
        'Terima kasih atas maklum balas anda! Setiap pandangan amat bermakna untuk penambahbaikan aplikasi MISI FALAK.',
      endpointNotConnectedTitle: 'Perkhidmatan Pengumpulan Maklum Balas Berpusat Belum Disambungkan',
      endpointNotConnectedBody:
        'Borang anda telah disemak dan disahkan lengkap, namun titik akhir penghantaran berpusat (Google Forms / Google Apps Script) belum dikonfigurasikan dalam aplikasi ini. Maklum balas ini belum dihantar atau disimpan ke pelayan pusat. Anda boleh menyalin atau memuat turun ringkasan maklum balas di bawah untuk diserahkan kepada kumpulan projek.',
      endpointErrorTitle: 'Penghantaran ke Pelayan Tidak Berjaya',
      endpointErrorBody:
        'Sambungan ke titik akhir maklum balas gagal. Sila cuba hantar semula atau gunakan pilihan salin / muat turun di bawah.',
      retrySubmitBtn: 'Cuba Hantar Semula',
      copyBtn: 'Salin Ringkasan Maklum Balas',
      copiedConfirm: 'Ringkasan maklum balas telah disalin ke papan keratan (simpanan setempat sahaja).',
      downloadTxtBtn: 'Muat Turun (.TXT)',
      downloadJsonBtn: 'Muat Turun (.JSON)',
      downloadedConfirm: 'Fail ringkasan maklum balas telah dimuat turun ke peranti anda.',
      previewHeading: 'Ringkasan Penilaian Anda',
      resetFormBtn: 'Isi Penilaian Baharu',
      homeCardCta: 'Beri Maklum Balas Aplikasi',
      dashboardBannerTitle: 'Kongsikan Pandangan Anda Tentang Misi Falak',
      dashboardBannerDesc:
        'Bantu kami menambah baik simulasi dan kandungan pembelajaran Ilmu Falak dengan mengisi borang penilaian ringkas.',
      dashboardBannerBtn: 'Buka Borang Maklum Balas',
    },
  },

  en: {
    appTitle: 'MISI FALAK',
    appSubtitle: 'MALAYSIAN FALAK SPECIALIST',
    appTagline: 'Exploring Islamic Astronomy, Mastering the Secrets of the Cosmos.',
    nav: {
      home: 'Home',
      intro: 'Intro to Ilmu Falak',
      missions: 'Falak Missions',
      achievements: 'Achievements',
      references: 'References',
      about: 'About Us',
      feedback: 'Feedback',
    },
    languageLabel: 'Language',
    languageNames: {
      bm: 'Bahasa Melayu',
      en: 'English',
      ar: 'العربية',
    },
    hero: {
      kicker: 'Islamic Astronomy Educational Simulation · UniSZA',
      narrative:
        'Welcome, aspiring Falak Officer! You have been selected to join a special mission to master Islamic astronomy (Ilmu Falak). Complete four key challenges related to falak administration in Malaysia and prove your readiness to become a Malaysian Falak Specialist!',
      audienceHeading: 'Target Audience',
      audiences: [
        'University students',
        'Islamic studies and Islamic astronomy students',
        'Members of the general public interested in astronomy',
        'Malay, English, and Arabic-speaking learners',
      ],
      startAdventureBtn: 'START ADVENTURE',
      learnFalakBtn: 'EXPLORE ILMU FALAK',
      progressLabel: 'Your Mission Progress',
      missionsCompletedOf: 'missions completed',
      scoreLabel: 'Total Score',
      officerBadge: 'Falak Officer Candidate',
    },
    homeSections: {
      overviewHeading: 'Four Core Pillars of Falak in Malaysia',
      overviewDesc:
        'Each mission combines verified concise notes, interactive astronomical simulations, hands-on tasks, and self-assessment quizzes.',
      fourPillars: [
        {
          missionNum: 'Mission 01',
          title: 'Qibla Direction Determination',
          desc: 'Master azimuth measured clockwise from true north, magnetic north differences, and theodolite surveying toward the Kaabah from Malaysia.',
        },
        {
          missionNum: 'Mission 02',
          title: 'Prayer Times Determination',
          desc: 'Investigate how solar altitude, horizon crossings, and gnomon shadows govern Subuh, Syuruk, Zuhur, Asar, Maghrib, and Isyak.',
        },
        {
          missionNum: 'Mission 03',
          title: 'Crescent Moon (Hilal) Observation',
          desc: 'Understand hisab, rukyah, and Malaysia’s MABIMS Imkanur Rukyah visibility criteria for determining Hijri month beginnings.',
        },
        {
          missionNum: 'Mission 04',
          title: 'Eclipse Phenomena',
          desc: 'Examine Sun–Earth–Moon alignments, umbra and penumbra shadows, and the 5.1° lunar orbital inclination behind solar and lunar eclipses.',
        },
      ],
      groupHeading: 'Academic Group Information',
      groupSubtitle: 'Developed as an academic group assignment for the course Pengurusan Falak di Malaysia.',
      membersHeading: 'Project Group Members',
      matricLabel: 'Matric No.',
    },
    introPage: {
      pageTitle: 'Introduction to Ilmu Falak',
      pageLead:
        'Ilmu Falak (Islamic astronomy) is the scientific discipline studying the motions and positions of celestial bodies systematically to serve Islamic worship and calendar administration.',
      definitionTitle: 'What is Ilmu Falak?',
      definitionBody:
        'Linguistically, falak refers to an orbit or celestial sphere. Technically, Ilmu Falak is the scientific study of celestial bodies—such as the Sun, Moon, and stars—through astronomical observation and mathematical calculation (hisab) to determine direction, time, and celestial events.',
      worshipTitle: 'Relationship Between Astronomy and Islamic Worship',
      worshipBody:
        'Core acts of Islamic worship rely directly on precise astronomical signs: facing the Qibla in prayer, observing the five daily obligatory prayer times governed by solar positions, establishing the start of Ramadan, Syawal, and Zulhijjah via lunar cycles, and performing eclipse prayers during solar and lunar eclipses.',
      applicationsHeading: 'Four Everyday Applications in Muslim Life',
      applications: [
        {
          title: 'Qibla Direction Determination',
          body: 'Applying geographical coordinates and spherical trigonometry to compute the exact clockwise azimuth from true north toward the Kaabah in Makkah.',
        },
        {
          title: 'Prayer Times Determination',
          body: 'Tracking solar depression angles, meridian transit, and shadow lengths to determine Subuh, Zuhur, Asar, Maghrib, and Isyak, alongside sunrise (Syuruk).',
        },
        {
          title: 'Hilal Sighting & Hijri Calendar',
          body: 'Integrating astronomical calculation (hisab) with optical sighting (rukyah) under Imkanur Rukyah standards to safeguard the accuracy of Hijri months.',
        },
        {
          title: 'Eclipse Prediction & Observation',
          body: 'Forecasting solar and lunar eclipse geometry and timings so communities can prepare for Kusuf and Khusuf prayers safely.',
        },
      ],
      institutionsHeading: 'Role of Malaysian Falak Institutions',
      institutions: [
        {
          name: 'Department of Islamic Development Malaysia (JAKIM)',
          role: 'Coordinates national falak syarie policy, publishes official prayer time schedules via Portal e-Solat, and harmonizes Hijri calendar determinations.',
        },
        {
          name: 'State Mufti Departments of Malaysia',
          role: 'Operate state falak units, manage official crescent sighting stations, calibrate mosque Qibla alignments, and issue state falak guidance.',
        },
        {
          name: 'Department of Survey and Mapping Malaysia (JUPEM)',
          role: 'Provides geodetic surveying expertise, precise geographical coordinates, and true-north reference measurements supporting Qibla verification.',
        },
        {
          name: 'Malaysian Space Agency (MYSA)',
          role: 'Supports space science research, public astronomy education, and observation of celestial events such as eclipses and lunar phases across Malaysia.',
        },
      ],
      proceedToMissions: 'Proceed to Falak Mission Dashboard',
    },
    dashboard: {
      pageTitle: 'Mission Dashboard: Four Falak Missions',
      pageSubtitle:
        'Complete all four missions below to unlock your final achievement and earn the Malaysian Falak Specialist educational certificate.',
      freeExploreLabel: 'Free Exploration Mode',
      freeExploreDesc:
        'Unlock direct access to all four missions without sequence locks (ideal for lecturers and evaluators).',
      freeExploreOn: 'Free Exploration Mode: Enabled',
      freeExploreOff: 'Sequential Progression: Enabled',
      scoringTitle: 'Transparent Scoring System (100 Points Maximum)',
      scoringRules: [
        'Each mission contributes up to 25 points: 10 points from interactive simulation tasks and 15 points from 5 quiz questions (3 points each).',
        'Incorrect answers can be retried freely with immediate explanatory feedback.',
        'Repeated attempts will never award extra points beyond the 25-point cap per mission.',
        'A mission badge is awarded once both the interactive simulation and all 5 quiz questions are completed.',
      ],
      totalScoreLabel: 'Current Score',
      overallProgress: 'Overall Progress',
      resetProgressBtn: 'Reset Progress',
      statusLocked: 'Locked',
      statusUnlocked: 'Unlocked',
      statusInProgress: 'In Progress',
      statusCompleted: 'Completed',
      unlockRequirement: 'Complete the preceding mission or enable Free Exploration Mode to access.',
      startMission: 'Start Mission',
      continueMission: 'Continue Mission',
      revisitMission: 'Review Mission',
      badgeLabel: 'Badge',
      missionPrefix: 'Mission',
      pointsUnit: 'pts',
      viewCertificateBanner: 'Congratulations! All 4 missions are complete. Your Malaysian Falak Specialist educational certificate is ready.',
      viewCertificateBtn: 'View Achievements & Certificate',
    },
    missionWorkspace: {
      backToDashboard: 'Back to Mission Dashboard',
      missionLabel: 'Mission',
      steps: {
        narrative: '1. Mission Briefing',
        objectives: '2. Learning Objectives',
        notes: '3. Concise Notes',
        simulation: '4. Interactive Simulation',
        quiz: '5–6. Quiz Challenge & Feedback',
        summary: '7. Learning Summary',
        references: '8. References',
      },
      stepInstructionSim: 'Instructions: Complete the interactive simulation below to earn the 10 simulation points for this mission.',
      stepInstructionQuiz:
        'Instructions: Answer all 5 multiple-choice questions below. Select an option and submit to view detailed astronomical explanations.',
      quizQuestionOf: 'Question',
      submitAnswer: 'Check Answer',
      retryQuestion: 'Try Again',
      correctLabel: 'Correct Answer',
      incorrectLabel: 'Not Quite — Try Again',
      nextMissionBtn: 'Proceed to Next Mission',
      finishToCertificateBtn: 'View Final Achievement & Certificate',
      missionCompleteBanner: 'Mission Completed! Your achievement badge has been recorded.',
      simDoneTag: 'Simulation Complete (10/10 pts)',
      simPendingTag: 'Simulation Incomplete (0/10 pts)',
      pointsEarnedLabel: 'Mission Score',
      educationalDisclaimer:
        'This simulation is designed strictly for educational exploration and does not replace official measurements or authoritative declarations by Malaysian falak authorities.',
    },
    achievementsPage: {
      pageTitle: 'Achievements & Educational Certificate',
      pageSubtitle: 'Your earned honor badges and in-app educational recognition as an aspiring Falak Officer.',
      congratsHeadline:
        'CONGRATULATIONS! YOU HAVE SUCCESSFULLY COMPLETED THE FALAK MISSION AND EARNED THE TITLE OF PAKAR FALAK MALAYSIA!',
      lockedHeadline: 'Complete All Four Missions to Unlock Your Final Certificate',
      lockedBody:
        'Finish the interactive simulations and quizzes across Missions 1 through 4 to generate your Malaysian Falak Specialist educational certificate.',
      goToMissionsBtn: 'Go to Mission Dashboard',
      totalScore: 'Total Score',
      completionPct: 'Completion Rate',
      badgesHeading: 'Falak Achievement Badges',
      badgeEarned: 'Earned',
      badgeLocked: 'Not Yet Earned',
      certificateSectionTitle: 'In-App Educational Achievement Certificate',
      nameInputLabel: 'Recipient Name on Certificate (Optional)',
      nameInputPlaceholder: 'Enter your name here',
      defaultRecipient: 'Aspiring Malaysian Falak Officer',
      printPdfBtn: 'Print / Save as PDF',
      certHeader: 'IN-APP EDUCATIONAL ACHIEVEMENT · MISI FALAK',
      certTitle: 'CERTIFICATE OF ACHIEVEMENT — PAKAR FALAK MALAYSIA',
      certAwardedTo: 'This educational recognition is presented to',
      certBody:
        'for successfully completing all four interactive Islamic astronomy missions covering Qibla Direction Determination, Prayer Times Determination, Crescent Moon (Hilal) Observation, and Eclipse Phenomena in Misi Falak.',
      certScoreLabel: 'Final Score',
      certDateLabel: 'Completion Date',
      certCourseLabel: 'Academic Context',
      certDisclaimer:
        'Important Notice: This certificate represents an in-app educational achievement only and is NOT an official professional qualification, accreditation, or formal certification issued by Universiti Sultan Zainal Abidin (UniSZA) or Malaysian religious authorities.',
    },
    referencesPage: {
      pageTitle: 'References & Authoritative Sources',
      pageSubtitle:
        'Credible Malaysian religious, surveying, and space institutions alongside scientific astronomy sources supporting this educational app.',
      filterAll: 'All Missions',
      missionFilterPrefix: 'Mission',
      institutionLabel: 'Institution / Publisher',
      yearLabel: 'Year',
      topicLabel: 'Topic Coverage',
      visitSource: 'Visit Official Source',
      academicIntegrityTitle: 'Academic Integrity Commitment',
      academicIntegrityBody:
        'Original publication titles and source URLs are preserved accurately regardless of the selected interface language. Any printed guidelines or internal circulars requiring specific edition verification are clearly flagged for manual academic review.',
    },
    aboutPage: {
      pageTitle: 'About Us',
      pageSubtitle: 'Academic profile of the development team and the educational mission of Misi Falak.',
      courseContextTitle: 'Academic Course Context',
      courseContextBody:
        'This multilingual interactive web application was developed as an academic group project for the subject Pengurusan Falak di Malaysia at Universiti Sultan Zainal Abidin (UniSZA) to make Islamic astronomy accessible through accurate, engaging simulations.',
      teamListTitle: 'Project Group Members',
      projectGoalsTitle: 'Educational Design Goals',
      projectGoals: [
        'Present core Malaysian Ilmu Falak principles accurately and clearly for university learners and the wider public.',
        'Provide interactive hands-on simulations for Qibla azimuth, solar prayer-time geometry, MABIMS Imkanur Rukyah crescent criteria, and eclipse alignments.',
        'Ensure full accessibility across Bahasa Melayu, English, and Arabic (with proper RTL layout) without requiring user logins or paid API keys.',
      ],
      disclaimerTitle: 'Educational Simulation Scope',
      disclaimerBody:
        'All calculations and visual models in this application are educational simulations designed to teach underlying astronomical concepts. For official prayer times, certified mosque Qibla alignments, and official Hijri month declarations in Malaysia, always consult Portal e-Solat JAKIM, State Mufti Departments, and the Keeper of the Rulers’ Seal.',
    },
    resetModal: {
      title: 'Reset All Progress?',
      message:
        'This action will erase all mission scores, quiz answers, earned badges, and completion status stored in this browser. Are you sure you wish to proceed?',
      confirmBtn: 'Yes, Reset Progress',
      cancelBtn: 'Cancel',
    },
    toast: {
      badgeUnlocked: 'New Badge Unlocked',
      missionUnlocked: 'Next Mission Unlocked',
      progressReset: 'All progress has been reset.',
    },
    footer: {
      copyright: 'Misi Falak: Pakar Falak Malaysia · Academic Project for Pengurusan Falak di Malaysia (UniSZA)',
      disclaimerShort: 'Self-paced educational simulation — consult JAKIM & State Mufti Departments for official Malaysian falak data.',
    },
    feedbackPage: {
      pageTitle: 'User Feedback & Evaluation',
      intro:
        'Thank you for using MISI FALAK: PAKAR FALAK MALAYSIA. We appreciate your feedback to help us improve the quality of this application and the Islamic astronomy learning experience.',
      privacyNote:
        'This evaluation collects no sensitive personal data (your full name, matriculation number, phone number, or email address are not required).',
      requiredNote: 'Questions 1 through 6 are required before submission.',
      requiredTag: 'Required',
      optionalTag: 'Optional',
      questionPrefix: 'Question',
      q1Title: 'How would you rate your overall experience with this application?',
      starLabels: {
        1: '1 Star: Very Unsatisfactory',
        2: '2 Stars: Unsatisfactory',
        3: '3 Stars: Fair',
        4: '4 Stars: Satisfactory',
        5: '5 Stars: Very Satisfactory',
      },
      starShort: 'Stars',
      q2Title: 'Is the application design attractive and easy to use?',
      q3Title: 'Is the Islamic astronomy learning content easy to understand?',
      q4Title: 'Do the simulations and interactive activities in this application work well?',
      q5Title: 'Does this application help improve your understanding of Islamic astronomy (Ilmu Falak)?',
      likertOptions: {
        strongly_agree: 'Strongly Agree',
        agree: 'Agree',
        neutral: 'Neutral',
        disagree: 'Disagree',
        strongly_disagree: 'Strongly Disagree',
      },
      q6Title: 'Which mission did you find most interesting?',
      missionOptions: {
        1: 'Mission 1: Qibla Direction Determination',
        2: 'Mission 2: Prayer Times Determination',
        3: 'Mission 3: Crescent Moon (Hilal) Observation',
        4: 'Mission 4: Eclipse Phenomena',
      },
      q7Title: 'What suggestions or comments do you have for improving this application?',
      q7Placeholder: 'Share your opinions, suggestions, compliments, or any issues encountered here...',
      submitBtn: 'SUBMIT FEEDBACK',
      submittingBtn: 'Submitting feedback...',
      submittedBtn: 'Feedback Submitted',
      validationSummary: 'Please answer all required questions highlighted below before submitting.',
      fieldRequiredError: 'Please select an answer for this question.',
      thankYouTitle: 'Submission Confirmed',
      thankYouMessage:
        'Thank you for your feedback! Your opinion is valuable in helping us improve the MISI FALAK application.',
      endpointNotConnectedTitle: 'Central Feedback Collection Service Not Yet Connected',
      endpointNotConnectedBody:
        'Your responses have been validated as complete, but a central submission endpoint (Google Forms / Google Apps Script) is not configured yet in this build. Therefore, this feedback has NOT been sent or stored on a central server. You may copy or download your completed evaluation below to share with the project team.',
      endpointErrorTitle: 'Remote Submission Failed',
      endpointErrorBody:
        'Could not reach the configured feedback endpoint. Please try submitting again or use the copy / export options below.',
      retrySubmitBtn: 'Retry Submission',
      copyBtn: 'Copy Feedback Summary',
      copiedConfirm: 'Feedback summary copied to your clipboard (local copy only).',
      downloadTxtBtn: 'Download (.TXT)',
      downloadJsonBtn: 'Download (.JSON)',
      downloadedConfirm: 'Feedback summary file downloaded to your device.',
      previewHeading: 'Your Completed Evaluation Summary',
      resetFormBtn: 'Start Another Evaluation',
      homeCardCta: 'Give App Feedback',
      dashboardBannerTitle: 'Share Your Feedback on Misi Falak',
      dashboardBannerDesc:
        'Help us improve the Islamic astronomy simulations and learning modules by completing a brief evaluation.',
      dashboardBannerBtn: 'Open Feedback Form',
    },
  },

  ar: {
    appTitle: 'مهمة الفلك',
    appSubtitle: 'خبير الفلك في ماليزيا',
    appTagline: 'استكشاف علم الفلك الإسلامي، وإتقان أسرار الكون.',
    nav: {
      home: 'الرئيسية',
      intro: 'مقدمة في علم الفلك',
      missions: 'المهام الفلكية',
      achievements: 'الإنجازات',
      references: 'المراجع',
      about: 'من نحن',
      feedback: 'التقييم والملاحظات',
    },
    languageLabel: 'اللغة',
    languageNames: {
      bm: 'Bahasa Melayu',
      en: 'English',
      ar: 'العربية',
    },
    hero: {
      kicker: 'محاكاة أكاديمية في علم الفلك · جامعة السلطان زين العابدين (UniSZA)',
      narrative:
        'مرحباً بك يا ضابط الفلك المستقبلي! لقد تم اختيارك للمشاركة في مهمة خاصة لإتقان علم الفلك. أكمل التحديات الأربعة الرئيسية المتعلقة بإدارة شؤون الفلك في ماليزيا، وأثبت كفاءتك لتصبح خبير الفلك في ماليزيا!',
      audienceHeading: 'الفئة المستهدفة',
      audiences: [
        'طلبة الجامعات',
        'طلبة الدراسات الإسلامية وعلم الفلك',
        'المهتمون بعلم الفلك الإسلامي من عامة الجمهور',
        'المستخدمون الناطقون بالملايوية والإنجليزية والعربية',
      ],
      startAdventureBtn: 'ابدأ المغامرة',
      learnFalakBtn: 'تعرّف على علم الفلك',
      progressLabel: 'تقدّمك في المهام',
      missionsCompletedOf: 'مهام مكتملة',
      scoreLabel: 'مجموع النقاط',
      officerBadge: 'مرشح ضابط فلك',
    },
    homeSections: {
      overviewHeading: 'الركائز الأربع لمهام الفلك في ماليزيا',
      overviewDesc:
        'تجمع كل مهمة بين المذكرات العلمية الموثقة، والمحاكاة الفلكية التفاعلية، والأنشطة التطبيقية، واختبارات التقييم الذاتي.',
      fourPillars: [
        {
          missionNum: 'المهمة 01',
          title: 'تحديد اتجاه القبلة',
          desc: 'أَتقِن مفهوم السمت المقاس من الشمال الحقيقي، والفرق عن الشمال المغناطيسي، واستخدام أجهزة المساحة لتحديد اتجاه الكعبة في ماليزيا.',
        },
        {
          missionNum: 'المهمة 02',
          title: 'تحديد مواقيت الصلاة',
          desc: 'استكشف العلاقة بين موضع الشمس والأفق وطول الظل وتحديد أوقات الفجر والشروق والظهر والعصر والمغرب والعشاء.',
        },
        {
          missionNum: 'المهمة 03',
          title: 'رصد الهلال',
          desc: 'تعرّف على الحساب الفلكي والرؤية البصرية ومعايير إمكان الرؤية لدول مابيمس المعتمدة في ماليزيا لتحديد أوائل الأشهر الهجرية.',
        },
        {
          missionNum: 'المهمة 04',
          title: 'ظواهر الكسوف والخسوف',
          desc: 'ادرس اصطفاف الشمس والأرض والقمر، ومناطق الظل وشبه الظل، وميل مدار القمر البالغ 5.1° الذي يفسر عدم حدوث الكسوف شهرياً.',
        },
      ],
      groupHeading: 'معلومات المجموعة الأكاديمية',
      groupSubtitle: 'طُوّر هذا المشروع كواجب جماعي أكاديمي لمساق إدارة الفلك في ماليزيا.',
      membersHeading: 'أعضاء مجموعة المشروع',
      matricLabel: 'الرقم الجامعي',
    },
    introPage: {
      pageTitle: 'مقدمة في علم الفلك',
      pageLead:
        'علم الفلك الإسلامي هو العلم الذي يدرس حركة الأجرام السماوية ومواقعها بصورة منهجية لخدمة العبادات الشرعية وإدارة التقويم الهجري.',
      definitionTitle: 'ما هو علم الفلك؟',
      definitionBody:
        'لغوياً، الفلك هو مدار النجوم والأجرام في السماء. واصطلاحاً، يُعنى علم الفلك بدراسة الشمس والقمر والنجوم عبر الرصد الميداني والحساب الفلكي الرياضي لتحديد الاتجاهات والمواقيت والظواهر الكونية بدقة.',
      worshipTitle: 'علاقة علم الفلك بالعبادات الإسلامية',
      worshipBody:
        'ترتبط عدة عبادات أساسية في الإسلام بظواهر فلكية محددة: استقبال القبلة في الصلاة، ودخول أوقات الصلوات الخمس وفق حركة الشمس الظاهرية، وتحديد غرة رمضان وشوال وذي الحجة وفق منازل القمر، وأداء صلاة الكسوف والخسوف عند حدوثهما.',
      applicationsHeading: 'أربعة تطبيقات رئيسية في حياة المسلم اليومية',
      applications: [
        {
          title: 'تحديد اتجاه القبلة',
          body: 'توظيف الإحداثيات الجغرافية وحساب المثلثات الكروية لحساب زاوية السمت الدقيقة نحو الكعبة المشرفة في مكة المكرمة.',
        },
        {
          title: 'تحديد مواقيت الصلاة',
          body: 'تتبّع زاوية انخفاض الشمس تحت الأفق، وزوالها عن خط الزوال، وطول ظل الشاخص لتحديد أوقات الفجر والظهر والعصر والمغرب والعشاء ووقت الشروق.',
        },
        {
          title: 'رصد الهلال والتقويم الهجري',
          body: 'الجمع بين الحساب الفلكي الدقيق والرؤية البصرية وفق معايير إمكان الرؤية لضمان دقة بدايات الأشهر الهجرية.',
        },
        {
          title: 'التنبؤ بالكسوف والخسوف ورصدهما',
          body: 'حساب مواعيد ومسارات كسوف الشمس وخسوف القمر مسبقاً للاستعداد لصلاة الكسوف والخسوف وتوعية المجتمع بأساليب الرصد الآمن.',
        },
      ],
      institutionsHeading: 'دور مؤسسات الفلك في ماليزيا',
      institutions: [
        {
          name: 'إدارة التنمية الإسلامية الماليزية (JAKIM)',
          role: 'تنسيق سياسات الفلك الشرعي على المستوى الوطني، ونشر الجداول الرسمية لمواقيت الصلاة عبر بوابة e-Solat، وتنسيق اعتماد التقويم الهجري.',
        },
        {
          name: 'دوائر الإفتاء في الولايات الماليزية',
          role: 'إدارة وحدات الفلك في الولايات، وتشغيل مراصد رؤية الهلال الرسمية، والتحقق من اتجاه القبلة للمساجد والمصليات، وإصدار التوجيهات الشرعية الفلكية.',
        },
        {
          name: 'إدارة المساحة والخرائط الماليزية (JUPEM)',
          role: 'توفير البيانات الجيوديسية والإحداثيات الجغرافية الدقيقة وقياسات الشمال الحقيقي لدعم التحقق الفني من اتجاه القبلة.',
        },
        {
          name: 'وكالة الفضاء الماليزية (MYSA)',
          role: 'دعم أبحاث علوم الفضاء والتوعية الفلكية العامة ومتابعة الظواهر السماوية كالكسوف والخسوف وأطوار القمر في ماليزيا.',
        },
      ],
      proceedToMissions: 'الانتقال إلى لوحة المهام الفلكية',
    },
    dashboard: {
      pageTitle: 'لوحة المهام: المهام الفلكية الأربع',
      pageSubtitle:
        'أكمل المهام الأربع أدناه لفتح الإنجاز النهائي والحصول على الشهادة التعليمية للقب خبير الفلك في ماليزيا.',
      freeExploreLabel: 'وضع الاستكشاف الحر',
      freeExploreDesc:
        'إتاحة الوصول المباشر إلى جميع المهام الأربع دون قيود التسلسل (مناسب للمحاضرين والمقيّمين).',
      freeExploreOn: 'وضع الاستكشاف الحر: مفعّل',
      freeExploreOff: 'التسلسل التدرجي للمهام: مفعّل',
      scoringTitle: 'نظام احتساب النقاط الشفاف (الحد الأقصى 100 نقطة)',
      scoringRules: [
        'تمنح كل مهمة 25 نقطة كحد أقصى: 10 نقاط للمحاكاة التفاعلية و15 نقطة لخمسة أسئلة اختبار (3 نقاط لكل سؤال).',
        'يمكنك إعادة محاولة الأسئلة غير الصحيحة مع الحصول على تغذية راجعة فورية.',
        'لا تمنح المحاولات المتكررة نقاطاً إضافية تتجاوز سقف 25 نقطة لكل مهمة.',
        'يُمنح وسام المهمة عند إتمام المحاكاة التفاعلية والإجابة عن جميع أسئلة الاختبار الخمسة.',
      ],
      totalScoreLabel: 'النقاط الحالية',
      overallProgress: 'التقدّم الإجمالي',
      resetProgressBtn: 'إعادة ضبط التقدّم',
      statusLocked: 'مقفلة',
      statusUnlocked: 'مفتوحة',
      statusInProgress: 'قيد التنفيذ',
      statusCompleted: 'مكتملة',
      unlockRequirement: 'أكمل المهمة السابقة أو فعّل وضع الاستكشاف الحر للوصول.',
      startMission: 'ابدأ المهمة',
      continueMission: 'متابعة المهمة',
      revisitMission: 'مراجعة المهمة',
      badgeLabel: 'الوسام',
      missionPrefix: 'المهمة',
      pointsUnit: 'نقطة',
      viewCertificateBanner: 'تهانينا! لقد أتممت جميع المهام الأربع، وأصبحت شهادتك التعليمية لخبير الفلك في ماليزيا جاهزة.',
      viewCertificateBtn: 'عرض الإنجازات والشهادة',
    },
    missionWorkspace: {
      backToDashboard: 'العودة إلى لوحة المهام',
      missionLabel: 'المهمة',
      steps: {
        narrative: '1. مقدمة المهمة',
        objectives: '2. أهداف التعلم',
        notes: '3. مذكرة علمية موجزة',
        simulation: '4. المحاكاة التفاعلية',
        quiz: '5–6. التحدي والاختبار والتغذية الراجعة',
        summary: '7. خلاصة التعلم',
        references: '8. المراجع',
      },
      stepInstructionSim: 'التعليمات: أكمل نشاط المحاكاة التفاعلية أدناه للحصول على 10 نقاط لهذه المهمة.',
      stepInstructionQuiz:
        'التعليمات: أجب عن جميع الأسئلة الخمسة أدناه، ثم اضغط على زر التحقق لعرض الشرح الفلكي المفصل.',
      quizQuestionOf: 'السؤال',
      submitAnswer: 'التحقق من الإجابة',
      retryQuestion: 'حاول مجدداً',
      correctLabel: 'إجابة صحيحة',
      incorrectLabel: 'غير دقيقة — حاول مرة أخرى',
      nextMissionBtn: 'الانتقال إلى المهمة التالية',
      finishToCertificateBtn: 'عرض الإنجاز النهائي والشهادة',
      missionCompleteBanner: 'تم إكمال المهمة! تم تسجيل وسام الإنجاز الخاص بك.',
      simDoneTag: 'المحاكاة مكتملة (10/10 نقاط)',
      simPendingTag: 'المحاكاة غير مكتملة (0/10 نقاط)',
      pointsEarnedLabel: 'نقاط المهمة',
      educationalDisclaimer:
        'صُممت هذه المحاكاة لأغراض التعليم والاستكشاف العلمي فقط، ولا تُغني عن القياسات الميدانية أو الإعلانات الرسمية الصادرة عن الجهات الفلكية المختصة في ماليزيا.',
    },
    achievementsPage: {
      pageTitle: 'الإنجازات والشهادة التعليمية',
      pageSubtitle: 'سجل أوسمة الشرف والتقدير التعليمي داخل التطبيق لمرشح ضابط الفلك.',
      congratsHeadline:
        'تهانينا! لقد نجحت في إتمام مهمة الفلك وتستحق لقب خبير الفلك في ماليزيا!',
      lockedHeadline: 'أكمل المهام الأربع لفتح الشهادة النهائية',
      lockedBody:
        'يجب إتمام أنشطة المحاكاة والاختبارات من المهمة الأولى إلى الرابعة لإصدار الشهادة التعليمية لخبير الفلك في ماليزيا.',
      goToMissionsBtn: 'الانتقال إلى لوحة المهام',
      totalScore: 'مجموع النقاط',
      completionPct: 'نسبة الإنجاز',
      badgesHeading: 'مجموعة أوسمة الإنجاز الفلكية',
      badgeEarned: 'مكتسب',
      badgeLocked: 'غير مكتسب بعد',
      certificateSectionTitle: 'الشهادة التعليمية داخل التطبيق',
      nameInputLabel: 'اسم المستفيد على الشهادة (اختياري)',
      nameInputPlaceholder: 'أدخل اسمك هنا',
      defaultRecipient: 'ضابط فلك شاب في ماليزيا',
      printPdfBtn: 'طباعة / حفظ كملف PDF',
      certHeader: 'إنجاز تعليمي داخل التطبيق · مهمة الفلك',
      certTitle: 'شهادة تقدير — خبير الفلك في ماليزيا',
      certAwardedTo: 'تُمنح هذه الشهادة التعليمية التقديرية إلى',
      certBody:
        'تقديراً لإتمام جميع المهام التفاعلية الأربع في علم الفلك الإسلامي بنجاح، والتي تشمل تحديد اتجاه القبلة، وتحديد مواقيت الصلاة، ورصد الهلال، وظواهر الكسوف والخسوف في تطبيق مهمة الفلك.',
      certScoreLabel: 'النتيجة النهائية',
      certDateLabel: 'تاريخ الإتمام',
      certCourseLabel: 'السياق الأكاديمي',
      certDisclaimer:
        'تنويه هام: تمثل هذه الشهادة إنجازاً تعليمياً داخل التطبيق فقط، وليست مؤهلاً مهنياً أو اعتماداً رسمياً صادراً عن جامعة السلطان زين العابدين (UniSZA) أو الجهات الدينية الرسمية في ماليزيا.',
    },
    referencesPage: {
      pageTitle: 'المراجع والمصادر الموثوقة',
      pageSubtitle:
        'قائمة بالمؤسسات الرسمية الماليزية والمراجع الفلكية العلمية الموثوقة التي تستند إليها المادة التعليمية في هذا التطبيق.',
      filterAll: 'جميع المهام',
      missionFilterPrefix: 'المهمة',
      institutionLabel: 'المؤسسة / الجهة الناشرة',
      yearLabel: 'السنة',
      topicLabel: 'الموضوعات المشمولة',
      visitSource: 'زيارة المصدر الرسمي',
      academicIntegrityTitle: 'الالتزام بالنزاهة الأكاديمية',
      academicIntegrityBody:
        'يُحافظ التطبيق على العناوين الأصلية للمنشورات وروابط المصادر الرسمية دون تغيير عند تبديل اللغة. كما يتم التنبيه بوضوح على أي أدلة إرشادية تتطلب تحققاً يدوياً من رقم الطبعة أو التعميم.',
    },
    aboutPage: {
      pageTitle: 'من نحن',
      pageSubtitle: 'التعريف الأكاديمي بفريق التطوير والأهداف التعليمية لتطبيق مهمة الفلك.',
      courseContextTitle: 'السياق الأكاديمي للمساق',
      courseContextBody:
        'طُوّر هذا التطبيق التعليمي التفاعلي متعدد اللغات كمشروع جماعي لمساق إدارة الفلك في ماليزيا بجامعة السلطان زين العابدين (UniSZA)، بهدف تعزيز المعرفة بعلم الفلك الإسلامي عبر محاكاة دقيقة وسهلة الاستخدام.',
      teamListTitle: 'أعضاء مجموعة المشروع',
      projectGoalsTitle: 'الأهداف التعليمية للتطبيق',
      projectGoals: [
        'تقديم مبادئ علم الفلك الإسلامي في ماليزيا بدقة ووضوح لطلبة الجامعات وعامة المهتمين.',
        'توفير محاكاة تفاعلية لسمت القبلة، وحركة الشمس لمواقيت الصلاة، ومعايير إمكان الرؤية (مابيمس) للهلال، وميكانيكا الكسوف والخسوف.',
        'إتاحة الوصول الكامل باللغات الملايوية والإنجليزية والعربية (مع دعم الاتجاه من اليمين إلى اليسار RTL) دون الحاجة لتسجيل حساب أو مفاتيح API مدفوعة.',
      ],
      disclaimerTitle: 'نطاق المحاكاة التعليمية',
      disclaimerBody:
        'جميع الحسابات والنماذج البصرية في هذا التطبيق هي أدوات محاكاة تعليمية لفهم المبادئ الفلكية. أما المواقيت الرسمية للصلاة، واعتماد اتجاه قبلة المساجد، وإعلان أوائل الأشهر الهجرية في ماليزيا، فيُرجى الرجوع دائماً إلى بوابة e-Solat التابعة لجاكيم ودوائر الإفتاء بالولايات وحامل ختم الملوك.',
    },
    resetModal: {
      title: 'إعادة ضبط جميع بيانات التقدّم؟',
      message:
        'سيؤدي هذا الإجراء إلى مسح جميع نقاط المهام وإجابات الاختبارات والأوسمة المحفوظة في هذا المتصفح. هل أنت متأكد من المتابعة؟',
      confirmBtn: 'نعم، أعد الضبط',
      cancelBtn: 'إلغاء',
    },
    toast: {
      badgeUnlocked: 'تم فتح وسام جديد',
      missionUnlocked: 'تم فتح المهمة التالية',
      progressReset: 'تمت إعادة ضبط جميع بيانات التقدّم.',
    },
    footer: {
      copyright: 'مهمة الفلك: خبير الفلك في ماليزيا · مشروع أكاديمي لمساق إدارة الفلك في ماليزيا (UniSZA)',
      disclaimerShort: 'محاكاة تعليمية ذاتية — راجع جاكيم ودوائر الإفتاء بالولايات للبيانات الفلكية الرسمية في ماليزيا.',
    },
    feedbackPage: {
      pageTitle: 'تقييم المستخدمين والملاحظات',
      intro:
        'شكرًا لاستخدامك تطبيق مهمة علم الفلك: خبير علم الفلك الماليزي. نُقدّر ملاحظاتك التي تساعدنا على تحسين جودة التطبيق وتجربة تعلم علم الفلك.',
      privacyNote:
        'لا يجمع هذا التقييم أي بيانات شخصية حساسة (لا يُطلب الاسم الكامل أو الرقم الجامعي أو رقم الهاتف أو البريد الإلكتروني).',
      requiredNote: 'الأسئلة من 1 إلى 6 مطلوبة قبل الإرسال.',
      requiredTag: 'مطلوب',
      optionalTag: 'اختياري',
      questionPrefix: 'السؤال',
      q1Title: 'ما تقييمك العام لهذا التطبيق؟',
      starLabels: {
        1: 'نجمة واحدة: غير مرضٍ إطلاقاً',
        2: 'نجمتان: غير مرضٍ',
        3: '3 نجوم: متوسط',
        4: '4 نجوم: مرضٍ',
        5: '5 نجوم: مرضٍ جداً',
      },
      starShort: 'نجوم',
      q2Title: 'هل تصميم التطبيق جذاب وسهل الاستخدام؟',
      q3Title: 'هل المحتوى التعليمي لعلم الفلك سهل الفهم؟',
      q4Title: 'هل تعمل المحاكاة والأنشطة التفاعلية في التطبيق بشكل جيد؟',
      q5Title: 'هل ساعدك هذا التطبيق على تعزيز فهمك لعلم الفلك؟',
      likertOptions: {
        strongly_agree: 'أوافق بشدة',
        agree: 'أوافق',
        neutral: 'محايد',
        disagree: 'لا أوافق',
        strongly_disagree: 'لا أوافق بشدة',
      },
      q6Title: 'أي مهمة وجدتها الأكثر تشويقاً بالنسبة لك؟',
      missionOptions: {
        1: 'المهمة 1: تحديد اتجاه القبلة',
        2: 'المهمة 2: تحديد مواقيت الصلاة',
        3: 'المهمة 3: رصد الهلال',
        4: 'المهمة 4: ظواهر الكسوف والخسوف',
      },
      q7Title: 'ما مقترحاتك أو ملاحظاتك لتحسين هذا التطبيق؟',
      q7Placeholder: 'اكتب آراءك أو مقترحاتك أو إشادتك أو أي مشكلات واجهتها هنا...',
      submitBtn: 'إرسال الملاحظات',
      submittingBtn: 'جارٍ إرسال الملاحظات...',
      submittedBtn: 'تم إرسال الملاحظات',
      validationSummary: 'يرجى الإجابة عن جميع الأسئلة المطلوبة المحددة أدناه قبل الإرسال.',
      fieldRequiredError: 'يرجى اختيار إجابة لهذا السؤال.',
      thankYouTitle: 'تم تأكيد الإرسال',
      thankYouMessage:
        'شكرًا لك على ملاحظاتك! إن آراءك مهمة جدًا في مساعدتنا على تحسين تطبيق مهمة علم الفلك.',
      endpointNotConnectedTitle: 'خدمة جمع الملاحظات المركزية غير متصلة بعد',
      endpointNotConnectedBody:
        'تم التحقق من اكتمال إجاباتك، غير أن نقطة الإرسال المركزية (Google Forms أو Google Apps Script) غير مُعدّة بعد في هذه النسخة. لذلك لم يتم إرسال هذه الملاحظات أو حفظها في خادم مركزي. يمكنك نسخ ملخص التقييم أدناه أو تنزيله لإرساله إلى فريق المشروع.',
      endpointErrorTitle: 'تعذّر الإرسال إلى الخادم',
      endpointErrorBody:
        'تعذّر الاتصال بنقطة استقبال الملاحظات المُعدّة. يرجى إعادة المحاولة أو استخدام خيارات النسخ أو التصدير أدناه.',
      retrySubmitBtn: 'إعادة محاولة الإرسال',
      copyBtn: 'نسخ ملخص الملاحظات',
      copiedConfirm: 'تم نسخ ملخص الملاحظات إلى الحافظة (نسخة محلية فقط).',
      downloadTxtBtn: 'تنزيل (.TXT)',
      downloadJsonBtn: 'تنزيل (.JSON)',
      downloadedConfirm: 'تم تنزيل ملف ملخص الملاحظات إلى جهازك.',
      previewHeading: 'ملخص تقييمك المكتمل',
      resetFormBtn: 'تعبئة تقييم جديد',
      homeCardCta: 'أرسل ملاحظاتك حول التطبيق',
      dashboardBannerTitle: 'شاركنا رأيك في مهمة الفلك',
      dashboardBannerDesc:
        'ساعدنا في تطوير المحاكاة الفلكية والمحتوى التعليمي من خلال تعبئة استبيان التقييم الموجز.',
      dashboardBannerBtn: 'فتح نموذج الملاحظات',
    },
  },
};
