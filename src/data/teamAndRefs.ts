import { ReferenceItem, TeamMember } from '../types/falak';

export const ACADEMIC_IDENTITY = {
  university: 'UNIVERSITI SULTAN ZAINAL ABIDIN (UniSZA)',
  subject: 'PENGURUSAN FALAK DI MALAYSIA',
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'NUR AIN QAMARINA BINTI CHE MARA',
    matricNo: '080193',
  },
  {
    name: 'NUR SHUHAIROH SALMI BINTI SHAHROL AZMI',
    matricNo: '079860',
  },
  {
    name: 'AMRINA ROSYADA BINTI MOHAMAD',
    matricNo: '079799',
  },
  {
    name: 'A’DEELA SAJEEDA BINTI MOHAMAD ASRI',
    matricNo: '080580',
  },
];

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    id: 'jakim-main',
    institution: 'Jabatan Kemajuan Islam Malaysia (JAKIM)',
    title: 'Portal Rasmi Jabatan Kemajuan Islam Malaysia — Bahagian Pengurusan Falak & Hal Ehwal Islam',
    year: '2024',
    url: 'https://www.islam.gov.my',
    topics: {
      bm: 'Dasar pengurusan falak di Malaysia, penyelarasan rukyah dan takwim Hijri kebangsaan',
      en: 'Islamic astronomy management policy in Malaysia, rukyah coordination, and national Hijri calendar',
      ar: 'سياسات إدارة علم الفلك الشرعي في ماليزيا، وتنسيق الرؤية والتقويم الهجري الوطني',
    },
    missionTags: [1, 2, 3, 4],
  },
  {
    id: 'jakim-esolat',
    institution: 'Jabatan Kemajuan Islam Malaysia (JAKIM)',
    title: 'Portal e-Solat JAKIM — Jadual Waktu Solat Rasmi & Maklumat Arah Kiblat Malaysia',
    year: '2024',
    url: 'https://www.e-solat.gov.my',
    topics: {
      bm: 'Jadual rasmi waktu solat mengikut zon di Malaysia dan rujukan azimut kiblat bandar utama',
      en: 'Official Malaysian prayer time schedules by zone and Qibla azimuth references for major cities',
      ar: 'الجداول الرسمية لمواقيت الصلاة حسب المناطق في ماليزيا ومراجع سمت القبلة للمدن الرئيسية',
    },
    missionTags: [1, 2],
  },
  {
    id: 'jupem',
    institution: 'Jabatan Ukur dan Pemetaan Malaysia (JUPEM)',
    title: 'Portal Rasmi Jabatan Ukur dan Pemetaan Malaysia — Data Geodetik & Penentuan Koordinat',
    year: '2024',
    url: 'https://www.jupem.gov.my',
    topics: {
      bm: 'Koordinat geografi, utara benar, pengukuran geodetik dan sokongan teknikal penentuan arah kiblat',
      en: 'Geographical coordinates, true north, geodetic surveying, and technical support for Qibla determination',
      ar: 'الإحداثيات الجغرافية، الشمال الحقيقي، المسح الجيوديسي، والدعم الفني لتحديد اتجاه القبلة',
    },
    missionTags: [1],
  },
  {
    id: 'mysa',
    institution: 'Agensi Angkasa Malaysia (MYSA)',
    title: 'Portal Rasmi Agensi Angkasa Malaysia (MYSA) — Sains Angkasa, Gerhana & Cerapan Astronomi',
    year: '2024',
    url: 'https://www.mysa.gov.my',
    topics: {
      bm: 'Fenomena astronomi seperti gerhana matahari dan bulan, fasa bulan, serta cerapan langit di Malaysia',
      en: 'Astronomical phenomena including solar and lunar eclipses, lunar phases, and sky observations in Malaysia',
      ar: 'الظواهر الفلكية مثل كسوف الشمس وخسوف القمر، أطوار القمر، والرصد الفلكي في ماليزيا',
    },
    missionTags: [3, 4],
  },
  {
    id: 'mufti-wp',
    institution: 'Pejabat Mufti Wilayah Persekutuan',
    title: 'Al-Kafi & Bayan Linnas: Penjelasan Hukum Falak, Waktu Solat, Kriteria Imkanur Rukyah MABIMS & Gerhana',
    year: '2021–2024',
    url: 'https://muftiwp.gov.my',
    topics: {
      bm: 'Penjelasan fiqh falak Malaysia, kriteria baharu Imkanur Rukyah MABIMS (tinggi 3°, elongasi 6.4°) dan solat gerhana',
      en: 'Malaysian Islamic astronomy jurisprudence, updated MABIMS Imkanur Rukyah criteria (3° altitude, 6.4° elongation), and eclipse prayers',
      ar: 'فقه الفلك الماليزي، معايير إمكان الرؤية المحدثة لدول مابيمس (الارتفاع 3°، الاستطالة 6.4°)، وصلاة الكسوف والخسوف',
    },
    missionTags: [1, 2, 3, 4],
  },
  {
    id: 'mufti-trg',
    institution: 'Jabatan Mufti Negeri Terengganu',
    title: 'Portal Rasmi Jabatan Mufti Negeri Terengganu — Unit Falak & Balai Cerap KUSZA',
    year: '2024',
    url: 'https://mufti.terengganu.gov.my',
    topics: {
      bm: 'Pengurusan falak negeri, cerapan hilal di Terengganu dan perkhidmatan semakan arah kiblat',
      en: 'State falak administration, crescent moon sighting in Terengganu, and Qibla verification services',
      ar: 'إدارة الفلك على مستوى الولاية، رصد الهلال في ترينجانو، وخدمات التحقق من اتجاه القبلة',
    },
    missionTags: [1, 3],
  },
  {
    id: 'nasa-eclipses',
    institution: 'NASA Science',
    title: 'Eclipses — How Solar and Lunar Eclipses Work (Umbra, Penumbra & Lunar Orbital Inclination)',
    year: '2024',
    url: 'https://science.nasa.gov/eclipses/',
    topics: {
      bm: 'Mekanik gerhana matahari dan bulan, bayang umbra dan penumbra, kecondongan orbit bulan 5.1° serta panduan keselamatan cerapan matahari',
      en: 'Mechanics of solar and lunar eclipses, umbra and penumbra shadows, 5.1° lunar orbital inclination, and solar viewing safety',
      ar: 'آلية كسوف الشمس وخسوف القمر، الظل وشبه الظل، ميل مدار القمر 5.1°، وإرشادات السلامة عند رصد الشمس',
    },
    missionTags: [4],
  },
  {
    id: 'jakim-manual',
    institution: 'Jabatan Kemajuan Islam Malaysia (JAKIM)',
    title: 'Garis Panduan Penentuan Arah Kiblat & Kriteria Imkanur Rukyah MABIMS Malaysia',
    year: '2021',
    url: 'https://www.islam.gov.my',
    topics: {
      bm: 'Penerapan kriteria Imkanur Rukyah baharu MABIMS (altitud ≥ 3°, elongasi ≥ 6.4°) mulai 1443H dan tatacara pengesahan kiblat',
      en: 'Adoption of updated MABIMS Imkanur Rukyah criteria (altitude ≥ 3°, elongation ≥ 6.4°) from 1443H and Qibla verification procedures',
      ar: 'تطبيق معايير إمكان الرؤية المحدثة لمابيمس (الارتفاع ≥ 3°، الاستطالة ≥ 6.4°) منذ 1443هـ وإجراءات التحقق من القبلة',
    },
    missionTags: [1, 3],
    verificationNote: {
      bm: 'Nota akademik: Pautan merujuk portal utama JAKIM; nombor pekeliling dan edisi bercetak khusus disarankan untuk semakan manual bersama pensyarah kursus.',
      en: 'Academic note: Link directs to the main JAKIM portal; specific circular numbers and printed edition details are recommended for manual verification with the course lecturer.',
      ar: 'ملاحظة أكاديمية: يحيل الرابط إلى البوابة الرئيسية لجاكيم؛ يُنصح بالتحقق اليدوي من أرقام التعاميم والطبعات المطبوعة مع محاضر المساق.',
    },
  },
];
