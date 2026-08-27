import { useLanguage } from '../utils/i18n';

const VERDICT_CONFIG = {
  strong: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-500',
    text: 'text-emerald-800',
    icon: '✅',
  },
  moderate: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-500',
    text: 'text-amber-800',
    icon: '⚠️',
  },
  weak: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    badge: 'bg-rose-500',
    text: 'text-rose-800',
    icon: '⛔',
  },
};

export default function VerdictCard({ verdict }) {
  const { t } = useLanguage();

  if (!verdict) return null;

  const config = VERDICT_CONFIG[verdict.verdict] || VERDICT_CONFIG.moderate;
  const verdictLabel =
    verdict.verdict === 'strong'
      ? t('verdictStrong')
      : verdict.verdict === 'moderate'
      ? t('verdictModerate')
      : t('verdictWeak');

  return (
    <div className={`rounded-2xl border-2 ${config.border} ${config.bg} p-5 space-y-4`}>
      {/* Verdict badge */}
      <div className="flex items-center gap-3">
        <span className="text-2xl">{config.icon}</span>
        <span className={`px-4 py-1.5 rounded-full text-white font-bold text-sm ${config.badge}`}>
          {verdictLabel}
        </span>
        {verdict.confidence && (
          <span className="text-xs text-slate-500 ml-auto">
            {verdict.confidence}% confidence
          </span>
        )}
      </div>

      {/* Explanation */}
      <p className={`text-base leading-relaxed ${config.text}`}>
        {verdict.explanation}
      </p>

      {/* Action line */}
      {verdict.actionLine && (
        <div className="pt-2 border-t border-slate-200/50">
          <p className="text-sm font-semibold text-slate-700">
            💡 {t('whatThisMeans')}
          </p>
          <p className="text-sm text-slate-600 mt-1">{verdict.actionLine}</p>
        </div>
      )}
    </div>
  );
}
