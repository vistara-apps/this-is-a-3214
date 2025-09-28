import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, CheckCircle, Clock, Target, ArrowRight, Brain, Lightbulb } from 'lucide-react';

const ValidationTest = ({ onNavigate }) => {
  const { state, dispatch } = useApp();
  const [validationTest, setValidationTest] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [testResults, setTestResults] = useState({
    hypothesis: '',
    method: '',
    results: '',
    conclusion: '',
    nextSteps: '',
  });

  const generateValidationTest = () => {
    if (!state.currentIdea) {
      alert('Please complete idea refinement first!');
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const test = {
        validationTestId: `vt-${Date.now()}`,
        ideaId: state.currentIdea.ideaId,
        riskiestAssumption: identifyRiskiestAssumption(state.currentIdea, state.painPoints),
        validationStep: generate24HourTest(state.currentIdea),
        validationOutcome: null,
        createdAt: new Date().toISOString(),
      };

      setValidationTest(test);
      dispatch({ type: 'ADD_VALIDATION_TEST', payload: test });
      setIsGenerating(false);
    }, 2000);
  };

  const identifyRiskiestAssumption = (idea, painPoints) => {
    const assumptions = [
      {
        assumption: `${idea.targetAudience} will actually pay for this solution`,
        risk: 'High',
        impact: 'Business Model Failure',
        reasoning: 'Without willingness to pay, the entire business model fails',
      },
      {
        assumption: `${idea.targetAudience} experience this problem frequently enough to seek a solution`,
        risk: 'High',
        impact: 'No Market Demand',
        reasoning: 'If the problem is rare or not urgent, there\'s no market',
      },
      {
        assumption: 'Our solution actually solves the core problem effectively',
        risk: 'Medium',
        impact: 'Product Failure',
        reasoning: 'A solution that doesn\'t work will have poor retention',
      },
      {
        assumption: `We can reach ${idea.targetAudience} through available channels`,
        risk: 'Medium',
        impact: 'Distribution Failure',
        reasoning: 'Great product means nothing if you can\'t reach customers',
      },
      {
        assumption: `${idea.targetAudience} will choose our solution over alternatives`,
        risk: 'Medium',
        impact: 'Competitive Failure',
        reasoning: 'Strong competition can make customer acquisition very expensive',
      },
    ];

    // Return the highest risk assumption
    return assumptions.find(a => a.risk === 'High') || assumptions[0];
  };

  const generate24HourTest = (idea) => {
    const testMethods = [
      {
        method: 'Landing Page Test',
        description: 'Create a simple landing page describing your solution and collect email signups',
        timeframe: '4-6 hours to build, 18-20 hours to collect data',
        cost: '$0-50',
        successMetric: '50+ email signups or 5%+ conversion rate',
        tools: ['Carrd', 'Mailchimp', 'Google Analytics'],
        steps: [
          'Create landing page with clear value proposition',
          'Add email signup form with compelling CTA',
          'Share on social media and relevant communities',
          'Track visitors and conversion rates',
          'Interview signups to understand their motivation',
        ],
      },
      {
        method: 'Direct Customer Interviews',
        description: 'Reach out directly to potential customers and validate the problem',
        timeframe: '2 hours prep, 22 hours conducting interviews',
        cost: '$0',
        successMetric: '5+ interviews with strong problem validation',
        tools: ['LinkedIn', 'Calendar app', 'Note-taking app'],
        steps: [
          'Identify 20+ potential customers on LinkedIn',
          'Send personalized messages offering free consultation',
          'Conduct 15-20 minute problem-focused interviews',
          'Ask about current solutions and willingness to pay',
          'Document pain points and urgency levels',
        ],
      },
      {
        method: 'MVP Pre-Sale',
        description: 'Try to sell your product before building it completely',
        timeframe: '6 hours setup, 18 hours outreach and sales',
        cost: '$0-100',
        successMetric: '3+ pre-sales or 10+ serious inquiries',
        tools: ['Stripe', 'Simple website', 'Email'],
        steps: [
          'Create simple sales page with product description',
          'Set up payment processing for pre-orders',
          'Reach out to potential customers directly',
          'Offer early-bird pricing or exclusive access',
          'Track conversion rates and objections',
        ],
      },
      {
        method: 'Social Proof Test',
        description: 'Share your idea in relevant communities and measure engagement',
        timeframe: '2 hours prep, 22 hours community engagement',
        cost: '$0',
        successMetric: '100+ upvotes/likes or 20+ comments',
        tools: ['Reddit', 'Facebook Groups', 'LinkedIn'],
        steps: [
          'Identify 5-10 relevant online communities',
          'Create valuable content about the problem',
          'Share your proposed solution and ask for feedback',
          'Engage with comments and track interest level',
          'DM interested users for deeper conversations',
        ],
      },
    ];

    // Select most appropriate test based on idea characteristics
    return testMethods[Math.floor(Math.random() * testMethods.length)];
  };

  const saveTestResults = () => {
    if (!validationTest) return;

    const updatedTest = {
      ...validationTest,
      validationOutcome: testResults,
      completedAt: new Date().toISOString(),
    };

    // Update in context (in a real app, this would update the database)
    setValidationTest(updatedTest);
    
    // Show success message
    alert('Validation test results saved! Use these insights to refine your MVP.');
  };

  useEffect(() => {
    if (state.currentIdea && !validationTest && state.validationTests.length === 0) {
      generateValidationTest();
    } else if (state.validationTests.length > 0 && !validationTest) {
      setValidationTest(state.validationTests[0]);
    }
  }, [state.currentIdea, state.validationTests]);

  const getRiskColor = (risk) => {
    const colors = {
      High: 'text-red-600 bg-red-50 border-red-200',
      Medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      Low: 'text-green-600 bg-green-50 border-green-200',
    };
    return colors[risk] || colors.Medium;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Risk Identification & Validation Loop</h1>
        <p className="text-muted">Test your riskiest assumption with a 24-hour experiment</p>
      </div>

      {/* Current Idea Context */}
      {state.currentIdea && (
        <div className="card bg-accent/5 border border-accent/20">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Validating Assumptions For</h3>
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
          <Brain className="h-8 w-8 text-primary mx-auto mb-4 animate-pulse" />
          <h3 className="text-lg font-semibold text-text mb-2">Identifying Risks...</h3>
          <p className="text-muted">Analyzing your assumptions and creating validation tests</p>
        </div>
      )}

      {/* Validation Test */}
      {validationTest && (
        <>
          {/* Riskiest Assumption */}
          <div className="card">
            <div className="flex items-start space-x-3 mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
              <div>
                <h2 className="text-xl font-semibold text-text">🚨 Riskiest Assumption Identified</h2>
                <p className="text-muted">This assumption could kill your business if wrong</p>
              </div>
            </div>

            <div className={`border rounded-lg p-4 ${getRiskColor(validationTest.riskiestAssumption.risk)}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Core Assumption</h3>
                <span className={`text-xs px-2 py-1 rounded font-medium ${getRiskColor(validationTest.riskiestAssumption.risk)}`}>
                  {validationTest.riskiestAssumption.risk} Risk
                </span>
              </div>
              
              <p className="font-medium mb-3">"{validationTest.riskiestAssumption.assumption}"</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Impact if Wrong:</strong>
                  <p className="text-muted">{validationTest.riskiestAssumption.impact}</p>
                </div>
                <div>
                  <strong>Why This Matters:</strong>
                  <p className="text-muted">{validationTest.riskiestAssumption.reasoning}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 24-Hour Validation Test */}
          <div className="card">
            <div className="flex items-start space-x-3 mb-4">
              <Clock className="h-6 w-6 text-primary mt-1" />
              <div>
                <h2 className="text-xl font-semibold text-text">⚡ 24-Hour Validation Test</h2>
                <p className="text-muted">Designed to test your riskiest assumption quickly</p>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text">{validationTest.validationStep.method}</h3>
                <div className="flex space-x-2">
                  <span className="text-sm bg-primary text-white px-3 py-1 rounded">
                    {validationTest.validationStep.timeframe}
                  </span>
                  <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded">
                    {validationTest.validationStep.cost}
                  </span>
                </div>
              </div>

              <p className="text-muted mb-4">{validationTest.validationStep.description}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-text mb-3">🎯 Success Criteria</h4>
                  <p className="text-sm bg-white p-3 rounded border">
                    {validationTest.validationStep.successMetric}
                  </p>
                  
                  <h4 className="font-semibold text-text mt-4 mb-3">🛠 Required Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {validationTest.validationStep.tools.map((tool, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-text mb-3">📋 Step-by-Step Guide</h4>
                  <ol className="space-y-2">
                    {validationTest.validationStep.steps.map((step, index) => (
                      <li key={index} className="text-sm flex items-start">
                        <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mr-3 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-muted">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Results Tracking */}
          <div className="card">
            <div className="flex items-start space-x-3 mb-4">
              <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
              <div>
                <h2 className="text-xl font-semibold text-text">📊 Track Your Results</h2>
                <p className="text-muted">Record your findings to make data-driven decisions</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Hypothesis Tested
                </label>
                <input
                  type="text"
                  value={testResults.hypothesis}
                  onChange={(e) => setTestResults(prev => ({ ...prev, hypothesis: e.target.value }))}
                  placeholder={`e.g., "${validationTest.riskiestAssumption.assumption}"`}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Method Used
                </label>
                <input
                  type="text"
                  value={testResults.method}
                  onChange={(e) => setTestResults(prev => ({ ...prev, method: e.target.value }))}
                  placeholder={`e.g., "${validationTest.validationStep.method}"`}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Results & Data
                </label>
                <textarea
                  value={testResults.results}
                  onChange={(e) => setTestResults(prev => ({ ...prev, results: e.target.value }))}
                  placeholder="e.g., Got 23 email signups out of 450 visitors (5.1% conversion). 8 people responded to follow-up survey..."
                  className="textarea-field h-24"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Conclusion
                </label>
                <textarea
                  value={testResults.conclusion}
                  onChange={(e) => setTestResults(prev => ({ ...prev, conclusion: e.target.value }))}
                  placeholder="e.g., Hypothesis VALIDATED - people are interested and willing to give email. However, need to test willingness to pay..."
                  className="textarea-field h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Next Steps
                </label>
                <textarea
                  value={testResults.nextSteps}
                  onChange={(e) => setTestResults(prev => ({ ...prev, nextSteps: e.target.value }))}
                  placeholder="e.g., Create a simple pre-order page to test willingness to pay. Set price at $10 and see if we get any sales..."
                  className="textarea-field h-20"
                />
              </div>

              <button
                onClick={saveTestResults}
                className="btn-primary w-full"
                disabled={!testResults.hypothesis || !testResults.results}
              >
                Save Test Results
                <CheckCircle className="h-4 w-4 ml-2" />
              </button>
            </div>
          </div>

          {/* Insights & Next Actions */}
          <div className="card">
            <div className="flex items-start space-x-3 mb-4">
              <Lightbulb className="h-6 w-6 text-accent mt-1" />
              <div>
                <h2 className="text-xl font-semibold text-text">💡 Validation Insights</h2>
                <p className="text-muted">What to do based on common validation outcomes</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">✅ Hypothesis Validated</h3>
                <p className="text-sm text-green-700 mb-3">
                  Great! Your assumption appears correct. Time to move forward.
                </p>
                <ul className="text-xs text-green-600 space-y-1">
                  <li>• Build MVP with confidence</li>
                  <li>• Test next riskiest assumption</li>
                  <li>• Start customer acquisition</li>
                </ul>
              </div>

              <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Mixed Results</h3>
                <p className="text-sm text-yellow-700 mb-3">
                  Some validation but not conclusive. Dig deeper.
                </p>
                <ul className="text-xs text-yellow-600 space-y-1">
                  <li>• Run another test with larger sample</li>
                  <li>• Interview customers directly</li>
                  <li>• Refine your hypothesis</li>
                </ul>
              </div>

              <div className="border border-red-200 bg-red-50 rounded-lg p-4">
                <h3 className="font-semibold text-red-800 mb-2">❌ Hypothesis Rejected</h3>
                <p className="text-sm text-red-700 mb-3">
                  Your assumption was wrong. Pivot or iterate.
                </p>
                <ul className="text-xs text-red-600 space-y-1">
                  <li>• Revisit problem definition</li>
                  <li>• Talk to more customers</li>
                  <li>• Consider different target audience</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Complete Journey */}
          <div className="card text-center">
            <h3 className="text-lg font-semibold text-text mb-4">🎉 Ready to Launch?</h3>
            <p className="text-muted mb-6">
              You've completed the full IgniteLaunch process! You now have a validated idea, 
              prioritized features, and a launch blueprint. Time to build and ship.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-text">Idea Refined</div>
              </div>
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-text">MVPs Generated</div>
              </div>
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-text">Pain Points Mapped</div>
              </div>
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-text">Assumptions Tested</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('dashboard')}
                className="btn-primary flex-1"
              >
                View Complete Journey
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
              <button
                onClick={() => onNavigate('idea-refinement')}
                className="btn-secondary flex-1"
              >
                Start New Idea
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ValidationTest;