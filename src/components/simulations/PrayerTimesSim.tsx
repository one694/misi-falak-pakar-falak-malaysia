import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Sun, Link2, RotateCcw } from 'lucide-react';
import { Language } from '../../types/falak';
import {
  PRAYER_MATCHING_ITEMS,
  PRAYER_ZONE_PRESETS,
} from '../../data/simulationData';

interface PrayerTimesSimProps {
  language: Language;
  completed: boolean;
  onComplete: () => void;
}

type SolarPhaseKey = 'night_pre' | 'subuh' | 'syuruk' | 'morning' | 'zuhur' | 'asar' | 'maghrib' | 'isyak';

const TEXT = {
  bm: {
    simDisclaimer: 'Simulasi Pendidikan · Bukan Jadual Waktu Solat Rasmi (Rujuk Portal e-Solat JAKIM)',
    partATitle: 'Bahagian A: Simulasi Kedudukan Matahari & Panjang Bayang',
    partBTitle: 'Bahagian B: Aktiviti Padanan Waktu Solat & Tanda Astronomi',
    selectZone: 'Pilih Lokasi Contoh Malaysia',
    timeSliderLabel: 'Gerakkan Masa Harian (Simulasi Ilustrasi UTC+8)',
    solarAltLabel: 'Altitud Matahari',
    shadowRatioLabel: 'Nisbah Bayang (× tinggi)',
    activePhaseLabel: 'Fasa Astronomi Semasa',
    checkpointTitle: 'Cabaran Penerokaan Matahari (Kenal pasti 3 fenomena pada pelaras):',
    cpSubuh: 'Subuh (−20° di bawah ufuk timur)',
    cpSyuruk: 'Syuruk (Matahari terbit — bukan solat fardu)',
    cpAsar: 'Asar (Bayang = bayang istiwa’ + tinggi objek)',
    recordBtn: 'Rekod Fenomena Semasa',
    partADone: 'Bahagian A Selesai (5/5 mata)',
    partBDone: 'Bahagian B Selesai (5/5 mata)',
    matchingInstruction:
      'Ketik satu waktu di sebelah kiri, kemudian ketik penjelasan astronomi yang sepadan di sebelah kanan.',
    checkMatchBtn: 'Semak Padanan',
    resetMatchBtn: 'Set Semula Padanan',
    matchSuccess: 'Semua 6 padanan tepat! Anda jelas membezakan Syuruk daripada lima solat fardu.',
    matchIncomplete: 'Sila lengkapkan kesemua 6 pasangan sebelum menyemak.',
    matchError: (correctCount: number) =>
      `${correctCount} daripada 6 padanan betul. Semak semula pasangan yang bertanda amaran.`,
    east: 'Timur',
    west: 'Barat',
    horizon: 'Ufuk',
    gnomonLabel: 'Kayu Ukur (h)',
    phases: {
      night_pre: 'Malam Sebelum Fajar',
      subuh: 'Subuh — Fajar Sadiq (~ −20° di bawah ufuk timur)',
      syuruk: 'Syuruk — Matahari Terbit (~ 0°, bukan solat fardu)',
      morning: 'Pagi / Dhuha (Matahari menaik ke meridian)',
      zuhur: 'Zuhur — Selepas Istiwa’ (Matahari tergelincir ke barat)',
      asar: 'Asar — Bayang ≥ Bayang Istiwa’ + Tinggi Objek',
      maghrib: 'Maghrib — Matahari Terbenam di ufuk barat',
      isyak: 'Isyak — Hilang Syafaq Merah (~ −18° di bawah ufuk barat)',
    } as Record<SolarPhaseKey, string>,
    cpFeedbackWrong:
      'Kedudukan matahari semasa belum sepadan dengan mana-mana penanda sasaran yang belum direkodkan. Cuba gerakkan pelaras ke Subuh (sekitar altitud −20° timur), Syuruk (~0° timur), atau Asar (petang apabila nisbah bayang ≥ 1.0×).',
    cpFeedbackRecorded: 'Fenomena berjaya direkodkan!',
  },
  en: {
    simDisclaimer: 'Educational Simulation · Not Official Prayer Times (Consult JAKIM Portal e-Solat)',
    partATitle: 'Part A: Solar Position, Sky Transition & Shadow Simulation',
    partBTitle: 'Part B: Prayer Time & Astronomical Phenomenon Matching',
    selectZone: 'Select Example Malaysian Location',
    timeSliderLabel: 'Scrub Daily Solar Timeline (Illustrative UTC+8)',
    solarAltLabel: 'Solar Altitude',
    shadowRatioLabel: 'Shadow Ratio (× height)',
    activePhaseLabel: 'Current Astronomical Phase',
    checkpointTitle: 'Solar Exploration Challenge (Locate & record 3 milestones with the slider):',
    cpSubuh: 'Subuh (−20° below eastern horizon)',
    cpSyuruk: 'Syuruk (Sunrise — not an obligatory prayer)',
    cpAsar: 'Asar (Shadow = noon shadow + object height)',
    recordBtn: 'Record Current Milestone',
    partADone: 'Part A Complete (5/5 pts)',
    partBDone: 'Part B Complete (5/5 pts)',
    matchingInstruction:
      'Tap a prayer term on the left, then tap its corresponding astronomical explanation on the right.',
    checkMatchBtn: 'Check Matches',
    resetMatchBtn: 'Reset Matches',
    matchSuccess: 'All 6 pairs matched accurately! You clearly distinguished Syuruk from the five obligatory prayers.',
    matchIncomplete: 'Please pair all 6 items before checking.',
    matchError: (correctCount: number) =>
      `${correctCount} of 6 pairs matched correctly. Review the flagged pairs and try again.`,
    east: 'East',
    west: 'West',
    horizon: 'Horizon',
    gnomonLabel: 'Gnomon (h)',
    phases: {
      night_pre: 'Pre-Dawn Night',
      subuh: 'Subuh — Fajar Sadiq (~ −20° below eastern horizon)',
      syuruk: 'Syuruk — Sunrise (~ 0°, not an obligatory prayer)',
      morning: 'Morning / Dhuha (Sun climbing toward meridian)',
      zuhur: 'Zuhur — Post-Istiwa’ (Sun past local meridian)',
      asar: 'Asar — Shadow ≥ Noon Shadow + Object Height',
      maghrib: 'Maghrib — Sunset on western horizon',
      isyak: 'Isyak — Red Twilight Gone (~ −18° below western horizon)',
    } as Record<SolarPhaseKey, string>,
    cpFeedbackWrong:
      'The current Sun position does not match an unrecorded milestone. Move the slider near Subuh (~−20° East), Syuruk (~0° East), or Asar (afternoon shadow ≥ 1.0×).',
    cpFeedbackRecorded: 'Milestone recorded!',
  },
  ar: {
    simDisclaimer: 'محاكاة تعليمية · ليست مواقيت صلاة رسمية (راجع بوابة e-Solat جاكيم)',
    partATitle: 'الجزء أ: محاكاة موضع الشمس وتغير السماء وطول الظل',
    partBTitle: 'الجزء ب: نشاط مطابقة مواقيت الصلاة بالظواهر الفلكية',
    selectZone: 'اختر موقعاً مثالياً في ماليزيا',
    timeSliderLabel: 'حرّك خط الزمن اليومي (توقيت توضيحي UTC+8)',
    solarAltLabel: 'ارتفاع الشمس',
    shadowRatioLabel: 'نسبة الظل (× الطول)',
    activePhaseLabel: 'المرحلة الفلكية الحالية',
    checkpointTitle: 'تحدي استكشاف الشمس (حدد 3 علامات فلكية وسجّلها عبر المنزلق):',
    cpSubuh: 'الفجر (−20° تحت الأفق الشرقي)',
    cpSyuruk: 'الشروق (طلوع الشمس — ليس صلاة مفروضة)',
    cpAsar: 'العصر (طول الظل = ظل الاستواء + طول الشاخص)',
    recordBtn: 'تسجيل العلامة الحالية',
    partADone: 'اكتمل الجزء أ (5/5 نقاط)',
    partBDone: 'اكتمل الجزء ب (5/5 نقاط)',
    matchingInstruction:
      'انقر على وقت في العمود الأول، ثم انقر على التفسير الفلكي المطابق له في العمود الثاني.',
    checkMatchBtn: 'تحقق من المطابقة',
    resetMatchBtn: 'إعادة ضبط المطابقة',
    matchSuccess: 'جميع الأزواج الستة صحيحة! لقد ميّزت بوضوح بين الشروق والصلوات الخمس المفروضة.',
    matchIncomplete: 'يرجى إقران العناصر الستة جميعها قبل التحقق.',
    matchError: (correctCount: number) =>
      `${correctCount} من أصل 6 مطابقات صحيحة. راجع العناصر المعلّمة وحاول مجدداً.`,
    east: 'الشرق',
    west: 'الغرب',
    horizon: 'الأفق',
    gnomonLabel: 'الشاخص (h)',
    phases: {
      night_pre: 'ليل ما قبل الفجر',
      subuh: 'الفجر — الفجر الصادق (~ −20° تحت الأفق الشرقي)',
      syuruk: 'الشروق — طلوع الشمس (~ 0°، ليس صلاة مفروضة)',
      morning: 'الصباح / الضحى (ارتفاع الشمس نحو الزوال)',
      zuhur: 'الظهر — بعد الاستواء (زوال الشمس نحو الغرب)',
      asar: 'العصر — الظل ≥ ظل الزوال + طول الشاخص',
      maghrib: 'المغرب — غروب الشمس في الأفق الغربي',
      isyak: 'العشاء — غياب الشفق الأحمر (~ −18° تحت الأفق الغربي)',
    } as Record<SolarPhaseKey, string>,
    cpFeedbackWrong:
      'موضع الشمس الحالي لا يطابق إحدى العلامات غير المسجلة. حرّك المنزلق نحو الفجر (~−20° شرقاً)، أو الشروق (~0° شرقاً)، أو العصر (ظل بعد الظهر ≥ 1.0×).',
    cpFeedbackRecorded: 'تم تسجيل العلامة بنجاح!',
  },
};

