import { MissionContent, MissionId } from '../types/falak';

export const MISSIONS_DATA: Record<MissionId, MissionContent> = {
  1: {
    id: 1,
    badgeTitle: {
      bm: 'Penjelajah Kiblat',
      en: 'Qibla Explorer',
      ar: 'مستكشف القبلة',
    },
    title: {
      bm: 'Penentuan Arah Kiblat',
      en: 'Qibla Direction Determination',
      ar: 'تحديد اتجاه القبلة',
    },
    shortDesc: {
      bm: 'Pelajari konsep azimut dari utara benar, perbezaan utara magnet serta kaedah pengukuran arah Kaabah dari Malaysia.',
      en: 'Master azimuth from true north, magnetic north offsets, and surveying methods toward the Kaabah from Malaysia.',
      ar: 'تعلّم مفهوم السمت من الشمال الحقيقي، والفرق عن الشمال المغناطيسي، وطرق مسح اتجاه الكعبة من ماليزيا.',
    },
    narrative: {
      bm: 'Pegawai Falak, tugasan pertama anda ialah menentusahkan arah kiblat bagi lokasi terpilih di Malaysia. Sebelum menggunakan instrumen lapangan seperti teodolit dan kompas prismatik, anda mesti memahami koordinat geografi, sudut azimut mengikut arah pusingan jam dari utara benar, serta punca kesilapan bacaan kompas magnetik.',
      en: 'Falak Officer, your first assignment is to verify the Qibla direction for selected locations across Malaysia. Before operating field instruments such as a theodolite or prismatic compass, you must master geographical coordinates, clockwise azimuth from true north, and sources of magnetic compass error.',
      ar: 'يا ضابط الفلك، مهمتك الأولى هي التحقق من اتجاه القبلة لمواقع مختارة في ماليزيا. وقبل استخدام الأجهزة الميدانية مثل الثيودوليت والبوصلة المنشورية، عليك إتقان الإحداثيات الجغرافية والسمت المقاس مع عقارب الساعة من الشمال الحقيقي ومصادر انحراف البوصلة المغناطيسية.',
    },
    objectives: [
      {
        bm: 'Memahami pengertian arah kiblat dan kepentingannya dalam ibadat umat Islam.',
        en: 'Understand the meaning of Qibla direction and its significance in Islamic worship.',
        ar: 'فهم معنى اتجاه القبلة وأهميته في العبادات الإسلامية.',
      },
      {
        bm: 'Menjelaskan hubungan kedudukan Kaabah di Makkah (21.42° U, 39.83° T) dengan lokasi di Malaysia.',
        en: 'Explain the geometric relationship between the Kaabah in Makkah (21.42° N, 39.83° E) and locations in Malaysia.',
        ar: 'شرح العلاقة الهندسية بين موقع الكعبة المشرفة في مكة (21.42° شمالاً، 39.83° شرقاً) والمواقع في ماليزيا.',
      },
      {
        bm: 'Mengira dan mentafsir sudut azimut yang diukur mengikut pusingan jam dari Utara Benar.',
        en: 'Interpret Qibla azimuth measured clockwise from True North (0° to 360°).',
        ar: 'تفسير زاوية السمت المقاسة باتجاه عقارب الساعة بدءاً من الشمال الحقيقي (0° إلى 360°).',
      },
      {
        bm: 'Membezakan Utara Benar (geografi) dengan Utara Magnet serta memahami fungsi teodolit berbanding kompas.',
        en: 'Distinguish True North from Magnetic North and compare theodolites with magnetic compasses.',
        ar: 'التمييز بين الشمال الحقيقي والشمال المغناطيسي وفهم وظيفة الثيودوليت مقارنة بالبوصلة.',
      },
    ],
    notes: [
      {
        title: {
          bm: 'Takrif Kiblat & Koordinat Geografi',
          en: 'Definition of Qibla & Geographical Coordinates',
          ar: 'تعريف القبلة والإحداثيات الجغرافية',
        },
        body: {
          bm: 'Kiblat ialah arah menghadap ke Kaabah di Masjidil Haram, Makkah (latitud ~21.4225° Utara, longitud ~39.8262° Timur). Oleh sebab permukaan Bumi berbentuk sfera (oblat), arah paling singkat dan tepat ke Kaabah ditentukan di sepanjang bulatan agung (great circle) menggunakan latitud dan longitud lokasi cerapan.',
          en: 'The Qibla is the direction facing the Kaabah at Masjidil Haram in Makkah (~21.4225° N, ~39.8262° E). Because Earth is spherical, the shortest and accurate bearing to the Kaabah follows a great-circle path computed from the observer’s latitude and longitude.',
          ar: 'القبلة هي التوجه نحو الكعبة المشرفة في المسجد الحرام بمكة المكرمة (~21.4225° شمالاً، ~39.8262° شرقاً). ونظراً لكروية الأرض، يُحدد أدق مسار نحو الكعبة عبر الدائرة العظمى اعتماداً على خطي العرض والطول لموقع الراصد.',
        },
        keyFact: {
          bm: 'Di Malaysia, arah kiblat terletak di antara ~290° hingga ~293° (antara Barat dan Barat Laut).',
          en: 'Across Malaysia, Qibla azimuth ranges between ~290° and ~293° (West-Northwest).',
          ar: 'يتراوح سمت القبلة في ماليزيا بين ~290° و~293° تقريباً (نحو الغرب والشمال الغربي).',
        },
      },
      {
        title: {
          bm: 'Konsep Azimut & Perbezaan Utara Benar vs Utara Magnet',
          en: 'Azimuth Concept & True North vs Magnetic North',
          ar: 'مفهوم السمت والفرق بين الشمال الحقيقي والشمال المغناطيسي',
        },
        body: {
          bm: 'Azimut ialah sudut ufuk yang diukur mengikut arah pusingan jam bermula dari Utara Benar (0°/360°), melalui Timur (90°), Selatan (180°) dan Barat (270°). Utara Benar merujuk kepada Kutub Utara geografi (paksi putaran Bumi), manakala Utara Magnet ialah arah yang ditunjukkan oleh jarum kompas yang dipengaruhi medan magnet Bumi serta gangguan besi atau konkrit bertetulang di sekeliling bangunan.',
          en: 'Azimuth is the horizontal angle measured clockwise from True North (0°/360°), passing East (90°), South (180°), and West (270°). True North points to Earth’s geographic rotation axis, whereas Magnetic North is indicated by a compass needle influenced by geomagnetic declination and nearby metallic or reinforced-concrete interference.',
          ar: 'السمت هو الزاوية الأفقية المقاسة باتجاه عقارب الساعة بدءاً من الشمال الحقيقي (0°/360°)، مروراً بالشرق (90°)، والجنوب (180°)، والغرب (270°). يشير الشمال الحقيقي إلى محور دوران الأرض الجغرافي، بينما يتأثر الشمال المغناطيسي في البوصلة بالانحراف المغناطيسي والمعادن والخرسانة المسلحة المجاورة.',
        },
      },
      {
        title: {
          bm: 'Instrumen Moden & Peranan Pihak Berkuasa Malaysia',
          en: 'Modern Instruments & Malaysian Falak Authorities',
          ar: 'الأجهزة الحديثة ودور الجهات المختصة في ماليزيا',
        },
        body: {
          bm: 'Untuk pengesahan rasmi masjid dan surau di Malaysia, pegawai Unit Falak Jabatan Mufti Negeri bersama sokongan kepakaran geodetik Jabatan Ukur dan Pemetaan Malaysia (JUPEM) menggunakan teodolit atau total station dengan cerapan matahari bagi mendapatkan rujukan Utara Benar yang jitu, bukan semata-mata kompas magnetik.',
          en: 'For official mosque and surau verification in Malaysia, State Mufti Falak units supported by JUPEM geodetic expertise use a theodolite or total station paired with solar azimuth observations to establish True North accurately rather than relying solely on magnetic compasses.',
          ar: 'للتحقق الرسمي من قبلة المساجد والمصليات في ماليزيا، تعتمد وحدات الفلك بدوائر الإفتاء بالتعاون مع إدارة المساحة والخرائط (JUPEM) على جهاز الثيودوليت أو المحطة الشاملة مع رصد الشمس لتحديد الشمال الحقيقي بدقة بدلاً من الاكتفاء بالبوصلة المغناطيسية.',
        },
      },
    ],
    simulationGuide: {
      bm: 'Pilih satu lokasi di Malaysia, perhatikan koordinat geografi dan rujukan azimut sebenar, kemudian putar penunjuk kiblat pada kompas pendidikan ini sehingga sejajar dengan sudut azimut kiblat lokasi tersebut (toleransi ±3°).',
      en: 'Select a Malaysian location, examine its coordinates and reference bearing, then rotate the Qibla pointer on this educational compass to align with the location’s exact Qibla azimuth (tolerance ±3°).',
      ar: 'اختر موقعاً في ماليزيا، وتفحّص إحداثياته، ثم أدر مؤشر القبلة على هذه البوصلة التعليمية ليطابق زاوية سمت القبلة الصحيحة للموقع (بهامش تسامح ±3°).',
    },
    quiz: [
      {
        id: 'm1-q1',
        question: {
          bm: 'Apakah maksud sudut azimut dalam penentuan arah kiblat?',
          en: 'What does azimuth mean in Qibla direction determination?',
          ar: 'ما المقصود بزاوية السمت في تحديد اتجاه القبلة؟',
        },
        options: [
          {
            bm: 'Sudut ufuk yang diukur mengikut pusingan jam bermula dari Utara Benar (0°)',
            en: 'A horizontal angle measured clockwise starting from True North (0°)',
            ar: 'زاوية أفقية تُقاس مع اتجاه عقارب الساعة بدءاً من الشمال الحقيقي (0°)',
          },
          {
            bm: 'Sudut ketinggian matahari dari garisan ufuk barat',
            en: 'The vertical elevation angle of the Sun above the western horizon',
            ar: 'زاوية ارتفاع الشمس فوق الأفق الغربي',
          },
          {
            bm: 'Jarak lurus antara dua bandar dalam unit kilometer',
            en: 'The straight-line distance between two cities in kilometres',
            ar: 'المسافة المستقيمة بين مدينتين بوحدة الكيلومتر',
          },
          {
            bm: 'Sudut kecondongan medan magnet di kutub selatan',
            en: 'The magnetic dip angle at the South Pole',
            ar: 'زاوية ميل المجال المغناطيسي في القطب الجنوبي',
          },
        ],
        correctIndex: 0,
        explanation: {
          bm: 'Azimut ialah sudut mendatar yang diukur mengikut arah pusingan jam dari Utara Benar (0°), menuju Timur (90°), Selatan (180°) dan Barat (270°).',
          en: 'Azimuth is measured horizontally clockwise from True North (0°) through East (90°), South (180°), and West (270°).',
          ar: 'السمت زاوية أفقية تُقاس باتجاه عقارب الساعة من الشمال الحقيقي (0°) مروراً بالشرق (90°) والجنوب (180°) والغرب (270°).',
        },
        citation: {
          bm: 'Rujukan: JUPEM & Portal e-Solat JAKIM',
          en: 'Source: JUPEM & JAKIM e-Solat Portal',
          ar: 'المصدر: JUPEM وبوابة e-Solat جاكيم',
        },
      },
      {
        id: 'm1-q2',
        question: {
          bm: 'Mengapakah kompas magnetik biasa kurang sesuai dijadikan rujukan tunggal bagi pengesahan rasmi kiblat sesebuah masjid?',
          en: 'Why is a standard magnetic compass unsuitable as the sole reference for official mosque Qibla verification?',
          ar: 'لماذا لا تصلح البوصلة المغناطيسية العادية مرجعاً وحيداً للاعتماد الرسمي لقبلة المسجد؟',
        },
        options: [
          {
            bm: 'Jarum kompas menunjuk ke arah Kutub Selatan geografi',
            en: 'The compass needle points toward the geographic South Pole',
            ar: 'تشير إبرة البوصلة إلى القطب الجنوبي الجغرافي',
          },
          {
            bm: 'Kompas merujuk Utara Magnet yang dipengaruhi deklinasi magnet dan gangguan logam/struktur bangunan',
            en: 'It points to Magnetic North, which is affected by magnetic declination and nearby metal/structural interference',
            ar: 'لأنها تشير إلى الشمال المغناطيسي المتأثر بالانحراف المغناطيسي والمعادن والخرسانة المسلحة',
          },
          {
            bm: 'Kompas hanya boleh berfungsi pada waktu malam',
            en: 'Compasses only operate during nighttime',
            ar: 'لأن البوصلة لا تعمل إلا ليلاً',
          },
          {
            bm: 'Kompas tidak mempunyai tanda darjah bulat',
            en: 'Compasses lack degree markings around a circle',
            ar: 'لأن البوصلة لا تحتوي على تدريج بالدرجات',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Jarum kompas menunjukkan Utara Magnet dan mudah terpesong oleh besi keluli bangunan, kabel elektrik serta perbezaan deklinasi magnet bumi.',
          en: 'Magnetic needles track Magnetic North and are easily deflected by structural rebar, electrical wiring, and geomagnetic declination.',
          ar: 'تتبع إبرة البوصلة الشمال المغناطيسي وتنحرف بسهولة بسبب حديد التسليح والأسلاك الكهربائية والانحراف المغناطيسي للأرض.',
        },
        citation: {
          bm: 'Rujukan: Pejabat Mufti WP & Jabatan Mufti Negeri',
          en: 'Source: Federal Territory Mufti Office & State Mufti Departments',
          ar: 'المصدر: دائرة الإفتاء بالأقاليم الاتحادية ودوائر الإفتاء بالولايات',
        },
      },
      {
        id: 'm1-q3',
        question: {
          bm: 'Berapakah julat anggaran azimut kiblat bagi bandar-bandar utama di Malaysia?',
          en: 'What is the approximate range of Qibla azimuths across major cities in Malaysia?',
          ar: 'ما هو النطاق التقريبي لزاوية سمت القبلة للمدن الرئيسية في ماليزيا؟',
        },
        options: [
          { bm: 'Sekitar 90° hingga 95° (Timur)', en: 'Around 90° to 95° (East)', ar: 'حوالي 90° إلى 95° (شرقاً)' },
          { bm: 'Sekitar 180° hingga 185° (Selatan)', en: 'Around 180° to 185° (South)', ar: 'حوالي 180° إلى 185° (جنوباً)' },
          { bm: 'Sekitar 290° hingga 293° (Barat-Barat Laut)', en: 'Around 290° to 293° (West-Northwest)', ar: 'حوالي 290° إلى 293° (غرب شمال غرب)' },
          { bm: 'Sekitar 15° hingga 20° (Utara-Timur Laut)', en: 'Around 15° to 20° (North-Northeast)', ar: 'حوالي 15° إلى 20° (شمال شمال شرق)' },
        ],
        correctIndex: 2,
        explanation: {
          bm: 'Kerana Malaysia terletak di sebelah timur-tenggara Makkah (latitud 1°–7° U, longitud 100°–119° T), Kaabah berada ke arah Barat-Barat Laut iaitu sekitar 290°–293° dari Utara Benar.',
          en: 'Since Malaysia lies east-southeast of Makkah (1°–7° N, 100°–119° E), the Kaabah lies toward West-Northwest at roughly 290°–293° clockwise from True North.',
          ar: 'نظراً لوقوع ماليزيا إلى الشرق والجنوب الشرقي من مكة المكرمة، فإن اتجاه الكعبة يكون نحو الغرب والشمال الغربي بين 290° و293° تقريباً.',
        },
        citation: {
          bm: 'Rujukan: Portal e-Solat JAKIM',
          en: 'Source: JAKIM e-Solat Portal',
          ar: 'المصدر: بوابة e-Solat جاكيم',
        },
      },
      {
        id: 'm1-q4',
        question: {
          bm: 'Apakah instrumen berketepatan tinggi yang digunakan oleh unit falak dan juruukur bertauliah bersama cerapan matahari untuk menyemak arah kiblat?',
          en: 'Which precision instrument is used by falak officers and surveyors alongside solar observation to verify Qibla alignment?',
          ar: 'ما الجهاز عالي الدقة الذي يستخدمه مسؤولو الفلك والمساحون مع رصد الشمس للتحقق من اتجاه القبلة؟',
        },
        options: [
          { bm: 'Barometer merkuri', en: 'Mercury barometer', ar: 'البارومتر الزئبقي' },
          { bm: 'Teodolit / Total Station', en: 'Theodolite / Total Station', ar: 'الثيودوليت / المحطة الشاملة' },
          { bm: 'Anemometer angin', en: 'Wind anemometer', ar: 'مقياس سرعة الرياح' },
          { bm: 'Jam pasir', en: 'Hourglass', ar: 'الساعة الرملية' },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Teodolit atau Total Station mengukur sudut ufuk dan menegak dengan kejituan hingga saat arka apabila dirujuk kepada azimut matahari atau titik kawalan geodetik.',
          en: 'A theodolite or total station measures horizontal and vertical angles to arcsecond precision when calibrated using solar azimuth or geodetic control points.',
          ar: 'يقيس الثيودوليت أو المحطة الشاملة الزوايا الأفقية والرأسية بدقة متناهية عند معايرته بسمت الشمس أو نقاط المسح الجيوديسي.',
        },
        citation: {
          bm: 'Rujukan: JUPEM & Garis Panduan Kiblat JAKIM',
          en: 'Source: JUPEM & JAKIM Qibla Guidelines',
          ar: 'المصدر: JUPEM وإرشادات القبلة لجاكيم',
        },
      },
      {
        id: 'm1-q5',
        question: {
          bm: 'Bagaimanakah perubahan kedudukan geografi dari Kuala Lumpur (101.7° T) ke Kota Kinabalu (116.1° T) mempengaruhi sudut azimut kiblat?',
          en: 'How does moving eastward from Kuala Lumpur (101.7° E) to Kota Kinabalu (116.1° E) affect the Qibla azimuth?',
          ar: 'كيف يؤثر الانتقال شرقاً من كوالالمبور (101.7° شرقاً) إلى كوتا كينابالو (116.1° شرقاً) على زاوية سمت القبلة؟',
        },
        options: [
          {
            bm: 'Azimut kiblat menjadi sedikit lebih kecil (dari ~292.5° kepada ~290.6°)',
            en: 'The Qibla azimuth becomes slightly smaller (from ~292.5° to ~290.6°)',
            ar: 'يصبح سمت القبلة أصغر قليلاً (من ~292.5° إلى ~290.6°)',
          },
          {
            bm: 'Azimut kiblat bertukar menjadi ke arah Timur (90°)',
            en: 'The Qibla azimuth flips to East (90°)',
            ar: 'ينقلب سمت القبلة إلى الشرق (90°)',
          },
          {
            bm: 'Azimut kiblat kekal sama tepat di seluruh dunia',
            en: 'Qibla azimuth remains identical everywhere on Earth',
            ar: 'يبقى سمت القبلة متطابقاً في كل مكان على الأرض',
          },
          {
            bm: 'Azimut kiblat berubah menjadi 180° tepat',
            en: 'Qibla azimuth shifts to exactly 180°',
            ar: 'يتغير سمت القبلة إلى 180° بالضبط',
          },
        ],
        correctIndex: 0,
        explanation: {
          bm: 'Apabila bergerak lebih jauh ke timur di Malaysia dan sedikit ke utara, pengiraan sfera menghasilkan azimut sekitar 290.6° di Kota Kinabalu berbanding 292.5° di Kuala Lumpur.',
          en: 'Moving further east and slightly north in Malaysia shifts the spherical bearing to ~290.6° in Kota Kinabalu compared to ~292.5° in Kuala Lumpur.',
          ar: 'عند التحرك شرقاً وشمالاً قليلاً في ماليزيا، يتغير السمت الكروي إلى نحو 290.6° في كوتا كينابالو مقارنة بنحو 292.5° في كوالالمبور.',
        },
        citation: {
          bm: 'Rujukan: Kiraan Trigonometri Sfera (Koordinat JUPEM)',
          en: 'Source: Spherical Trigonometry Calculation (JUPEM Coordinates)',
          ar: 'المصدر: حساب المثلثات الكروية (إحداثيات JUPEM)',
        },
      },
    ],
    summary: {
      bm: 'Anda telah menguasai asas penentuan arah kiblat: koordinat geografi lokasi menentukan azimut kiblat dari Utara Benar di sepanjang bulatan agung, manakala pengesahan rasmi memerlukan rujukan Utara Benar yang bebas daripada ralat magnetik.',
      en: 'You have mastered the foundations of Qibla determination: local coordinates define the great-circle azimuth clockwise from True North, while official verification relies on True North references free of magnetic distortion.',
      ar: 'لقد أتقنت أساسيات تحديد اتجاه القبلة: تحدد الإحداثيات الجغرافية زاوية السمت عبر الدائرة العظمى من الشمال الحقيقي، بينما يعتمد التحقق الرسمي على مراجع الشمال الحقيقي الخالية من التداخل المغناطيسي.',
    },
    referenceIds: ['jakim-esolat', 'jupem', 'mufti-trg', 'jakim-manual'],
  },

  2: {
    id: 2,
    badgeTitle: {
      bm: 'Pakar Waktu Solat',
      en: 'Prayer Time Specialist',
      ar: 'خبير مواقيت الصلاة',
    },
    title: {
      bm: 'Penentuan Waktu Solat',
      en: 'Prayer Times Determination',
      ar: 'تحديد مواقيت الصلاة',
    },
    shortDesc: {
      bm: 'Selidiki kaitan antara kedudukan matahari, sudut altitud, panjang bayang dan tanda astronomi bagi waktu solat di Malaysia.',
      en: 'Investigate how solar position, altitude angles, shadow lengths, and astronomical signs govern prayer times in Malaysia.',
      ar: 'استكشف العلاقة بين موضع الشمس وزاوية الارتفاع وطول الظل والعلامات الفلكية لمواقيت الصلاة في ماليزيا.',
    },
    narrative: {
      bm: 'Dalam misi kedua ini, anda dikehendaki menyiasat bagaimana pergerakan harian matahari di langit menentukan masuknya lima waktu solat fardu serta waktu Syuruk. Berhati-hati agar tidak menyamakan Syuruk dengan solat fardu dan fahami bahawa waktu Subuh dan Isyak ditentukan ketika matahari berada di bawah ufuk.',
      en: 'In this second mission, investigate how the Sun’s apparent daily path determines the five obligatory daily prayer times and sunrise (Syuruk). Take care to distinguish Syuruk from obligatory prayers and recognize that Subuh and Isyak occur while the Sun is below the horizon.',
      ar: 'في هذه المهمة الثانية، ستتحقق من كيفية تحديد الحركة الظاهرية للشمس لأوقات الصلوات الخمس المفروضة ووقت الشروق. انتبه للتمييز بين الشروق والصلوات المفروضة، وأدرك أن الفجر والعشاء يُحددان والشمس تحت الأفق.',
    },
    objectives: [
      {
        bm: 'Memahami asas astronomi bagi lima waktu solat fardu (Subuh, Zuhur, Asar, Maghrib, Isyak).',
        en: 'Understand the astronomical basis of the five daily obligatory prayers (Subuh, Zuhur, Asar, Maghrib, Isyak).',
        ar: 'فهم الأساس الفلكي للصلوات الخمس المفروضة (الفجر، الظهر، العصر، المغرب، العشاء).',
      },
      {
        bm: 'Membezakan dengan jelas antara waktu Syuruk (matahari terbit) dengan solat fardu.',
        en: 'Clearly distinguish Syuruk (sunrise) from the five obligatory daily prayers.',
        ar: 'التمييز بوضوح بين وقت الشروق (طلوع الشمس) والصلوات الخمس المفروضة.',
      },
      {
        bm: 'Menghubungkan konsep fajar sadiq, istiwa’, panjang bayang, terbenam matahari dan syafaq merah dengan altitud matahari.',
        en: 'Relate true dawn, solar transit, shadow length, sunset, and evening twilight to solar altitude.',
        ar: 'ربط مفاهيم الفجر الصادق والاستواء وطول الظل والغروب والشفق الأحمر بارتفاع الشمس.',
      },
      {
        bm: 'Menghuraikan kesan kedudukan geografi (longitud timur–barat) terhadap waktu solat antara negeri di Malaysia.',
        en: 'Explain how east–west geographical longitude shifts prayer times across Malaysian states.',
        ar: 'تفسير أثر الموقع الجغرافي (خط الطول شرقاً وغرباً) على مواقيت الصلاة بين ولايات ماليزيا.',
      },
    ],
    notes: [
      {
        title: {
          bm: 'Subuh & Syuruk (Di Timur)',
          en: 'Subuh & Syuruk (Eastern Horizon)',
          ar: 'الفجر والشروق (في الأفق الشرقي)',
        },
        body: {
          bm: 'Waktu Subuh bermula apabila terbit fajar sadiq iaitu cahaya putih melintang di ufuk timur sebelum matahari terbit. Dalam piawaian hisab JAKIM Malaysia, fajar sadiq berlaku ketika pusat matahari berada pada sudut altitud −20° di bawah ufuk timur. Waktu Syuruk pula menandakan terbitnya pinggir atas matahari (altitud pusat sekitar −0.833° kerana pembiasan atmosfera dan jejari matahari), iaitu tamatnya waktu Subuh — Syuruk bukan salah satu daripada lima solat fardu.',
          en: 'Subuh begins at true dawn (fajar sadiq), when horizontal twilight light spreads across the eastern horizon before sunrise. Under JAKIM’s Malaysian standard, this corresponds to a solar depression of 20° below the eastern horizon (−20° altitude). Syuruk marks sunrise (solar center near −0.833° due to atmospheric refraction and solar semi-diameter), ending Subuh—Syuruk is not an obligatory prayer.',
          ar: 'يبدأ وقت الفجر عند طلوع الفجر الصادق، وهو الضوء المعترض في الأفق الشرقي قبل الشروق، ويوافق وفق معيار جاكيم الماليزي انخفاض الشمس بمقدار 20° تحت الأفق الشرقي (−20°). أما الشروق فيمثل طلوع الحافة العليا للشمس (حوالي −0.833° بسبب الانكسار الجوي ونصف قطر الشمس)، وهو علامة انتهاء الفجر وليس صلاة مفروضة.',
        },
      },
      {
        title: {
          bm: 'Zuhur & Asar (Transit & Panjang Bayang)',
          en: 'Zuhur & Asar (Transit & Shadow Length)',
          ar: 'الظهر والعصر (الزوال وطول الظل)',
        },
        body: {
          bm: 'Waktu Zuhur bermula sebaik sahaja matahari tergelincir ke barat selepas melepasi garisan meridian tempatan (istiwa’). Waktu Asar di Malaysia mengikut mazhab Syafie bermula apabila panjang bayang objek tegak menyamai panjang bayang ketika istiwa’ ditambah dengan tinggi objek tersebut (s = s_istiwa’ + h).',
          en: 'Zuhur begins immediately after solar transit (istiwa’), as the Sun crosses the local meridian and moves westward. Asar in Malaysia follows the Shafi’i criterion: when the shadow of a vertical gnomon equals its noon shadow plus the object’s own height (s = s_noon + h).',
          ar: 'يدخل وقت الظهر فور زوال الشمس نحو الغرب بعد عبورها خط الزوال المحلي (الاستواء). ويبدأ وقت العصر في ماليزيا وفق المذهب الشافعي حين يصبح طول ظل الشاخص العمودي مساوياً لظل الاستواء مضافاً إليه طول الشاخص نفسه.',
        },
      },
      {
        title: {
          bm: 'Maghrib, Isyak & Faktor Geografi Malaysia',
          en: 'Maghrib, Isyak & Malaysian Geographical Variation',
          ar: 'المغرب والعشاء والتفاوت الجغرافي في ماليزيا',
        },
        body: {
          bm: 'Waktu Maghrib bermula apabila keseluruhan cakera matahari hilang di bawah ufuk barat (−0.833°). Waktu Isyak bermula apabila hilangnya cahaya mega merah (syafaq ahmar) di ufuk barat, bersamaan sudut altitud matahari −18° mengikut piawaian JAKIM. Oleh sebab Sabah/Sarawak berada jauh lebih ke timur daripada Semenanjung dalam zon waktu yang sama (UTC+8), waktu solat di Sabah berlaku hampir sejam lebih awal berbanding Kuala Lumpur. Rujuk Portal e-Solat JAKIM untuk jadual waktu rasmi.',
          en: 'Maghrib begins when the upper limb of the Sun disappears below the western horizon (−0.833°). Isyak begins when red evening twilight (syafaq ahmar) vanishes, set at −18° solar altitude by JAKIM. Because Sabah and Sarawak lie far east of Peninsular Malaysia while sharing UTC+8, prayer times in Sabah occur nearly an hour earlier. Always consult JAKIM’s Portal e-Solat for official schedules.',
          ar: 'يبدأ وقت المغرب عند اختفاء كامل قرص الشمس تحت الأفق الغربي (−0.833°). ويبدأ وقت العشاء عند غياب الشفق الأحمر على انخفاض −18° وفق معيار جاكيم. ولأن صباح وسراواك تقعان شرق شبه الجزيرة ضمن التوقيت نفسه (UTC+8)، تدخل مواقيت الصلاة في صباح أبكر بنحو ساعة مقارنة بكوالالمبور. راجع بوابة e-Solat لجاكيم للمواقيت الرسمية.',
        },
      },
    ],
    simulationGuide: {
      bm: 'Lakukan dua aktiviti: (A) Gerakkan pelaras kedudukan matahari sepanjang hari sambil memilih zon contoh Malaysia untuk memerhatikan altitud matahari, warna langit dan bayang; (B) Padankan setiap waktu dengan fenomena astronominya yang tepat.',
      en: 'Complete both parts: (A) Move the solar timeline slider across the day and switch Malaysian locations to observe solar altitude, sky transitions, and gnomon shadows; (B) Match each prayer time or Syuruk with its exact astronomical criterion.',
      ar: 'أكمل الجزأين: (أ) حرّك شريط حركة الشمس اليومية واختر موقعاً ماليزياً لملاحظة ارتفاع الشمس وألوان السماء والظل؛ (ب) طابِق كل وقت مع ظاهرته الفلكية الدقيقة.',
    },
    quiz: [
      {
        id: 'm2-q1',
        question: {
          bm: 'Manakah antara pernyataan berikut BENAR mengenai waktu Syuruk?',
          en: 'Which statement is TRUE regarding Syuruk?',
          ar: 'أي العبارات التالية صحيحة بشأن وقت الشروق؟',
        },
        options: [
          {
            bm: 'Syuruk ialah solat fardu keenam yang wajib ditunaikan setiap pagi',
            en: 'Syuruk is a sixth obligatory daily prayer performed each morning',
            ar: 'الشروق هو صلاة سادسة مفروضة كل صباح',
          },
          {
            bm: 'Syuruk menandakan matahari terbit dan berakhirnya waktu Subuh, dan bukan solat fardu',
            en: 'Syuruk marks sunrise and the end of Subuh time, and is not an obligatory prayer',
            ar: 'يمثل الشروق طلوع الشمس ونهاية وقت الفجر، وليس صلاة مفروضة',
          },
          {
            bm: 'Syuruk berlaku apabila matahari berada tepat di garisan meridian tengah hari',
            en: 'Syuruk occurs when the Sun is directly on the noon meridian',
            ar: 'يحدث الشروق عندما تكون الشمس على خط الزوال وقت الظهيرة',
          },
          {
            bm: 'Syuruk berlaku apabila matahari terbenam di ufuk barat',
            en: 'Syuruk occurs when the Sun sets below the western horizon',
            ar: 'يحدث الشروق عند غروب الشمس في الأفق الغربي',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Waktu solat fardu hanyalah lima (Subuh, Zuhur, Asar, Maghrib, Isyak). Syuruk ialah masa terbitnya matahari yang menandakan tamatnya waktu Subuh.',
          en: 'There are strictly five daily obligatory prayers (Subuh, Zuhur, Asar, Maghrib, Isyak). Syuruk denotes sunrise, marking the end of Subuh.',
          ar: 'الصلوات المفروضة خمس فقط (الفجر، الظهر، العصر، المغرب، العشاء)، أما الشروق فهو علامة طلوع الشمس وانتهاء وقت الفجر.',
        },
        citation: {
          bm: 'Rujukan: Portal e-Solat JAKIM',
          en: 'Source: JAKIM e-Solat Portal',
          ar: 'المصدر: بوابة e-Solat جاكيم',
        },
      },
      {
        id: 'm2-q2',
        question: {
          bm: 'Berapakah sudut kedudukan matahari di bawah ufuk yang diguna pakai oleh JAKIM bagi menentukan masuknya waktu Subuh dan Isyak di Malaysia?',
          en: 'What solar depression angles below the horizon are used by JAKIM for Subuh and Isyak in Malaysia?',
          ar: 'ما زاويتا انخفاض الشمس تحت الأفق المعتمدتان لدى جاكيم لتحديد وقتي الفجر والعشاء في ماليزيا؟',
        },
        options: [
          {
            bm: 'Subuh −20° dan Isyak −18°',
            en: 'Subuh −20° and Isyak −18°',
            ar: 'الفجر −20° والعشاء −18°',
          },
          {
            bm: 'Subuh 0° dan Isyak 0°',
            en: 'Subuh 0° and Isyak 0°',
            ar: 'الفجر 0° والعشاء 0°',
          },
          {
            bm: 'Subuh +15° dan Isyak +15° di atas ufuk',
            en: 'Subuh +15° and Isyak +15° above the horizon',
            ar: 'الفجر +15° والعشاء +15° فوق الأفق',
          },
          {
            bm: 'Subuh −45° dan Isyak −45°',
            en: 'Subuh −45° and Isyak −45°',
            ar: 'الفجر −45° والعشاء −45°',
          },
        ],
        correctIndex: 0,
        explanation: {
          bm: 'JAKIM menetapkan piawaian altitud matahari −20° di ufuk timur untuk fajar sadiq (Subuh) dan −18° di ufuk barat bagi hilangnya syafaq merah (Isyak).',
          en: 'JAKIM uses a solar altitude of −20° on the eastern horizon for Subuh (fajar sadiq) and −18° on the western horizon for Isyak (disappearance of red twilight).',
          ar: 'يعتمد جاكيم ارتفاع −20° شرقاً لدخول الفجر الصادق و−18° غرباً لغياب الشفق الأحمر ودخول العشاء.',
        },
        citation: {
          bm: 'Rujukan: JAKIM & Pejabat Mufti Wilayah Persekutuan',
          en: 'Source: JAKIM & Federal Territory Mufti Office',
          ar: 'المصدر: جاكيم ومكتب مفتي الأقاليم الاتحادية',
        },
      },
      {
        id: 'm2-q3',
        question: {
          bm: 'Apakah tanda astronomi bermulanya waktu solat Asar mengikut amalan mazhab Syafie di Malaysia?',
          en: 'What astronomical sign marks the start of Asar prayer according to the Shafi’i standard practiced in Malaysia?',
          ar: 'ما العلامة الفلكية لدخول وقت صلاة العصر وفق المذهب الشافعي المعمول به في ماليزيا؟',
        },
        options: [
          {
            bm: 'Hilangnya terus semua bayang objek pada waktu petang',
            en: 'Complete disappearance of all shadows in the afternoon',
            ar: 'اختفاء جميع الظلال تماماً في فترة بعد الظهر',
          },
          {
            bm: 'Panjang bayang objek tegak sama dengan panjang bayang istiwa’ ditambah satu kali tinggi objek itu sendiri',
            en: 'Shadow length equals the noon shadow plus one times the object’s own height',
            ar: 'طول ظل الشاخص يساوي ظل الاستواء مضافاً إليه مثل طول الشاخص نفسه',
          },
          {
            bm: 'Matahari tergelincir 1° melepasi meridian tempatan',
            en: 'The Sun moves 1° past the local meridian',
            ar: 'تجاوز الشمس خط الزوال المحلي بمقدار 1°',
          },
          {
            bm: 'Munculnya cahaya putih melintang di ufuk barat',
            en: 'Appearance of white horizontal light on the western horizon',
            ar: 'ظهور ضوء أبيض معترض في الأفق الغربي',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Apabila matahari semakin rendah ke barat, bayang semakin memanjang; waktu Asar (mazhab Syafie) masuk apabila panjang bayang = panjang bayang istiwa’ + tinggi kayu ukur (gnomon).',
          en: 'As the Sun descends westward, shadows lengthen; Shafi’i Asar begins when shadow length = noon shadow + height of the vertical gnomon.',
          ar: 'مع انخفاض الشمس غرباً يزداد طول الظل؛ ويدخل العصر الشافعي عندما يصبح طول الظل مساوياً لظل الزوال مضافاً إليه طول الشاخص.',
        },
        citation: {
          bm: 'Rujukan: Pejabat Mufti WP & Portal e-Solat JAKIM',
          en: 'Source: Federal Territory Mufti Office & JAKIM e-Solat Portal',
          ar: 'المصدر: مكتب مفتي الأقاليم الاتحادية وبوابة e-Solat جاكيم',
        },
      },
      {
        id: 'm2-q4',
        question: {
          bm: 'Mengapakah waktu solat di Kota Kinabalu (Sabah) berlaku hampir satu jam lebih awal berbanding Kuala Lumpur walaupun kedua-duanya menggunakan zon waktu UTC+8?',
          en: 'Why do prayer times in Kota Kinabalu (Sabah) occur nearly one hour earlier than in Kuala Lumpur even though both share UTC+8?',
          ar: 'لماذا تحلّ مواقيت الصلاة في كوتا كينابالو (صباح) أبكر بنحو ساعة من كوالالمبور رغم استخدامهما التوقيت نفسه (UTC+8)؟',
        },
        options: [
          {
            bm: 'Kerana Kota Kinabalu terletak ~14.4° longitud lebih ke timur, maka matahari terbit, transit dan terbenam lebih awal di sana',
            en: 'Because Kota Kinabalu lies ~14.4° longitude further east, experiencing sunrise, transit, and sunset earlier',
            ar: 'لأن كوتا كينابالو تقع على خط طول أبعد شرقاً بنحو 14.4°، فتشرق الشمس وتزول وتغرب فيها أبكر',
          },
          {
            bm: 'Kerana Sabah menggunakan kiraan sudut fajar yang berbeza sepenuhnya',
            en: 'Because Sabah uses completely different solar depression angles',
            ar: 'لأن صباح تعتمد زوايا فجر مختلفة تماماً',
          },
          {
            bm: 'Kerana putaran Bumi bergerak dari barat ke selatan',
            en: 'Because Earth rotates from west to south',
            ar: 'لأن الأرض تدور من الغرب إلى الجنوب',
          },
          {
            bm: 'Kerana altitud Gunung Kinabalu memanjangkan tempoh malam',
            en: 'Because Mount Kinabalu lengthens the night everywhere',
            ar: 'لأن ارتفاع جبل كينابالو يطيل الليل',
          },
        ],
        correctIndex: 0,
        explanation: {
          bm: 'Bumi berputar 15° setiap jam. Perbezaan ~14.4° longitud ke timur menyebabkan peristiwa matahari di Kota Kinabalu berlaku sekitar 58 minit lebih awal pada jam piawai yang sama.',
          en: 'Earth rotates 15° per hour. A ~14.4° eastward longitude difference causes solar events in Kota Kinabalu to occur ~58 minutes earlier on the same standard clock.',
          ar: 'تدور الأرض 15° كل ساعة؛ لذا فإن الفارق البالغ ~14.4° شرقاً يجعل الظواهر الشمسية في كوتا كينابالو أبكر بنحو 58 دقيقة.',
        },
        citation: {
          bm: 'Rujukan: Portal e-Solat JAKIM',
          en: 'Source: JAKIM e-Solat Portal',
          ar: 'المصدر: بوابة e-Solat جاكيم',
        },
      },
      {
        id: 'm2-q5',
        question: {
          bm: 'Adakah semua waktu solat hanya berlaku ketika matahari berada di atas garisan ufuk?',
          en: 'Do all prayer times occur only while the Sun is above the horizon?',
          ar: 'هل تقع جميع أوقات الصلاة فقط عندما تكون الشمس فوق الأفق؟',
        },
        options: [
          {
            bm: 'Ya, semua lima waktu solat berlaku ketika matahari kelihatan di langit',
            en: 'Yes, all five prayers occur while the Sun is visible in the sky',
            ar: 'نعم، تقع الصلوات الخمس كلها والشمس ظاهرة في السماء',
          },
          {
            bm: 'Tidak; Subuh, Maghrib dan Isyak berkait rapat dengan kedudukan matahari di bawah garisan ufuk',
            en: 'No; Subuh, Maghrib, and Isyak are defined by the Sun being below the horizon',
            ar: 'لا؛ فالفجر والمغرب والعشاء ترتبط بوجود الشمس تحت خط الأفق',
          },
          {
            bm: 'Hanya waktu Zuhur berlaku ketika matahari di bawah ufuk',
            en: 'Only Zuhur occurs while the Sun is below the horizon',
            ar: 'الظهر فقط يحدث والشمس تحت الأفق',
          },
          {
            bm: 'Kedudukan matahari tidak mempunyai kaitan langsung dengan waktu solat',
            en: 'Solar position has no direct relation to prayer times',
            ar: 'لا علاقة لموضع الشمس بمواقيت الصلاة',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Hanya Zuhur dan Asar berlaku ketika matahari di atas ufuk. Subuh (−20°), Maghrib (terbenam −0.833°) dan Isyak (−18°) ditentukan ketika matahari berada di bawah ufuk.',
          en: 'Only Zuhur and Asar occur with the Sun above the horizon. Subuh (−20°), Maghrib (sunset −0.833°), and Isyak (−18°) occur when the Sun is below the horizon.',
          ar: 'يقع الظهر والعصر فقط والشمس فوق الأفق، بينما يُحدد الفجر (−20°) والمغرب (−0.833°) والعشاء (−18°) والشمس تحت الأفق.',
        },
        citation: {
          bm: 'Rujukan: JAKIM & e-Solat Malaysia',
          en: 'Source: JAKIM & e-Solat Malaysia',
          ar: 'المصدر: جاكيم و e-Solat ماليزيا',
        },
      },
    ],
    summary: {
      bm: 'Setiap waktu solat mempunyai tanda astronomi tersendiri yang jelas — daripada fajar sadiq (−20°) hingga syafaq merah (−18°), dengan Syuruk sebagai penanda terbit matahari yang mengakhiri Subuh. Untuk jadual harian rasmi mengikut zon, rujuk Portal e-Solat JAKIM.',
      en: 'Each prayer time corresponds to a distinct solar milestone—from fajar sadiq (−20°) to evening twilight (−18°), with Syuruk marking sunrise at the end of Subuh. Always refer to JAKIM’s Portal e-Solat for official daily zone timetables.',
      ar: 'لكل وقت صلاة علامة فلكية واضحة من الفجر الصادق (−20°) حتى غياب الشفق (−18°)، مع كون الشروق نهاية وقت الفجر. وللمواقيت اليومية الرسمية حسب المناطق، يُرجى مراجعة بوابة e-Solat لجاكيم.',
    },
    referenceIds: ['jakim-esolat', 'jakim-main', 'mufti-wp'],
  },

  3: {
    id: 3,
    badgeTitle: {
      bm: 'Ahli Cerapan Hilal',
      en: 'Crescent Observation Analyst',
      ar: 'أخصائي رصد الهلال',
    },
    title: {
      bm: 'Cerapan Anak Bulan (Hilal)',
      en: 'Crescent Moon (Hilal) Observation',
      ar: 'رصد الهلال',
    },
    shortDesc: {
      bm: 'Analisis parameter tinggi hilal dan elongasi mengikut kriteria Imkanur Rukyah Malaysia untuk penentuan awal bulan Hijri.',
      en: 'Analyze lunar altitude and elongation under Malaysia’s Imkanur Rukyah criteria for Hijri month determination.',
      ar: 'حلّل ارتفاع الهلال والاستطالة وفق معايير إمكان الرؤية في ماليزيا لتحديد بدايات الأشهر الهجرية.',
    },
    narrative: {
      bm: 'Anda kini bertugas di stesen cerapan ufuk barat pada petang 29 haribulan Hijri! Tugas anda ialah membezakan hisab dan rukyah, mengaplikasikan kriteria Imkanur Rukyah MABIMS yang digunakan di Malaysia, serta menilai sama ada beberapa senario cerapan memenuhi syarat kebolehcerapan astronomi.',
      en: 'You are now stationed at a western-horizon observatory on the evening of the 29th Hijri day! Your task is to distinguish hisab and rukyah, apply Malaysia’s MABIMS Imkanur Rukyah criteria, and evaluate whether simulated sunset scenarios satisfy astronomical visibility thresholds.',
      ar: 'أنت الآن في محطة رصد على الأفق الغربي مساء اليوم التاسع والعشرين من الشهر الهجري! مهمتك هي التمييز بين الحساب والرؤية، وتطبيق معايير إمكان الرؤية (مابيمس) المعتمدة في ماليزيا، وتقييم تحقق شروط الرؤية الفلكية في سيناريوهات المحاكاة.',
    },
    objectives: [
      {
        bm: 'Memahami pengertian hilal serta perbezaan antara Bulan Baru Astronomi (ijtima’) dengan anak bulan yang boleh dicerap.',
        en: 'Understand the definition of hilal and the difference between astronomical New Moon (conjunction) and a visible crescent.',
        ar: 'فهم معنى الهلال والفرق بين المحاق الفلكي (الاقتران) والهلال القابل للرصد.',
      },
      {
        bm: 'Membezakan kaedah hisab (hitungan astronomi) dan rukyah (cerapan mata kasar/optik).',
        en: 'Distinguish between hisab (astronomical calculation) and rukyah (visual/optical sighting).',
        ar: 'التمييز بين الحساب الفلكي والرؤية البصرية أو البصرية المساعدة.',
      },
      {
        bm: 'Mengaplikasikan kriteria baharu Imkanur Rukyah MABIMS Malaysia (altitud ≥ 3° dan elongasi ≥ 6.4°).',
        en: 'Apply Malaysia’s updated MABIMS Imkanur Rukyah criteria (altitude ≥ 3° and elongation ≥ 6.4°).',
        ar: 'تطبيق معايير إمكان الرؤية المحدثة لدول مابيمس في ماليزيا (الارتفاع ≥ 3° والاستطالة ≥ 6.4°).',
      },
      {
        bm: 'Menjelaskan peranan JAKIM, Jabatan Mufti Negeri dan Penyimpan Mohor Besar Raja-Raja dalam pengisytiharan Ramadan, Syawal dan Zulhijjah.',
        en: 'Explain the roles of JAKIM, State Mufti Departments, and the Keeper of the Rulers’ Seal in proclaiming Ramadan, Syawal, and Zulhijjah.',
        ar: 'شرح أدوار جاكيم ودوائر الإفتاء وحامل ختم الملوك في إعلان غرة رمضان وشوال وذي الحجة في ماليزيا.',
      },
    ],
    notes: [
      {
        title: {
          bm: 'Hilal vs Ijtima’ (Bulan Baru Astronomi)',
          en: 'Hilal vs Astronomical New Moon (Ijtima’)',
          ar: 'الهلال مقابل الاقتران الفلكي (المحاق)',
        },
        body: {
          bm: 'Ijtima’ (New Moon astronomi) ialah detik apabila Bulan berada sejajar antara Bumi dan Matahari pada longitud ekliptik yang sama; ketika itu bahagian Bulan yang menghadap Bumi langsung tidak bercahaya. Hilal pula ialah sabit pertama Bulan yang terhasil selepas ijtima’ apabila Bulan bergerak menjauhi Matahari sehingga memantulkan cukup cahaya untuk dicerap di ufuk barat selepas matahari terbenam.',
          en: 'Ijtima’ (astronomical New Moon) is the instant when the Moon aligns in ecliptic longitude between Earth and the Sun, leaving its Earth-facing side unlit. Hilal is the first thin crescent formed after conjunction once the Moon moves far enough from the Sun to reflect detectable light above the western horizon after sunset.',
          ar: 'الاقتران (المحاق الفلكي) هو لحظة اصطفاف القمر على خط الطول البروجي نفسه بين الأرض والشمس، حيث يكون وجهه المقابل للأرض مظلماً تماماً. أما الهلال فهو أول قوس مضيء رقيق يظهر بعد الاقتران عندما يبتعد القمر عن الشمس بما يكفي لرصده بعد الغروب.',
        },
      },
      {
        title: {
          bm: 'Hisab, Rukyah & Kriteria Imkanur Rukyah Malaysia (Neo-MABIMS)',
          en: 'Hisab, Rukyah & Malaysia’s Imkanur Rukyah Criteria (Neo-MABIMS)',
          ar: 'الحساب والرؤية ومعايير إمكان الرؤية في ماليزيا (مابيمس الجديدة)',
        },
        body: {
          bm: 'Malaysia menggabungkan kaedah hisab (hitungan saintifik falak) dan rukyah (cerapan rasmi di lapangan) menerusi prinsip Imkanur Rukyah (kebolehcerapan). Bermula tahun 1443H/2021, Malaysia bersama negara anggota MABIMS mengguna pakai kriteria baharu: ketika matahari terbenam pada 29 haribulan Hijri, altitud (tinggi) hilal sekurang-kurangnya 3.0° di atas ufuk DAN jarak lengkung (elongasi) Bulan–Matahari sekurang-kurangnya 6.4°.',
          en: 'Malaysia integrates hisab (astronomical calculation) and rukyah (official sighting) via the Imkanur Rukyah (visibility feasibility) framework. Since 1443H/2021, Malaysia and MABIMS member states apply the updated criteria: at sunset on the 29th Hijri day, lunar altitude must be at least 3.0° above the horizon AND Sun–Moon elongation at least 6.4°.',
          ar: 'تجمع ماليزيا بين الحساب الفلكي والرؤية الميدانية عبر مبدأ إمكان الرؤية. ومنذ عام 1443هـ/2021، تعتمد ماليزيا ودول مابيمس المعايير المحدثة: عند غروب شمس اليوم 29 هجرياً، يجب ألا يقل ارتفاع الهلال عن 3.0° فوق الأفق وأن تكون الاستطالة بين الشمس والقمر 6.4° على الأقل.',
        },
        keyFact: {
          bm: 'Kriteria Neo-MABIMS Malaysia: Altitud ≥ 3.0° DAN Elongasi ≥ 6.4° ketika matahari terbenam.',
          en: 'Malaysia Neo-MABIMS Criteria: Altitude ≥ 3.0° AND Elongation ≥ 6.4° at sunset.',
          ar: 'معيار مابيمس الماليزي: الارتفاع ≥ 3.0° والاستطالة ≥ 6.4° عند غروب الشمس.',
        },
      },
      {
        title: {
          bm: 'Faktor Cuaca & Pengisytiharan Rasmi di Malaysia',
          en: 'Atmospheric Factors & Official Proclamation in Malaysia',
          ar: 'العوامل الجوية والإعلان الرسمي في ماليزيا',
        },
        body: {
          bm: 'Walaupun hitungan hisab memenuhi syarat Imkanur Rukyah, penampakan fizikal hilal masih dipengaruhi keadaan cuaca, awan tebal di ufuk, jerebu dan kelembapan atmosfera. Tambahan pula, memenuhi kriteria astronomi tidak secara automatik mengisytiharkan awal bulan — di Malaysia, penetapan rasmi Ramadan, Syawal dan Zulhijjah diperkenan oleh Majlis Raja-Raja serta diisytiharkan secara rasmi oleh Penyimpan Mohor Besar Raja-Raja berdasarkan laporan cerapan rasmi seluruh negara.',
          en: 'Even when astronomical parameters satisfy Imkanur Rukyah, actual visibility depends on cloud cover, horizon haze, and atmospheric transparency. Crucially, meeting mathematical criteria never constitutes an automatic official declaration—in Malaysia, Ramadan, Syawal, and Zulhijjah start dates are officially proclaimed by the Keeper of the Rulers’ Seal upon the consent of the Conference of Rulers following nationwide sighting reports.',
          ar: 'حتى عند تحقق المعايير الفلكية حسابياً، يتأثر الرصد الفعلي بالغيوم والضباب وصفاء الأفق. والأهم أن استيفاء المعايير الفلكية لا يعدّ تلقائياً إعلاناً رسمياً لبداية الشهر الهجري؛ إذ يعلن حامل ختم الملوك في ماليزيا رسمياً غرة رمضان وشوال وذي الحجة بعد موافقة مجلس الحكام وتقارير لجان الرؤية الرسمية.',
        },
      },
    ],
    simulationGuide: {
      bm: 'Pilih senario cerapan S1 hingga S6 pada panel simulasi ufuk barat (anda juga boleh menukar paparan teleskop). Periksa altitud hilal, elongasi, tempoh lewat terbenam dan keadaan langit, kemudian tentukan kesimpulan yang tepat.',
      en: 'Select observation scenarios S1 to S6 in the western-horizon simulator (you may toggle the simulated telescope view). Inspect lunar altitude, elongation, lag time, and sky condition, then submit your scientific assessment.',
      ar: 'اختر سيناريوهات الرصد من S1 إلى S6 في محاكي الأفق الغربي (مع إمكانية تفعيل عرض التلسكوب المحاكى)، وتفحّص ارتفاع القمر والاستطالة وزمن المكث وحالة السماء، ثم اختر الاستنتاج الصحيح.',
    },
    quiz: [
      {
        id: 'm3-q1',
        question: {
          bm: 'Apakah perbezaan utama antara ijtima’ (Bulan Baru Astronomi) dengan hilal?',
          en: 'What is the key difference between conjunction (ijtima’ / astronomical New Moon) and hilal?',
          ar: 'ما الفرق الأساسي بين الاقتران الفلكي (المحاق) والهلال؟',
        },
        options: [
          {
            bm: 'Ijtima’ ialah fasa Bulan penuh manakala hilal ialah fasa suku akhir',
            en: 'Ijtima’ is Full Moon while hilal is Last Quarter',
            ar: 'الاقتران هو البدر بينما الهلال هو التربيع الأخير',
          },
          {
            bm: 'Ijtima’ ialah detik sejajar Bulan–Matahari yang gelap dari Bumi, manakala hilal ialah sabit nipis pertama yang kelihatan selepas ijtima’',
            en: 'Ijtima’ is the unlit Moon–Sun alignment, whereas hilal is the first visible crescent formed after conjunction',
            ar: 'الاقتران هو لحظة محاذاة القمر المظلم مع الشمس، بينما الهلال هو أول قوس مضيء يُرصد بعد الاقتران',
          },
          {
            bm: 'Tiada perbezaan kerana kedua-duanya bermaksud bulan purnama',
            en: 'There is no difference; both mean Full Moon',
            ar: 'لا فرق بينهما؛ فكلاهما يعني البدر',
          },
          {
            bm: 'Hilal hanya berlaku semasa gerhana bulan penuh',
            en: 'Hilal only occurs during a total lunar eclipse',
            ar: 'يحدث الهلال فقط أثناء خسوف القمر الكلي',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Semasa ijtima’, sisi gelap Bulan menghadap Bumi sepenuhnya. Hanya selepas Bulan bergerak menjauhi Matahari beberapa jam barulah sabit nipis (hilal) mula terbentuk dan berpotensi kelihatan.',
          en: 'At conjunction, the Moon’s unlit hemisphere faces Earth. Only hours later, as angular separation grows, does a thin crescent (hilal) form and become potentially visible.',
          ar: 'أثناء الاقتران يواجه الجانب المظلم من القمر الأرض، وبعد ساعات من ابتعاده عن الشمس يتشكل الهلال الرقيق القابل للرصد.',
        },
        citation: {
          bm: 'Rujukan: JAKIM & MYSA Malaysia',
          en: 'Source: JAKIM & MYSA Malaysia',
          ar: 'المصدر: جاكيم ووكالة الفضاء الماليزية MYSA',
        },
      },
      {
        id: 'm3-q2',
        question: {
          bm: 'Apakah syarat minimum kriteria baharu Imkanur Rukyah MABIMS (diguna pakai di Malaysia sejak 1443H/2021) ketika matahari terbenam?',
          en: 'What are the minimum thresholds of the updated MABIMS Imkanur Rukyah criteria (used in Malaysia since 1443H/2021) at sunset?',
          ar: 'ما الحدّان الأدنيان لمعايير إمكان الرؤية المحدثة لدول مابيمس (المعتمدة في ماليزيا منذ 1443هـ/2021) عند الغروب؟',
        },
        options: [
          {
            bm: 'Altitud ≥ 3.0° DAN elongasi ≥ 6.4°',
            en: 'Altitude ≥ 3.0° AND elongation ≥ 6.4°',
            ar: 'الارتفاع ≥ 3.0° والاستطالة ≥ 6.4°',
          },
          {
            bm: 'Altitud ≥ 1.0° dan elongasi ≥ 2.0°',
            en: 'Altitude ≥ 1.0° and elongation ≥ 2.0°',
            ar: 'الارتفاع ≥ 1.0° والاستطالة ≥ 2.0°',
          },
          {
            bm: 'Altitud ≥ 15.0° dan elongasi ≥ 30.0°',
            en: 'Altitude ≥ 15.0° and elongation ≥ 30.0°',
            ar: 'الارتفاع ≥ 15.0° والاستطالة ≥ 30.0°',
          },
          {
            bm: 'Umur bulan sekurang-kurangnya 2 jam sahaja',
            en: 'Moon age of at least 2 hours only',
            ar: 'عمر القمر ساعتين فقط على الأقل',
          },
        ],
        correctIndex: 0,
        explanation: {
          bm: 'Kriteria Neo-MABIMS Malaysia menetapkan kedua-dua syarat serentak: tinggi hilal ≥ 3.0° dan jarak lengkung (elongasi) ≥ 6.4° ketika matahari terbenam.',
          en: 'Malaysia’s Neo-MABIMS criteria require both conditions together at sunset: lunar altitude ≥ 3.0° and elongation ≥ 6.4°.',
          ar: 'تشترط معايير مابيمس الجديدة في ماليزيا توفر الشرطين معاً عند الغروب: ارتفاع الهلال ≥ 3.0° والاستطالة ≥ 6.4°.',
        },
        citation: {
          bm: 'Rujukan: Pejabat Mufti WP & Garis Panduan JAKIM (2021)',
          en: 'Source: Federal Territory Mufti Office & JAKIM Guidelines (2021)',
          ar: 'المصدر: مكتب مفتي الأقاليم الاتحادية وإرشادات جاكيم (2021)',
        },
      },
      {
        id: 'm3-q3',
        question: {
          bm: 'Apakah yang dimaksudkan dengan gabungan kaedah “Hisab” dan “Rukyah”?',
          en: 'What is meant by combining “Hisab” and “Rukyah”?',
          ar: 'ما المقصود بالجمع بين طريقتي «الحساب» و«الرؤية»؟',
        },
        options: [
          {
            bm: 'Hisab ialah cerapan menggunakan teleskop, manakala rukyah ialah kiraan kalendar',
            en: 'Hisab is telescope sighting, while rukyah is calendar arithmetic',
            ar: 'الحساب هو الرصد بالتلسكوب، والرؤية هي حساب التقويم',
          },
          {
            bm: 'Hisab ialah hitungan matematik kedudukan cakerawala, manakala rukyah ialah cerapan optik anak bulan di ufuk barat',
            en: 'Hisab is mathematical astronomical calculation, while rukyah is visual/optical observation of the crescent on the western horizon',
            ar: 'الحساب هو الحساب الفلكي الرياضي لمواضع الأجرام، بينما الرؤية هي الرصد البصري للهلال في الأفق الغربي',
          },
          {
            bm: 'Kedua-duanya bermaksud meneka cuaca pada waktu petang',
            en: 'Both refer to guessing evening weather conditions',
            ar: 'كلاهما يعني تخمين أحوال الطقس مساءً',
          },
          {
            bm: 'Rukyah hanya dilakukan pada waktu tengah hari',
            en: 'Rukyah is carried out only at midday',
            ar: 'تُجرى الرؤية في وقت الظهيرة فقط',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Hisab menyediakan data ramalan tepat seperti masa terbenam matahari/bulan, altitud dan azimut, manakala rukyah ialah usaha cerapan sebenar di stesen cerapan rasmi.',
          en: 'Hisab provides precise computed parameters (sunset/moonset, altitude, azimuth), while rukyah is actual observation at official stations.',
          ar: 'يوفر الحساب الفلكي البيانات الدقيقة للغروب والارتفاع والسمت، بينما تمثل الرؤية عملية التحري الميداني في المراصد الرسمية.',
        },
        citation: {
          bm: 'Rujukan: Jabatan Kemajuan Islam Malaysia (JAKIM)',
          en: 'Source: Department of Islamic Development Malaysia (JAKIM)',
          ar: 'المصدر: إدارة التنمية الإسلامية الماليزية (جاكيم)',
        },
      },
      {
        id: 'm3-q4',
        question: {
          bm: 'Jika altitud hilal ialah 3.5° tetapi elongasinya hanya 5.2° ketika matahari terbenam, apakah status mengikut kriteria Imkanur Rukyah Malaysia?',
          en: 'If lunar altitude is 3.5° but elongation is only 5.2° at sunset, what is the status under Malaysia’s Imkanur Rukyah criteria?',
          ar: 'إذا كان ارتفاع الهلال 3.5° ولكن استطالته 5.2° فقط عند الغروب، فما الحكم وفق معايير إمكان الرؤية في ماليزيا؟',
        },
        options: [
          {
            bm: 'Memenuhi kriteria kerana altitud melebihi 3°',
            en: 'Meets criteria because altitude exceeds 3°',
            ar: 'مستوفٍ للمعايير لأن الارتفاع يتجاوز 3°',
          },
          {
            bm: 'Tidak memenuhi kriteria kerana kedua-dua syarat altitud (≥ 3.0°) DAN elongasi (≥ 6.4°) mesti dipenuhi serentak',
            en: 'Does not meet criteria because BOTH altitude (≥ 3.0°) AND elongation (≥ 6.4°) must be satisfied simultaneously',
            ar: 'غير مستوفٍ للمعايير لأن الشرطين معاً: الارتفاع (≥ 3.0°) والاستطالة (≥ 6.4°) يجب تحققهما في آن واحد',
          },
          {
            bm: 'Dianggap bulan purnama',
            en: 'Classified as a Full Moon',
            ar: 'يُعد بدراً مكتملاً',
          },
          {
            bm: 'Menandakan berlakunya gerhana matahari',
            en: 'Indicates a solar eclipse is happening',
            ar: 'يدل على حدوث كسوف للشمس',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Kriteria Neo-MABIMS menggunakan syarat gabungan DAN (konjungsi). Kegagalan mencapai elongasi ≥ 6.4° bermakna hilal masih terlalu hampir dengan cahaya matahari yang terang.',
          en: 'Neo-MABIMS uses a strict AND condition. Falling below 6.4° elongation means the crescent lies too close to bright solar twilight glare.',
          ar: 'تعتمد معايير مابيمس الجديدة شرط الاقتران (و)، أي أن بقاء الاستطالة دون 6.4° يعني قرب الهلال الشديد من وهج الشمس.',
        },
        citation: {
          bm: 'Rujukan: Pejabat Mufti Wilayah Persekutuan',
          en: 'Source: Federal Territory Mufti Office',
          ar: 'المصدر: مكتب مفتي الأقاليم الاتحادية',
        },
      },
      {
        id: 'm3-q5',
        question: {
          bm: 'Pihak manakah yang membuat pengisytiharan rasmi tarikh permulaan puasa Ramadan dan Hari Raya Aidilfitri di Malaysia?',
          en: 'Who makes the official national proclamation of the start of Ramadan and Aidilfitri in Malaysia?',
          ar: 'من الجهة التي تعلن رسمياً غرة شهر رمضان وعيد الفطر على المستوى الوطني في ماليزيا؟',
        },
        options: [
          {
            bm: 'Aplikasi telefon pintar atau pengiraan individu secara automatik',
            en: 'Smartphone apps or individual calculations automatically',
            ar: 'تطبيقات الهواتف الذكية أو الحسابات الفردية تلقائياً',
          },
          {
            bm: 'Penyimpan Mohor Besar Raja-Raja setelah mendapat perkenan Majlis Raja-Raja berdasarkan laporan cerapan rasmi',
            en: 'The Keeper of the Rulers’ Seal upon the consent of the Conference of Rulers based on official sighting reports',
            ar: 'حامل ختم الملوك بعد موافقة مجلس الحكام استناداً إلى تقارير الرصد الرسمية',
          },
          {
            bm: 'Mana-mana kelab astronomi tempatan',
            en: 'Any local astronomy club',
            ar: 'أي نادٍ فلكي محلي',
          },
          {
            bm: 'Jabatan Meteorologi secara bersendirian',
            en: 'The Meteorological Department alone',
            ar: 'إدارة الأرصاد الجوية وحدها',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Di Malaysia, urusan penentuan awal Ramadan, Syawal dan Zulhijjah adalah di bawah bidang kuasa Majlis Raja-Raja dan diumumkan secara rasmi oleh Penyimpan Mohor Besar Raja-Raja dengan kerjasama JAKIM dan Jabatan Mufti Negeri.',
          en: 'In Malaysia, the determination of Ramadan, Syawal, and Zulhijjah falls under the Conference of Rulers and is officially announced by the Keeper of the Rulers’ Seal in coordination with JAKIM and State Mufti Departments.',
          ar: 'تقع مسؤولية إعلان غرة رمضان وشوال وذي الحجة في ماليزيا تحت سلطة مجلس الحكام، ويعلنها رسمياً حامل ختم الملوك بالتنسيق مع جاكيم ودوائر الإفتاء.',
        },
        citation: {
          bm: 'Rujukan: JAKIM & Jabatan Mufti Negeri Terengganu',
          en: 'Source: JAKIM & Terengganu State Mufti Department',
          ar: 'المصدر: جاكيم ودائرة الإفتاء بولاية ترينجانو',
        },
      },
    ],
    summary: {
      bm: 'Cerapan hilal di Malaysia menggabungkan ketepatan hisab (kriteria Neo-MABIMS: altitud ≥ 3.0° dan elongasi ≥ 6.4°) dengan rukyah rasmi di stesen cerapan, diakhiri pengisytiharan berautoriti Penyimpan Mohor Besar Raja-Raja.',
      en: 'Crescent observation in Malaysia unites astronomical calculation (Neo-MABIMS criteria: altitude ≥ 3.0° and elongation ≥ 6.4°) with official field sighting, culminating in authoritative proclamation by the Keeper of the Rulers’ Seal.',
      ar: 'يجمع رصد الهلال في ماليزيا بين دقة الحساب الفلكي (معايير مابيمس: الارتفاع ≥ 3.0° والاستطالة ≥ 6.4°) والرؤية الميدانية الرسمية، ويُتوَّج بالإعلان الرسمي لحامل ختم الملوك.',
    },
    referenceIds: ['jakim-main', 'mufti-wp', 'mufti-trg', 'mysa', 'jakim-manual'],
  },

  4: {
    id: 4,
    badgeTitle: {
      bm: 'Penyelidik Gerhana',
      en: 'Eclipse Researcher',
      ar: 'باحث الكسوف والخسوف',
    },
    title: {
      bm: 'Fenomena Gerhana',
      en: 'Eclipse Phenomena',
      ar: 'ظواهر الكسوف والخسوف',
    },
    shortDesc: {
      bm: 'Siasat penjajaran Matahari–Bumi–Bulan, bayang umbra dan penumbra, serta kecondongan orbit bulan 5.1° yang mengawal gerhana.',
      en: 'Investigate Sun–Earth–Moon alignments, umbra and penumbra shadows, and the 5.1° lunar orbital tilt governing eclipses.',
      ar: 'استكشف اصطفاف الشمس والأرض والقمر، ومناطق الظل وشبه الظل، وميل مدار القمر البالغ 5.1°.',
    },
    narrative: {
      bm: 'Misi terakhir anda sebagai Pegawai Falak ialah menyiasat mekanik gerhana matahari dan gerhana bulan. Gunakan simulasi orbit interaktif untuk membezakan konfigurasi gerhana sebenar dengan fasa Bulan Baru dan Bulan Purnama biasa yang tidak menghasilkan gerhana akibat kecondongan orbit Bulan.',
      en: 'Your final mission as a Falak Officer is to investigate the mechanics of solar and lunar eclipses. Use the interactive orbital simulator to distinguish true eclipse alignments from ordinary New Moon and Full Moon phases that miss alignment due to lunar orbital tilt.',
      ar: 'مهمتك الأخيرة بصفتك ضابط فلك هي دراسة آلية كسوف الشمس وخسوف القمر. استخدم محاكي المدار التفاعلي للتمييز بين الاصطفاف المسبب للكسوف أو الخسوف وأطوار المحاق والبدر العادية التي لا ينتج عنها كسوف أو خسوف بسبب ميل مدار القمر.',
    },
    objectives: [
      {
        bm: 'Membezakan kedudukan Matahari, Bumi dan Bulan ketika gerhana matahari dan gerhana bulan.',
        en: 'Distinguish the positions of the Sun, Earth, and Moon during solar versus lunar eclipses.',
        ar: 'التمييز بين مواضع الشمس والأرض والقمر أثناء كسوف الشمس وخسوف القمر.',
      },
      {
        bm: 'Memahami konsep bayang teras (umbra) dan bayang separa (penumbra).',
        en: 'Understand the concepts of umbra (total shadow) and penumbra (partial shadow).',
        ar: 'فهم مفهومي منطقة الظل التام (الظل) ومنطقة شبه الظل.',
      },
      {
        bm: 'Menjelaskan mengapa gerhana tidak berlaku setiap bulan walaupun fasa Ijtima’ dan Purnama berlaku setiap bulan.',
        en: 'Explain why eclipses do not occur every month despite monthly New Moon and Full Moon phases.',
        ar: 'تفسير عدم حدوث الكسوف والخسوف كل شهر رغم تكرر المحاق والبدر شهرياً.',
      },
      {
        bm: 'Menghayati adab Islam terhadap fenomena gerhana termasuk Solat Sunat Kusuf dan Khusuf serta keselamatan cerapan matahari.',
        en: 'Appreciate the Islamic significance of eclipses (Kusuf and Khusuf prayers) and essential solar-viewing safety.',
        ar: 'استيعاب الدلالة الإسلامية للكسوف والخسوف (صلاة الكسوف والخسوف) وضوابط السلامة عند رصد الشمس.',
      },
    ],
    notes: [
      {
        title: {
          bm: 'Gerhana Matahari vs Gerhana Bulan',
          en: 'Solar Eclipse vs Lunar Eclipse',
          ar: 'كسوف الشمس مقابل خسوف القمر',
        },
        body: {
          bm: 'Gerhana Matahari berlaku pada fasa Ijtima’ (Bulan Baru) apabila Bulan berada di antara Matahari dengan Bumi dan bayang Bulan jatuh ke atas permukaan Bumi. Gerhana Bulan pula berlaku pada fasa Bulan Purnama apabila Bumi berada di antara Matahari dengan Bulan, menyebabkan Bulan memasuki bayang Bumi.',
          en: 'A Solar Eclipse occurs during the New Moon (Ijtima’) phase when the Moon passes between the Sun and Earth, casting its shadow onto Earth. A Lunar Eclipse occurs during the Full Moon phase when Earth sits between the Sun and the Moon, causing the Moon to enter Earth’s shadow.',
          ar: 'يحدث كسوف الشمس في طور المحاق (الاقتران) عندما يمر القمر بين الشمس والأرض ملقياً ظله على الأرض. أما خسوف القمر فيحدث في طور البدر عندما تقع الأرض بين الشمس والقمر فيدخل القمر في ظل الأرض.',
        },
      },
      {
        title: {
          bm: 'Bayang Umbra, Penumbra & Kecondongan Orbit 5.1°',
          en: 'Umbra, Penumbra & 5.1° Orbital Inclination',
          ar: 'الظل وشبه الظل وميل المدار البالغ 5.1°',
        },
        body: {
          bm: 'Bayang jasad cakerawala mempunyai dua bahagian: umbra (bahagian tengah paling gelap di mana cahaya Matahari dihalang sepenuhnya) dan penumbra (bahagian luar yang hanya dihalang separa). Satah orbit Bulan mengelilingi Bumi condong kira-kira 5.1° berbanding satah ekliptik (orbit Bumi mengelilingi Matahari). Akibat kecondongan ini, pada kebanyakan bulan, bayang Bulan tersasar di atas atau di bawah Bumi ketika Ijtima’, dan Bulan terlepas daripada bayang Bumi ketika Purnama. Gerhana hanya boleh berlaku apabila Ijtima’ atau Purnama terjadi berhampiran titik persilangan orbit yang dipanggil nod orbit.',
          en: 'A celestial shadow has two zones: the umbra (dark inner cone where sunlight is completely blocked) and the penumbra (outer partial-shadow cone). Because the Moon’s orbital plane is tilted by ~5.1° relative to Earth’s orbital plane (the ecliptic), during most months the Moon’s shadow passes above or below Earth at New Moon, and the Moon misses Earth’s shadow at Full Moon. Eclipses occur only when alignment happens near the orbital intersection points called lunar nodes.',
          ar: 'يتكون ظل الجرم السماوي من منطقتين: الظل التام (المركز المعتم حيث يُحجب ضوء الشمس كلياً) وشبه الظل (المنطقة الخارجية ذات الحجب الجزئي). وبسبب ميل مستوى مدار القمر بنحو 5.1° عن مستوى مدار الأرض (البروج)، يمر ظل القمر غالباً فوق الأرض أو تحتها عند المحاق، كما يمر القمر بعيداً عن ظل الأرض عند البدر؛ لذا لا يحدث الكسوف والخسوف إلا عندما يقع الاصطفاف قرب نقطتي تقاطع المدارين (العقدتين).',
        },
      },
      {
        title: {
          bm: 'Signifikan Islam & Peringatan Keselamatan Cerapan',
          en: 'Islamic Significance & Essential Viewing Safety',
          ar: 'الدلالة الشرعية وتنبيه السلامة عند الرصد',
        },
        body: {
          bm: 'Dalam Islam, gerhana ialah tanda kebesaran dan keteraturan ciptaan Allah SWT, bukan petanda musibah atau kelahiran/kematian seseorang. Umat Islam disunatkan menunaikan Solat Sunat Gerhana (Kusuf bagi matahari, Khusuf bagi bulan), memperbanyakkan doa, zikir dan sedekah. Peringatan keselamatan kritikal: JANGAN SEKALI-KALI melihat Matahari secara terus semasa gerhana matahari tanpa penapis suria bertauliah (seperti piawaian ISO 12312-2) kerana ia boleh merosakkan retina secara kekal.',
          en: 'In Islam, eclipses are signs of Allah’s cosmic order—never omens of death, birth, or superstition. Muslims are encouraged to perform the Eclipse Prayer (Kusuf for solar, Khusuf for lunar), make supplications, and give charity. Critical safety reminder: NEVER look directly at the Sun during a solar eclipse without certified solar-viewing protection (e.g., ISO 12312-2), as unshielded viewing causes permanent retinal damage.',
          ar: 'في الإسلام، الكسوف والخسوف آيتان من آيات الله ودليل على دقة النظام الكوني، ولا يرتبطان بخرافات أو موت أو حياة أحد. وتُسنّ صلاة الكسوف (للشمس) والخسوف (للقمر) مع الدعاء والذكر والصدقة. تنبيه سلامة أساسي: يُمنع منعاً باتاً النظر مباشرة إلى الشمس أثناء كسوف الشمس دون نظارات أو مرشحات شمسية معتمدة (مثل معيار ISO 12312-2) لتجنب تلف الشبكية الدائم.',
        },
      },
    ],
    simulationGuide: {
      bm: 'Gunakan pelaras Sudut Orbit Bulan (0°–360°) dan suis Kecondongan Orbit / Jajaran Nod untuk mencipta dan mengenal pasti tiga konfigurasi berbeza: (1) Gerhana Matahari, (2) Gerhana Bulan, dan (3) Bulan Baru/Purnama biasa tanpa gerhana akibat orbit condong.',
      en: 'Adjust the Moon Orbital Angle (0°–360°) and toggle Orbital Inclination / Node Alignment to create and verify three configurations: (1) Solar Eclipse, (2) Lunar Eclipse, and (3) Ordinary New/Full Moon with no eclipse due to orbital tilt.',
      ar: 'استخدم منزلق زاوية مدار القمر (0°–360°) ومفتاح ميل المدار / محاذاة العقدة لتكوين الحالات الثلاث والتحقق منها: (1) كسوف الشمس، (2) خسوف القمر، (3) محاق أو بدر عادي بلا كسوف بسبب ميل المدار.',
    },
    quiz: [
      {
        id: 'm4-q1',
        question: {
          bm: 'Bagaimanakah susunan jasad langit yang menghasilkan Gerhana Matahari?',
          en: 'What alignment of celestial bodies produces a Solar Eclipse?',
          ar: 'ما الترتيب الذي يسبب حدوث كسوف الشمس؟',
        },
        options: [
          { bm: 'Matahari – Bumi – Bulan', en: 'Sun – Earth – Moon', ar: 'الشمس – الأرض – القمر' },
          { bm: 'Matahari – Bulan – Bumi', en: 'Sun – Moon – Earth', ar: 'الشمس – القمر – الأرض' },
          { bm: 'Bumi – Matahari – Bulan', en: 'Earth – Sun – Moon', ar: 'الأرض – الشمس – القمر' },
          { bm: 'Bulan – Matahari – Marikh', en: 'Moon – Sun – Mars', ar: 'القمر – الشمس – المريخ' },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Gerhana Matahari berlaku apabila Bulan berada di antara Matahari dengan Bumi (fasa Ijtima’ berhampiran nod orbit), lalu bayang Bulan jatuh ke permukaan Bumi.',
          en: 'A Solar Eclipse occurs when the Moon passes between the Sun and Earth (near an orbital node at New Moon), casting the Moon’s shadow onto Earth.',
          ar: 'يحدث كسوف الشمس عندما يقع القمر بين الشمس والأرض (عند المحاق قرب العقدة المدارية)، فيقع ظل القمر على الأرض.',
        },
        citation: {
          bm: 'Rujukan: MYSA Malaysia & NASA Science',
          en: 'Source: MYSA Malaysia & NASA Science',
          ar: 'المصدر: وكالة الفضاء الماليزية MYSA وناسا العلمية',
        },
      },
      {
        id: 'm4-q2',
        question: {
          bm: 'Pada fasa bulan apakah Gerhana Bulan berlaku?',
          en: 'During which lunar phase does a Lunar Eclipse occur?',
          ar: 'في أي طور من أطوار القمر يحدث خسوف القمر؟',
        },
        options: [
          { bm: 'Hilal awal bulan', en: 'Early Crescent (Hilal)', ar: 'الهلال المبكر' },
          { bm: 'Bulan Baru (Ijtima’)', en: 'New Moon (Ijtima’)', ar: 'المحاق (الاقتران)' },
          { bm: 'Bulan Purnama (Full Moon)', en: 'Full Moon', ar: 'طور البدر' },
          { bm: 'Suku Pertama', en: 'First Quarter', ar: 'التربيع الأول' },
        ],
        correctIndex: 2,
        explanation: {
          bm: 'Gerhana Bulan hanya berlaku ketika fasa Bulan Purnama apabila Bumi terletak di antara Matahari dengan Bulan berhampiran nod orbit.',
          en: 'A Lunar Eclipse can only occur during a Full Moon when Earth is positioned directly between the Sun and Moon near a lunar node.',
          ar: 'لا يحدث خسوف القمر إلا في طور البدر عندما تتوسط الأرض بين الشمس والقمر قرب إحدى العقدتين المداريتين.',
        },
        citation: {
          bm: 'Rujukan: NASA Science — Eclipses',
          en: 'Source: NASA Science — Eclipses',
          ar: 'المصدر: ناسا العلمية — الكسوف والخسوف',
        },
      },
      {
        id: 'm4-q3',
        question: {
          bm: 'Mengapakah gerhana tidak berlaku setiap bulan walaupun Ijtima’ dan Bulan Purnama berlaku setiap bulan?',
          en: 'Why do eclipses NOT occur every month despite New Moon and Full Moon occurring monthly?',
          ar: 'لماذا لا يحدث الكسوف والخسوف كل شهر رغم تكرر المحاق والبدر شهرياً؟',
        },
        options: [
          {
            bm: 'Kerana Matahari tidak bersinar pada bulan tertentu',
            en: 'Because the Sun stops shining during certain months',
            ar: 'لأن الشمس تتوقف عن الإضاءة في بعض الأشهر',
          },
          {
            bm: 'Kerana satah orbit Bulan condong sekitar 5.1° berbanding satah orbit Bumi (ekliptik), jadi bayang sering tersasar apabila jauh dari nod orbit',
            en: 'Because the Moon’s orbital plane is tilted ~5.1° relative to Earth’s orbital plane (ecliptic), causing shadows to miss Earth or the Moon away from nodes',
            ar: 'لأن مستوى مدار القمر مائل بنحو 5.1° عن مستوى مدار الأرض (البروج)، فتمر الظلال بعيداً عندما يكون القمر بعيداً عن العقدتين',
          },
          {
            bm: 'Kerana Bumi berhenti mengelilingi Matahari selama separuh tahun',
            en: 'Because Earth stops orbiting the Sun for half the year',
            ar: 'لأن الأرض تتوقف عن الدوران حول الشمس نصف السنة',
          },
          {
            bm: 'Kerana jarak Bulan sentiasa sama dan jauh di luar jangkauan cahaya',
            en: 'Because the Moon stays outside sunlight reach',
            ar: 'لأن القمر يبقى خارج نطاق ضوء الشمس',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Kecondongan orbit Bulan (~5.1°) menyebabkan kebanyakan fasa Bulan Baru dan Purnama berlaku di atas atau di bawah garisan lurus Matahari–Bumi. Gerhana hanya terjadi apabila penjajaran berlaku di nod orbit.',
          en: 'The ~5.1° tilt of the Moon’s orbit means most New and Full Moons pass above or below the Sun–Earth plane; eclipses happen only near the orbital nodes.',
          ar: 'يميل مدار القمر بنحو 5.1°، ولذلك يمر القمر في معظم أشهر المحاق والبدر أعلى أو أسفل مستوى الشمس والأرض، ولا يقع الكسوف أو الخسوف إلا قرب العقدتين.',
        },
        citation: {
          bm: 'Rujukan: NASA Science & MYSA Malaysia',
          en: 'Source: NASA Science & MYSA Malaysia',
          ar: 'المصدر: ناسا العلمية و MYSA ماليزيا',
        },
      },
      {
        id: 'm4-q4',
        question: {
          bm: 'Apakah perbezaan antara bahagian bayang “umbra” dan “penumbra”?',
          en: 'What is the difference between the “umbra” and “penumbra” shadow regions?',
          ar: 'ما الفرق بين منطقتي «الظل التام» و«شبه الظل»؟',
        },
        options: [
          {
            bm: 'Umbra ialah bahagian teras yang gelap sepenuhnya kerana cahaya Matahari terhalang penuh, manakala penumbra ialah bahagian luar yang hanya terhalang separa',
            en: 'Umbra is the dark central core where sunlight is completely blocked, whereas penumbra is the outer region of partial blockage',
            ar: 'الظل التام هو القلب المعتم حيث يُحجب ضوء الشمس كلياً، بينما شبه الظل هو المنطقة الخارجية ذات الحجب الجزئي',
          },
          {
            bm: 'Umbra ialah cahaya Matahari manakala penumbra ialah pantulan bintang',
            en: 'Umbra is sunlight while penumbra is starlight reflection',
            ar: 'الظل التام هو ضوء الشمس وشبه الظل هو انعكاس النجوم',
          },
          {
            bm: 'Umbra hanya wujud pada planet Zuhal',
            en: 'Umbra exists only around Saturn',
            ar: 'الظل التام يوجد حول كوكب زحل فقط',
          },
          {
            bm: 'Kedua-dua istilah bermaksud fasa Bulan Sabit',
            en: 'Both terms refer to the crescent phase',
            ar: 'كلا المصطلحين يشيران إلى طور الهلال',
          },
        ],
        correctIndex: 0,
        explanation: {
          bm: 'Pemerhati di dalam zon umbra Bulan mengalami gerhana matahari penuh, manakala pemerhati di dalam penumbra menyaksikan gerhana matahari separa.',
          en: 'Observers inside the Moon’s umbra witness a total solar eclipse, while those in the penumbra witness a partial solar eclipse.',
          ar: 'يرى الراصد داخل منطقة الظل التام للقمر كسوفاً كلياً للشمس، بينما يرى الموجود في شبه الظل كسوفاً جزئياً.',
        },
        citation: {
          bm: 'Rujukan: NASA Science — Eclipses',
          en: 'Source: NASA Science — Eclipses',
          ar: 'المصدر: ناسا العلمية — الكسوف والخسوف',
        },
      },
      {
        id: 'm4-q5',
        question: {
          bm: 'Manakah amalan keselamatan cerapan yang BETUL semasa menyaksikan gerhana matahari?',
          en: 'Which viewing safety practice is CORRECT when observing a solar eclipse?',
          ar: 'أي ممارسة سلامة صحيحة عند رصد كسوف الشمس؟',
        },
        options: [
          {
            bm: 'Menggunakan cermin mata hitam biasa untuk memandang Matahari secara terus',
            en: 'Using ordinary dark sunglasses to stare directly at the Sun',
            ar: 'استخدام النظارات الشمسية العادية للنظر مباشرة إلى الشمس',
          },
          {
            bm: 'Sentiasa menggunakan penapis suria bertauliah (piawaian ISO 12312-2) atau kaedah pantulan tidak langsung, dan tidak melihat Matahari secara terus',
            en: 'Always use certified solar filters (ISO 12312-2) or indirect projection, and never look directly at the Sun unprotected',
            ar: 'استخدام مرشحات شمسية معتمدة (ISO 12312-2) أو الإسقاط غير المباشر دائماً، وعدم النظر إلى الشمس مباشرة دون حماية',
          },
          {
            bm: 'Melihat melalui binokular tanpa sebarang penapis',
            en: 'Looking through unfiltered binoculars',
            ar: 'النظر عبر منظار ثنائي بدون مرشح',
          },
          {
            bm: 'Melihat Matahari secara terus kerana cahayanya tidak berbahaya semasa separa',
            en: 'Looking directly because partial sunlight is harmless',
            ar: 'النظر مباشرة لأن ضوء الكسوف الجزئي غير ضار',
          },
        ],
        correctIndex: 1,
        explanation: {
          bm: 'Cahaya inframerah dan ultraungu Matahari tetap boleh membakar retina mata walaupun sebahagian besar cakera Matahari tertutup. Hanya penapis suria bertauliah ISO 12312-2 atau unjuran pinhole selamat digunakan.',
          en: 'Solar infrared and UV radiation still burn the retina even when most of the Sun is covered. Only certified ISO 12312-2 solar viewers or indirect projection are safe.',
          ar: 'لا تزال الأشعة تحت الحمراء وفوق البنفسجية قادرة على حرق الشبكية حتى أثناء الكسوف الجزئي؛ لذا يجب استخدام مرشحات ISO 12312-2 المعتمدة أو الإسقاط غير المباشر فقط.',
        },
        citation: {
          bm: 'Rujukan: NASA Science & MYSA Malaysia',
          en: 'Source: NASA Science & MYSA Malaysia',
          ar: 'المصدر: ناسا العلمية و MYSA ماليزيا',
        },
      },
    ],
    summary: {
      bm: 'Fenomena gerhana berlaku hasil penjajaran tepat Matahari–Bumi–Bulan berhampiran nod orbit apabila mengatasi kecondongan 5.1° orbit Bulan. Dalam Islam, ia mendidik jiwa menghayati kebesaran Pencipta melalui Solat Sunat Kusuf dan Khusuf serta mengamalkan cerapan yang selamat.',
      en: 'Eclipses occur when Sun–Earth–Moon alignment coincides with lunar orbital nodes, overcoming the 5.1° orbital tilt. In Islam, eclipses inspire reflection on cosmic order through Kusuf and Khusuf prayers while prioritizing eye safety.',
      ar: 'تحدث ظواهر الكسوف والخسوف عند اصطفاف الشمس والأرض والقمر قرب العقدتين المداريتين متجاوزة ميل المدار البالغ 5.1°. وفي الإسلام، تدعو هذه الظواهر للتأمل في بديع صنع الله عبر صلاة الكسوف والخسوف مع الالتزام بالسلامة البصرية.',
    },
    referenceIds: ['mysa', 'nasa-eclipses', 'mufti-wp', 'jakim-main'],
  },
};
