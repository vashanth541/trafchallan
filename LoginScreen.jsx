import { useState } from 'react';
import { useLanguage } from '../utils/i18n';
import { useApp } from '../context/AppContext';

export default function LoginScreen() {
  const { t } = useLanguage();
  const { dispatch } = useApp();
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  function handleSendOtp() {
    setError('');
    if (!/^\d{10}$/.test(phone)) {
      setError(t('invalidPhone'));
      return;
    }
    setOtpSent(true);
    setToast(t('otpSent'));
    setTimeout(() => setToast(''), 5000);
  }

  function handleVerifyOtp() {
    setError('');
    if (otp === '1234') {
      dispatch({ type: 'LOGIN', payload: phone });
    } else {
      setError(t('invalidOtp'));
    }
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-8">
      {/* Logo */}
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center mb-6 shadow-lg shadow-indigo-200">
        <span className="text-white text-2xl font-bold">✓</span>
      </div>

      <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">
        {t('loginTitle')}
      </h2>
      <p className="text-sm text-slate-500 text-center mb-2 max-w-xs">
        {t('loginSubtitle')}
      </p>

      {/* Demo label */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium mb-8">
        <span>🔬</span>
        {t('loginDemoLabel')}
      </div>

      <div className="w-full max-w-sm space-y-4">
        {/* Phone input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t('phoneLabel')}
          </label>
          <div className="flex gap-2">
            <span className="inline-flex items-center px-3 rounded-xl bg-slate-100 text-slate-500 text-sm font-medium border border-slate-200">
              +91
            </span>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder={t('phonePlaceholder')}
              className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-base focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
              disabled={otpSent}
              inputMode="numeric"
            />
          </div>
        </div>

        {!otpSent ? (
          <button
            onClick={handleSendOtp}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-base hover:from-indigo-700 hover:to-indigo-800 active:scale-[0.98] transition-all shadow-md shadow-indigo-200 min-h-[48px]"
          >
            {t('sendOtp')}
          </button>
        ) : (
          <>
            {/* OTP input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {t('otpLabel')}
              </label>
              <input
                type="text"
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder={t('otpPlaceholder')}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 text-base text-center tracking-[0.5em] font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                maxLength={4}
                inputMode="numeric"
                autoFocus
              />
            </div>

            <button
              onClick={handleVerifyOtp}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold text-base hover:from-indigo-700 hover:to-indigo-800 active:scale-[0.98] transition-all shadow-md shadow-indigo-200 min-h-[48px]"
            >
              {t('verifyOtp')}
            </button>
          </>
        )}

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200">
            <span className="text-rose-500">⚠️</span>
            <p className="text-sm text-rose-700">{error}</p>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-4 right-4 max-w-sm mx-auto p-4 rounded-2xl bg-slate-900 text-white text-sm text-center shadow-xl animate-slideUp z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
