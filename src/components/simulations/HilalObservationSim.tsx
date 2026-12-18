import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Eye, Telescope } from 'lucide-react';
import { Language } from '../../types/falak';
import { HILAL_SCENARIOS } from '../../data/simulationData';

interface HilalObservationSimProps {
  language: Language;
  completed: boolean;
  onComplete: () => void;
}

const TEXT = {
  bm: {
    disclaimer: 'Simulasi Pendidikan Ufuk Barat · Bukan Keputusan Cerapan Rasmi Hilal',
    selectScenario: 'Pilih Senario Cerapan Simulasi (Nilai Dalaman Konsisten)',
    telescopeToggle: 'Paparan Teleskop Simulasi',
    wideToggle: 'Paparan Ufuk Barat',
    altitudeLabel: 'Altitud Hilal (≥ 3.0°)',
    elongationLabel: 'Elongasi (≥ 6.4°)',
    ageLabel: 'Umur Bulan',
    lagLabel: 'Lewat Terbenam',
    skyLabel: 'Keadaan Langit',
    skyClear: 'Cerah',
    skyCloudy: 'Berawan Tebal',
    mabimsBoxTitle: 'Semakan Kriteria Neo-MABIMS Malaysia',
    passTag: 'LULUS',
    failTag: 'TIDAK LULUS',
    assessHeading: 'Analisis & Kesimpulan Anda (Selesaikan sekurang-kurangnya 3 senario):',
    progressLabel: 'Senario dianalisis dengan tepat',
    options: {
      meets: 'Memenuhi kriteria astronomi Imkanur Rukyah (Altitud ≥ 3.0° & Elongasi ≥ 6.4°)',
      fails_criteria: 'Di atas ufuk tetapi TIDAK memenuhi kriteria penuh Imkanur Rukyah',
      below_horizon: 'Di bawah ufuk ketika matahari terbenam — mustahil dicerap',
    },
    submitBtn: 'Sahkan Analisis Senario',
    correctLabel: 'Penilaian Tepat!',
    wrongLabel: 'Penilaian Perlu Semakan',
    officialNote:
      'Peringatan: Memenuhi kriteria Imkanur Rukyah dalam simulasi atau hisab tidak secara automatik mengisytiharkan awal Ramadan, Syawal atau Zulhijjah; pengisytiharan rasmi di Malaysia dibuat oleh Penyimpan Mohor Besar Raja-Raja.',
    westHorizon: 'Ufuk Barat (270°–295°)',
    sunsetGlow: 'Kedudukan Matahari Terbenam',
    hrs: 'jam',
    min: 'min',
  },
  en: {
    disclaimer: 'Western Horizon Educational Simulation · Not an Official Hilal Determination',
    selectScenario: 'Select Simulated Observation Scenario (Internally Consistent Data)',
    telescopeToggle: 'Simulated Telescope View',
    wideToggle: 'Wide Western Horizon',
    altitudeLabel: 'Lunar Altitude (≥ 3.0°)',
    elongationLabel: 'Elongation (≥ 6.4°)',
    ageLabel: 'Moon Age',
    lagLabel: 'Moonset Lag',
    skyLabel: 'Sky Condition',
    skyClear: 'Clear',
    skyCloudy: 'Heavy Clouds',
    mabimsBoxTitle: 'Malaysia Neo-MABIMS Criteria Check',
    passTag: 'PASS',
    failTag: 'FAIL',
    assessHeading: 'Your Assessment (Evaluate at least 3 scenarios accurately):',
    progressLabel: 'Scenarios assessed accurately',
    options: {
      meets: 'Satisfies Imkanur Rukyah astronomical criteria (Altitude ≥ 3.0° & Elongation ≥ 6.4°)',
      fails_criteria: 'Above horizon, but FAILS full Imkanur Rukyah criteria',
      below_horizon: 'Below horizon at sunset — sighting impossible',
    },
    submitBtn: 'Submit Scenario Assessment',
    correctLabel: 'Accurate Assessment!',
    wrongLabel: 'Re-examine the Parameters',
    officialNote:
      'Important: Satisfying Imkanur Rukyah parameters does not automatically proclaim Ramadan, Syawal, or Zulhijjah; official declarations in Malaysia are made solely by the Keeper of the Rulers’ Seal.',
    westHorizon: 'Western Horizon (270°–295°)',
    sunsetGlow: 'Sunset Position',
    hrs: 'hrs',
    min: 'min',
  },
  ar: {
    disclaimer: 'محاكاة تعليمية للأفق الغربي · ليست إعلاناً رسمياً لرؤية الهلال',
    selectScenario: 'اختر سيناريو رصد محاكى (بيانات متسقة داخلياً)',
    telescopeToggle: 'عرض التلسكوب المحاكى',
    wideToggle: 'عرض الأفق الغربي الواسع',
    altitudeLabel: 'ارتفاع الهلال (≥ 3.0°)',
    elongationLabel: 'الاستطالة (≥ 6.4°)',
    ageLabel: 'عمر القمر',
    lagLabel: 'المكث بعد الغروب',
    skyLabel: 'حالة السماء',
    skyClear: 'صافية',
    skyCloudy: 'غيوم كثيفة',
    mabimsBoxTitle: 'فحص معايير مابيمس الجديدة في ماليزيا',
    passTag: 'محقق',
    failTag: 'غير محقق',
    assessHeading: 'تحليلك واستنتاجك (قيّم 3 سيناريوهات بدقة على الأقل):',
    progressLabel: 'سيناريوهات تم تقييمها بدقة',
    options: {
      meets: 'يستوفي معايير إمكان الرؤية الفلكية (الارتفاع ≥ 3.0° والاستطالة ≥ 6.4°)',
      fails_criteria: 'فوق الأفق لكنه لا يستوفي كامل معايير إمكان الرؤية',
      below_horizon: 'تحت الأفق عند الغروب — الرؤية مستحيلة',
    },
    submitBtn: 'اعتماد تحليل السيناريو',
    correctLabel: 'تحليل دقيق!',
    wrongLabel: 'يحتاج إلى مراجعة',
    officialNote:
      'تنويه: استيفاء معايير إمكان الرؤية حسابياً لا يعدّ تلقائياً إعلاناً رسمياً لغرة رمضان أو شوال أو ذي الحجة؛ إذ يصدر الإعلان الرسمي في ماليزيا عن حامل ختم الملوك.',
    westHorizon: 'الأفق الغربي (270°–295°)',
    sunsetGlow: 'موضع غروب الشمس',
    hrs: 'ساعة',
    min: 'دقيقة',
  },
};

