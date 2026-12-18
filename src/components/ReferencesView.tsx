import React, { useState } from 'react';
import { ExternalLink, BookMarked, Info } from 'lucide-react';
import { Language, MissionId } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { REFERENCES_LIST } from '../data/teamAndRefs';

interface ReferencesViewProps {
  language: Language;
}

export const ReferencesView: React.FC<ReferencesViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language].referencesPage;
  const [filter, setFilter] = useState<'all' | MissionId>('all');

  const filtered =
    filter === 'all'
      ? REFERENCES_LIST
      : REFERENCES_LIST.filter((item) => item.missionTags.includes(filter));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C767]">
          <BookMarked className="h-4 w-4" />
          <span>{TRANSLATIONS[language].nav.references}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
          {t.pageTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{t.pageSubtitle}</p>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
            filter === 'all'
              ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
              : 'border-slate-800 bg-[#0D172A] text-slate-300 hover:border-slate-600'
          }`}
        >
          {t.filterAll}
        </button>
        {([1, 2, 3, 4] as MissionId[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setFilter(m)}
            className={`rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              filter === m
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                : 'border-slate-800 bg-[#0D172A] text-slate-300 hover:border-slate-600'
            }`}
          >
            {t.missionFilterPrefix} 0{m}
          </button>
        ))}
      </div>

      {/* Reference Cards */}
      <div className="space-y-4">
        {filtered.map((ref) => (
          <div
            key={ref.id}
            className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span className="font-semibold text-[#E6C767]">{ref.institution}</span>
              <span className="font-mono-tabular">
                {t.yearLabel}: {ref.year} ·{' '}
                {ref.missionTags.map((m) => `${t.missionFilterPrefix} 0${m}`).join(' / ')}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-[#F4F1EA]">{ref.title}</h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              <span className="text-slate-400">{t.topicLabel}: </span>
              {ref.topics[language]}
            </p>

            {ref.verificationNote && (
              <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-950/25 p-3 text-xs text-amber-100">
                <Info className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <span>{ref.verificationNote[language]}</span>
              </div>
            )}

            <div className="pt-1">
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#E6C767] hover:underline"
              >
                <span>{t.visitSource}: {ref.url}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-6 space-y-2">
        <h3 className="text-base font-semibold text-[#E6C767]">{t.academicIntegrityTitle}</h3>
        <p className="text-sm leading-relaxed text-slate-300">{t.academicIntegrityBody}</p>
      </div>
    </div>
  );
};
