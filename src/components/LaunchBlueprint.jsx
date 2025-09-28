import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Rocket, Users, DollarSign, TrendingUp, CheckCircle, ArrowRight, Globe, MessageSquare } from 'lucide-react';

const LaunchBlueprint = ({ onNavigate }) => {
  const { state, dispatch } = useApp();
  const [launchPlan, setLaunchPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateLaunchPlan = () => {
    if (!state.currentIdea) {
      alert('Please complete idea refinement first!');
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const plan = {
        launchPlanId: `lp-${Date.now()}`,
        ideaId: state.currentIdea.ideaId,
        acquisitionChannels: generateAcquisitionChannels(state.currentIdea),
        paymentMethod: generatePaymentMethods(),
        pmfSignals: generatePMFSignals(),
        timeline: generateTimeline(),
        marketingStrategy: generateMarketingStrategy(state.currentIdea),
        validationMetrics: generateValidationMetrics(),
        createdAt: new Date().toISOString(),
      };

      setLaunchPlan(plan);
      dispatch({ type: 'ADD_LAUNCH_PLAN', payload: plan });
      setIsGenerating(false);
    }, 2000);
  };

  const generateAcquisitionChannels = (idea) => {
    const channels = [
      {
        name: 'Direct Outreach',
        description: `Reach out directly to ${idea.targetAudience} via LinkedIn, email, or industry forums`,
        effort: 'High',
        cost: 'Free',
        timeToResults: '1-3 days',
        expectedConversion: '5-15%',
        tactics: [
          'LinkedIn prospecting with personalized messages',
          'Cold email to targeted lists',
          'Participate in relevant online communities',
          'Comment on industry leaders\' content',
        ],
      },
      {
        name: 'Content Marketing',
        description: 'Create valuable content that attracts your target audience organically',
        effort: 'Medium',
        cost: 'Free',
        timeToResults: '1-2 weeks',
        expectedConversion: '2-8%',
        tactics: [
          'Write blog posts solving specific problems',
          'Create social media content',
          'Guest post on relevant platforms',
          'Share case studies and tutorials',
        ],
      },
      {
        name: 'Paid Advertising',
        description: 'Use targeted ads to reach your audience quickly and at scale',
        effort: 'Low',
        cost: '$100-500',
        timeToResults: '1-2 days',
        expectedConversion: '1-5%',
        tactics: [
          'Google Ads targeting problem keywords',
          'Facebook/LinkedIn ads to specific demographics',
          'Retargeting website visitors',
          'Influencer partnerships',
        ],
      },
    ];

    return channels.slice(0, 2); // Return top 2 most relevant
  };

  const generatePaymentMethods = () => {
    return [
      {
        method: 'Stripe',
        description: 'Simple online payments with credit/debit cards',
        setupTime: '30 minutes',
        fees: '2.9% + 30¢ per transaction',
        pros: ['Easy setup', 'Trusted by customers', 'Good documentation'],
        cons: ['Transaction fees', 'Requires business verification'],
      },
      {
        method: 'PayPal',
        description: 'Popular payment platform with global reach',
        setupTime: '15 minutes',
        fees: '2.9% + fixed fee',
        pros: ['Widely accepted', 'Buyer protection', 'Quick setup'],
        cons: ['Can freeze accounts', 'Less professional appearance'],
      },
      {
        method: 'Manual Payment',
        description: 'Direct bank transfer or invoicing for high-value services',
        setupTime: '5 minutes',
        fees: 'Free',
        pros: ['No fees', 'Personal touch', 'Good for B2B'],
        cons: ['Manual process', 'Slower conversion', 'Trust issues'],
      },
    ];
  };

  const generatePMFSignals = () => {
    return [
      {
        metric: 'Customer Retention',
        target: '>40% monthly retention',
        description: 'Users come back and continue using the product',
        howToMeasure: 'Track weekly/monthly active users and churn rate',
      },
      {
        metric: 'Organic Referrals',
        target: '>20% of new users from referrals',
        description: 'Customers recommend your product to others',
        howToMeasure: 'Ask "How did you hear about us?" in signup forms',
      },
      {
        metric: 'User Engagement',
        target: '>60% weekly active users',
        description: 'Users regularly engage with core features',
        howToMeasure: 'Track feature usage and session frequency',
      },
      {
        metric: 'Revenue Growth',
        target: '>20% month-over-month growth',
        description: 'Consistent revenue growth from existing and new customers',
        howToMeasure: 'Track MRR, customer LTV, and expansion revenue',
      },
      {
        metric: 'Customer Satisfaction',
        target: 'NPS >50 or 4.5+ rating',
        description: 'High customer satisfaction and positive feedback',
        howToMeasure: 'Regular surveys, app store ratings, testimonials',
      },
    ];
  };

  const generateTimeline = () => {
    return [
      {
        phase: 'Pre-Launch (Days 1-3)',
        tasks: [
          'Finalize MVP features based on prioritized pain points',
          'Set up payment processing and basic analytics',
          'Create landing page with clear value proposition',
          'Prepare initial marketing materials',
        ],
      },
      {
        phase: 'Soft Launch (Days 4-7)',
        tasks: [
          'Launch to small group of early adopters',
          'Collect detailed feedback and fix critical issues',
          'Start direct outreach to target audience',
          'Set up customer support channels',
        ],
      },
      {
        phase: 'Public Launch (Days 8-14)',
        tasks: [
          'Announce launch on social media and relevant communities',
          'Start content marketing and paid advertising',
          'Monitor key metrics and user behavior',
          'Iterate based on user feedback',
        ],
      },
      {
        phase: 'Growth (Weeks 3-4)',
        tasks: [
          'Optimize based on PMF signals',
          'Scale successful acquisition channels',
          'Add features based on user requests',
          'Plan next iteration or new features',
        ],
      },
    ];
  };

  const generateMarketingStrategy = (idea) => {
    return {
      positioning: `The fastest way for ${idea.targetAudience} to solve ${idea.problemStatement.toLowerCase()}`,
      keyMessages: [
        `Stop wasting time on ${idea.problemStatement.toLowerCase()}`,
        `Join other ${idea.targetAudience} who solved this in minutes`,
        'Simple, effective, immediate results',
      ],
      contentTopics: [
        `"How to solve ${idea.problemStatement.toLowerCase()} in 5 minutes"`,
        `"Why ${idea.targetAudience} are switching to our solution"`,
        `"Common mistakes when dealing with ${idea.problemStatement.toLowerCase()}"`,
      ],
      socialProof: [
        'Collect testimonials from early users',
        'Share usage statistics and success stories',
        'Display customer logos or reviews prominently',
      ],
    };
  };

  const generateValidationMetrics = () => {
    return [
      { metric: 'Signups', target: '100+ in first week', priority: 'High' },
      { metric: 'Conversions', target: '10+ paying customers', priority: 'High' },
      { metric: 'Revenue', target: '$500+ in first month', priority: 'High' },
      { metric: 'User Feedback', target: '4+ star average rating', priority: 'Medium' },
      { metric: 'Feature Usage', target: '70%+ use core feature', priority: 'Medium' },
      { metric: 'Support Tickets', target: '<5% of users need help', priority: 'Low' },
    ];
  };

  useEffect(() => {
    if (state.currentIdea && !launchPlan && state.launchPlans.length === 0) {
      generateLaunchPlan();
    } else if (state.launchPlans.length > 0 && !launchPlan) {
      setLaunchPlan(state.launchPlans[0]);
    }
  }, [state.currentIdea, state.launchPlans]);

  const getEffortColor = (effort) => {
    const colors = {
      High: 'text-red-600 bg-red-50',
      Medium: 'text-yellow-600 bg-yellow-50',
      Low: 'text-green-600 bg-green-50',
    };
    return colors[effort] || colors.Medium;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: 'text-red-600 bg-red-50',
      Medium: 'text-yellow-600 bg-yellow-50',
      Low: 'text-green-600 bg-green-50',
    };
    return colors[priority] || colors.Medium;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Minimal Launch Blueprint</h1>
        <p className="text-muted">Your complete guide to getting your MVP to market fast</p>
      </div>

      {/* Current Idea Context */}
      {state.currentIdea && (
        <div className="card bg-accent/5 border border-accent/20">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Rocket className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Launch Planning For</h3>
              <p className="text-sm text-muted mt-1">"{state.currentIdea.oneLiner}"</p>
              <p className="text-xs text-muted mt-2">
                Target: {state.currentIdea.targetAudience}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* No Idea */}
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
          <Rocket className="h-8 w-8 text-primary mx-auto mb-4 animate-bounce" />
          <h3 className="text-lg font-semibold text-text mb-2">Creating Launch Blueprint...</h3>
          <p className="text-muted">Generating your personalized go-to-market strategy</p>
        </div>
      )}

      {/* Launch Plan */}
      {launchPlan && (
        <>
          {/* Quick Overview */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">🚀 Launch Strategy Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="font-semibold text-text">Customer Acquisition</div>
                <div className="text-sm text-muted">
                  {launchPlan.acquisitionChannels.length} proven channels
                </div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="font-semibold text-text">Payment Collection</div>
                <div className="text-sm text-muted">
                  {launchPlan.paymentMethod.length} setup options
                </div>
              </div>
              <div className="text-center p-4 bg-accent/10 rounded-lg">
                <TrendingUp className="h-8 w-8 text-accent mx-auto mb-2" />
                <div className="font-semibold text-text">Success Metrics</div>
                <div className="text-sm text-muted">
                  {launchPlan.pmfSignals.length} PMF indicators
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">📅 14-Day Launch Timeline</h2>
            <div className="space-y-6">
              {launchPlan.timeline.map((phase, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-text mb-2">{phase.phase}</h3>
                      <ul className="space-y-1">
                        {phase.tasks.map((task, taskIndex) => (
                          <li key={taskIndex} className="text-sm text-muted flex items-start">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {index < launchPlan.timeline.length - 1 && (
                    <div className="ml-4 w-0.5 h-6 bg-gray-200 mt-2" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Acquisition Channels */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">👥 Customer Acquisition Channels</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {launchPlan.acquisitionChannels.map((channel, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-text">{channel.name}</h3>
                    <div className="flex space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getEffortColor(channel.effort)}`}>
                        {channel.effort} Effort
                      </span>
                      <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">
                        {channel.cost}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted mb-3">{channel.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div>
                      <span className="font-medium text-text">Time to Results:</span>
                      <span className="text-muted ml-1">{channel.timeToResults}</span>
                    </div>
                    <div>
                      <span className="font-medium text-text">Conversion:</span>
                      <span className="text-muted ml-1">{channel.expectedConversion}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-text mb-2">Specific Tactics:</h4>
                    <ul className="space-y-1">
                      {channel.tactics.map((tactic, tacticIndex) => (
                        <li key={tacticIndex} className="text-xs text-muted flex items-start">
                          <div className="w-1 h-1 bg-primary rounded-full mr-2 mt-2 flex-shrink-0" />
                          {tactic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">💳 Payment Collection Setup</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {launchPlan.paymentMethod.map((method, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-text mb-2">{method.method}</h3>
                  <p className="text-sm text-muted mb-3">{method.description}</p>
                  
                  <div className="space-y-2 mb-3 text-xs">
                    <div>
                      <span className="font-medium text-text">Setup Time:</span>
                      <span className="text-muted ml-1">{method.setupTime}</span>
                    </div>
                    <div>
                      <span className="font-medium text-text">Fees:</span>
                      <span className="text-muted ml-1">{method.fees}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2">
                    <div>
                      <h4 className="text-xs font-medium text-green-600 mb-1">Pros:</h4>
                      <ul className="text-xs text-muted">
                        {method.pros.slice(0, 2).map((pro, proIndex) => (
                          <li key={proIndex}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-red-600 mb-1">Cons:</h4>
                      <ul className="text-xs text-muted">
                        {method.cons.slice(0, 2).map((con, conIndex) => (
                          <li key={conIndex}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Strategy */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">📢 Marketing Strategy</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-text mb-3">Positioning & Messaging</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-text mb-1">Core Positioning:</h4>
                    <p className="text-sm text-muted italic">"{launchPlan.marketingStrategy.positioning}"</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text mb-2">Key Messages:</h4>
                    <ul className="space-y-1">
                      {launchPlan.marketingStrategy.keyMessages.map((message, index) => (
                        <li key={index} className="text-sm text-muted flex items-start">
                          <MessageSquare className="h-3 w-3 text-primary mr-2 mt-1 flex-shrink-0" />
                          {message}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-text mb-3">Content & Social Proof</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-text mb-2">Content Topics:</h4>
                    <ul className="space-y-1">
                      {launchPlan.marketingStrategy.contentTopics.map((topic, index) => (
                        <li key={index} className="text-sm text-muted">• {topic}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text mb-2">Social Proof Strategy:</h4>
                    <ul className="space-y-1">
                      {launchPlan.marketingStrategy.socialProof.map((proof, index) => (
                        <li key={index} className="text-sm text-muted">• {proof}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PMF Signals */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">🎯 Product-Market Fit Signals</h2>
            <p className="text-muted mb-4">
              Monitor these key indicators to know when you've achieved product-market fit:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {launchPlan.pmfSignals.map((signal, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-text">{signal.metric}</h3>
                    <span className="text-sm font-medium text-primary">{signal.target}</span>
                  </div>
                  <p className="text-sm text-muted mb-2">{signal.description}</p>
                  <div className="text-xs text-muted">
                    <strong>How to measure:</strong> {signal.howToMeasure}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Validation Metrics */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">📊 Initial Validation Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {launchPlan.validationMetrics.map((metric, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-text">{metric.metric}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(metric.priority)}`}>
                      {metric.priority}
                    </span>
                  </div>
                  <div className="text-lg font-bold text-primary">{metric.target}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">🚀 Ready to Launch?</h3>
            <p className="text-muted mb-6">
              Your blueprint is ready! Now it's time to validate your riskiest assumptions and start building.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('validation')}
                className="btn-primary flex-1"
              >
                Start Validation Testing
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className="btn-secondary flex-1"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LaunchBlueprint;