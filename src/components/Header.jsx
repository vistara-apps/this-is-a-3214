import React from 'react';
import { Rocket, User, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = ({ currentStep, onNavigate }) => {
  const { state } = useApp();

  const steps = [
    { id: 'dashboard', name: 'Dashboard', icon: '🏠' },
    { id: 'idea-refinement', name: 'Idea Refinement', icon: '💡' },
    { id: 'mvp-generator', name: 'MVP Generator', icon: '🚀' },
    { id: 'pain-point-mapper', name: 'Pain Mapper', icon: '🎯' },
    { id: 'prioritization', name: 'Prioritization', icon: '⚡' },
    { id: 'launch-blueprint', name: 'Launch Plan', icon: '📋' },
    { id: 'validation', name: 'Validation', icon: '✅' },
  ];

  return (
    <header className="bg-surface shadow-card border-b border-muted/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('dashboard')}
          >
            <Rocket className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-text">IgniteLaunch</span>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-1">
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => onNavigate(step.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentStep === step.id
                    ? 'bg-primary text-white'
                    : 'text-muted hover:text-text hover:bg-bg'
                }`}
              >
                <span className="mr-2">{step.icon}</span>
                {step.name}
              </button>
            ))}
          </nav>

          {/* User Profile */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              {state.user.subscriptionTier === 'pro' && (
                <Crown className="h-4 w-4 text-accent" />
              )}
              <span className="capitalize font-medium">{state.user.subscriptionTier}</span>
            </div>
            <div className="flex items-center space-x-2 cursor-pointer">
              <User className="h-6 w-6 text-muted" />
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden pb-4">
          <div className="flex space-x-2 overflow-x-auto">
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => onNavigate(step.id)}
                className={`flex-shrink-0 px-3 py-2 rounded-md text-xs font-medium transition-colors duration-200 ${
                  currentStep === step.id
                    ? 'bg-primary text-white'
                    : 'text-muted hover:text-text hover:bg-bg'
                }`}
              >
                <span className="mr-1">{step.icon}</span>
                {step.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;