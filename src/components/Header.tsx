import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Globe, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_NAV, PRIMARY_NAV, SECONDARY_NAV, UI_COPY } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

export const Header: React.FC = () => {
  const {
    lang,
    toggleLang,
    currentPage,
    navigate,
    user,
    loginWithGoogle,
    logout,
    progress,
  } = useApp();

  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isSecondaryActive = SECONDARY_NAV.some((item) => item.id === currentPage);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#D4AF37]/20 bg-[#090B0F]/95">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            navigate('home');
            setMobileOpen(false);
          }}
          className="font-display text-xl font-bold tracking-wider text-[#E5C158] hover:text-[#F5EFE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {UI_COPY.brand}
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {PRIMARY_NAV.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#E5C158]'
                    : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
                }`}
              >
                {item.label[lang]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
              className={`inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSecondaryActive
                  ? 'text-[#E5C158]'
                  : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
              }`}
            >
              <span>{UI_COPY.more[lang]}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div className="absolute top-full mt-3 end-0 w-56 rounded-xl border border-[#D4AF37]/25 bg-[#11151F] py-2 shadow-2xl z-50">
                {SECONDARY_NAV.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        navigate(item.id);
                        setMoreOpen(false);
                      }}
                      className={`w-full text-start px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37]/15 text-[#E5C158] font-semibold'
                          : 'text-[#D9CEB8] hover:bg-white/5 hover:text-[#F5EFE2]'
                      }`}
                    >
                      {item.label[lang]}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language & Account Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <PWAInstallButton />
          </div>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37]/50 hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          {user ? (
            <button
              type="button"
              onClick={logout}
              title={user.displayName || progress.displayName}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="max-w-[110px] truncate">
                {user.displayName?.split(' ')[0] || progress.displayName}
              </span>
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={loginWithGoogle}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{UI_COPY.signIn[lang]}</span>
            </button>
          )}

          <button
            type="button"
            aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-[#E8D8B8] hover:border-[#D4AF37]/50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#D4AF37]/20 bg-[#0D1017] px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {ALL_NAV.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-start text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37]/20 text-[#E5C158] border border-[#D4AF37]/40'
                      : 'bg-white/5 text-[#D9CEB8] hover:bg-white/10'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            <PWAInstallButton />
            {user ? (
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F]"
              >
                <span>{UI_COPY.signOut[lang]}</span>
                <LogOut className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={loginWithGoogle}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F]"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{UI_COPY.signIn[lang]}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
