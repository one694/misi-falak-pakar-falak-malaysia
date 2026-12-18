import React, { useMemo, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCcw, Compass } from 'lucide-react';
import { Language } from '../../types/falak';
import {
  KAABAH_COORDS,
  MALAYSIA_QIBLA_LOCATIONS,
  calculateQiblaAzimuth,
} from '../../data/simulationData';

interface QiblaCompassSimProps {
  language: Language;
  completed: boolean;
  onComplete: () => void;
}

const SIM_TEXT = {
  bm: {
    label: 'Simulasi Pendidikan · Bukan Bacaan Kompas Langsung',
    selectCity: 'Pilih Lokasi di Malaysia',
    coordsLabel: 'Koordinat Lokasi',
    kaabahLabel: 'Koordinat Kaabah (Makkah)',
    targetAzimuth: 'Azimut Kiblat Rujukan (Utara Benar)',
    yourDial: 'Sudut Penunjuk Anda',
    magneticToggle: 'Papar Sisihan Utara Magnet (Ilustrasi)',
    magneticNote: 'Utara Magnet menyimpang daripada Utara Benar akibat deklinasi bumi & gangguan logam persekitaran.',
    sliderLabel: 'Laras Sudut Azimut (atau seret terus pada dail kompas)',
    verifyBtn: 'Sahkan Arah Kiblat',
    resetBtn: 'Set Semula Penunjuk',
    toleranceNote: 'Toleransi penilaian pendidikan: ±3.0° daripada azimut tepat bulatan agung.',
    successTitle: 'Penjajaran Kiblat Tepat!',
    successBody: (userDeg: number, exactDeg: number, city: string) =>
      `Tahniah! Sudut anda (${userDeg.toFixed(1)}°) berada dalam toleransi ±3.0° daripada azimut kiblat tepat bagi ${city} (${exactDeg.toFixed(1)}° mengikut pusingan jam dari Utara Benar).`,
    failTitle: 'Sudut Masih Tersasar',
    failBody: (userDeg: number, exactDeg: number, diff: number) =>
      `Penunjuk anda pada ${userDeg.toFixed(1)}° berselisih ${diff.toFixed(1)}° daripada azimut kiblat (${exactDeg.toFixed(1)}°). Laraskan penunjuk menghampiri arah Barat-Barat Laut (~290°–293°).`,
    trueNorth: 'U. Benar',
    magNorth: 'U. Magnet',
    kaabahMarker: 'Kaabah',
    cardinals: { N: 'U', E: 'T', S: 'S', W: 'B' },
  },
  en: {
    label: 'Educational Simulation · Not a Live Compass Reading',
    selectCity: 'Select Malaysian Location',
    coordsLabel: 'Location Coordinates',
    kaabahLabel: 'Kaabah Reference (Makkah)',
    targetAzimuth: 'Reference Qibla Azimuth (True North)',
    yourDial: 'Your Pointer Angle',
    magneticToggle: 'Show Magnetic North Offset (Illustrative)',
    magneticNote: 'Magnetic North differs from True North due to geomagnetic declination and local metallic interference.',
    sliderLabel: 'Adjust Azimuth Angle (or drag directly on the compass dial)',
    verifyBtn: 'Verify Qibla Alignment',
    resetBtn: 'Reset Pointer',
    toleranceNote: 'Educational evaluation tolerance: ±3.0° from exact great-circle azimuth.',
    successTitle: 'Accurate Qibla Alignment!',
    successBody: (userDeg: number, exactDeg: number, city: string) =>
      `Well done! Your setting (${userDeg.toFixed(1)}°) is within ±3.0° of the exact Qibla azimuth for ${city} (${exactDeg.toFixed(1)}° clockwise from True North).`,
    failTitle: 'Alignment Off-Target',
    failBody: (userDeg: number, exactDeg: number, diff: number) =>
      `Your pointer at ${userDeg.toFixed(1)}° is ${diff.toFixed(1)}° away from the reference azimuth (${exactDeg.toFixed(1)}°). Rotate toward West-Northwest (~290°–293°).`,
    trueNorth: 'True N',
    magNorth: 'Mag N',
    kaabahMarker: 'Kaabah',
    cardinals: { N: 'N', E: 'E', S: 'S', W: 'W' },
  },
  ar: {
    label: 'محاكاة تعليمية · ليست قراءة بوصلة حية',
    selectCity: 'اختر موقعاً في ماليزيا',
    coordsLabel: 'إحداثيات الموقع',
    kaabahLabel: 'مرجع الكعبة (مكة)',
    targetAzimuth: 'سمت القبلة المرجعي (الشمال الحقيقي)',
    yourDial: 'زاوية المؤشر الحالية',
    magneticToggle: 'إظهار انحراف الشمال المغناطيسي (توضيحي)',
    magneticNote: 'يختلف الشمال المغناطيسي عن الشمال الحقيقي بسبب الانحراف الجيومغناطيسي وتأثير المعادن المحيطة.',
    sliderLabel: 'اضبط زاوية السمت (أو اسحب مباشرة على قرص البوصلة)',
    verifyBtn: 'تحقق من اتجاه القبلة',
    resetBtn: 'إعادة ضبط المؤشر',
    toleranceNote: 'هامش التقييم التعليمي: ±3.0° من السمت الدقيق للدائرة العظمى.',
    successTitle: 'اتجاه القبلة دقيق!',
    successBody: (userDeg: number, exactDeg: number, city: string) =>
      `أحسنت! الزاوية المختارة (${userDeg.toFixed(1)}°) تقع ضمن هامش ±3.0° من سمت القبلة الدقيق لمدينة ${city} (${exactDeg.toFixed(1)}° مع عقارب الساعة من الشمال الحقيقي).`,
    failTitle: 'الاتجاه غير دقيق بعد',
    failBody: (userDeg: number, exactDeg: number, diff: number) =>
      `المؤشر عند ${userDeg.toFixed(1)}° يبتعد بمقدار ${diff.toFixed(1)}° عن السمت المرجعي (${exactDeg.toFixed(1)}°). وجّه المؤشر نحو الغرب والشمال الغربي (~290°–293°).`,
    trueNorth: 'ش. حقيقي',
    magNorth: 'ش. مغناطيسي',
    kaabahMarker: 'الكعبة',
    cardinals: { N: 'ش', E: 'قر', S: 'ج', W: 'غ' },
  },
};

