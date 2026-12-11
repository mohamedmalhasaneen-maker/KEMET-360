import React from 'react';
import { useApp } from '../context/AppContext';
import { PRIMARY_NAV, SECONDARY_NAV, UI_COPY } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

export const Footer: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#07090D] text-[#BCAE93]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <div className="font-display text-2xl font-bold tracking-wider text-[#E5C158]">
            {UI_COPY.brand}
          </div>
          <p className="text-sm leading-relaxed max-w-sm">
            {UI_COPY.footer.tagline[lang]}
          </p>
          <div className="pt-2">
            <PWAInstallButton />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'الأقسام الرئيسية' : 'Core Portals'}
          </h3>
          <ul className="space-y-2 text-sm">
            {PRIMARY_NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  {item.label[lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'الموسوعات والتجارب' : 'Encyclopedias & Quests'}
          </h3>
          <ul className="space-y-2 text-sm">
            {SECONDARY_NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  {item.label[lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E826D]">
          <span>{UI_COPY.footer.copyright[lang]}</span>
          <span>
            {lang === 'ar'
              ? 'محتوى تاريخي موثق · يدعم العمل دون إنترنت للأقسام التعليمية'
              : 'Verified Historical Content · Offline-Ready Educational Core'}
          </span>
        </div>
      </div>
    </footer>
  );
};
