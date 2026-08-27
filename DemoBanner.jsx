import { useLanguage } from '../utils/i18n';

export default function DemoBanner() {
  const { t } = useLanguage();

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center">
      <p className="text-xs sm:text-sm text-amber-800 font-medium leading-snug">
        {t('demoBanner')}
      </p>
    </div>
  );
}
