import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import IdeaRefinement from './components/IdeaRefinement';
import MVPGenerator from './components/MVPGenerator';
import PainPointMapper from './components/PainPointMapper';
import PrioritizationEngine from './components/PrioritizationEngine';
import LaunchBlueprint from './components/LaunchBlueprint';
import ValidationTest from './components/ValidationTest';

const App = () => {
  const [currentStep, setCurrentStep] = useState('dashboard');

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentStep} />;
      case 'idea-refinement':
        return <IdeaRefinement onNavigate={setCurrentStep} />;
      case 'mvp-generator':
        return <MVPGenerator onNavigate={setCurrentStep} />;
      case 'pain-point-mapper':
        return <PainPointMapper onNavigate={setCurrentStep} />;
      case 'prioritization':
        return <PrioritizationEngine onNavigate={setCurrentStep} />;
      case 'launch-blueprint':
        return <LaunchBlueprint onNavigate={setCurrentStep} />;
      case 'validation':
        return <ValidationTest onNavigate={setCurrentStep} />;
      default:
        return <Dashboard onNavigate={setCurrentStep} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header currentStep={currentStep} onNavigate={setCurrentStep} />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {renderCurrentStep()}
        </main>
      </div>
    </AppProvider>
  );
};

export default App;