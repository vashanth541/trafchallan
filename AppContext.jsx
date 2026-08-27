import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  currentStep: 1, // 1=Login, 2=Lookup, 3=Check, 4=Evidence, 5=Letter, 6=Track, 7=Escalation
  isLoggedIn: false,
  phone: '',
  challan: null,
  disputeReason: null,
  disputeReasonLabel: '',
  followUpAnswers: {},
  verdict: null,
  checklist: null,
  uploadedDocs: {},
  letter: null,
  trackingId: null,
  disputeStatus: null,
  statusExplanation: null,
  escalationGuide: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isLoggedIn: true, phone: action.payload, currentStep: 2 };

    case 'SET_CHALLAN':
      return { ...state, challan: action.payload };

    case 'START_DISPUTE':
      return { ...state, currentStep: 3 };

    case 'SET_DISPUTE_REASON':
      return { ...state, disputeReason: action.payload.id, disputeReasonLabel: action.payload.label };

    case 'SET_FOLLOWUP_ANSWERS':
      return { ...state, followUpAnswers: action.payload };

    case 'SET_VERDICT':
      return { ...state, verdict: action.payload, currentStep: 3 };

    case 'GO_TO_EVIDENCE':
      return { ...state, currentStep: 4 };

    case 'SET_CHECKLIST':
      return { ...state, checklist: action.payload };

    case 'TOGGLE_UPLOAD':
      return {
        ...state,
        uploadedDocs: {
          ...state.uploadedDocs,
          [action.payload]: !state.uploadedDocs[action.payload],
        },
      };

    case 'GO_TO_LETTER':
      return { ...state, currentStep: 5 };

    case 'SET_LETTER':
      return { ...state, letter: action.payload };

    case 'SUBMIT_DISPUTE':
      return {
        ...state,
        trackingId: action.payload,
        currentStep: 6,
      };

    case 'SET_DISPUTE_STATUS':
      return { ...state, disputeStatus: action.payload };

    case 'SET_STATUS_EXPLANATION':
      return { ...state, statusExplanation: action.payload };

    case 'GO_TO_ESCALATION':
      return { ...state, currentStep: 7 };

    case 'SET_ESCALATION_GUIDE':
      return { ...state, escalationGuide: action.payload };

    case 'GO_TO_STEP':
      return { ...state, currentStep: action.payload };

    case 'RESET':
      return { ...initialState, isLoggedIn: true, phone: state.phone, currentStep: 2 };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
