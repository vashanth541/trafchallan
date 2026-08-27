import { createContext, useContext, useState, useCallback } from 'react';

const strings = {
  en: {
    // App-level
    appName: 'ChallanCheck',
    appTagline: 'AI-Powered Challan Dispute Assistant',
    demoBanner: '🔬 This is a prototype. No real government system is contacted. All data shown is simulated.',
    langToggle: 'हिं',
    langLabel: 'EN',

    // Progress steps
    step: 'Step',
    of: 'of',
    stepLogin: 'Login',
    stepLookup: 'Lookup',
    stepCheck: 'Check',
    stepEvidence: 'Evidence',
    stepLetter: 'Letter',
    stepTrack: 'Track',

    // Login Screen
    loginTitle: 'Welcome to ChallanCheck',
    loginSubtitle: 'Check and dispute your traffic challans easily',
    loginDemoLabel: 'Demo Login — No real OTP will be sent',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: 'Enter 10-digit mobile number',
    sendOtp: 'Send OTP',
    otpLabel: 'Enter OTP',
    otpPlaceholder: '4-digit OTP',
    otpSent: 'Demo OTP: 1234 (this is a mock, no real SMS is sent)',
    verifyOtp: 'Verify & Login',
    invalidOtp: 'Invalid OTP. Demo OTP is 1234.',
    invalidPhone: 'Please enter a valid 10-digit mobile number',

    // Challan Lookup Screen
    lookupTitle: 'Find Your Challan',
    lookupSubtitle: 'Enter your challan number to see the details',
    challanInputPlaceholder: 'e.g. TS09EF1234',
    lookupButton: 'Look Up',
    demoChallanHint: "Don't have a challan number? Try one of these demo challans:",
    challanNotFound: 'Challan not found. Please check the number and try again.',
    vehicleNumber: 'Vehicle Number',
    violation: 'Violation',
    location: 'Location',
    dateTime: 'Date & Time',
    fineAmount: 'Fine Amount',
    issuingAuthority: 'Issuing Authority',
    photoEvidence: 'Photo Evidence',
    payFine: "This looks correct, I'll pay",
    disputeFine: 'I think this is wrong — help me dispute it',
    paymentSuccess: 'Mock payment successful! ₹{amount} paid.',

    // Legitimacy Check Screen
    legitimacyTitle: 'Check Your Case',
    legitimacySubtitle: 'Tell us why you think this challan is wrong',
    selectReason: 'Select your dispute reason:',
    followUpTitle: 'A few quick questions:',
    yes: 'Yes',
    no: 'No',
    analyzeCase: 'Analyze My Case',
    analyzing: 'Analyzing your case...',
    verdictStrong: 'Strong Case',
    verdictModerate: 'Moderate Case',
    verdictWeak: 'Weak Case',
    whatThisMeans: 'What this means for you',
    continueDispute: 'Continue to build my dispute',

    // Evidence Checklist Screen
    evidenceTitle: 'Prepare Your Evidence',
    evidenceSubtitle: 'Here\'s what you need to support your dispute',
    loadingEvidence: 'Preparing your personalized evidence checklist...',
    required: 'Required',
    recommended: 'Recommended',
    optional: 'Optional',
    upload: 'Upload',
    uploaded: 'Uploaded ✓',
    documentsReady: '{count} of {total} documents ready',
    generateLetter: 'Generate my dispute letter',
    uploadAtLeastOne: 'Please mark at least 1 document as uploaded to continue',

    // Dispute Letter Screen
    letterTitle: 'Your Dispute Letter',
    letterSubtitle: 'Review and edit before submitting',
    loadingLetter: 'Drafting your dispute letter...',
    generateInHindi: 'Generate in Hindi',
    generateInEnglish: 'Generate in English',
    submitDispute: 'Submit my dispute',
    submitting: 'Submitting...',
    disputeSubmitted: 'Your dispute has been submitted!',
    trackingId: 'Tracking ID',
    estimatedResponse: 'Estimated response time: 15 days',
    trackDispute: 'Track my dispute',
    editLetter: 'Edit letter',

    // Status Tracker Screen
    trackerTitle: 'Track Your Dispute',
    trackerSubtitle: 'See where your case stands',
    trackingIdInput: 'Enter Tracking ID',
    trackingIdPlaceholder: 'e.g. DSP-2026-84213',
    trackButton: 'Track',
    loadingStatus: 'Checking your dispute status...',
    demoTrackingHint: 'Try these demo tracking IDs:',
    currentStatus: 'Current Status',
    nextStep: 'Next Step',
    timeline: 'Estimated Timeline',
    seeEscalation: 'No response? See what to do next',
    statusNotFound: 'Tracking ID not found. Please check and try again.',

    // Escalation Screen
    escalationTitle: 'Next Steps',
    escalationSubtitle: "Your case hasn't received a response. Here's what you can do.",
    loadingEscalation: 'Preparing your escalation guide...',
    escalateNow: 'Escalate Now',
    escalationSuccess: 'Your escalation request has been submitted! You will receive updates at your registered mobile number.',
    difficulty: 'Difficulty',
    estimatedTime: 'Time needed',
    easy: 'Easy',
    medium: 'Medium',
    advanced: 'Advanced',
    backToTracker: 'Back to Tracker',

    // General
    loading: 'Loading...',
    error: 'Something went wrong. Please try again.',
    retry: 'Try Again',
    back: 'Back',
    close: 'Close',
  },

  hi: {
    // App-level
    appName: 'चालान चेक',
    appTagline: 'AI-संचालित चालान विवाद सहायक',
    demoBanner: '🔬 यह एक प्रोटोटाइप है। किसी भी सरकारी सिस्टम से संपर्क नहीं किया गया है। सभी डेटा नकली है।',
    langToggle: 'EN',
    langLabel: 'हिं',

    // Progress steps
    step: 'चरण',
    of: 'का',
    stepLogin: 'लॉगिन',
    stepLookup: 'खोजें',
    stepCheck: 'जाँच',
    stepEvidence: 'सबूत',
    stepLetter: 'पत्र',
    stepTrack: 'ट्रैक',

    // Login Screen
    loginTitle: 'चालान चेक में आपका स्वागत है',
    loginSubtitle: 'अपने ट्रैफिक चालान आसानी से जाँचें और विवाद करें',
    loginDemoLabel: 'डेमो लॉगिन — कोई असली OTP नहीं भेजा जाएगा',
    phoneLabel: 'मोबाइल नंबर',
    phonePlaceholder: '10 अंकों का मोबाइल नंबर डालें',
    sendOtp: 'OTP भेजें',
    otpLabel: 'OTP डालें',
    otpPlaceholder: '4 अंकों का OTP',
    otpSent: 'डेमो OTP: 1234 (यह नकली है, कोई असली SMS नहीं भेजा गया)',
    verifyOtp: 'सत्यापित करें और लॉगिन करें',
    invalidOtp: 'गलत OTP। डेमो OTP 1234 है।',
    invalidPhone: 'कृपया सही 10 अंकों का मोबाइल नंबर डालें',

    // Challan Lookup Screen
    lookupTitle: 'अपना चालान खोजें',
    lookupSubtitle: 'विवरण देखने के लिए अपना चालान नंबर डालें',
    challanInputPlaceholder: 'जैसे TS09EF1234',
    lookupButton: 'खोजें',
    demoChallanHint: 'चालान नंबर नहीं है? इन डेमो चालानों को आज़माएँ:',
    challanNotFound: 'चालान नहीं मिला। कृपया नंबर जाँचें और फिर कोशिश करें।',
    vehicleNumber: 'वाहन नंबर',
    violation: 'उल्लंघन',
    location: 'स्थान',
    dateTime: 'तारीख और समय',
    fineAmount: 'जुर्माना राशि',
    issuingAuthority: 'जारी करने वाला प्राधिकरण',
    photoEvidence: 'फोटो सबूत',
    payFine: 'यह सही लगता है, मैं भुगतान करूँगा',
    disputeFine: 'मुझे लगता है यह गलत है — विवाद करने में मदद करें',
    paymentSuccess: 'नकली भुगतान सफल! ₹{amount} का भुगतान किया गया।',

    // Legitimacy Check Screen
    legitimacyTitle: 'अपना केस जाँचें',
    legitimacySubtitle: 'बताएँ कि आपको क्यों लगता है यह चालान गलत है',
    selectReason: 'अपने विवाद का कारण चुनें:',
    followUpTitle: 'कुछ जल्दी सवाल:',
    yes: 'हाँ',
    no: 'नहीं',
    analyzeCase: 'मेरा केस जाँचें',
    analyzing: 'आपका केस जाँचा जा रहा है...',
    verdictStrong: 'मजबूत केस',
    verdictModerate: 'मध्यम केस',
    verdictWeak: 'कमजोर केस',
    whatThisMeans: 'आपके लिए इसका क्या मतलब है',
    continueDispute: 'विवाद बनाना जारी रखें',

    // Evidence Checklist Screen
    evidenceTitle: 'अपने सबूत तैयार करें',
    evidenceSubtitle: 'आपके विवाद के लिए ये दस्तावेज़ चाहिए',
    loadingEvidence: 'आपकी व्यक्तिगत सबूत सूची तैयार हो रही है...',
    required: 'ज़रूरी',
    recommended: 'सुझाव',
    optional: 'वैकल्पिक',
    upload: 'अपलोड करें',
    uploaded: 'अपलोड हो गया ✓',
    documentsReady: '{total} में से {count} दस्तावेज़ तैयार',
    generateLetter: 'मेरा विवाद पत्र बनाएँ',
    uploadAtLeastOne: 'जारी रखने के लिए कम से कम 1 दस्तावेज़ अपलोड करें',

    // Dispute Letter Screen
    letterTitle: 'आपका विवाद पत्र',
    letterSubtitle: 'जमा करने से पहले जाँचें और बदलाव करें',
    loadingLetter: 'आपका विवाद पत्र लिखा जा रहा है...',
    generateInHindi: 'हिंदी में बनाएँ',
    generateInEnglish: 'अंग्रेज़ी में बनाएँ',
    submitDispute: 'मेरा विवाद जमा करें',
    submitting: 'जमा हो रहा है...',
    disputeSubmitted: 'आपका विवाद जमा हो गया!',
    trackingId: 'ट्रैकिंग आईडी',
    estimatedResponse: 'अनुमानित जवाब का समय: 15 दिन',
    trackDispute: 'मेरा विवाद ट्रैक करें',
    editLetter: 'पत्र बदलें',

    // Status Tracker Screen
    trackerTitle: 'अपना विवाद ट्रैक करें',
    trackerSubtitle: 'देखें आपका केस कहाँ है',
    trackingIdInput: 'ट्रैकिंग आईडी डालें',
    trackingIdPlaceholder: 'जैसे DSP-2026-84213',
    trackButton: 'ट्रैक करें',
    loadingStatus: 'आपके विवाद की स्थिति जाँची जा रही है...',
    demoTrackingHint: 'इन डेमो ट्रैकिंग आईडी को आज़माएँ:',
    currentStatus: 'वर्तमान स्थिति',
    nextStep: 'अगला कदम',
    timeline: 'अनुमानित समय',
    seeEscalation: 'कोई जवाब नहीं? आगे क्या करें देखें',
    statusNotFound: 'ट्रैकिंग आईडी नहीं मिली। कृपया जाँचें और फिर कोशिश करें।',

    // Escalation Screen
    escalationTitle: 'अगले कदम',
    escalationSubtitle: 'आपके केस का जवाब नहीं आया। यह आप कर सकते हैं।',
    loadingEscalation: 'आपकी एस्केलेशन गाइड तैयार हो रही है...',
    escalateNow: 'अभी एस्केलेट करें',
    escalationSuccess: 'आपका एस्केलेशन अनुरोध जमा हो गया! आपके मोबाइल नंबर पर अपडेट मिलेंगे।',
    difficulty: 'कठिनाई',
    estimatedTime: 'समय लगेगा',
    easy: 'आसान',
    medium: 'मध्यम',
    advanced: 'कठिन',
    backToTracker: 'ट्रैकर पर वापस जाएँ',

    // General
    loading: 'लोड हो रहा है...',
    error: 'कुछ गलत हो गया। कृपया फिर कोशिश करें।',
    retry: 'फिर कोशिश करें',
    back: 'वापस',
    close: 'बंद करें',
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const t = useCallback((key) => {
    return strings[language]?.[key] || strings.en[key] || key;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
