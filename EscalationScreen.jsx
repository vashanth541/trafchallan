import { useState, useEffect } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';
import { getEscalationGuide } from '../utils/api';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function EscalationScreen() {
  const { t, language } = useLanguage();
  const { state, dispatch } = useApp();
  const [loading, setLoading] = useState(!state.escalationGuide);
  const [guide, setGuide] = useState(state.escalationGuide || null);
  const [escalated, setEscalated] = useState(false);

  useEffect(() => {
    async function fetchGuide() {
      if (state.escalationGuide) {
        setGuide(state.escalationGuide);
        return;
      }

      setLoading(true);
      try {
        const payload = {
          challan: state.challan,
          disputeStatus: state.disputeStatus,
          language,
        };
        const result = await getEscalationGuide(payload);
        dispatch({ type: 'SET_ESCALATION_GUIDE', payload: result });
        setGuide(result);
      } catch (err) {
        console.error(err);
        const fallback = {
          title:
            language === 'hi'
              ? 'आपका केस अब वर्चुअल कोर्ट या ग्रीवेंस सेल में एस्केलेट किया जा सकता है:'
              : 'Your dispute has exceeded 15 days. Here are your statutory escalation options:',
          steps: [
            {
              stepNumber: 1,
              title: language === 'hi' ? 'ट्रैफिक हेल्पलाइन पर संपर्क करें' : 'Call Traffic Helpline / Grievance Portal',
              description:
                language === 'hi'
                  ? 'अपने ट्रैकिंग आईडी का उल्लेख करते हुए राज्य ट्रैफिक कंट्रोल रूम हेल्पलाइन (1095 या 1033) पर कॉल करें।'
                  : 'Quote your tracking ID to the state traffic grievance desk or CPGRAMS central portal.',
              difficulty: 'easy',
              estimatedTime: '5 mins',
            },
            {
              stepNumber: 2,
              title: language === 'hi' ? 'RTI (सूचना का अधिकार) आवेदन दर्ज करें' : 'File an Online RTI Query',
              description:
                language === 'hi'
                  ? 'RTI ऑनलाइन पोर्टल पर 10 रुपये का शुल्क देकर अपने विवाद के निपटारे की स्थिति और अधिकारी का नाम पूछें।'
                  : 'Submit a simple RTI under Section 6(1) of RTI Act 2005 requesting adjudication logs and assigned officer details.',
              difficulty: 'medium',
              estimatedTime: '15 mins',
            },
            {
              stepNumber: 3,
              title: language === 'hi' ? 'वर्चुअल कोर्ट सुनवाई का अनुरोध करें' : 'Request Virtual Court Hearing',
              description:
                language === 'hi'
                  ? 'ई-कोर्ट वर्चुअल कोर्ट पोर्टल पर चालान संख्या डालकर मामले को ऑनलाइन मजिस्ट्रेट सुनवाई के लिए स्थानांतरित करें।'
                  : 'Elect for digital summary trial before the Special Judicial Magistrate via e-Courts Virtual Court portal.',
              difficulty: 'advanced',
              estimatedTime: '20 mins',
            },
          ],
          reassurance:
            language === 'hi'
              ? 'मोटर वाहन अधिनियम के तहत आपको बिना सुनवाई के गलत जुर्माना भरने के लिए मजबूर नहीं किया जा सकता।'
              : 'Under the Motor Vehicles Act, citizens have the legal right to a fair summary hearing before any fine becomes final.',
        };
        dispatch({ type: 'SET_ESCALATION_GUIDE', payload: fallback });
        setGuide(fallback);
      } finally {
        setLoading(false);
      }
    }

    fetchGuide();
  }, [language]);

  function handleEscalateNow() {
    setEscalated(true);
  }

  function handleBackToTracker() {
    dispatch({ type: 'GO_TO_STEP', payload: 6 });
  }

  return (
    <div className="p-4 space-y-6 max-w-lg mx-auto pb-12">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('escalationTitle')}</h2>
        <p className="text-sm text-slate-500 mt-1">{t('escalationSubtitle')}</p>
      </div>

      {loading ? (
        <LoadingSkeleton message={t('loadingEscalation')} />
      ) : (
        guide && (
          <div className="space-y-5 animate-fadeIn">
            {/* Guide Header */}
            <div className="bg-amber-500/10 border border-amber-300 p-4 rounded-2xl">
              <h3 className="font-bold text-slate-900 text-sm leading-snug">{guide.title}</h3>
            </div>

            {/* Escalation Steps List */}
            <div className="space-y-3">
              {guide.steps?.map((step) => {
                const diffBadge =
                  step.difficulty === 'easy'
                    ? 'bg-emerald-100 text-emerald-800'
                    : step.difficulty === 'medium'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-indigo-100 text-indigo-800';

                return (
                  <div
                    key={step.stepNumber}
                    className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
                          {step.stepNumber}
                        </span>
                        <h4 className="font-bold text-sm text-slate-900">{step.title}</h4>
                      </div>
                      <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${diffBadge}`}>
                        {step.difficulty || 'Normal'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pl-8">
                      {step.description}
                    </p>

                    {step.estimatedTime && (
                      <div className="pl-8 text-[11px] text-slate-400 font-medium">
                        ⏱️ {t('estimatedTime')}: {step.estimatedTime}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Reassurance Note */}
            {guide.reassurance && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900 block mb-1">🛡️ Citizen Rights Protection:</span>
                {guide.reassurance}
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3 pt-2">
              {!escalated ? (
                <button
                  onClick={handleEscalateNow}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 text-white font-semibold text-base shadow-md shadow-rose-200 hover:from-rose-700 hover:to-rose-800 transition-all min-h-[48px]"
                >
                  ⚡ {t('escalateNow')} (Mock)
                </button>
              ) : (
                <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-900 text-xs leading-relaxed text-center font-medium animate-fadeIn">
                  🎉 {t('escalationSuccess')}
                </div>
              )}

              <button
                onClick={handleBackToTracker}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all text-sm min-h-[44px]"
              >
                ← {t('backToTracker')}
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