export const QiblaCompassSim: React.FC<QiblaCompassSimProps> = ({
  language,
  completed,
  onComplete,
}) => {
  const t = SIM_TEXT[language];
  const [selectedLocId, setSelectedLocId] = useState(MALAYSIA_QIBLA_LOCATIONS[0].id);
  const [userAzimuth, setUserAzimuth] = useState<number>(45);
  const [showMagneticOffset, setShowMagneticOffset] = useState<boolean>(true);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const selectedLoc = useMemo(
    () => MALAYSIA_QIBLA_LOCATIONS.find((l) => l.id === selectedLocId) ?? MALAYSIA_QIBLA_LOCATIONS[0],
    [selectedLocId]
  );

  const exactAzimuth = useMemo(
    () => calculateQiblaAzimuth(selectedLoc.lat, selectedLoc.lon),
    [selectedLoc]
  );

  const angularDiff = (a: number, b: number) => {
    const raw = Math.abs(a - b) % 360;
    return raw > 180 ? 360 - raw : raw;
  };

  const handlePointerToAngle = (clientX: number, clientY: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    // Clockwise from North (top = -Y)
    const angle = (Math.atan2(dx, -dy) * (180 / Math.PI) + 360) % 360;
    setUserAzimuth(Number(angle.toFixed(1)));
  };

  const handleVerify = () => {
    const diff = angularDiff(userAzimuth, exactAzimuth);
    if (diff <= 3.0) {
      setFeedback({
        ok: true,
        msg: t.successBody(userAzimuth, exactAzimuth, selectedLoc.name[language]),
      });
      if (!completed) {
        onComplete();
      }
    } else {
      setFeedback({
        ok: false,
        msg: t.failBody(userAzimuth, exactAzimuth, diff),
      });
    }
  };

  const handleCityChange = (id: string) => {
    setSelectedLocId(id);
    setFeedback(null);
  };

  // Convert azimuth (clockwise from North) to SVG point on circle radius r
  const polarToXY = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: 160 + r * Math.cos(rad),
      y: 160 + r * Math.sin(rad),
    };
  };

  const userEnd = polarToXY(userAzimuth, 114);
  const exactEnd = polarToXY(exactAzimuth, 108);
  const magOffsetVisualDeg = selectedLoc.magneticDeclination * 8; // Visually clear illustration when toggled, labeled illustrative
  const magEnd = polarToXY(magOffsetVisualDeg, 100);

  return (
    <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0A1324] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <span className="text-xs font-medium text-[#E6C767]">{t.label}</span>
        <span className="text-xs text-slate-400">{t.toleranceNote}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive Compass Stage */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="scientific-canvas relative w-full max-w-[340px] select-none">
            <svg
              ref={svgRef}
              viewBox="0 0 320 320"
              className="w-full h-auto cursor-grab active:cursor-grabbing touch-none"
              role="img"
              aria-label="Interactive Qibla Azimuth Compass"
              onPointerDown={(e) => {
                setIsDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                handlePointerToAngle(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (isDragging) {
                  handlePointerToAngle(e.clientX, e.clientY);
                }
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
            >
              <defs>
                <radialGradient id="compassDialGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#13223E" />
                  <stop offset="85%" stopColor="#0A1324" />
                  <stop offset="100%" stopColor="#070D19" />
                </radialGradient>
              </defs>

              {/* Outer ring */}
              <circle cx="160" cy="160" r="148" fill="url(#compassDialGrad)" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5" />
              <circle cx="160" cy="160" r="126" fill="none" stroke="#94A3B8" strokeOpacity="0.2" strokeWidth="1" />
              <circle cx="160" cy="160" r="82" fill="none" stroke="#94A3B8" strokeOpacity="0.12" strokeDasharray="3 4" strokeWidth="1" />

              {/* Degree ticks */}
              {Array.from({ length: 72 }).map((_, i) => {
                const deg = i * 5;
                const isMajor = deg % 30 === 0;
                const p1 = polarToXY(deg, isMajor ? 132 : 139);
                const p2 = polarToXY(deg, 146);
                return (
                  <line
                    key={deg}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isMajor ? '#D4AF37' : '#64748B'}
                    strokeOpacity={isMajor ? 0.85 : 0.45}
                    strokeWidth={isMajor ? 1.5 : 0.8}
                  />
                );
              })}

              {/* Degree labels every 30° */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                const pt = polarToXY(deg, 118);
                return (
                  <text
                    key={`lbl-${deg}`}
                    x={pt.x}
                    y={pt.y + 3}
                    textAnchor="middle"
                    fontSize="8.5"
                    fill="#9AA7BD"
                    className="font-mono-tabular"
                  >
                    {deg}°
                  </text>
                );
              })}

              {/* Cardinals */}
              <text x="160" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#E6C767">
                {t.cardinals.N}
              </text>
              <text x="288" y="164" textAnchor="middle" fontSize="12" fontWeight="600" fill="#CBD5E1">
                {t.cardinals.E}
              </text>
              <text x="160" y="294" textAnchor="middle" fontSize="12" fontWeight="600" fill="#CBD5E1">
                {t.cardinals.S}
              </text>
              <text x="32" y="164" textAnchor="middle" fontSize="12" fontWeight="600" fill="#CBD5E1">
                {t.cardinals.W}
              </text>

              {/* True North axis line */}
              <line x1="160" y1="160" x2="160" y2="42" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3" strokeOpacity="0.8" />

              {/* Magnetic North illustrative offset line */}
              {showMagneticOffset && (
                <g opacity="0.85">
                  <line
                    x1="160"
                    y1="160"
                    x2={magEnd.x}
                    y2={magEnd.y}
                    stroke="#F43F5E"
                    strokeWidth="1.5"
                    strokeDasharray="2 3"
                  />
                  <circle cx={magEnd.x} cy={magEnd.y} r="3.5" fill="#F43F5E" />
                </g>
              )}

              {/* Exact Kaabah target guide revealed upon completion or feedback */}
              {(feedback?.ok || completed) && (
                <g>
                  <line
                    x1="160"
                    y1="160"
                    x2={exactEnd.x}
                    y2={exactEnd.y}
                    stroke="#10B981"
                    strokeWidth="2.2"
                    strokeDasharray="5 3"
                  />
                  <circle cx={exactEnd.x} cy={exactEnd.y} r="6" fill="#10B981" stroke="#070D19" strokeWidth="1.5" />
                </g>
              )}

              {/* User interactive azimuth pointer */}
              <line
                x1="160"
                y1="160"
                x2={userEnd.x}
                y2={userEnd.y}
                stroke="#D4AF37"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <circle
                cx={userEnd.x}
                cy={userEnd.y}
                r="8"
                fill="#D4AF37"
                stroke="#070D19"
                strokeWidth="2"
              />
              {/* Center pivot */}
              <circle cx="160" cy="160" r="7" fill="#0F1A30" stroke="#D4AF37" strokeWidth="2" />
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
              {t.trueNorth} (0°)
            </span>
            {showMagneticOffset && (
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#F43F5E]" />
                {t.magNorth} (+{selectedLoc.magneticDeclination}°E)
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
              {t.yourDial}
            </span>
          </div>
        </div>

        {/* Right: Location & Controls Deck */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label htmlFor="qibla-city-select" className="block text-sm font-medium text-slate-200 mb-2">
              {t.selectCity}
            </label>
            <select
              id="qibla-city-select"
              value={selectedLocId}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#0F1B33] px-3.5 py-2.5 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
            >
              {MALAYSIA_QIBLA_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name[language]} — {loc.state[language]}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{selectedLoc.note[language]}</p>
          </div>

          {/* Coordinate & Bearing Readout Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-800 bg-[#070D19]/70 p-3.5">
              <div className="text-xs text-slate-400">{t.coordsLabel}</div>
              <div className="mt-1 font-mono-tabular text-sm font-semibold text-[#F4F1EA]">
                {selectedLoc.lat.toFixed(4)}° N, {selectedLoc.lon.toFixed(4)}° E
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#070D19]/70 p-3.5">
              <div className="text-xs text-slate-400">{t.kaabahLabel}</div>
              <div className="mt-1 font-mono-tabular text-sm font-semibold text-[#F4F1EA]">
                {KAABAH_COORDS.lat.toFixed(4)}° N, {KAABAH_COORDS.lon.toFixed(4)}° E
              </div>
            </div>
            <div className="rounded-lg border border-[#D4AF37]/30 bg-[#0F1A30] p-3.5">
              <div className="text-xs text-slate-300">{t.yourDial}</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-[#E6C767]">
                {userAzimuth.toFixed(1)}°
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#070D19]/70 p-3.5">
              <div className="text-xs text-slate-400">{t.targetAzimuth}</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-emerald-400">
                {exactAzimuth.toFixed(1)}°
              </div>
            </div>
          </div>

          {/* Angle Slider & Fine Controls */}
          <div className="rounded-lg border border-slate-800 bg-[#070D19]/50 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="qibla-azimuth-slider" className="text-xs font-medium text-slate-300">
                {t.sliderLabel}
              </label>
              <span className="font-mono-tabular text-xs font-semibold text-[#E6C767]">
                {userAzimuth.toFixed(1)}°
              </span>
            </div>
            <input
              id="qibla-azimuth-slider"
              type="range"
              min={0}
              max={359.5}
              step={0.5}
              value={userAzimuth}
              onChange={(e) => {
                setUserAzimuth(parseFloat(e.target.value));
                setFeedback(null);
              }}
              className="falak-slider w-full"
            />
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUserAzimuth((v) => Number(((v - 1 + 360) % 360).toFixed(1)))}
                  className="rounded-md border border-slate-700 bg-[#0F1B33] px-3 py-1.5 text-xs font-mono-tabular text-slate-200 hover:border-[#D4AF37]"
                >
                  −1°
                </button>
                <button
                  type="button"
                  onClick={() => setUserAzimuth((v) => Number(((v + 1) % 360).toFixed(1)))}
                  className="rounded-md border border-slate-700 bg-[#0F1B33] px-3 py-1.5 text-xs font-mono-tabular text-slate-200 hover:border-[#D4AF37]"
                >
                  +1°
                </button>
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMagneticOffset}
                  onChange={(e) => setShowMagneticOffset(e.target.checked)}
                  className="accent-[#D4AF37]"
                />
                <span>{t.magneticToggle}</span>
              </label>
            </div>
            {showMagneticOffset && (
              <p className="text-xs text-slate-400">{t.magneticNote}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleVerify}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#070D19] transition-colors hover:bg-[#E6C767] whitespace-nowrap"
            >
              <Compass className="h-4 w-4" />
              <span>{t.verifyBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setUserAzimuth(45);
                setFeedback(null);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.resetBtn}</span>
            </button>
          </div>

          {/* Dual-coded feedback */}
          {feedback && (
            <div
              role="status"
              className={`rounded-lg border p-4 text-sm ${
                feedback.ok
                  ? 'border-emerald-500/40 bg-emerald-950/35 text-emerald-100'
                  : 'border-amber-500/40 bg-amber-950/35 text-amber-100'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {feedback.ok ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                ) : (
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
                )}
                <div>
                  <div className="font-semibold">
                    {feedback.ok ? t.successTitle : t.failTitle}
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-200">{feedback.msg}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
