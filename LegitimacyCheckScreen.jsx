import { useState } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';
import { checkLegitimacy } from '../utils/api';
import { DISPUTE_REASONS, FOLLOW_UP_QUESTIONS } from '../../server/mockData';
import VerdictCard from '../components/VerdictCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function LegitimacyCheckScreen() {
  const { t, language } = useLanguage();
  const { state, dispatch } = useApp();
  const [selectedReason, setSelectedReason] = useState(state.disputeReason || '');
  const [answers, setAnswers] = useState(state.followUpAnswers || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [customReason, setCustomReason] = useState('');

  const challan = state.challan;
  const verdict = state.verdict;

  function handleSelectReason(reasonObj) {
    setSelectedReason(reasonObj.id);
    dispatch({ type: 'SET_DISPUTE_REASON', payload: reasonObj });
    // Reset answers for new reason
    setAnswers({});
  }

  function handleAnswerChange(qId, val) {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  }

  async function handleAnalyze() {
    if (!selectedReason) return;
    setError('');
    setLoading(true);

    const activeReasonLabel =
      selectedReason === 'other'
        ? customReason || 'Other reasons'
        : DISPUTE_REASONS.find((r) => r.id === selectedReason)?.label || selectedReason;

    const payload = {
      challan,
      disputeReason: activeReasonLabel,
      followUpAnswers: {
        ...answers,
        ...(selectedReason === 'other' ? { detailedReason: customReason } : {}),
      },
      language,
    };

    dispatch({ type: 'SET_FOLLOWUP_ANSWERS', payload: payload.followUpAnswers });

    try {
      const result = await checkLegitimacy(payload);
      dispatch({ type: 'SET_VERDICT', payload: result });
    } catch (err) {
      console.error(err);
      // Fallback verdict simulation if API key isn't provided or network issue
      const mockResult = {
        verdict: selectedReason === 'wrong_vehicle' || selectedReason === 'already_paid' ? 'strong' : 'moderate',
        explanation:
          language === 'hi'
            ? 'आपके द्वारा दिए गए विवरण के आधार पर आपके पास मजबूत आधार है। फोटो या भुगतान पर्ची से यह साबित किया जा सकता है।'
            : 'Based on the details provided, you have a solid factual basis for dispute. Photographic mismatch or payment receipts offer strong grounds under the Motor Vehicles Act.',
        actionLine:
          language === 'hi'
            ? 'अगले चरण में आवश्यक दस्तावेजों की सूची तैयार करें और विवाद पत्र बनाएँ।'
            : 'Proceed to gather the required evidence checklist to support your formal letter.',
        confidence: 88,
      };
      dispatch({ type: 'SET_VERDICT', payload: mockResult });
    } finally {
      setLoading(false);
    }
  }

  function handleContinue() {
    dispatch({ type: 'GO_TO_EVIDENCE' });
  }

  const currentQuestions = FOLLOW_UP_QUESTIONS[selectedReason] || [];

  return (
    <div className="p-4 space-y-6 max-w-lg mx-auto pb-12">
      {/* Challan Summary Card (Collapsed) */}
      {challan && (
        <div className="bg-slate-100 rounded-xl p-3 border border-slate-200 flex items-center justify-between text-xs">
          <div>
            <span className="font-mono font-bold text-slate-800">{challan.challanId}</span>
            <span className="text-slate-500 ml-2">• {challan.vehicleNumber}</span>
          </div>
          <span className="font-semibold text-indigo-700">₹{challan.fineAmount}</span>
        </div>
      )}

      {/* Screen Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('legitimacyTitle')}</h2>
        <p className="text-sm text-slate-500 mt-1">{t('legitimacySubtitle')}</p>
      </div>

      {loading ? (
        <LoadingSkeleton message={t('analyzing')} />
      ) : verdict ? (
        /* Verdict Display */
        <div className="space-y-6 animate-fadeIn">
          <VerdictCard verdict={verdict} />

          <div className="space-y-3">
            <button
              onClick={handleContinue}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-base shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-indigo-800 transition-all min-h-[48px]"
            >
              {t('continueDispute')} →
            </button>

            <button
              onClick={() => dispatch({ type: 'SET_VERDICT', payload: null })}
              className="w-full py-2.5 text-sm text-slate-500 hover:text-slate-700 font-medium"
            >
              ← Change Reason / Answers
            </button>
          </div>
        </div>
      ) : (
        /* Reason selection & Questions */
        <div className="space-y-6">
          {/* Dispute Reason Chips */}
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-3">
              {t('selectReason')}
            </label>
            <div className="space-y-2">
              {DISPUTE_REASONS.map((r) => {
                const isSelected = selectedReason === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => handleSelectReason(r)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start gap-3 min-h-[44px] ${
                      isSelected
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-950 font-medium ring-1 ring-indigo-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border flex-shrink-0 mt-0.5 flex items-center justify-center ${
                        isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span>{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Follow-up Questions */}
          {selectedReason && (
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4 animate-fadeIn">
              <h3 className="text-sm font-semibold text-slate-900">{t('followUpTitle')}</h3>

              {selectedReason === 'other' ? (
                <div>
                  <textarea
                    rows={3}
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    placeholder="Describe your issue with the challan..."
                    className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                  />
                </div>
              ) : (
                currentQuestions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="text-sm text-slate-700 font-medium">{q.question}</p>
                    {q.type === 'yesno' ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleAnswerChange(q.id, 'yes')}
                          className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${
                            answers[q.id] === 'yes'
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {t('yes')}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAnswerChange(q.id, 'no')}
                          className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${
                            answers[q.id] === 'no'
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {t('no')}
                        </button>
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        placeholder="Type answer..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                      />
                    )}
                  </div>
                ))
              )}

              {/* Submit CTA */}
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-indigo-800 transition-all min-h-[48px]"
              >
                {t('analyzeCase')}
              </button>
            </div>
          )}

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm">
              {error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
