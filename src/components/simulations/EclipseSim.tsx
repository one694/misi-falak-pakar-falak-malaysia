import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, ShieldAlert } from 'lucide-react';
import { Language } from '../../types/falak';

interface EclipseSimProps {
  language: Language;
  completed: boolean;
  onComplete: () => void;
}

const TEXT = {
  bm: {
    notToScale: 'Rajah Pendidikan · Tidak Mengikut Skala Sebenar',
    orbitalAngleLabel: 'Sudut Orbit Bulan mengelilingi Bumi',
    tiltLabel: 'Kedudukan Satah Orbit Bulan (Kecondongan ~5.1°)',
    nodeAligned: 'Berhampiran Nod Orbit (Jajaran Satah)',
    offNode: 'Jauh daripada Nod Orbit (Tersasar 5.1°)',
    topViewTitle: 'Pandangan Atas Orbit (Matahari–Bumi–Bulan)',
    sideViewTitle: 'Pandangan Sisi Satah Ekliptik (Kesan Kecondongan 5.1°)',
    sun: 'Matahari',
    earth: 'Bumi',
    moon: 'Bulan',
    umbra: 'Umbra',
    penumbra: 'Penumbra',
    ecliptic: 'Satah Ekliptik (0°)',
    currentPhaseLabel: 'Fasa Bulan Semasa',
    eclipseOutcomeLabel: 'Status Fenomena',
    phases: {
      new: 'Bulan Baru (Ijtima’)',
      first: 'Suku Pertama',
      full: 'Bulan Purnama',
      third: 'Suku Ketiga',
      waxing: 'Sabit / Benjol Membesar',
      waning: 'Sabit / Benjol Mengecil',
    },
    outcomes: {
      solar: 'Gerhana Matahari — Bayang umbra/penumbra Bulan jatuh ke Bumi (berhampiran nod)',
      lunar: 'Gerhana Bulan — Bulan memasuki bayang umbra/penumbra Bumi (berhampiran nod)',
      ordinaryNew: 'Bulan Baru Biasa (TIADA Gerhana) — Bayang Bulan tersasar di atas/bawah Bumi akibat kecondongan 5.1°',
      ordinaryFull: 'Bulan Purnama Biasa (TIADA Gerhana) — Bulan melepasi di atas/bawah bayang Bumi akibat kecondongan 5.1°',
      none: 'Tiada Gerhana — Bulan bukan berada pada garisan sejajar Matahari–Bumi',
    },
    challengeTitle: 'Cabaran Siasatan Gerhana (Bentuk & sahkan kesemua 3 konfigurasi):',
    tasks: {
      solar: '1. Cipta konfigurasi Gerhana Matahari (Ijtima’ + Nod)',
      lunar: '2. Cipta konfigurasi Gerhana Bulan (Purnama + Nod)',
      ordinary: '3. Cipta Ijtima’ / Purnama BIASA tanpa gerhana (Jauh dari Nod)',
    },
    verifyBtn: 'Rekod Konfigurasi Semasa',
    wrongMsg:
      'Konfigurasi semasa tidak sepadan dengan mana-mana tugas yang belum diselesaikan. Cuba gerakkan sudut orbit ke ~180° (antara Matahari & Bumi) atau ~0° (di belakang Bumi) dan uji suis Nod Orbit.',
    successMsg: 'Konfigurasi berjaya dikenal pasti dan direkodkan!',
    safetyTitle: 'Peringatan Keselamatan Cerapan Gerhana Matahari',
    safetyBody:
      'JANGAN sekali-kali melihat Matahari secara terus semasa gerhana matahari (sama ada separa atau penuh) tanpa penapis suria bertauliah piawaian ISO 12312-2. Kerosakan retina boleh berlaku dalam beberapa saat tanpa rasa sakit.',
  },
  en: {
    notToScale: 'Educational Diagram · Not Drawn to Scale',
    orbitalAngleLabel: 'Moon Orbital Position Around Earth',
    tiltLabel: 'Lunar Orbital Plane (5.1° Inclination)',
    nodeAligned: 'Near Lunar Node (Coplanar Alignment)',
    offNode: 'Away from Lunar Node (5.1° Off-Plane)',
    topViewTitle: 'Top-Down Orbital View (Sun–Earth–Moon)',
    sideViewTitle: 'Side-On Ecliptic View (Effect of 5.1° Tilt)',
    sun: 'Sun',
    earth: 'Earth',
    moon: 'Moon',
    umbra: 'Umbra',
    penumbra: 'Penumbra',
    ecliptic: 'Ecliptic Plane (0°)',
    currentPhaseLabel: 'Current Lunar Phase',
    eclipseOutcomeLabel: 'Eclipse Outcome',
    phases: {
      new: 'New Moon (Ijtima’)',
      first: 'First Quarter',
      full: 'Full Moon',
      third: 'Third Quarter',
      waxing: 'Waxing Crescent / Gibbous',
      waning: 'Waning Gibbous / Crescent',
    },
    outcomes: {
      solar: 'Solar Eclipse — Moon’s umbra/penumbra falls onto Earth (near node)',
      lunar: 'Lunar Eclipse — Moon passes into Earth’s umbra/penumbra shadow (near node)',
      ordinaryNew: 'Ordinary New Moon (NO Eclipse) — Moon’s shadow passes above/below Earth due to 5.1° tilt',
      ordinaryFull: 'Ordinary Full Moon (NO Eclipse) — Moon passes above/below Earth’s shadow due to 5.1° tilt',
      none: 'No Eclipse — Moon is not aligned along the Sun–Earth axis',
    },
    challengeTitle: 'Eclipse Investigation Challenge (Create & verify all 3 configurations):',
    tasks: {
      solar: '1. Create a Solar Eclipse alignment (New Moon + Node)',
      lunar: '2. Create a Lunar Eclipse alignment (Full Moon + Node)',
      ordinary: '3. Create an Ordinary New/Full Moon with NO eclipse (Off-Node)',
    },
    verifyBtn: 'Record Current Configuration',
    wrongMsg:
      'The current setup does not match a pending challenge target. Try moving the Moon to ~180° (between Sun and Earth) or ~0° (behind Earth) and toggle the Lunar Node switch.',
    successMsg: 'Configuration verified and recorded!',
    safetyTitle: 'Solar Eclipse Viewing Safety Reminder',
    safetyBody:
      'NEVER look directly at the Sun during any phase of a solar eclipse without certified solar-viewing filters meeting ISO 12312-2. Unprotected viewing causes permanent retinal injury.',
  },
  ar: {
    notToScale: 'رسم تعليمي · ليس بمقياس رسم حقيقي',
    orbitalAngleLabel: 'زاوية مدار القمر حول الأرض',
    tiltLabel: 'مستوى مدار القمر (ميل 5.1°)',
    nodeAligned: 'قرب العقدة المدارية (على خط الاستقامة)',
    offNode: 'بعيد عن العقدة المدارية (انحراف 5.1°)',
    topViewTitle: 'منظور علوي للمدار (الشمس–الأرض–القمر)',
    sideViewTitle: 'منظور جانبي لمستوى البروج (أثر الميل 5.1°)',
    sun: 'الشمس',
    earth: 'الأرض',
    moon: 'القمر',
    umbra: 'الظل التام',
    penumbra: 'شبه الظل',
    ecliptic: 'مستوى البروج (0°)',
    currentPhaseLabel: 'طور القمر الحالي',
    eclipseOutcomeLabel: 'نتيجة الاصطفاف',
    phases: {
      new: 'المحاق (الاقتران)',
      first: 'التربيع الأول',
      full: 'البدر',
      third: 'التربيع الأخير',
      waxing: 'هلال / أحدب متزايد',
      waning: 'أحدب / هلال متناقص',
    },
    outcomes: {
      solar: 'كسوف الشمس — يقع ظل القمر على الأرض (قرب العقدة)',
      lunar: 'خسوف القمر — يدخل القمر في ظل الأرض (قرب العقدة)',
      ordinaryNew: 'محاق عادي (بلا كسوف) — يمر ظل القمر أعلى أو أسفل الأرض بسبب ميل المدار 5.1°',
      ordinaryFull: 'بدر عادي (بلا خسوف) — يمر القمر أعلى أو أسفل ظل الأرض بسبب ميل المدار 5.1°',
      none: 'لا كسوف ولا خسوف — القمر خارج خط الاستقامة بين الشمس والأرض',
    },
    challengeTitle: 'تحدي استقصاء الكسوف والخسوف (كوّن الحالات الثلاث وسجّلها):',
    tasks: {
      solar: '1. تكوين اصطفاف كسوف الشمس (محاق + عند العقدة)',
      lunar: '2. تكوين اصطفاف خسوف القمر (بدر + عند العقدة)',
      ordinary: '3. تكوين محاق أو بدر عادي بلا كسوف/خسوف (بعيد عن العقدة)',
    },
    verifyBtn: 'تسجيل التكوين الحالي',
    wrongMsg:
      'التكوين الحالي لا يطابق هدفاً متبقياً. حرّك القمر إلى ~180° (بين الشمس والأرض) أو ~0° (خلف الأرض) وجرّب مفتاح العقدة المدارية.',
    successMsg: 'تم التحقق من التكوين وتسجيله بنجاح!',
    safetyTitle: 'تنبيه السلامة عند رصد كسوف الشمس',
    safetyBody:
      'يُمنع منعاً باتاً النظر مباشرة إلى الشمس أثناء الكسوف دون مرشحات شمسية معتمدة وفق معيار ISO 12312-2؛ لأن ذلك قد يسبب تلفاً دائماً في شبكية العين.',
  },
};