export const HilalObservationSim: React.FC<HilalObservationSimProps> = ({
  language,
  completed,
  onComplete,
}) => {
  const t = TEXT[language];
  const [scenarioId, setScenarioId] = useState(HILAL_SCENARIOS[3].id);
  const [telescopeMode, setTelescopeMode] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<'meets' | 'fails_criteria' | 'below_horizon' | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const scenario = useMemo(
    () => HILAL_SCENARIOS.find((s) => s.id === scenarioId) ?? HILAL_SCENARIOS[0],
    [scenarioId]
  );

  const altPass = scenario.lunarAltitudeDeg >= 3.0;
  const elongPass = scenario.elongationDeg >= 6.4;

  const handleSubmit = () => {
    if (!selectedChoice) return;
    const isCorrect = selectedChoice === scenario.expectedConclusion;
    setFeedback({
      ok: isCorrect,
      msg: scenario.reasoning[language],
    });
    if (isCorrect) {
      const nextSolved = solvedIds.includes(scenario.id) ? solvedIds : [...solvedIds, scenario.id];
      setSolvedIds(nextSolved);
      if (nextSolved.length >= 3 && !completed) {
        onComplete();
      }
    }
  };

  // SVG positioning (horizon at y = 188 out of 240)
  const horizonY = 188;
  const sunX = 210;
  const moonX = sunX + scenario.azimuthOffsetDeg * 14;
  const moonY = horizonY - scenario.lunarAltitudeDeg * 14;

  return (
    <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0A1324] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <span className="text-xs font-medium text-[#E6C767]">{t.disclaimer}</span>
        <span className="text-xs font-mono-tabular text-slate-300">
          {t.progressLabel}: {Math.min(3, solvedIds.length)} / 3
        </span>
      </div>

      {/* Scenario Selector Tabs */}
      <div>
        <div className="text-xs font-medium text-slate-300 mb-2">{t.selectScenario}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {HILAL_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            const solved = solvedIds.includes(sc.id);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioId(sc.id);
                  setSelectedChoice(null);
                  setFeedback(null);
                }}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors flex items-center justify-between ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                    : 'border-slate-800 bg-[#070D19] text-slate-300 hover:border-slate-600'
                }`}
              >
                <span className="font-mono-tabular font-semibold">{sc.code}</span>
                {solved && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Sunset Horizon Stage */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-[#F4F1EA]">{scenario.title[language]}</h4>
            <button
              type="button"
              onClick={() => setTelescopeMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0F1B33] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#D4AF37]"
            >
              {telescopeMode ? <Eye className="h-3.5 w-3.5" /> : <Telescope className="h-3.5 w-3.5" />}
              <span>{telescopeMode ? t.wideToggle : t.telescopeToggle}</span>
            </button>
          </div>

          <div className="scientific-canvas relative overflow-hidden rounded-lg border border-slate-800 bg-[#070D19]">
            <svg viewBox="0 0 440 240" className="w-full h-auto block" role="img" aria-label="Western Horizon Hilal Simulation">
              <defs>
                <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#081226" />
                  <stop offset="55%" stopColor="#2A2B4C" />
                  <stop offset="85%" stopColor="#9A4932" />
                  <stop offset="100%" stopColor="#D97736" />
                </linearGradient>
                <radialGradient id="sunsetHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                </radialGradient>
                <clipPath id="telescopeClip">
                  <circle cx="220" cy="120" r="106" />
                </clipPath>
              </defs>

              <g clipPath={telescopeMode ? 'url(#telescopeClip)' : undefined}>
                <rect x="0" y="0" width="440" height={horizonY} fill="url(#sunsetSky)" />

                {/* Sunset Glow below horizon */}
                <circle cx={sunX} cy={horizonY + 8} r="55" fill="url(#sunsetHalo)" />
                <circle cx={sunX} cy={horizonY + 12} r="9" fill="#FDE68A" opacity="0.65" />

                {/* Elongation dashed arc between Sun and Moon */}
                <line
                  x1={sunX}
                  y1={horizonY + 12}
                  x2={moonX}
                  y2={moonY}
                  stroke="#E6C767"
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />

                {/* Crescent Moon (Hilal) */}
                {scenario.lunarAltitudeDeg > -3 && (
                  <g
                    transform={`translate(${moonX}, ${moonY}) scale(${telescopeMode ? 1.8 : 1})`}
                    opacity={scenario.skyCondition === 'cloudy' ? 0.25 : 1}
                  >
                    {/* Faint dark body + illuminated thin arc facing the Sun (bottom-left) */}
                    <circle cx="0" cy="0" r="8" fill="#0B1324" fillOpacity="0.35" />
                    <path
                      d="M -5.5 -5.5 A 8 8 0 0 0 5.5 5.5 A 6.6 6.6 0 0 1 -5.5 -5.5 Z"
                      fill="#FEF3C7"
                    />
                  </g>
                )}

                {/* Cloudy obstruction layer for S6 */}
                {scenario.skyCondition === 'cloudy' && (
                  <g fill="#1E293B" opacity="0.78">
                    <ellipse cx="140" cy="150" rx="110" ry="22" />
                    <ellipse cx="290" cy="142" rx="125" ry="25" />
                    <ellipse cx="230" cy="168" rx="170" ry="18" />
                  </g>
                )}

                {/* Horizon Sea/Land */}
                <rect x="0" y={horizonY} width="440" height={240 - horizonY} fill="#060B15" />
                <line x1="0" y1={horizonY} x2="440" y2={horizonY} stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1.2" />

                {/* Altitude indicator bracket when above horizon */}
                {scenario.lunarAltitudeDeg > 0 && (
                  <g>
                    <line
                      x1={moonX + 14}
                      y1={horizonY}
                      x2={moonX + 14}
                      y2={moonY}
                      stroke="#38BDF8"
                      strokeWidth="1.2"
                    />
                    <text
                      x={moonX + 20}
                      y={(horizonY + moonY) / 2 + 3}
                      fontSize="9.5"
                      fill="#7DD3FC"
                      className="font-mono-tabular"
                    >
                      {scenario.lunarAltitudeDeg.toFixed(1)}°
                    </text>
                  </g>
                )}

                <text x="14" y={horizonY + 20} fontSize="9.5" fill="#9AA7BD">
                  {t.westHorizon}
                </text>
              </g>

              {/* Telescope Reticle Overlay */}
              {telescopeMode && (
                <g pointerEvents="none">
                  <circle cx="220" cy="120" r="106" fill="none" stroke="#D4AF37" strokeWidth="2" />
                  <circle cx="220" cy="120" r="54" fill="none" stroke="#D4AF37" strokeOpacity="0.3" strokeDasharray="3 3" />
                  <line x1="114" y1="120" x2="326" y2="120" stroke="#D4AF37" strokeOpacity="0.25" />
                  <line x1="220" y1="14" x2="220" y2="226" stroke="#D4AF37" strokeOpacity="0.25" />
                </g>
              )}
            </svg>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{scenario.description[language]}</p>
        </div>

        {/* Right: Astronomical Parameters & Evaluation */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-lg border border-slate-800 bg-[#070D19]/80 p-4 space-y-3">
            <div className="text-xs font-semibold text-[#E6C767]">{t.mabimsBoxTitle}</div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-md border border-slate-800 bg-[#0B1528] p-2.5">
                <div className="text-slate-400">{t.altitudeLabel}</div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-mono-tabular text-base font-semibold text-white">
                    {scenario.lunarAltitudeDeg.toFixed(1)}°
                  </span>
                  <span className={`font-semibold ${altPass ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {altPass ? `✓ ${t.passTag}` : `✕ ${t.failTag}`}
                  </span>
                </div>
              </div>
              <div className="rounded-md border border-slate-800 bg-[#0B1528] p-2.5">
                <div className="text-slate-400">{t.elongationLabel}</div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-mono-tabular text-base font-semibold text-white">
                    {scenario.elongationDeg.toFixed(1)}°
                  </span>
                  <span className={`font-semibold ${elongPass ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {elongPass ? `✓ ${t.passTag}` : `✕ ${t.failTag}`}
                  </span>
                </div>
              </div>
              <div className="rounded-md border border-slate-800 bg-[#0B1528] p-2.5">
                <div className="text-slate-400">{t.ageLabel}</div>
                <div className="mt-1 font-mono-tabular text-sm font-semibold text-slate-200">
                  {scenario.moonAgeHours} {t.hrs}
                </div>
              </div>
              <div className="rounded-md border border-slate-800 bg-[#0B1528] p-2.5">
                <div className="text-slate-400">{t.lagLabel}</div>
                <div className="mt-1 font-mono-tabular text-sm font-semibold text-slate-200">
                  {scenario.lagMinutes > 0 ? `+${scenario.lagMinutes}` : scenario.lagMinutes} {t.min}
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-300 flex items-center justify-between border-t border-slate-800 pt-2">
              <span>{t.skyLabel}</span>
              <span className="font-medium text-[#E6C767]">
                {scenario.skyCondition === 'cloudy' ? t.skyCloudy : t.skyClear}
              </span>
            </div>
          </div>

          {/* Assessment Choices */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-200">{t.assessHeading}</div>
            {(['meets', 'fails_criteria', 'below_horizon'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setSelectedChoice(opt);
                  setFeedback(null);
                }}
                className={`w-full text-start rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm transition-colors ${
                  selectedChoice === opt
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                    : 'border-slate-800 bg-[#070D19] text-slate-300 hover:border-slate-600'
                }`}
              >
                {t.options[opt]}
              </button>
            ))}

            <button
              type="button"
              disabled={!selectedChoice}
              onClick={handleSubmit}
              className="w-full rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#070D19] transition-colors hover:bg-[#E6C767] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t.submitBtn}
            </button>
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-lg border p-3.5 text-xs sm:text-sm ${
                feedback.ok
                  ? 'border-emerald-500/40 bg-emerald-950/35 text-emerald-100'
                  : 'border-amber-500/40 bg-amber-950/35 text-amber-100'
              }`}
            >
              <div className="flex items-start gap-2">
                {feedback.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                )}
                <div>
                  <div className="font-semibold">{feedback.ok ? t.correctLabel : t.wrongLabel}</div>
                  <p className="mt-1 leading-relaxed">{feedback.msg}</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-xs leading-relaxed text-slate-400 border-t border-slate-800 pt-3">
            {t.officialNote}
          </p>
        </div>
      </div>
    </div>
  );
};