// Fixed deterministic order for matching explanations so switching language stays stable
const SHUFFLED_RIGHT_IDS = ['maghrib', 'subuh', 'asar', 'syuruk', 'isyak', 'zuhur'];

export const PrayerTimesSim: React.FC<PrayerTimesSimProps> = ({
  language,
  completed,
  onComplete,
}) => {
  const t = TEXT[language];
  const [zoneId, setZoneId] = useState(PRAYER_ZONE_PRESETS[1].id);
  // Minutes from 04:00 (240) to 22:00 (1320)
  const [clockMinutes, setClockMinutes] = useState<number>(360); // 06:00
  const [recordedMilestones, setRecordedMilestones] = useState<{
    subuh: boolean;
    syuruk: boolean;
    asar: boolean;
  }>({ subuh: false, syuruk: false, asar: false });
  const [cpMsg, setCpMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Matching Activity State
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [pairs, setPairs] = useState<Record<string, string>>({}); // leftId -> rightId
  const [matchResult, setMatchResult] = useState<{
    checked: boolean;
    allCorrect: boolean;
    correctCount: number;
  } | null>(null);

  const zone = useMemo(
    () => PRAYER_ZONE_PRESETS.find((z) => z.id === zoneId) ?? PRAYER_ZONE_PRESETS[1],
    [zoneId]
  );

  // Illustrative solar model adjusted by longitude offset (solar noon around 13:12 in KL)
  const solarState = useMemo(() => {
    const localSolarNoonMin = 792 + zone.longitudeOffsetMin; // ~13:12 in KL, ~12:14 in KK
    const hourAngleDeg = ((clockMinutes - localSolarNoonMin) / 60) * 15;
    // Near-equinox illustrative declination = 0° at Malaysia latitude
    const latRad = (zone.lat * Math.PI) / 180;
    const haRad = (hourAngleDeg * Math.PI) / 180;
    const sinAlt = Math.cos(latRad) * Math.cos(haRad);
    const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
    const altDeg = (altRad * 180) / Math.PI;
    const isMorning = hourAngleDeg <= 0;

    // Shadow ratio (cot(alt)) when Sun is above 3°
    const shadowRatio = altDeg > 2 ? 1 / Math.tan(altRad) : null;

    let phase: SolarPhaseKey = 'night_pre';
    if (isMorning) {
      if (altDeg < -20) phase = 'night_pre';
      else if (altDeg < -2) phase = 'subuh';
      else if (altDeg <= 4) phase = 'syuruk';
      else phase = 'morning';
    } else {
      if (altDeg >= 45) phase = 'zuhur';
      else if (altDeg > 1) phase = 'asar';
      else if (altDeg >= -4) phase = 'maghrib';
      else if (altDeg >= -18) phase = 'night_pre'; // twilight before Isyak
      else phase = 'isyak';
    }
    if (!isMorning && altDeg < -16) {
      phase = 'isyak';
    } else if (!isMorning && altDeg >= -16 && altDeg < -2) {
      phase = 'maghrib';
    }

    return {
      altDeg,
      isMorning,
      shadowRatio,
      phase,
      hourAngleDeg,
    };
  }, [clockMinutes, zone]);

  const formatTime = (mins: number) => {
    const hh = Math.floor(mins / 60);
    const mm = mins % 60;
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  };

  const partAComplete =
    recordedMilestones.subuh && recordedMilestones.syuruk && recordedMilestones.asar;
  const partBComplete = Boolean(matchResult?.allCorrect);

  const checkOverallCompletion = (nextA: boolean, nextB: boolean) => {
    if (nextA && nextB && !completed) {
      onComplete();
    }
  };

  const handleRecordMilestone = () => {
    const { altDeg, isMorning, shadowRatio } = solarState;
    const next = { ...recordedMilestones };
    let hit = false;

    if (isMorning && altDeg <= -15 && altDeg >= -24 && !next.subuh) {
      next.subuh = true;
      hit = true;
    } else if (isMorning && altDeg >= -3 && altDeg <= 5 && !next.syuruk) {
      next.syuruk = true;
      hit = true;
    } else if (!isMorning && shadowRatio !== null && shadowRatio >= 1.0 && altDeg >= 3 && !next.asar) {
      next.asar = true;
      hit = true;
    }

    if (hit) {
      setRecordedMilestones(next);
      setCpMsg({ ok: true, text: t.cpFeedbackRecorded });
      const nextADone = next.subuh && next.syuruk && next.asar;
      checkOverallCompletion(nextADone, partBComplete);
    } else {
      setCpMsg({ ok: false, text: t.cpFeedbackWrong });
    }
  };

  const handleRightClick = (rightId: string) => {
    if (!selectedLeft) return;
    setPairs((prev) => ({ ...prev, [selectedLeft]: rightId }));
    setSelectedLeft(null);
    setMatchResult(null);
  };

  const handleCheckMatches = () => {
    if (Object.keys(pairs).length < PRAYER_MATCHING_ITEMS.length) {
      setMatchResult({ checked: false, allCorrect: false, correctCount: 0 });
      return;
    }
    let correctCount = 0;
    for (const item of PRAYER_MATCHING_ITEMS) {
      if (pairs[item.id] === item.id) {
        correctCount++;
      }
    }
    const allCorrect = correctCount === PRAYER_MATCHING_ITEMS.length;
    setMatchResult({ checked: true, allCorrect, correctCount });
    checkOverallCompletion(partAComplete, allCorrect);
  };

  // Visual coordinates in SVG (width 520, height 240, horizon at y = 165)
  const horizonY = 165;
  const sunX = Math.max(40, Math.min(480, 260 + (solarState.hourAngleDeg / 115) * 200));
  const sunY = horizonY - (solarState.altDeg / 90) * 125;

  // Dynamic sky color stops based on solar altitude
  const skyColors = useMemo(() => {
    const a = solarState.altDeg;
    if (a < -15) return { top: '#040812', bottom: '#0B162C' };
    if (a < -3) return { top: '#0B152C', bottom: '#3B2748' };
    if (a < 6) return { top: '#1D335B', bottom: '#C96D3B' };
    if (a < 25) return { top: '#1E4E8C', bottom: '#7CAAD8' };
    return { top: '#15549E', bottom: '#89C2F0' };
  }, [solarState.altDeg]);

  // Shadow length in SVG pixels
  const shadowPixels =
    solarState.altDeg > 3
      ? Math.min(130, Math.max(4, 34 / Math.tan((solarState.altDeg * Math.PI) / 180)))
      : 0;
  // Morning Sun is East (left, x < 260), so shadow casts West (right, +X). Afternoon Sun is West (right), shadow casts East (left, -X).
  const shadowDir = solarState.isMorning ? 1 : -1;

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0A1324] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <h4 className="text-base font-semibold text-[#E6C767] flex items-center gap-2">
            <Sun className="h-4 w-4" />
            <span>{t.partATitle}</span>
          </h4>
          <span className="text-xs text-slate-400">{t.simDisclaimer}</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Sky & Shadow Canvas */}
          <div className="lg:col-span-7 space-y-3">
            <div className="scientific-canvas overflow-hidden rounded-lg border border-slate-800 bg-[#050A14]">
              <svg viewBox="0 0 520 240" className="w-full h-auto block" role="img" aria-label="Solar Position and Shadow Simulation">
                <defs>
                  <linearGradient id="prayerSkyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={skyColors.top} />
                    <stop offset="100%" stopColor={skyColors.bottom} />
                  </linearGradient>
                  <clipPath id="aboveHorizon">
                    <rect x="0" y="0" width="520" height={horizonY} />
                  </clipPath>
                </defs>

                {/* Sky above horizon */}
                <rect x="0" y="0" width="520" height={horizonY} fill="url(#prayerSkyGrad)" />

                {/* Sub-horizon region */}
                <rect x="0" y={horizonY} width="520" height={240 - horizonY} fill="#08101E" />

                {/* Stars visible when Sun below -4° */}
                {solarState.altDeg < -4 && (
                  <g fill="#F8FAFC" opacity={Math.min(0.85, (-solarState.altDeg - 4) / 14)}>
                    <circle cx="70" cy="36" r="1.2" />
                    <circle cx="145" cy="24" r="1.5" />
                    <circle cx="220" cy="50" r="1" />
                    <circle cx="310" cy="28" r="1.3" />
                    <circle cx="400" cy="42" r="1.1" />
                    <circle cx="465" cy="25" r="1.4" />
                  </g>
                )}

                {/* Celestial dashed path arc */}
                <path
                  d="M 55 185 Q 260 -20 465 185"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.28"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />

                {/* Sun orb (slightly faded if below horizon to educate on -20°/-18°) */}
                <g opacity={solarState.altDeg >= 0 ? 1 : 0.45}>
                  <circle cx={sunX} cy={sunY} r="19" fill="#F59E0B" fillOpacity="0.22" />
                  <circle cx={sunX} cy={sunY} r="11" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="1.5" />
                </g>

                {/* Horizon line */}
                <line x1="0" y1={horizonY} x2="520" y2={horizonY} stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7" />
                <text x="16" y={horizonY - 6} fontSize="10" fill="#E6C767">{t.east}</text>
                <text x="504" y={horizonY - 6} fontSize="10" fill="#E6C767" textAnchor="end">{t.west}</text>
                <text x="260" y={horizonY + 62} fontSize="9.5" fill="#64748B" textAnchor="middle">
                  {t.horizon} (0°) · Sub-horizon (−20° / −18°)
                </text>

                {/* Ground & Gnomon shadow */}
                <rect x="258" y={horizonY - 34} width="4" height="34" fill="#E2E8F0" />
                {shadowPixels > 0 && (
                  <line
                    x1="260"
                    y1={horizonY}
                    x2={260 + shadowDir * shadowPixels}
                    y2={horizonY}
                    stroke="#020617"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                )}
                {shadowPixels > 0 && (
                  <line
                    x1="260"
                    y1={horizonY}
                    x2={260 + shadowDir * shadowPixels}
                    y2={horizonY}
                    stroke="#38BDF8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
                <text x="260" y={horizonY - 40} fontSize="9" fill="#CBD5E1" textAnchor="middle">
                  {t.gnomonLabel}
                </text>
              </svg>
            </div>

            {/* Live telemetry row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-lg border border-slate-800 bg-[#070D19] p-3">
                <div className="text-[11px] text-slate-400">UTC+8</div>
                <div className="font-mono-tabular text-lg font-semibold text-[#E6C767]">
                  {formatTime(clockMinutes)}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#070D19] p-3">
                <div className="text-[11px] text-slate-400">{t.solarAltLabel}</div>
                <div className="font-mono-tabular text-lg font-semibold text-[#F4F1EA]">
                  {solarState.altDeg.toFixed(1)}°
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#070D19] p-3">
                <div className="text-[11px] text-slate-400">{t.shadowRatioLabel}</div>
                <div className="font-mono-tabular text-lg font-semibold text-sky-300">
                  {solarState.shadowRatio !== null ? `${solarState.shadowRatio.toFixed(2)}×` : '—'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#070D19] p-3 col-span-2 sm:col-span-1">
                <div className="text-[11px] text-slate-400">{t.activePhaseLabel}</div>
                <div className="text-xs font-medium text-emerald-300 leading-snug mt-0.5">
                  {t.phases[solarState.phase].split('—')[0]}
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Solar Checkpoints */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label htmlFor="prayer-zone-select" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.selectZone}
              </label>
              <select
                id="prayer-zone-select"
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#0F1B33] px-3 py-2 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
              >
                {PRAYER_ZONE_PRESETS.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name[language]}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{zone.illustrativeNote[language]}</p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#070D19]/70 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="prayer-time-slider" className="font-medium text-slate-200">
                  {t.timeSliderLabel}
                </label>
                <span className="font-mono-tabular font-semibold text-[#E6C767]">
                  {formatTime(clockMinutes)}
                </span>
              </div>
              <input
                id="prayer-time-slider"
                type="range"
                min={270}
                max={1290}
                step={5}
                value={clockMinutes}
                onChange={(e) => {
                  setClockMinutes(parseInt(e.target.value, 10));
                  setCpMsg(null);
                }}
                className="falak-slider w-full"
              />
              <div className="text-xs font-medium text-slate-200 pt-1">
                {t.phases[solarState.phase]}
              </div>
            </div>

            {/* 3-Milestone Solar Challenge */}
            <div className="rounded-lg border border-[#D4AF37]/25 bg-[#0F1A30] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#E6C767]">{t.checkpointTitle}</span>
                {partAComplete && (
                  <span className="text-xs font-medium text-emerald-400">{t.partADone}</span>
                )}
              </div>
              <ul className="space-y-1.5 text-xs">
                {[
                  { key: 'subuh' as const, label: t.cpSubuh, done: recordedMilestones.subuh },
                  { key: 'syuruk' as const, label: t.cpSyuruk, done: recordedMilestones.syuruk },
                  { key: 'asar' as const, label: t.cpAsar, done: recordedMilestones.asar },
                ].map((item) => (
                  <li
                    key={item.key}
                    className={`flex items-center gap-2 ${
                      item.done ? 'text-emerald-300' : 'text-slate-300'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        item.done ? 'text-emerald-400' : 'text-slate-600'
                      }`}
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={handleRecordMilestone}
                className="w-full rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#070D19] transition-colors hover:bg-[#E6C767]"
              >
                {t.recordBtn}
              </button>
              {cpMsg && (
                <div
                  className={`flex items-start gap-2 rounded-md p-2.5 text-xs ${
                    cpMsg.ok
                      ? 'bg-emerald-950/50 text-emerald-200 border border-emerald-500/30'
                      : 'bg-amber-950/50 text-amber-200 border border-amber-500/30'
                  }`}
                >
                  {cpMsg.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                  )}
                  <span>{cpMsg.text}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Interactive Matching Activity */}
      <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0A1324] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <h4 className="text-base font-semibold text-[#E6C767] flex items-center gap-2">
            <Link2 className="h-4 w-4" />
            <span>{t.partBTitle}</span>
          </h4>
          {partBComplete && (
            <span className="text-xs font-medium text-emerald-400">{t.partBDone}</span>
          )}
        </div>
        <p className="text-sm text-slate-300">{t.matchingInstruction}</p>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Left Column: Prayer Times */}
          <div className="space-y-2.5">
            {PRAYER_MATCHING_ITEMS.map((item, idx) => {
              const pairedRightId = pairs[item.id];
              const isSelected = selectedLeft === item.id;
              const isCorrect = matchResult?.checked && pairedRightId === item.id;
              const isWrong = matchResult?.checked && pairedRightId !== item.id;
              const pairedObj = PRAYER_MATCHING_ITEMS.find((p) => p.id === pairedRightId);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedLeft(item.id)}
                  className={`w-full text-start rounded-lg border px-4 py-3 text-sm transition-colors ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                      : isCorrect
                      ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-100'
                      : isWrong
                      ? 'border-amber-500/50 bg-amber-950/30 text-amber-100'
                      : 'border-slate-800 bg-[#070D19]/80 text-slate-200 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-semibold">
                    <span>
                      {idx + 1}. {item.prayerName[language]}
                    </span>
                    {pairedObj && (
                      <span className="text-xs font-normal text-[#E6C767] truncate max-w-[140px]">
                        → #{SHUFFLED_RIGHT_IDS.indexOf(pairedObj.id) + 1}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Astronomical Explanations */}
          <div className="space-y-2.5">
            {SHUFFLED_RIGHT_IDS.map((rightId, idx) => {
              const item = PRAYER_MATCHING_ITEMS.find((p) => p.id === rightId)!;
              const assignedFromLeft = Object.entries(pairs).find(([, r]) => r === rightId)?.[0];
              const assignedLeftItem = PRAYER_MATCHING_ITEMS.find((p) => p.id === assignedFromLeft);

              return (
                <button
                  key={rightId}
                  type="button"
                  onClick={() => handleRightClick(rightId)}
                  className={`w-full text-start rounded-lg border px-4 py-3 text-xs sm:text-sm transition-colors ${
                    selectedLeft
                      ? 'border-[#D4AF37]/40 bg-[#0F1B33] text-slate-100 hover:border-[#D4AF37]'
                      : assignedFromLeft
                      ? 'border-slate-700 bg-[#0F1A30] text-slate-200'
                      : 'border-slate-800 bg-[#070D19]/80 text-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="leading-relaxed">
                      <strong className="font-mono-tabular text-[#E6C767] me-1.5">#{idx + 1}</strong>
                      {item.phenomenon[language]}
                    </span>
                    {assignedLeftItem && (
                      <span className="shrink-0 text-xs font-medium text-[#E6C767]">
                        [{assignedLeftItem.prayerName[language].split(' ')[0]}]
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleCheckMatches}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#070D19] hover:bg-[#E6C767]"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{t.checkMatchBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPairs({});
              setSelectedLeft(null);
              setMatchResult(null);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:border-slate-500"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{t.resetMatchBtn}</span>
          </button>
        </div>

        {matchResult && (
          <div
            role="status"
            className={`rounded-lg border p-3.5 text-sm flex items-start gap-2.5 ${
              matchResult.allCorrect
                ? 'border-emerald-500/40 bg-emerald-950/35 text-emerald-100'
                : 'border-amber-500/40 bg-amber-950/35 text-amber-100'
            }`}
          >
            {matchResult.allCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
            )}
            <span>
              {!matchResult.checked
                ? t.matchIncomplete
                : matchResult.allCorrect
                ? t.matchSuccess
                : t.matchError(matchResult.correctCount)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
