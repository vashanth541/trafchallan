import { useState } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';
import { lookupChallan } from '../utils/api';
import { MOCK_CHALLANS } from '../../server/mockData';

const DEMO_CHALLANS = ['TS09EF1234', 'MH12AB5678', 'DL4CAF9012'];

export default function ChallanLookupScreen() {
  const { t } = useLanguage();
  const { state, dispatch } = useApp();
  const [challanInput, setChallanInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paidToast, setPaidToast] = useState(false);

  const challan = state.challan;

  async function handleSearch(idToSearch) {
    const id = (idToSearch || challanInput).trim().toUpperCase();
    if (!id) return;
    setError('');
    setLoading(true);

    try {
      // Try backend API first, fallback directly to local mock dataset if API server not yet up
      let data;
      try {
        data = await lookupChallan(id);
      } catch (err) {
        if (MOCK_CHALLANS[id]) {
          data = MOCK_CHALLANS[id];
        } else {
          throw err;
        }
      }
      dispatch({ type: 'SET_CHALLAN', payload: data });
    } catch (err) {
      setError(t('challanNotFound'));
    } finally {
      setLoading(false);
    }
  }

  function handleDemoClick(demoId) {
    setChallanInput(demoId);
    handleSearch(demoId);
  }

  function handlePayMock() {
    setPaidToast(true);
    setTimeout(() => setPaidToast(false), 4000);
  }

  function handleDisputeClick() {
    dispatch({ type: 'START_DISPUTE' });
  }

  return (
    <div className="p-4 space-y-6 max-w-lg mx-auto pb-12">
      {/* Title & subtitle */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('lookupTitle')}</h2>
        <p className="text-sm text-slate-500 mt-1">{t('lookupSubtitle')}</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={challanInput}
            onChange={(e) => setChallanInput(e.target.value.toUpperCase())}
            placeholder={t('challanInputPlaceholder')}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-base font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none uppercase"
          />
          <button
            onClick={() => handleSearch()}
            disabled={loading || !challanInput.trim()}
            className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all min-h-[48px]"
          >
            {loading ? t('loading') : t('lookupButton')}
          </button>
        </div>

        {/* Demo Chips */}
        <div>
          <p className="text-xs text-slate-500 font-medium mb-2">{t('demoChallanHint')}</p>
          <div className="flex flex-wrap gap-2">
            {DEMO_CHALLANS.map((id) => (
              <button
                key={id}
                onClick={() => handleDemoClick(id)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-mono font-medium transition-all ${
                  challan?.challanId === id
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Challan Details Card */}
      {challan && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fadeIn">
          {/* Header Bar */}
          <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Challan ID</span>
              <p className="font-mono font-bold text-lg">{challan.challanId}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-semibold uppercase">{t('fineAmount')}</span>
              <p className="text-xl font-bold text-emerald-400">₹{challan.fineAmount.toLocaleString()}</p>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-500 block">{t('vehicleNumber')}</span>
                <span className="font-semibold text-slate-800">{challan.vehicleNumber}</span>
                <span className="text-xs text-slate-400 block mt-0.5">{challan.vehicleType}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-500 block">{t('dateTime')}</span>
                <span className="font-medium text-slate-800">
                  {new Date(challan.dateTime).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span className="text-xs text-slate-500 block">
                  {new Date(challan.dateTime).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm">
              <span className="text-xs text-slate-500 block">{t('violation')}</span>
              <span className="font-semibold text-slate-900 block mt-0.5">{challan.violation}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm">
              <span className="text-xs text-slate-500 block">{t('location')}</span>
              <span className="font-medium text-slate-800 block mt-0.5">{challan.location}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm">
              <span className="text-xs text-slate-500 block">{t('issuingAuthority')}</span>
              <span className="font-medium text-slate-800 block mt-0.5">{challan.issuingAuthority}</span>
            </div>

            {/* Photo Evidence Preview */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                {t('photoEvidence')}
              </span>
              <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-44 flex items-center justify-center">
                <img
                  src={challan.photoEvidence}
                  alt="Traffic camera evidence"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-mono">
                  CAM_04_ANPR • {challan.vehicleNumber}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-2.5">
              <button
                onClick={handleDisputeClick}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-base shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-indigo-800 active:scale-[0.99] transition-all min-h-[48px]"
              >
                {t('disputeFine')} →
              </button>

              <button
                onClick={handlePayMock}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 active:bg-slate-100 transition-all text-sm min-h-[44px]"
              >
                {t('payFine')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Toast */}
      {paidToast && (
        <div className="fixed bottom-6 left-4 right-4 max-w-sm mx-auto p-4 rounded-2xl bg-emerald-700 text-white text-sm text-center shadow-xl z-50 flex items-center justify-center gap-2 animate-bounce">
          <span>✅</span>
          <span>{t('paymentSuccess').replace('{amount}', challan?.fineAmount || '0')}</span>
        </div>
      )}
    </div>
  );
}
