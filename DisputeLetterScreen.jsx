import { useState, useEffect } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';
import { generateDisputeLetter } from '../utils/api';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function DisputeLetterScreen() {
  const { t, language } = useLanguage();
  const { state, dispatch } = useApp();
  const [loading, setLoading] = useState(!state.letter);
  const [letterText, setLetterText] = useState('');
  const [subject, setSubject] = useState('');
  const [tips, setTips] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [generatedTrackingId, setGeneratedTrackingId] = useState('');
  const [activeLang, setActiveLang] = useState(language);

  const challan = state.challan;

  async function fetchLetter(targetLang) {
    setLoading(true);
    try {
      const activeChecklistItems = state.checklist?.checklist?.filter(
        (item) => state.uploadedDocs[item.id]
      ) || [];

      const payload = {
        challan,
        disputeReason: state.disputeReasonLabel || state.disputeReason,
        followUpAnswers: state.followUpAnswers,
        verdict: state.verdict,
        checklist: activeChecklistItems,
        language: targetLang,
      };

      const result = await generateDisputeLetter(payload);
      dispatch({ type: 'SET_LETTER', payload: result });
      setLetterText(result.letter || '');
      setSubject(result.subject || '');
      setTips(result.tips || []);
    } catch (err) {
      console.error(err);
      const isHi = targetLang === 'hi';
      const fallbackSubject = isHi
        ? `विषय: ई-चालान संख्या ${challan?.challanId} के संबंध में औपचारिक विवाद एवं समीक्षा अनुरोध`
        : `Subject: Formal Dispute & Review Request for e-Challan ${challan?.challanId}`;
      const fallbackLetter = isHi
        ? `प्रति,\nट्रैफिक पुलिस अधीक्षक / सक्षम प्राधिकारी,\n${challan?.issuingAuthority || 'ट्रैफिक पुलिस'}\n\nविषय: ई-चालान सं. ${challan?.challanId} (वाहन: ${challan?.vehicleNumber}) के संबंध में विवाद\n\nमहोदय/महोदया,\n\nमैं [नागरिक का नाम], वाहन संख्या ${challan?.vehicleNumber} का पंजीकृत स्वामी, दिनांक ${new Date(challan?.dateTime || Date.now()).toLocaleDateString()} को जारी किए गए ई-चालान सं. ${challan?.challanId} के संबंध में यह विवाद दर्ज कर रहा हूँ।\n\nविवाद का मुख्य आधार:\n${state.disputeReasonLabel || 'उल्लंघन विवरण सही नहीं है।'} चालान में उल्लिखित समय एवं स्थान पर मेरे वाहन द्वारा कथित नियम का उल्लंघन नहीं किया गया था। संलग्न फोटो व दस्तावेजों से यह स्पष्ट प्रमाणित होता है।\n\nसंलग्न साक्ष्य:\n1. वाहन पंजीकरण प्रमाण पत्र (RC)\n2. वाहन के स्पष्ट फोटोग्राफ\n3. अन्य सहायक दस्तावेज\n\nअतः आपसे सादर अनुरोध है कि मोटर वाहन अधिनियम के तहत इस मामले की पुनर्समीक्षा कर अनुचित चालान को निरस्त करने की कृपा करें।\n\nभवदीय,\n[नागरिक का नाम]\n[मोबाइल नंबर]`
        : `To,\nThe Traffic Police Commissioner / Competent Authority,\n${challan?.issuingAuthority || 'Traffic Police Department'}\n\nSubject: Formal Dispute regarding e-Challan No. ${challan?.challanId} for Vehicle ${challan?.vehicleNumber}\n\nRespected Sir/Madam,\n\nI am writing to formally contest the issuance of e-Challan ${challan?.challanId} dated ${new Date(challan?.dateTime || Date.now()).toLocaleDateString()}, issued for an alleged violation (${challan?.violation}) at ${challan?.location}.\n\nGrounds for Dispute:\n${state.disputeReasonLabel || 'The violation has been incorrectly recorded.'} The photographic capture and records do not accurately reflect my vehicle / the alleged infraction at the specified timestamp.\n\nAttached Supporting Evidence:\n1. Vehicle Registration Certificate (RC Copy)\n2. High-resolution photographic evidence\n3. Relevant verification records\n\nIn light of the above statutory facts under Section 200 of the Motor Vehicles Act, I respectfully request the reviewing officer to examine the attached proof and cancel the wrongfully issued challan.\n\nThank you for your prompt attention to this citizen representation.\n\nYours sincerely,\n[CITIZEN NAME]\n[PHONE NUMBER]`;

      setSubject(fallbackSubject);
      setLetterText(fallbackLetter);
      setTips(
        isHi
          ? ['पत्र जमा करने के बाद ट्रैकिंग आईडी सुरक्षित रखें।', '15 दिनों के अंदर स्थिति अपडेट जाँचें।']
          : ['Keep the generated tracking ID safe for follow-up.', 'Review officer response within 15 working days.']
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLetter(activeLang);
  }, [activeLang]);

  function handleLanguageSwitch(newLang) {
    setActiveLang(newLang);
  }

  function handleSubmitDispute() {
    setSubmitting(true);
    // Generate a realistic tracking ID
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const newTrackingId = `DSP-2026-${randomSuffix}`;
    setGeneratedTrackingId(newTrackingId);

    setTimeout(() => {
      setSubmitting(false);
      setShowSuccessModal(true);
    }, 1200);
  }

  function handleProceedToTrack() {
    dispatch({ type: 'SUBMIT_DISPUTE', payload: generatedTrackingId });
  }

  return (
    <div className="p-4 space-y-6 max-w-lg mx-auto pb-12">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('letterTitle')}</h2>
        <p className="text-sm text-slate-500 mt-1">{t('letterSubtitle')}</p>
      </div>

      {loading ? (
        <LoadingSkeleton message={t('loadingLetter')} />
      ) : (
        <div className="space-y-5 animate-fadeIn">
          {/* Language Toggle for Letter */}
          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleLanguageSwitch('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                activeLang === 'en'
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              English
            </button>
            <button
              onClick={() => handleLanguageSwitch('hi')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                activeLang === 'hi'
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              हिन्दी (Hindi)
            </button>
          </div>

          {/* Subject Line Card */}
          {subject && (
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700">
              <span className="font-semibold text-slate-900 block mb-0.5">Subject:</span>
              {subject}
            </div>
          )}

          {/* Editable Letter Body */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
              <span>{t('editLetter')}</span>
              <span>{letterText.length} characters</span>
            </div>
            <textarea
              rows={14}
              value={letterText}
              onChange={(e) => setLetterText(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 text-sm font-sans leading-relaxed text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none resize-y"
            />
          </div>

          {/* Practical Tips */}
          {tips.length > 0 && (
            <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 text-xs space-y-1 text-amber-900">
              <span className="font-bold block">📌 Tips:</span>
              {tips.map((tip, idx) => (
                <p key={idx}>• {tip}</p>
              ))}
            </div>
          )}

          {/* Submit Dispute Button */}
          <button
            onClick={handleSubmitDispute}
            disabled={submitting || !letterText.trim()}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-base shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-50 transition-all min-h-[48px]"
          >
            {submitting ? t('submitting') : t('submitDispute')}
          </button>
        </div>
      )}

      {/* Submission Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-5 animate-scaleUp text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto shadow-inner">
              ✓
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">{t('disputeSubmitted')}</h3>
              <p className="text-xs text-slate-500 mt-1">{t('estimatedResponse')}</p>
            </div>

            {/* Tracking ID Badge */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                {t('trackingId')}
              </span>
              <span className="text-lg font-mono font-bold text-indigo-700 block mt-1">
                {generatedTrackingId}
              </span>
            </div>

            <button
              onClick={handleProceedToTrack}
              className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all min-h-[48px]"
            >
              {t('trackDispute')} →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
