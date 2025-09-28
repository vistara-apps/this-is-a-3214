import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Rocket, DollarSign, Clock, Zap, ArrowRight, RefreshCw } from 'lucide-react';

const MVPGenerator = ({ onNavigate }) => {
  const { state, dispatch } = useApp();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMVPs, setGeneratedMVPs] = useState([]);

  const revenueModels = [
    { type: 'subscription', examples: ['$5/mo', '$10/mo', '$20/mo', '$50/mo'] },
    { type: 'one-time', examples: ['$10', '$25', '$50', '$100'] },
    { type: 'pay-per-use', examples: ['$1/use', '$2/use', '$5/use', '$0.50/use'] },
    { type: 'freemium', examples: ['Free + $10/mo Pro', 'Free + $20/mo Premium'] },
  ];

  const mvpTemplates = [
    {
      type: 'No-Code Tool',
      description: 'Simple automation or workflow tool using Zapier, Notion, or Airtable',
      timeframe: '1-2 days',
      effort: 'Low',
      examples: ['Notion template', 'Airtable base', 'Zapier workflow'],
    },
    {
      type: 'Landing Page + Manual Service',
      description: 'Validate demand with a landing page, deliver service manually initially',
      timeframe: '1 day',
      effort: 'Low',
      examples: ['Service booking page', 'Consultation signup', 'Waitlist collection'],
    },
    {
      type: 'Simple Web App',
      description: 'Basic web application solving one core problem',
      timeframe: '2-3 days',
      effort: 'Medium',
      examples: ['Calculator tool', 'Simple dashboard', 'Form builder'],
    },
    {
      type: 'Content + Community',
      description: 'Educational content with community access',
      timeframe: '1-2 days',
      effort: 'Low',
      examples: ['Email course', 'Discord community', 'Weekly newsletter'],
    },
    {
      type: 'Mobile-First PWA',
      description: 'Progressive web app optimized for mobile usage',
      timeframe: '2-3 days',
      effort: 'Medium',
      examples: ['Habit tracker', 'Quick calculator', 'Simple game'],
    },
    {
      type: 'Integration Plugin',
      description: 'Simple plugin or extension for existing platforms',
      timeframe: '2-3 days',
      effort: 'Medium',
      examples: ['Chrome extension', 'Slack bot', 'Shopify app'],
    },
  ];

  const generateMVPs = () => {
    if (!state.currentIdea) {
      alert('Please complete idea refinement first!');
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const selectedTemplates = mvpTemplates
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      const mvps = selectedTemplates.map((template, index) => {
        const revenueModel = revenueModels[Math.floor(Math.random() * revenueModels.length)];
        const price = revenueModel.examples[Math.floor(Math.random() * revenueModel.examples.length)];
        
        return {
          mvpId: `mvp-${Date.now()}-${index}`,
          ideaId: state.currentIdea.ideaId,
          description: `${template.type}: ${generateMVPDescription(template, state.currentIdea)}`,
          revenueModel: `${revenueModel.type} - ${price}`,
          launchEstimate: template.timeframe,
          revenueProjection: generateRevenueProjection(price),
          effort: template.effort,
          template: template,
          features: generateFeatures(template, state.currentIdea),
        };
      });

      setGeneratedMVPs(mvps);
      dispatch({ type: 'ADD_MVP', payload: mvps[0] }); // Add first MVP to state
      setIsGenerating(false);
    }, 2000);
  };

  const generateMVPDescription = (template, idea) => {
    const descriptions = {
      'No-Code Tool': `Automated ${idea.problemStatement.toLowerCase()} solution for ${idea.targetAudience}`,
      'Landing Page + Manual Service': `On-demand ${idea.problemStatement.toLowerCase()} service for ${idea.targetAudience}`,
      'Simple Web App': `Web-based tool to solve ${idea.problemStatement.toLowerCase()} for ${idea.targetAudience}`,
      'Content + Community': `Educational content helping ${idea.targetAudience} with ${idea.problemStatement.toLowerCase()}`,
      'Mobile-First PWA': `Mobile app addressing ${idea.problemStatement.toLowerCase()} for ${idea.targetAudience}`,
      'Integration Plugin': `Plugin that helps ${idea.targetAudience} solve ${idea.problemStatement.toLowerCase()}`,
    };
    return descriptions[template.type] || `Solution for ${idea.targetAudience}`;
  };

  const generateFeatures = (template, idea) => {
    const featureTemplates = {
      'No-Code Tool': ['Automated workflow', 'Data collection', 'Notifications', 'Simple dashboard'],
      'Landing Page + Manual Service': ['Service booking', 'Payment processing', 'Client communication', 'Basic scheduling'],
      'Simple Web App': ['Core functionality', 'User accounts', 'Data storage', 'Basic analytics'],
      'Content + Community': ['Educational content', 'Community access', 'Progress tracking', 'Expert Q&A'],
      'Mobile-First PWA': ['Mobile-optimized UI', 'Offline capability', 'Push notifications', 'Quick actions'],
      'Integration Plugin': ['Platform integration', 'Simple UI', 'Data sync', 'Quick setup'],
    };
    return featureTemplates[template.type] || ['Core feature', 'Basic UI', 'User management'];
  };

  const generateRevenueProjection = (price) => {
    const numericPrice = parseFloat(price.replace(/[^0-9.]/g, ''));
    const isMonthly = price.includes('/mo');
    
    if (isMonthly) {
      return `$${(numericPrice * 50).toLocaleString()}/mo with 50 users`;
    } else {
      return `$${(numericPrice * 100).toLocaleString()}/mo with 100 sales`;
    }
  };

  useEffect(() => {
    if (state.currentIdea && generatedMVPs.length === 0) {
      generateMVPs();
    }
  }, [state.currentIdea]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Instant MVP Generator</h1>
        <p className="text-muted">Generate 3 lean, actionable MVP ideas with revenue models</p>
      </div>

      {/* Current Idea Context */}
      {state.currentIdea && (
        <div className="card bg-accent/5 border border-accent/20">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Rocket className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Current Idea</h3>
              <p className="text-sm text-muted mt-1">"{state.currentIdea.oneLiner}"</p>
              <p className="text-xs text-muted mt-2">
                Target: {state.currentIdea.targetAudience}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Generate Button */}
      {!state.currentIdea && (
        <div className="card text-center">
          <h3 className="text-lg font-semibold text-text mb-2">No Idea Found</h3>
          <p className="text-muted mb-4">Please complete the idea refinement process first.</p>
          <button
            onClick={() => onNavigate('idea-refinement')}
            className="btn-primary"
          >
            Start Idea Refinement
          </button>
        </div>
      )}

      {/* Loading State */}
      {isGenerating && (
        <div className="card text-center">
          <RefreshCw className="h-8 w-8 text-primary mx-auto mb-4 animate-spin" />
          <h3 className="text-lg font-semibold text-text mb-2">Generating MVP Ideas...</h3>
          <p className="text-muted">Analyzing your idea and creating actionable MVPs</p>
        </div>
      )}

      {/* Generated MVPs */}
      {generatedMVPs.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text">Your MVP Options</h2>
            <button
              onClick={generateMVPs}
              disabled={isGenerating}
              className="btn-outline text-sm"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {generatedMVPs.map((mvp, index) => (
              <div key={mvp.mvpId} className="card-interactive">
                <div className="space-y-4">
                  {/* MVP Header */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-accent bg-accent/10 px-2 py-1 rounded">
                        MVP {index + 1}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        mvp.effort === 'Low' ? 'bg-green-100 text-green-700' :
                        mvp.effort === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {mvp.effort} Effort
                      </span>
                    </div>
                    <h3 className="font-semibold text-text text-lg">
                      {mvp.template.type}
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      {mvp.description}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted" />
                      <span className="text-sm text-text">{mvp.launchEstimate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-muted" />
                      <span className="text-sm text-text">{mvp.revenueModel}</span>
                    </div>
                  </div>

                  {/* Revenue Projection */}
                  <div className="bg-primary/5 p-3 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">Revenue Potential</span>
                    </div>
                    <p className="text-sm text-text">{mvp.revenueProjection}</p>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-medium text-text mb-2">Core Features</h4>
                    <ul className="space-y-1">
                      {mvp.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-xs text-muted flex items-center">
                          <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action */}
                  <button
                    onClick={() => {
                      dispatch({ type: 'ADD_MVP', payload: mvp });
                      onNavigate('pain-point-mapper');
                    }}
                    className="w-full btn-primary text-sm"
                  >
                    Choose This MVP
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Next Steps */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Next Steps</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium">1</div>
                <span className="text-text">Choose your preferred MVP approach</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-muted text-white rounded-full flex items-center justify-center text-xs font-medium">2</div>
                <span className="text-muted">Map detailed pain points for focused development</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-muted text-white rounded-full flex items-center justify-center text-xs font-medium">3</div>
                <span className="text-muted">Prioritize features using 80/20 principle</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={() => onNavigate('pain-point-mapper')}
                className="btn-primary flex-1"
              >
                Map Pain Points
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
              <button
                onClick={() => onNavigate('prioritization')}
                className="btn-secondary flex-1"
              >
                Skip to Prioritization
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MVPGenerator;