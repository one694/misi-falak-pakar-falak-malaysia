import React, { useEffect, useRef, useState } from 'react';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';
import { Language, PageView } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  language: Language;
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  onChangeLanguage: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  currentView,
  onNavigate,
  onChangeLanguage,
}) => {
  const t = TRANSLATIONS[language];
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navItems: { id: PageView; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'intro', label: t.nav.intro },
    { id: 'dashboard', label: t.nav.missions },
    { id: 'achievements', label: t.nav.achievements },
    { id: 'references', label: t.nav.references },
    { id: 'about', label: t.nav.about },
    { id: 'feedback', label: t.nav.feedback },
  ];

  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const langCodeLabel: Record<Language, string> = {
    bm: 'BM',
    en: 'EN',
    ar: 'العربية',
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#070D19]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#E6C767] hover:text-[#F8E7A1] transition-colors whitespace-nowrap shrink-0 text-start"
        >
          {t.appTitle}
        </button>

        {/* Zone 2: Clean Text Navigation Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive =
              currentView === item.id || (currentView === 'mission' && item.id === 'dashboard');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#E6C767]'
                    : 'text-slate-300 hover:text-[#F4F1EA]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#D4AF37]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector with Globe Icon + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-expanded={langMenuOpen}
              aria-label={t.languageLabel}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#0F1A30] px-3 py-2 text-xs sm:text-sm font-medium text-[#F4F1EA] hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="h-4 w-4 text-[#E6C767]" />
              <span>{langCodeLabel[language]}</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                className="absolute end-0 mt-2 w-44 rounded-lg border border-[#D4AF37]/30 bg-[#0D172A] py-1 shadow-xl z-50"
              >
                {(['bm', 'en', 'ar'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onChangeLanguage(lang);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                      language === lang
                        ? 'bg-[#D4AF37]/15 font-semibold text-[#E6C767]'
                        : 'text-slate-200 hover:bg-slate-800/70'
                    }`}
                  >
                    <span>{t.languageNames[lang]}</span>
                    {language === lang && <span className="text-xs text-[#E6C767]">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-700 bg-[#0F1A30] p-2 text-slate-200 hover:border-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-slate-800 bg-[#0A1324] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive =
              currentView === item.id || (currentView === 'mission' && item.id === 'dashboard');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-start rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#D4AF37]/15 text-[#E6C767]'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
