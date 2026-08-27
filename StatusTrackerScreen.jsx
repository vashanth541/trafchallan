import { useState, useEffect } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';
import { lookupDisputeStatus, explainStatus } from '../utils/api';
import { MOCK_DISPUTE_STATUSES } from '../../server/mockData';
import Timeline from '../components/Timeline';
import LoadingSkeleton from '../components/LoadingSkeleton';

const DEMO_TRACKING_IDS = ['DSP-2026-84213', 'DSP-2026-55102', 'DSP-2026-33089', 'DSP-2026-10045'];

export default function StatusTrackerScreen() {
  const { t, language } = useLanguage();
  const { state, dispatch } = useApp();
  const [trackingInput, setTrackingInput] = useState(state.trackingId || 'DSP-2026-84213');
  const [loading, setLoading] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [error, setError] = useState('');
  const [statusData, setStatusData] = useState(state.disputeStatus || null);
  const [explanation, setExplanation] = useState(state.statusExplanation || null);

  async function handleTrack(idToSearch) {
    const id = (idToSearch || trackingInput).trim().toUpperCase();
    if (!id) return;
    setError('');
    setLoading(true);

    try {
      let data;
      try {
        data = await lookupDisputeStatus(id);
      } catch (err) {
        if (MOCK_DISPUTE_STATUSES[id]) {
          data = MOCK_DISPUTE_STATUSES[id];
        } else {
          throw err;
        }
      }

      setStatusData(data);
      dispatch({ type: 'SET_DISPUTE_STATUS', payload: data });

      // Call OpenAI to explain the raw bureaucratic status
      setExplaining(true);
      try {
        const aiExplain = await explainStatus({
          rawStatus: data.rawBureaucraticStatus,
          daysSinceFiled: data.daysSinceFiled,
          expectedResponseDays: data.expectedResponseDays,
          language,
        });
        setExplanation(aiExplain);
        dispatch({ type: 'SET_STATUS_EXPLANATION', payload: aiExplain });
      } catch (aiErr) {
        console.error('AI Explanation error:', aiErr);
        // Fallback explanation
        const fallback = {
          plainStatus:
            data.isDelayed
              ? language === 'hi'
                ? 'आपके विवाद पर 15 दिन से अधिक समय से कोई प्रगति नहीं हुई है।'
                : 'No official update has been recorded on your dispute for over 15 days.'
              : language === 'hi'
              ? 'आपका विवाद ट्रैफिक प्राधिकारी द्वारा समीक्षाधीन है।'
              : 'Your dispute application has been queued and is undergoing officer verification.',
          whatItMeans:
            data.isDelayed
              ? language === 'hi'
                ? 'संबंधित RTO/ट्रैफिक विंग ने निर्धारित समयसीमा में जवाब नहीं दिया है। आप अब इसे वर्चुअल कोर्ट या ग्रीवेंस सेल में एस्केलेट कर सकते हैं।'
                : 'The traffic authority has exceeded the standard citizen charter timeline. You have statutory recourse to escalate this matter.'
              : language === 'hi'
                ? 'दस्तावेज सत्यापन अधिकारी द्वारा पुष्टि की जा रही है।'
                : 'The assigned reviewing officer is cross-referencing your uploaded evidence with ANPR photographic logs.',
          nextStep:
            data.isDelayed
              ? language === 'hi'
                ? 'एस्केलेशन गाइड देखें और अगला कदम उठाएँ।'
                : 'Review the escalation options and trigger virtual court / grievance transfer.'
              : language === 'hi'
              ? 'समीक्षा पूरी होने पर SMS द्वारा सूचना प्राप्त होगी।'
              : 'SMS confirmation of final adjudication decision.',
          estimatedTimeline: data.isDelayed ? 'Overdue by 3 days' : '3-5 working days',
          actionRequired: data.isDelayed,
        };
        setExplanation(fallback);
        dispatch({ type: 'SET_STATUS_EXPLANATION', payload: fallback });
      } finally {
        setExplaining(false);
      }
    } catch (err) {
      setError(t('statusNotFound'));
      setStatusData(null);
      setExplanation(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (state.trackingId) {
      handleTrack(state.trackingId);
    }
  }, [state.trackingId]);

  function handleDemoClick(id) {
    setTrackingInput(id);
    handleTrack(id);
  }

  function handleGoToEscalation() {
    dispatch({ type: 'GO_TO_ESCALATION' });
  }

  return (
    <div className="p-4 space-y-6 max-w-lg mx-auto pb-12">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('trackerTitle')}</h2>
        <p className="text-sm text-slate-500 mt-1">{t('trackerSubtitle')}</p>
      </div>

      {/* Tracking Input Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={trackingInput}
            onChange={(e) => setTrackingInput(e.target.value.toUpperCase())}
            placeholder={t('trackingIdPlaceholder')}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none uppercase"
          />
          <button
            onClick={() => handleTrack()}
            disabled={loading || !trackingInput.trim()}
            className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 transition-all min-h-[48px]"
          >
            {loading ? t('loading') : t('trackButton')}
          </button>
        </div>

        {/* Demo Tracking Chips */}
        <div>
          <p className="text-xs text-slate-500 font-medium mb-2">{t('demoTrackingHint')}</p>
          <div className="flex flex-wrap gap-2">
            {DEMO_TRACKING_IDS.map((id) => (
              <button
                key={id}
                onClick={() => handleDemoClick(id)}
                className={`text-xs px-2.5 py-1.5 rounded-lg border font-mono transition-all ${
                  statusData?.trackingId === id
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {id} {id === 'DSP-2026-10045' && '⚠️ (Delayed)'}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm">
            {error}
          </div>
        )}
      </div>

      {/* Status Details */}
      {statusData && (
        <div className="space-y-5 animate-fadeIn">
          {/* Timeline Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs text-slate-400 font-semibold uppercase">Tracking ID</span>
                <p className="font-mono font-bold text-slate-800">{statusData.trackingId}</p>
              </div>
              <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-medium">
                Filed {statusData.daysSinceFiled} days ago
              </span>
            </div>

            <Timeline stages={statusData.stages} />
          </div>

          {/* AI Plain-Language Explanation Card */}
          {explaining ? (
            <LoadingSkeleton message={t('loadingStatus')} />
          ) : (
            explanation && (
              <div
                className={`p-5 rounded-2xl border space-y-4 shadow-sm ${
                  statusData.isDelayed
                    ? 'bg-rose-50/70 border-rose-200 text-rose-950'
                    : 'bg-indigo-50/70 border-indigo-200 text-indigo-950'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{statusData.isDelayed ? '⚠️' : '💡'}</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{t('currentStatus')}</h4>
                    <p className="text-sm leading-relaxed mt-1">{explanation.plainStatus}</p>
                  </div>
                </div>

                {explanation.whatItMeans && (
                  <div className="pt-3 border-t border-slate-200/60 text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900 block mb-1">Behind the scenes:</span>
                    {explanation.whatItMeans}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="bg-white/80 p-2.5 rounded-xl border border-slate-200/50">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] block">
                      {t('nextStep')}
                    </span>
                    <span className="font-medium text-slate-800 block mt-0.5">
                      {explanation.nextStep}
                    </span>
                  </div>
                  <div className="bg-white/80 p-2.5 rounded-xl border border-slate-200/50">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] block">
                      {t('timeline')}
                    </span>
                    <span className="font-medium text-slate-800 block mt-0.5">
                      {explanation.estimatedTimeline}
                    </span>
                  </div>
                </div>

                {/* Raw bureaucratic code toggle/peek for transparency */}
                <div className="text-[11px] font-mono text-slate-400 bg-white/40 p-2 rounded-lg border border-slate-200/40">
                  <span className="font-sans font-semibold text-slate-500 block">Raw System Code:</span>
                  {statusData.rawBureaucraticStatus}
                </div>
              </div>
            )
          )}

          {/* Delayed Response CTA for Screen 7 */}
          {statusData.isDelayed && (
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 space-y-3">
              <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                <span>⏱️</span>
                <span>Response overdue beyond 15-day citizen charter limit</span>
              </div>
              <button
                onClick={handleGoToEscalation}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold text-sm shadow-md shadow-amber-200 hover:from-amber-700 hover:to-amber-800 transition-all min-h-[48px]"
              >
                {t('seeEscalation')} →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
