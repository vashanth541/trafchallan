import { useLanguage } from '../utils/i18n';

const STEP_LABELS = ['stepLogin', 'stepLookup', 'stepCheck', 'stepEvidence', 'stepLetter', 'stepTrack'];

export default function ProgressBar({ currentStep }) {
  const { t } = useLanguage();

  // Don't show on login (step 1) or escalation (step 7)
  if (currentStep <= 1 || currentStep > 6) return null;

  const displayStep = currentStep - 1; // Steps 2-7 displayed as 1-6
  const totalSteps = 6;

  return (
    <div className="bg-white border-b border-slate-100 px-4 py-3">
      {/* Step label */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-indigo-600">
          {t('step')} {displayStep} {t('of')} {totalSteps}
        </span>
        <span className="text-xs font-medium text-slate-500">
          {t(STEP_LABELS[currentStep - 1] || '')}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(displayStep / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step dots */}
      <div className="flex justify-between mt-2">
        {STEP_LABELS.map((label, index) => {
          const stepNum = index + 1;
          const isActive = displayStep >= stepNum;
          const isCurrent = displayStep === stepNum;
          return (
            <div key={label} className="flex flex-col items-center">
              <div
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'bg-indigo-600 scale-125'
                    : isActive
                    ? 'bg-indigo-400'
                    : 'bg-slate-200'
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
