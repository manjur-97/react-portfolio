import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LandingPage from '@/components/LandingPage';
import TerminalPortfolio from '@/components/TerminalPortfolio';
import VSCodePortfolio from '@/components/VSCodePortfolio';
import DesktopPortfolio from '@/components/DesktopPortfolio';
import GeneralPortfolio from '@/components/GeneralPortfolio';

type ViewType = 'landing' | 'technical-options' | 'general' | 'terminal' | 'vscode' | 'desktop';

const Index = () => {
  const [currentView, setCurrentView] = useState<ViewType>('landing');

  const handleSelectView = (view: ViewType) => {
    setCurrentView(view);
  };

  const handleBack = () => {
    setCurrentView('landing');
  };

  return (
    <AnimatePresence mode="wait">
      {currentView === 'landing' && (
        <LandingPage key="landing" onSelectView={handleSelectView} />
      )}
      {currentView === 'terminal' && (
        <TerminalPortfolio key="terminal" onBack={handleBack} />
      )}
      {currentView === 'vscode' && (
        <VSCodePortfolio key="vscode" onBack={handleBack} />
      )}
      {currentView === 'desktop' && (
        <DesktopPortfolio key="desktop" onBack={handleBack} />
      )}
      {currentView === 'general' && (
        <GeneralPortfolio key="general" onBack={handleBack} />
      )}
    </AnimatePresence>
  );
};

export default Index;
