import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, BookOpen, Building2, Compass, Sun, Moon, Orbit } from 'lucide-react';
import { Language, PageView } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';

interface IntroFalakViewProps {
  language: Language;
  onNavigate: (view: PageView) => void;
}

export const IntroFalakView: React.FC<IntroFalakViewProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language].introPage;
  const [imgError, setImgError] = useState(false);
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;
  const appIcons = [Compass, Sun, Moon, Orbit];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header & Visual Split */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C767]">
            <BookOpen className="h-4 w-4" />
            <span>{TRANSLATIONS[language].nav.intro}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            {t.pageTitle}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">{t.pageLead}</p>

          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <div className="rounded-xl border border-slate-800 bg-[#0D172A] p-5 space-y-2">
              <h2 className="text-base font-semibold text-[#E6C767]">{t.definitionTitle}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{t.definitionBody}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D172A] p-5 space-y-2">
              <h2 className="text-base font-semibold text-[#E6C767]">{t.worshipTitle}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{t.worshipBody}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0B1426]">
            {!imgError ? (
              <img
                src="/src/assets/images/intro_astrolabe_brass_1797254336309.jpg"
                alt="Traditional Brass Islamic Astrolabe and Celestial Sphere"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center text-sm text-[#E6C767]">
                {t.definitionTitle}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Four Everyday Applications */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
          {t.applicationsHeading}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.applications.map((app, i) => {
            const Icon = appIcons[i];
            return (
              <div
                key={app.title}
                className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-3"
              >
                <Icon className="h-6 w-6 text-[#D4AF37]" />
                <h3 className="text-base font-semibold text-[#F4F1EA]">{app.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{app.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Malaysian Falak Institutions */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Building2 className="h-5 w-5 text-[#D4AF37]" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
            {t.institutionsHeading}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {t.institutions.map((inst) => (
            <div
              key={inst.name}
              className="rounded-xl border border-slate-800 bg-[#0B1426] p-6 space-y-2"
            >
              <h3 className="text-base font-semibold text-[#E6C767]">{inst.name}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{inst.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-8">
        <button
          type="button"
          onClick={() => onNavigate('references')}
          className="text-sm font-medium text-[#E6C767] hover:underline"
        >
          {TRANSLATIONS[language].nav.references} →
        </button>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#070D19] hover:bg-[#E6C767]"
        >
          <span>{t.proceedToMissions}</span>
          <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
