import { useState, useEffect } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';
import { generateEvidenceChecklist } from '../utils/api';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function EvidenceChecklistScreen() {
  const { t, language } = useLanguage();
  const { state, dispatch } = useApp();
  const [loading, setLoading] = useState(!state.checklist);
  const [error, setError] = useState('');
  const [checklistData, setChecklistData] = useState(state.checklist?.checklist || []);

  const challan = state.challan;
  const uploadedDocs = state.uploadedDocs;

  useEffect(() => {
    async function loadChecklist() {
      if (state.checklist) {
        setChecklistData(state.checklist.checklist || []);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const payload = {
          challan,
          disputeReason: state.disputeReasonLabel || state.disputeReason,
          followUpAnswers: state.followUpAnswers,
          verdict: state.verdict,
          language,
        };
        const result = await generateEvidenceChecklist(payload);
        dispatch({ type: 'SET_CHECKLIST', payload: result });
        setChecklistData(result.checklist || []);
      } catch (err) {
        console.error(err);
        // Fallback realistic checklist
        const fallback = {
          checklist: [
            {
              id: 'rc_copy',
              documentName: 'Vehicle Registration Certificate (RC)',
              reason: 'Validates legal vehicle ownership, make, and model specifications.',
              priority: 'required',
              tip: 'Download digitally from mParivahan or DigiLocker app.',
            },
            {
              id: 'photo_proof',
              documentName: 'Clear Photos of Your Vehicle (Front, Rear, Side)',
              reason: 'Demonstrates visual discrepancies with camera capture.',
              priority: 'required',
              tip: 'Take well-lit photos showing number plate and distinctive markings.',
            },
            {
              id: 'alibi_or_payment',
              documentName: 'Supporting Proof / Receipts',
              reason: 'Proves transaction or alternate physical location at timestamp.',
              priority: 'recommended',
              tip: 'Bank statements, Fastag log, or Google Maps timeline screenshot.',
            },
            {
              id: 'id_proof',
              documentName: 'Aadhaar / Driving License Copy',
              reason: 'Official identity verification for citizen grievance record.',
              priority: 'optional',
              tip: 'Self-attested copy or DigiLocker PDF.',
            },
          ],
          summary: 'Prepare your RC and photos to substantiate the dispute claim.',
        };
        dispatch({ type: 'SET_CHECKLIST', payload: fallback });
        setChecklistData(fallback.checklist);
      } finally {
        setLoading(false);
      }
    }

    loadChecklist();
  }, [language]);

  function handleToggleUpload(docId) {
    dispatch({ type: 'TOGGLE_UPLOAD', payload: docId });
  }

  const uploadedCount = Object.values(uploadedDocs).filter(Boolean).length;
  const totalCount = checklistData.length;
  const hasAtLeastOne = uploadedCount > 0;

  function handleContinue() {
    if (!hasAtLeastOne) return;
    dispatch({ type: 'GO_TO_LETTER' });
  }

  return (
    <div className="p-4 space-y-6 max-w-lg mx-auto pb-12">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('evidenceTitle')}</h2>
        <p className="text-sm text-slate-500 mt-1">{t('evidenceSubtitle')}</p>
      </div>

      {loading ? (
        <LoadingSkeleton message={t('loadingEvidence')} />
      ) : (
        <div className="space-y-5 animate-fadeIn">
          {/* Progress Tracker Card */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-800 mb-2">
              <span>
                {t('documentsReady')
                  .replace('{count}', uploadedCount)
                  .replace('{total}', totalCount)}
              </span>
              <span className="text-indigo-600 font-mono">
                {Math.round((uploadedCount / Math.max(totalCount, 1)) * 100)}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${(uploadedCount / Math.max(totalCount, 1)) * 100}%` }}
              />
            </div>
          </div>

          {/* Checklist Items */}
          <div className="space-y-3">
            {checklistData.map((item) => {
              const isUploaded = !!uploadedDocs[item.id];
              const priorityBadge =
                item.priority === 'required'
                  ? 'bg-rose-100 text-rose-800 border-rose-200'
                  : item.priority === 'recommended'
                  ? 'bg-amber-100 text-amber-800 border-amber-200'
                  : 'bg-slate-100 text-slate-700 border-slate-200';

              const priorityLabel =
                item.priority === 'required'
                  ? t('required')
                  : item.priority === 'recommended'
                  ? t('recommended')
                  : t('optional');

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isUploaded
                      ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-300'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-semibold text-slate-900 text-sm">
                          {item.documentName}
                        </span>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${priorityBadge}`}>
                          {priorityLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.reason}</p>
                      {item.tip && (
                        <p className="text-[11px] text-indigo-700 bg-indigo-50/60 rounded-lg p-1.5 mt-2">
                          💡 {item.tip}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => handleToggleUpload(item.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all min-h-[36px] ${
                        isUploaded
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:bg-slate-300'
                      }`}
                    >
                      {isUploaded ? (
                        <>
                          <span>✓</span>
                          <span>{t('uploaded')}</span>
                        </>
                      ) : (
                        <>
                          <span>📎</span>
                          <span>{t('upload')} (Mock)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action CTA */}
          <div className="space-y-2 pt-2">
            {!hasAtLeastOne && (
              <p className="text-xs text-center text-amber-700 font-medium">
                {t('uploadAtLeastOne')}
              </p>
            )}
            <button
              onClick={handleContinue}
              disabled={!hasAtLeastOne}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-base shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all min-h-[48px]"
            >
              {t('generateLetter')} →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
