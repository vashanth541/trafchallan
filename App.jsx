import { useApp } from './context/AppContext';
import DemoBanner from './components/DemoBanner';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';

import LoginScreen from './screens/LoginScreen';
import ChallanLookupScreen from './screens/ChallanLookupScreen';
import LegitimacyCheckScreen from './screens/LegitimacyCheckScreen';
import EvidenceChecklistScreen from './screens/EvidenceChecklistScreen';
import DisputeLetterScreen from './screens/DisputeLetterScreen';
import StatusTrackerScreen from './screens/StatusTrackerScreen';
import EscalationScreen from './screens/EscalationScreen';

export default function App() {
  const { state } = useApp();
  const currentStep = state.currentStep;

  function renderScreen() {
    switch (currentStep) {
      case 1:
        return <LoginScreen />;
      case 2:
        return <ChallanLookupScreen />;
      case 3:
        return <LegitimacyCheckScreen />;
      case 4:
        return <EvidenceChecklistScreen />;
      case 5:
        return <DisputeLetterScreen />;
      case 6:
        return <StatusTrackerScreen />;
      case 7:
        return <EscalationScreen />;
      default:
        return <LoginScreen />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/60">
      {/* Demo Banner */}
      <DemoBanner />

      {/* Main container — constrained to mobile width max 480px */}
      <div className="w-full max-w-md mx-auto min-h-screen bg-slate-50 flex flex-col shadow-xl shadow-slate-200/50 border-x border-slate-200/60">
        {/* Sticky Header */}
        <Header />

        {/* Dynamic Progress Bar */}
        <ProgressBar currentStep={currentStep} />

        {/* Current Active Screen */}
        <main className="flex-1 overflow-y-auto">
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}
