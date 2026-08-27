import { useLanguage } from '../utils/i18n';

export default function Header() {
  const { t, toggleLanguage, language } = useLanguage();

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center">
          <span className="text-white text-sm font-bold">✓</span>
        </div>
        <h1 className="text-lg font-bold text-slate-900">{t('appName')}</h1>
      </div>
      <button
        onClick={toggleLanguage}
        className="px-3 py-1.5 text-sm font-semibold rounded-full border-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 active:bg-indigo-100 transition-colors min-h-[36px]"
        aria-label={`Switch to ${language === 'en' ? 'Hindi' : 'English'}`}
      >
        {t('langToggle')}
      </button>
    </header>
  );
}
