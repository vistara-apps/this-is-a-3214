import React from 'react';
import { useApp } from '../context/AppContext';
import { Lightbulb, Rocket, Target, Zap, FileText, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';

const Dashboard = ({ onNavigate }) => {
  const { state } = useApp();

  const features = [
    {
      id: 'idea-refinement',
      title: 'AI-Powered Idea Refinement',
      description: 'Articulate your core problem and target audience with AI guidance',
      icon: Lightbulb,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      completed: state.ideas.length > 0,
    },
    {
      id: 'mvp-generator',
      title: 'Instant MVP Generator',
      description: 'Generate 3 lean MVP ideas with revenue models in minutes',
      icon: Rocket,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      completed: state.mvps.length > 0,
    },
    {
      id: 'pain-point-mapper',
      title: 'MECE Pain Point Mapper',
      description: 'Break down your problem into comprehensive categories',
      icon: Target,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      completed: state.painPoints.length > 0,
    },
    {
      id: 'prioritization',
      title: '80/20 Prioritization Engine',
      description: 'Focus on high-impact, quick-win opportunities',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      completed: false,
    },
    {
      id: 'launch-blueprint',
      title: 'Minimal Launch Blueprint',
      description: 'Get your MVP to market with a clear action plan',
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      completed: state.launchPlans.length > 0,
    },
    {
      id: 'validation',
      title: 'Risk Identification & Validation',
      description: 'Test your riskiest assumptions with 24-hour experiments',
      icon: CheckCircle,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      completed: state.validationTests.length > 0,
    },
  ];

  const stats = [
    { label: 'Ideas Generated', value: state.ideas.length, icon: Lightbulb },
    { label: 'MVPs Created', value: state.mvps.length, icon: Rocket },
    { label: 'Pain Points Mapped', value: state.painPoints.length, icon: Target },
    { label: 'Validation Tests', value: state.validationTests.length, icon: CheckCircle },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-text leading-tight">
          Your AI Co-pilot for
          <span className="text-accent block sm:inline sm:ml-3">Product Development</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">
          Structured, AI-driven process to define, build, and validate MVPs for quick revenue generation
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="card text-center">
            <div className="flex justify-center mb-2">
              <stat.icon className="h-8 w-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">{stat.value}</div>
            <div className="text-sm text-muted">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Current Idea */}
      {state.currentIdea && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text">Current Project</h2>
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="font-medium text-text">{state.currentIdea.oneLiner || 'Untitled Project'}</h3>
            <p className="text-muted">{state.currentIdea.problemStatement}</p>
            <p className="text-sm text-muted">
              Target: <span className="font-medium">{state.currentIdea.targetAudience}</span>
            </p>
          </div>
        </div>
      )}

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              className="card-interactive group"
              onClick={() => onNavigate(feature.id)}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                  <Icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-text group-hover:text-primary transition-colors duration-200">
                      {feature.title}
                    </h3>
                    {feature.completed && (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-primary mt-3 text-sm font-medium">
                    Get Started
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Getting Started */}
      {state.ideas.length === 0 && (
        <div className="card text-center">
          <h2 className="text-xl font-semibold text-text mb-4">Ready to Launch Your Next Big Idea?</h2>
          <p className="text-muted mb-6">
            Start with our AI-powered idea refinement to define your core problem and target audience.
          </p>
          <button
            onClick={() => onNavigate('idea-refinement')}
            className="btn-primary"
          >
            Start Your Journey
            <ArrowRight className="h-4 w-4 ml-2" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;