export const EclipseSim: React.FC<EclipseSimProps> = ({
  language,
  completed,
  onComplete,
}) => {
  const t = TEXT[language];
  // Angle convention: 0° = Moon on right (Full Moon, Earth between Sun and Moon); 180° = Moon on left (New Moon, Moon between Sun and Earth)
  const [angleDeg, setAngleDeg] = useState<number>(180);
  const [atNode, setAtNode] = useState<boolean>(true);
  const [found, setFound] = useState<{ solar: boolean; lunar: boolean; ordinary: boolean }>({
    solar: false,
    lunar: false,
    ordinary: false,
  });
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const state = useMemo(() => {
    const norm = ((angleDeg % 360) + 360) % 360;
    const isNewZone = Math.abs(norm - 180) <= 10;
    const isFullZone = norm <= 10 || norm >= 350;

    let phaseText = t.phases.waxing;
    if (isNewZone) phaseText = t.phases.new;
    else if (isFullZone) phaseText = t.phases.full;
    else if (Math.abs(norm - 90) <= 15) phaseText = t.phases.third;
    else if (Math.abs(norm - 270) <= 15) phaseText = t.phases.first;
    else if (norm > 180) phaseText = t.phases.waxing;
    else phaseText = t.phases.waning;

    let outcomeKey: 'solar' | 'lunar' | 'ordinaryNew' | 'ordinaryFull' | 'none' = 'none';
    if (isNewZone) outcomeKey = atNode ? 'solar' : 'ordinaryNew';
    else if (isFullZone) outcomeKey = atNode ? 'lunar' : 'ordinaryFull';

    return { norm, isNewZone, isFullZone, phaseText, outcomeKey };
  }, [angleDeg, atNode, t]);

  const handleVerify = () => {
    const next = { ...found };
    let matched = false;
    if (state.outcomeKey === 'solar' && !next.solar) {
      next.solar = true;
      matched = true;
    } else if (state.outcomeKey === 'lunar' && !next.lunar) {
      next.lunar = true;
      matched = true;
    } else if (
      (state.outcomeKey === 'ordinaryNew' || state.outcomeKey === 'ordinaryFull') &&
      !next.ordinary
    ) {
      next.ordinary = true;
      matched = true;
    }

    if (matched) {
      setFound(next);
      setFeedback({ ok: true, text: t.successMsg });
      if (next.solar && next.lunar && next.ordinary && !completed) {
        onComplete();
      }
    } else {
      setFeedback({ ok: false, text: t.wrongMsg });
    }
  };

  // Top-down coordinates: Sun at (48, 125), Earth at (270, 125), Moon orbits Earth with radius 74
  const earthX = 270;
  const earthY = 125;
  const orbitR = 74;
  const rad = (angleDeg * Math.PI) / 180;
  const moonX = earthX + orbitR * Math.cos(rad);
  const moonY = earthY - orbitR * Math.sin(rad);

  // Side view offset when off-node: tilt 5.1° causes vertical displacement along X
  const sideSunX = 48;
  const sideEarthX = 270;
  const sideBaseY = 66;
  const sideMoonX = sideEarthX + orbitR * Math.cos(rad);
  const sideTiltOffset = atNode ? 0 : Math.cos(rad) * 20; // exaggerated slightly for clear visibility, labeled not-to-scale
  const sideMoonY = sideBaseY - sideTiltOffset;

  return (
    <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0A1324] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <span className="text-xs font-medium text-[#E6C767]">{t.notToScale}</span>
        <span className="text-xs font-mono-tabular text-slate-300">
          {Number(found.solar) + Number(found.lunar) + Number(found.ordinary)} / 3
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Dual Orbital Stage */}
        <div className="lg:col-span-7 space-y-4">
          {/* Top-down SVG */}
          <div className="scientific-canvas rounded-lg border border-slate-800 bg-[#050A14] p-3">
            <div className="text-[11px] font-medium text-slate-400 mb-1.5">{t.topViewTitle}</div>
            <svg viewBox="0 0 430 250" className="w-full h-auto block" role="img" aria-label="Sun Earth Moon Orbital Diagram">
              <defs>
                <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="45%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Sun-Earth axis line */}
              <line x1="50" y1={earthY} x2="420" y2={earthY} stroke="#334155" strokeDasharray="3 4" />

              {/* Earth's shadow cone (umbra + penumbra) extending to the right */}
              <polygon
                points={`${earthX},${earthY - 14} 420,${earthY - 26} 420,${earthY + 26} ${earthX},${earthY + 14}`}
                fill="#475569"
                fillOpacity="0.18"
              />
              <polygon
                points={`${earthX},${earthY - 11} 420,${earthY - 4} 420,${earthY + 4} ${earthX},${earthY + 11}`}
                fill="#020617"
                fillOpacity="0.82"
              />

              {/* Moon's shadow cone when near New Moon (between Sun and Earth) */}
              <polygon
                points={`${moonX},${moonY - 5} ${moonX + 120},${moonY - 12} ${moonX + 120},${moonY + 12} ${moonX},${moonY + 5}`}
                fill="#475569"
                fillOpacity={state.isNewZone ? 0.25 : 0.12}
              />
              <polygon
                points={`${moonX},${moonY - 4} ${moonX + 95},${moonY - 1} ${moonX + 95},${moonY + 1} ${moonX},${moonY + 4}`}
                fill="#020617"
                fillOpacity={state.isNewZone ? 0.85 : 0.45}
              />

              {/* Lunar Orbit Circle */}
              <circle
                cx={earthX}
                cy={earthY}
                r={orbitR}
                fill="none"
                stroke="#D4AF37"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />

              {/* Sun */}
              <circle cx="48" cy={earthY} r="36" fill="url(#sunGlow)" />
              <circle cx="48" cy={earthY} r="20" fill="#FBBF24" />
              <text x="48" y={earthY + 40} textAnchor="middle" fontSize="10" fill="#FDE68A">
                {t.sun}
              </text>

              {/* Earth */}
              <circle cx={earthX} cy={earthY} r="13" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
              <text x={earthX} y={earthY + 28} textAnchor="middle" fontSize="10" fill="#93C5FD">
                {t.earth}
              </text>

              {/* Moon */}
              <circle
                cx={moonX}
                cy={moonY}
                r="6.5"
                fill={state.outcomeKey === 'lunar' ? '#B91C1C' : '#E2E8F0'}
                stroke="#94A3B8"
                strokeWidth="1"
              />
              <text x={moonX} y={moonY - 11} textAnchor="middle" fontSize="9.5" fill="#F4F1EA">
                {t.moon}
              </text>

              {/* Shadow legend */}
              <text x="382" y={earthY - 14} fontSize="8.5" fill="#94A3B8">{t.penumbra}</text>
              <text x="382" y={earthY + 3} fontSize="8.5" fill="#E2E8F0">{t.umbra}</text>
            </svg>
          </div>

          {/* Side-on Ecliptic Tilt SVG */}
          <div className="scientific-canvas rounded-lg border border-slate-800 bg-[#050A14] p-3">
            <div className="text-[11px] font-medium text-slate-400 mb-1.5">{t.sideViewTitle}</div>
            <svg viewBox="0 0 430 132" className="w-full h-auto block" role="img" aria-label="Lunar Orbital Inclination Side View">
              {/* Ecliptic Plane */}
              <line x1="20" y1={sideBaseY} x2="410" y2={sideBaseY} stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="4 4" />
              <text x="398" y={sideBaseY - 6} textAnchor="end" fontSize="8.5" fill="#7DD3FC">
                {t.ecliptic}
              </text>

              {/* Tilted Orbital Plane line */}
              <line
                x1={sideEarthX - orbitR - 10}
                y1={atNode ? sideBaseY : sideBaseY + 23}
                x2={sideEarthX + orbitR + 10}
                y2={atNode ? sideBaseY : sideBaseY - 23}
                stroke="#D4AF37"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />

              {/* Earth shadow band in side view */}
              <rect x={sideEarthX} y={sideBaseY - 9} width="125" height="18" fill="#0F172A" fillOpacity="0.7" />

              {/* Sun, Earth, Moon */}
              <circle cx={sideSunX} cy={sideBaseY} r="14" fill="#FBBF24" />
              <circle cx={sideEarthX} cy={sideBaseY} r="9" fill="#2563EB" stroke="#93C5FD" strokeWidth="1" />
              <circle
                cx={sideMoonX}
                cy={sideMoonY}
                r="5.5"
                fill={state.outcomeKey === 'lunar' ? '#B91C1C' : '#F8FAFC'}
              />
            </svg>
          </div>
        </div>

        {/* Right: Controls & Challenge */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-lg border border-slate-800 bg-[#070D19]/75 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="eclipse-angle-slider" className="font-medium text-slate-200">
                {t.orbitalAngleLabel}
              </label>
              <span className="font-mono-tabular font-semibold text-[#E6C767]">{angleDeg}°</span>
            </div>
            <input
              id="eclipse-angle-slider"
              type="range"
              min={0}
              max={360}
              step={2}
              value={angleDeg}
              onChange={(e) => {
                setAngleDeg(parseInt(e.target.value, 10));
                setFeedback(null);
              }}
              className="falak-slider w-full"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAngleDeg(180)}
                className="rounded-md border border-slate-700 bg-[#0F1B33] px-2.5 py-1 text-xs text-slate-200 hover:border-[#D4AF37]"
              >
                {t.phases.new} (180°)
              </button>
              <button
                type="button"
                onClick={() => setAngleDeg(0)}
                className="rounded-md border border-slate-700 bg-[#0F1B33] px-2.5 py-1 text-xs text-slate-200 hover:border-[#D4AF37]"
              >
                {t.phases.full} (0°)
              </button>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="text-xs font-medium text-slate-300">{t.tiltLabel}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAtNode(true);
                    setFeedback(null);
                  }}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium text-start transition-colors ${
                    atNode
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                      : 'border-slate-800 bg-[#0B1528] text-slate-300'
                  }`}
                >
                  {t.nodeAligned}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAtNode(false);
                    setFeedback(null);
                  }}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium text-start transition-colors ${
                    !atNode
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                      : 'border-slate-800 bg-[#0B1528] text-slate-300'
                  }`}
                >
                  {t.offNode}
                </button>
              </div>
            </div>
          </div>

          {/* Live Readout */}
          <div className="rounded-lg border border-slate-800 bg-[#070D19] p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{t.currentPhaseLabel}</span>
              <span className="font-semibold text-[#E6C767]">{state.phaseText}</span>
            </div>
            <div className="border-t border-slate-800 pt-2">
              <div className="text-slate-400">{t.eclipseOutcomeLabel}</div>
              <div className="mt-1 text-sm font-medium text-[#F4F1EA] leading-relaxed">
                {t.outcomes[state.outcomeKey]}
              </div>
            </div>
          </div>

          {/* Challenge Checklist */}
          <div className="rounded-lg border border-[#D4AF37]/25 bg-[#0F1A30] p-4 space-y-3">
            <div className="text-xs font-semibold text-[#E6C767]">{t.challengeTitle}</div>
            <ul className="space-y-1.5 text-xs">
              {[
                { key: 'solar', label: t.tasks.solar, done: found.solar },
                { key: 'lunar', label: t.tasks.lunar, done: found.lunar },
                { key: 'ordinary', label: t.tasks.ordinary, done: found.ordinary },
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
              onClick={handleVerify}
              className="w-full rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#070D19] hover:bg-[#E6C767]"
            >
              {t.verifyBtn}
            </button>
            {feedback && (
              <div
                className={`flex items-start gap-2 rounded-md border p-2.5 text-xs ${
                  feedback.ok
                    ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                    : 'border-amber-500/40 bg-amber-950/40 text-amber-200'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          {/* Mandatory Safety Reminder */}
          <div className="rounded-lg border border-amber-500/40 bg-amber-950/25 p-3.5 text-xs text-amber-100 flex items-start gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <div className="font-semibold text-amber-300">{t.safetyTitle}</div>
              <p className="mt-1 leading-relaxed text-amber-100/90">{t.safetyBody}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
