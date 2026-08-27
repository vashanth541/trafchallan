const STATUS_STYLES = {
  completed: {
    dot: 'bg-emerald-500',
    line: 'bg-emerald-300',
    text: 'text-slate-700',
    icon: '✅',
  },
  current: {
    dot: 'bg-indigo-500 ring-4 ring-indigo-100',
    line: 'bg-slate-200',
    text: 'text-indigo-700 font-semibold',
    icon: '🔄',
  },
  delayed: {
    dot: 'bg-rose-500 ring-4 ring-rose-100',
    line: 'bg-slate-200',
    text: 'text-rose-700 font-semibold',
    icon: '⚠️',
  },
  pending: {
    dot: 'bg-slate-200',
    line: 'bg-slate-200',
    text: 'text-slate-400',
    icon: '○',
  },
};

export default function Timeline({ stages }) {
  if (!stages || stages.length === 0) return null;

  return (
    <div className="space-y-0">
      {stages.map((stage, index) => {
        const style = STATUS_STYLES[stage.status] || STATUS_STYLES.pending;
        const isLast = index === stages.length - 1;

        return (
          <div key={stage.id} className="flex gap-4">
            {/* Line + dot */}
            <div className="flex flex-col items-center">
              <div className={`w-4 h-4 rounded-full flex-shrink-0 ${style.dot} transition-all duration-300`} />
              {!isLast && (
                <div className={`w-0.5 flex-1 min-h-[40px] ${style.line} transition-all duration-300`} />
              )}
            </div>

            {/* Content */}
            <div className="pb-6 flex-1 -mt-0.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">{style.icon}</span>
                <span className={`text-sm ${style.text}`}>{stage.label}</span>
              </div>
              {stage.date && (
                <p className="text-xs text-slate-400 mt-0.5 ml-6">{stage.date}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
