import { LocalizedText } from '../types/falak';

// Kaabah exact reference coordinates (Masjidil Haram, Makkah)
export const KAABAH_COORDS = {
  lat: 21.4225,
  lon: 39.8262,
};

/**
 * Computes exact spherical great-circle azimuth clockwise from True North (0°–360°)
 */
export function calculateQiblaAzimuth(latDeg: number, lonDeg: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;

  const phi1 = toRad(latDeg);
  const phi2 = toRad(KAABAH_COORDS.lat);
  const deltaLambda = toRad(KAABAH_COORDS.lon - lonDeg);

  const y = Math.sin(deltaLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
  const azimuth = (toDeg(Math.atan2(y, x)) + 360) % 360;
  return Number(azimuth.toFixed(1));
}

export interface MalaysiaLocation {
  id: string;
  name: LocalizedText;
  state: LocalizedText;
  lat: number;
  lon: number;
  magneticDeclination: number; // Approx degrees East (+) or West (-) for educational illustration
  note: LocalizedText;
}

export const MALAYSIA_QIBLA_LOCATIONS: MalaysiaLocation[] = [
  {
    id: 'kuala-terengganu',
    name: {
      bm: 'Kuala Terengganu (Kawasan UniSZA)',
      en: 'Kuala Terengganu (UniSZA Region)',
      ar: 'كوالا ترينجانو (منطقة UniSZA)',
    },
    state: { bm: 'Terengganu', en: 'Terengganu', ar: 'ترينجانو' },
    lat: 5.3302,
    lon: 103.1408,
    magneticDeclination: 0.4,
    note: {
      bm: 'Lokasi kampus utama Universiti Sultan Zainal Abidin (UniSZA) di pantai timur Semenanjung Malaysia.',
      en: 'Home to Universiti Sultan Zainal Abidin (UniSZA) on the east coast of Peninsular Malaysia.',
      ar: 'موقع الحرم الجامعي الرئيسي لجامعة السلطان زين العابدين على الساحل الشرقي لشبه جزيرة ماليزيا.',
    },
  },
  {
    id: 'kuala-lumpur',
    name: {
      bm: 'Kuala Lumpur',
      en: 'Kuala Lumpur',
      ar: 'كوالالمبور',
    },
    state: { bm: 'Wilayah Persekutuan', en: 'Federal Territory', ar: 'إقليم اتحادي' },
    lat: 3.139,
    lon: 101.6869,
    magneticDeclination: 0.3,
    note: {
      bm: 'Ibu negara Malaysia di bahagian tengah pantai barat Semenanjung.',
      en: 'Capital city of Malaysia on the central west coast of the Peninsula.',
      ar: 'عاصمة ماليزيا في الوسط الغربي من شبه الجزيرة الماليزية.',
    },
  },
  {
    id: 'alor-setar',
    name: {
      bm: 'Alor Setar',
      en: 'Alor Setar',
      ar: 'ألور ستار',
    },
    state: { bm: 'Kedah', en: 'Kedah', ar: 'قدح' },
    lat: 6.1248,
    lon: 100.3678,
    magneticDeclination: 0.1,
    note: {
      bm: 'Terletak di utara Semenanjung dengan latitud lebih tinggi berbanding Kuala Lumpur.',
      en: 'Located in northern Peninsular Malaysia at a slightly higher latitude than Kuala Lumpur.',
      ar: 'تقع في شمال شبه الجزيرة الماليزية عند خط عرض أعلى قليلاً من كوالالمبور.',
    },
  },
  {
    id: 'johor-bahru',
    name: {
      bm: 'Johor Bahru',
      en: 'Johor Bahru',
      ar: 'جوهر بهرو',
    },
    state: { bm: 'Johor', en: 'Johor', ar: 'جوهر' },
    lat: 1.4927,
    lon: 103.7414,
    magneticDeclination: 0.5,
    note: {
      bm: 'Bandar raya selatan Semenanjung Malaysia berhampiran garisan khatulistiwa.',
      en: 'Southern city of Peninsular Malaysia near the equatorial belt.',
      ar: 'مدينة في أقصى جنوب شبه الجزيرة الماليزية بالقرب من خط الاستواء.',
    },
  },
  {
    id: 'kuching',
    name: {
      bm: 'Kuching',
      en: 'Kuching',
      ar: 'كوتشينغ',
    },
    state: { bm: 'Sarawak', en: 'Sarawak', ar: 'سراواك' },
    lat: 1.5533,
    lon: 110.3592,
    magneticDeclination: 0.7,
    note: {
      bm: 'Terletak di Malaysia Timur (Borneo) dengan longitud lebih ke timur.',
      en: 'Located in East Malaysia (Borneo) at a significantly more easterly longitude.',
      ar: 'تقع في شرق ماليزيا (بورنيو) على خط طول أبعد باتجاه الشرق.',
    },
  },
  {
    id: 'kota-kinabalu',
    name: {
      bm: 'Kota Kinabalu',
      en: 'Kota Kinabalu',
      ar: 'كوتا كينابالو',
    },
    state: { bm: 'Sabah', en: 'Sabah', ar: 'صباح' },
    lat: 5.9804,
    lon: 116.0735,
    magneticDeclination: 0.8,
    note: {
      bm: 'Lokasi paling timur dalam senarai ini, menghasilkan azimut kiblat sedikit lebih ke barat.',
      en: 'The easternmost city in this list, shifting the Qibla azimuth slightly further west.',
      ar: 'أقصى مدينة شرقاً في هذه القائمة، مما يزيح سمت القبلة قليلاً نحو الغرب.',
    },
  },
];

export interface PrayerZonePreset {
  id: string;
  name: LocalizedText;
  longitudeOffsetMin: number; // Illustrative local solar noon shift in minutes (e.g., East Malaysia earlier than West)
  lat: number;
  lon: number;
  illustrativeNote: LocalizedText;
}

export const PRAYER_ZONE_PRESETS: PrayerZonePreset[] = [
  {
    id: 'terengganu',
    name: {
      bm: 'Kuala Terengganu, Terengganu (103.1° E)',
      en: 'Kuala Terengganu, Terengganu (103.1° E)',
      ar: 'كوالا ترينجانو، ترينجانو (103.1° شرقاً)',
    },
    longitudeOffsetMin: -8,
    lat: 5.33,
    lon: 103.14,
    illustrativeNote: {
      bm: 'Pantai Timur Semenanjung mengalami matahari terbit dan terbenam sedikit lebih awal berbanding Pantai Barat.',
      en: 'The East Coast of the Peninsula experiences sunrise and sunset slightly earlier than the West Coast.',
      ar: 'يشهد الساحل الشرقي لشبه الجزيرة شروقاً وغروباً أبكر قليلاً مقارنة بالساحل الغربي.',
    },
  },
  {
    id: 'kl',
    name: {
      bm: 'Kuala Lumpur (101.7° E)',
      en: 'Kuala Lumpur (101.7° E)',
      ar: 'كوالالمبور (101.7° شرقاً)',
    },
    longitudeOffsetMin: 0,
    lat: 3.14,
    lon: 101.69,
    illustrativeNote: {
      bm: 'Dijadikan rujukan tengah Semenanjung dalam simulasi pendidikan ini (Waktu Malaysia UTC+8).',
      en: 'Used as the central Peninsular reference in this educational model (Malaysian Standard Time UTC+8).',
      ar: 'معتمد كمرجع لوسط شبه الجزيرة في هذه المحاكاة التعليمية (التوقيت الماليزي UTC+8).',
    },
  },
  {
    id: 'penang',
    name: {
      bm: 'George Town, Pulau Pinang (100.3° E)',
      en: 'George Town, Penang (100.3° E)',
      ar: 'جورج تاون، بينانغ (100.3° شرقاً)',
    },
    longitudeOffsetMin: +6,
    lat: 5.41,
    lon: 100.33,
    illustrativeNote: {
      bm: 'Longitud lebih ke barat menyebabkan fajar, syuruk dan maghrib berlaku beberapa minit lebih lewat.',
      en: 'A more westerly longitude shifts dawn, sunrise, and sunset several minutes later.',
      ar: 'وقوعها على خط طول أبعد غرباً يؤخر الفجر والشروق والمغرب بضع دقائق.',
    },
  },
  {
    id: 'kk',
    name: {
      bm: 'Kota Kinabalu, Sabah (116.1° E)',
      en: 'Kota Kinabalu, Sabah (116.1° E)',
      ar: 'كوتا كينابالو، صباح (116.1° شرقاً)',
    },
    longitudeOffsetMin: -58,
    lat: 5.98,
    lon: 116.07,
    illustrativeNote: {
      bm: 'Perbezaan hampir 14.4° longitud timur berbanding Kuala Lumpur dalam zon waktu yang sama (UTC+8) menjadikan waktu solat di Sabah hampir sejam lebih awal.',
      en: 'Being ~14.4° east of Kuala Lumpur while sharing UTC+8 makes solar events in Sabah occur nearly an hour earlier on the clock.',
      ar: 'وقوعها شرق كوالالمبور بنحو 14.4° ضمن التوقيت نفسه (UTC+8) يجعل المواقيت في صباح أبكر بنحو ساعة على الساعة.',
    },
  },
];

export interface MatchingItem {
  id: string;
  prayerName: LocalizedText;
  isObligatory: boolean;
  phenomenon: LocalizedText;
}

export const PRAYER_MATCHING_ITEMS: MatchingItem[] = [
  {
    id: 'subuh',
    prayerName: { bm: 'Subuh', en: 'Subuh (Fajr)', ar: 'صلاة الفجر (الصبح)' },
    isObligatory: true,
    phenomenon: {
      bm: 'Kemunculan fajar sadiq di ufuk timur (altitud matahari −20° mengikut piawaian JAKIM)',
      en: 'Appearance of true dawn (fajar sadiq) on the eastern horizon (−20° solar altitude per JAKIM standard)',
      ar: 'ظهور الفجر الصادق في الأفق الشرقي (ارتفاع الشمس −20° وفق معيار جاكيم)',
    },
  },
  {
    id: 'syuruk',
    prayerName: { bm: 'Syuruk (Bukan Solat Fardu)', en: 'Syuruk (Sunrise — Not Fardu)', ar: 'الشروق (ليس صلاة مفروضة)' },
    isObligatory: false,
    phenomenon: {
      bm: 'Terbit pinggir atas matahari di ufuk timur yang menandakan tamatnya waktu Subuh',
      en: 'Upper limb of the Sun appears on the eastern horizon, marking the end of Subuh',
      ar: 'ظهور الحافة العليا للشمس على الأفق الشرقي، مؤذناً بانتهاء وقت صلاة الفجر',
    },
  },
  {
    id: 'zuhur',
    prayerName: { bm: 'Zuhur', en: 'Zuhur (Dhuhr)', ar: 'صلاة الظهر' },
    isObligatory: true,
    phenomenon: {
      bm: 'Matahari tergelincir sedikit ke barat selepas melintasi garisan meridian tempatan (istiwa’)',
      en: 'The Sun passes local meridian transit (istiwa’) and begins descending westward',
      ar: 'زوال الشمس قليلاً نحو الغرب بعد عبورها خط الزوال المحلي (الاستواء)',
    },
  },
  {
    id: 'asar',
    prayerName: { bm: 'Asar', en: 'Asar (Asr)', ar: 'صلاة العصر' },
    isObligatory: true,
    phenomenon: {
      bm: 'Panjang bayang objek tegak menyamai panjang bayang tengah hari ditambah tinggi objek (mazhab Syafie)',
      en: 'Shadow length of a vertical object equals its noon shadow plus the object’s own height (Shafi’i)',
      ar: 'يصير طول ظل الشاخص مساوياً لظل الزوال مضافاً إليه طول الشاخص نفسه (المذهب الشافعي)',
    },
  },
  {
    id: 'maghrib',
    prayerName: { bm: 'Maghrib', en: 'Maghrib', ar: 'صلاة المغرب' },
    isObligatory: true,
    phenomenon: {
      bm: 'Keseluruhan cakera matahari terbenam di bawah ufuk barat',
      en: 'The entire solar disc sets below the western horizon',
      ar: 'غروب كامل قرص الشمس تحت الأفق الغربي',
    },
  },
  {
    id: 'isyak',
    prayerName: { bm: 'Isyak', en: 'Isyak (Isha)', ar: 'صلاة العشاء' },
    isObligatory: true,
    phenomenon: {
      bm: 'Hilangnya cahaya mega merah di ufuk barat (altitud matahari −18°)',
      en: 'Disappearance of evening twilight glow (syafaq ahmar) at −18° solar altitude',
      ar: 'غياب الشفق الأحمر من الأفق الغربي (انخفاض الشمس بمقدار −18°)',
    },
  },
];

export interface HilalScenario {
  id: string;
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  lunarAltitudeDeg: number; // at sunset
  elongationDeg: number; // Sun-Moon angular separation
  moonAgeHours: number; // hours after conjunction (ijtima')
  lagMinutes: number; // moonset minus sunset in minutes
  azimuthOffsetDeg: number; // horizontal offset from sunset point for rendering
  skyCondition: 'clear' | 'hazy' | 'cloudy';
  meetsMabims: boolean; // Neo-MABIMS: altitude >= 3.0 && elongation >= 6.4
  expectedConclusion: 'meets' | 'fails_criteria' | 'below_horizon';
  reasoning: LocalizedText;
}

export const HILAL_SCENARIOS: HilalScenario[] = [
  {
    id: 'sc-1',
    code: 'S1',
    title: {
      bm: 'Senario 1: Bulan Terbenam Sebelum Matahari',
      en: 'Scenario 1: Moon Sets Before Sunset',
      ar: 'السيناريو 1: غروب القمر قبل الشمس',
    },
    description: {
      bm: 'Data simulasi menunjukkan ijtima’ hanya berlaku hampir dengan waktu maghrib dan bulan sudah berada di bawah ufuk barat ketika matahari terbenam.',
      en: 'Simulated data shows conjunction occurred very close to sunset and the Moon is already below the western horizon at sunset.',
      ar: 'تُظهر بيانات المحاكاة أن الاقتران حدث قريباً جداً من الغروب، والقمر تحت الأفق الغربي عند غروب الشمس.',
    },
    lunarAltitudeDeg: -1.4,
    elongationDeg: 2.1,
    moonAgeHours: 2.5,
    lagMinutes: -6,
    azimuthOffsetDeg: 1.5,
    skyCondition: 'clear',
    meetsMabims: false,
    expectedConclusion: 'below_horizon',
    reasoning: {
      bm: 'Altitud bulan bernilai negatif (−1.4°), bermakna hilal berada di bawah ufuk ketika matahari terbenam. Cerapan mustahil dilakukan dan kriteria Imkanur Rukyah tidak dipenuhi.',
      en: 'The Moon’s altitude is negative (−1.4°), meaning it is already below the horizon at sunset. Sighting is physically impossible and Imkanur Rukyah criteria are not met.',
      ar: 'ارتفاع القمر سالب (−1.4°)، أي أنه تحت الأفق وقت غروب الشمس. الرؤية مستحيلة فيزيائياً ولا تتحقق معايير إمكان الرؤية.',
    },
  },
  {
    id: 'sc-2',
    code: 'S2',
    title: {
      bm: 'Senario 2: Di Atas Ufuk Tetapi Rendah & Dekat Matahari',
      en: 'Scenario 2: Above Horizon but Low Altitude & Elongation',
      ar: 'السيناريو 2: فوق الأفق لكن الارتفاع والاستطالة منخفضان',
    },
    description: {
      bm: 'Bulan berada sedikit di atas ufuk barat selepas matahari terbenam, namun cahaya senja masih kuat dan lengkung hilal amat tipis.',
      en: 'The Moon sits slightly above the western horizon after sunset, but bright twilight glare dominates and the crescent is extremely thin.',
      ar: 'يقع القمر قليلاً فوق الأفق الغربي بعد الغروب، لكن وهج الشفق لا يزال قوياً والهلال نحيل للغاية.',
    },
    lunarAltitudeDeg: 2.1,
    elongationDeg: 4.3,
    moonAgeHours: 8.2,
    lagMinutes: 11,
    azimuthOffsetDeg: 3.6,
    skyCondition: 'clear',
    meetsMabims: false,
    expectedConclusion: 'fails_criteria',
    reasoning: {
      bm: 'Walaupun bulan berada di atas ufuk (2.1°), kedua-dua parameter tidak mencapai kriteria Neo-MABIMS Malaysia (altitud ≥ 3.0° dan elongasi ≥ 6.4°).',
      en: 'Although above the horizon (2.1°), both parameters fall short of Malaysia’s Neo-MABIMS criteria (altitude ≥ 3.0° and elongation ≥ 6.4°).',
      ar: 'رغم وجود القمر فوق الأفق (2.1°)، فإن كلا المعيارين لم يبلغا شروط مابيمس الجديدة في ماليزيا (الارتفاع ≥ 3.0° والاستطالة ≥ 6.4°).',
    },
  },
  {
    id: 'sc-3',
    code: 'S3',
    title: {
      bm: 'Senario 3: Kes Sempadan (Altitud Cukup, Elongasi Tidak Cukup)',
      en: 'Scenario 3: Borderline Case (Altitude Met, Elongation Insufficient)',
      ar: 'السيناريو 3: حالة حدّية (الارتفاع محقق والاستطالة غير محققة)',
    },
    description: {
      bm: 'Altitud hilal melepasi 3°, namun jarak sudut daripada matahari (elongasi) masih di bawah 6.4°.',
      en: 'Lunar altitude exceeds 3°, yet the angular separation from the Sun (elongation) remains below 6.4°.',
      ar: 'تجاوز ارتفاع الهلال 3°، غير أن البعد الزاوي عن الشمس (الاستطالة) لا يزال أقل من 6.4°.',
    },
    lunarAltitudeDeg: 3.4,
    elongationDeg: 5.7,
    moonAgeHours: 11.4,
    lagMinutes: 17,
    azimuthOffsetDeg: 4.4,
    skyCondition: 'clear',
    meetsMabims: false,
    expectedConclusion: 'fails_criteria',
    reasoning: {
      bm: 'Kriteria Imkanur Rukyah MABIMS (2021) mensyaratkan KEDUA-DUA syarat dipenuhi serentak: altitud ≥ 3.0° DAN elongasi ≥ 6.4°. Memandangkan elongasi hanya 5.7°, kriteria belum dipenuhi.',
      en: 'The MABIMS (2021) Imkanur Rukyah standard requires BOTH conditions simultaneously: altitude ≥ 3.0° AND elongation ≥ 6.4°. Because elongation is 5.7°, the criteria are not satisfied.',
      ar: 'تشترط معايير مابيمس (2021) تحقق الشرطين معاً: الارتفاع ≥ 3.0° والاستطالة ≥ 6.4°. وبما أن الاستطالة 5.7° فقط، فلم تتحقق المعايير.',
    },
  },
  {
    id: 'sc-4',
    code: 'S4',
    title: {
      bm: 'Senario 4: Memenuhi Kriteria Neo-MABIMS (Kes Sederhana)',
      en: 'Scenario 4: Meets Neo-MABIMS Criteria (Moderate Case)',
      ar: 'السيناريو 4: استيفاء معايير مابيمس الجديدة (حالة متوسطة)',
    },
    description: {
      bm: 'Hilal berada pada altitud 4.2° dengan elongasi 7.5° dan terbenam 21 minit selepas matahari.',
      en: 'The crescent stands at 4.2° altitude with 7.5° elongation, setting 21 minutes after sunset.',
      ar: 'يقع الهلال على ارتفاع 4.2° باستطالة 7.5° ويغيب بعد غروب الشمس بـ 21 دقيقة.',
    },
    lunarAltitudeDeg: 4.2,
    elongationDeg: 7.5,
    moonAgeHours: 14.8,
    lagMinutes: 21,
    azimuthOffsetDeg: 5.8,
    skyCondition: 'clear',
    meetsMabims: true,
    expectedConclusion: 'meets',
    reasoning: {
      bm: 'Altitud 4.2° (≥ 3.0°) dan elongasi 7.5° (≥ 6.4°) memenuhi kriteria Imkanur Rukyah Malaysia. Namun, pengisytiharan rasmi awal bulan tetap tertakluk kepada cerapan lapangan dan pengumuman rasmi pihak berautoriti.',
      en: 'Altitude 4.2° (≥ 3.0°) and elongation 7.5° (≥ 6.4°) satisfy Malaysia’s Imkanur Rukyah criteria. However, official month declaration still depends on field sighting reports and authoritative proclamation.',
      ar: 'الارتفاع 4.2° (≥ 3.0°) والاستطالة 7.5° (≥ 6.4°) يحققان معايير إمكان الرؤية في ماليزيا، مع التأكيد أن الإعلان الرسمي لأول الشهر يخضع للتقارير الميدانية والإعلان الرسمي للجهة المختصة.',
    },
  },
  {
    id: 'sc-5',
    code: 'S5',
    title: {
      bm: 'Senario 5: Hilal Tinggi & Jelas (Umur Bulan ~21 Jam)',
      en: 'Scenario 5: High, Clear Crescent (~21 Hours Old)',
      ar: 'السيناريو 5: هلال مرتفع وواضح (عمر القمر ~21 ساعة)',
    },
    description: {
      bm: 'Bulan berada tinggi di ufuk barat dengan lengkung cahaya yang jelas selepas senja beransur gelap.',
      en: 'The Moon is well above the western horizon with a distinct illuminated arc as twilight deepens.',
      ar: 'يرتفع القمر بوضوح فوق الأفق الغربي مع قوس مضيء واضح كلما خفت ضوء الشفق.',
    },
    lunarAltitudeDeg: 8.6,
    elongationDeg: 11.2,
    moonAgeHours: 21.5,
    lagMinutes: 42,
    azimuthOffsetDeg: 7.2,
    skyCondition: 'clear',
    meetsMabims: true,
    expectedConclusion: 'meets',
    reasoning: {
      bm: 'Kedua-dua syarat dipenuhi dengan margin yang luas (altitud 8.6° ≥ 3.0°, elongasi 11.2° ≥ 6.4°), memberikan kebolehcerapan yang tinggi jika langit cerah.',
      en: 'Both thresholds are comfortably exceeded (altitude 8.6° ≥ 3.0°, elongation 11.2° ≥ 6.4°), offering strong theoretical visibility under clear skies.',
      ar: 'يتجاوز القمر كلا الحدين بهامش واسع (الارتفاع 8.6° ≥ 3.0° والاستطالة 11.2° ≥ 6.4°)، مما يمنح إمكانية رصد عالية في السماء الصافية.',
    },
  },
  {
    id: 'sc-6',
    code: 'S6',
    title: {
      bm: 'Senario 6: Kriteria Astronomi Dipenuhi Tetapi Ufuk Berawan Tebal',
      en: 'Scenario 6: Criteria Met Astronomically Under Heavy Cloud Cover',
      ar: 'السيناريو 6: تحقق المعايير فلكياً مع وجود غيوم كثيفة',
    },
    description: {
      bm: 'Dari segi hitungan falak, altitud ialah 5.1° dan elongasi 8.0°, tetapi lapisan awan mendung menutup ufuk barat di stesen cerapan.',
      en: 'By astronomical calculation, altitude is 5.1° and elongation is 8.0°, yet thick clouds obscure the western horizon at the observatory.',
      ar: 'حسابياً يبلغ الارتفاع 5.1° والاستطالة 8.0°، غير أن السحب الكثيفة تحجب الأفق الغربي في محطة الرصد.',
    },
    lunarAltitudeDeg: 5.1,
    elongationDeg: 8.0,
    moonAgeHours: 16.4,
    lagMinutes: 26,
    azimuthOffsetDeg: 6.1,
    skyCondition: 'cloudy',
    meetsMabims: true,
    expectedConclusion: 'meets',
    reasoning: {
      bm: 'Kriteria matematik Imkanur Rukyah (altitud ≥ 3.0°, elongasi ≥ 6.4°) memang dipenuhi oleh parameter astronomi, tetapi contoh ini menunjukkan mengapa faktor cuaca, jerebu dan pengesahan rasmi amat penting dalam cerapan sebenar.',
      en: 'The mathematical Imkanur Rukyah criteria (altitude ≥ 3.0°, elongation ≥ 6.4°) are satisfied astronomically, yet this case highlights why weather, haze, and official verification remain decisive in real observations.',
      ar: 'تتحقق المعايير الرياضية لإمكان الرؤية فلكياً (الارتفاع ≥ 3.0° والاستطالة ≥ 6.4°)، لكن هذا المثال يوضح أهمية الطقس والضباب والتوثيق الرسمي في الرصد الفعلي.',
    },
  },
];
