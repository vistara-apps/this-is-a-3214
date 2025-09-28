import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageCircle, Send, Lightbulb, Users, Target, ArrowRight } from 'lucide-react';

const IdeaRefinement = ({ onNavigate }) => {
  const { state, dispatch } = useApp();
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      content: "Hi! I'm your AI co-pilot. Let's refine your idea together. What problem are you trying to solve? Think about something that frustrates you or others on a regular basis.",
    },
  ]);
  const [input, setInput] = useState('');
  const [currentStep, setCurrentStep] = useState('problem');
  const [ideaData, setIdeaData] = useState({
    problemStatement: '',
    targetAudience: '',
    urgency: '',
    oneLiner: '',
  });

  const aiResponses = {
    problem: {
      questions: [
        "That's interesting! Who specifically feels this pain the most? Can you describe your ideal customer?",
        "Tell me more about this problem. How often does this issue occur for people?",
        "What makes this problem urgent? Why would someone pay to solve it right now?",
      ],
      step: 'audience',
    },
    audience: {
      questions: [
        "Great! Now, how urgent is this problem for them? Do they lose money, time, or opportunities because of it?",
        "Perfect! What happens when this problem isn't solved? What's the cost of inaction?",
        "Excellent target audience! What triggers this pain point for them most frequently?",
      ],
      step: 'urgency',
    },
    urgency: {
      questions: [
        "Based on what you've told me, let me help you craft a clear one-liner for your business idea...",
        "Now I understand the urgency. Let's create a compelling one-liner that captures the essence of your solution...",
        "Perfect! With this urgency understanding, let's formulate your business concept into a clear statement...",
      ],
      step: 'oneliner',
    },
    oneliner: {
      questions: [
        "Excellent! You now have a solid foundation. Would you like to generate some MVP ideas based on this refined concept?",
        "Great work! Your idea is now clearly defined. Ready to explore some quick-to-build MVP options?",
        "Perfect! With this clarity, let's move forward to create some actionable MVP concepts.",
      ],
      step: 'complete',
    },
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);

    // Update idea data based on current step
    const newIdeaData = { ...ideaData };
    if (currentStep === 'problem') {
      newIdeaData.problemStatement = input;
    } else if (currentStep === 'audience') {
      newIdeaData.targetAudience = input;
    } else if (currentStep === 'urgency') {
      newIdeaData.urgency = input;
    }

    setIdeaData(newIdeaData);

    // Generate AI response
    setTimeout(() => {
      const responses = aiResponses[currentStep];
      const randomResponse = responses.questions[Math.floor(Math.random() * responses.questions.length)];
      
      let aiMessage = { type: 'ai', content: randomResponse };

      // Special handling for one-liner generation
      if (currentStep === 'urgency') {
        const oneLiner = generateOneLiner(newIdeaData);
        aiMessage = {
          type: 'ai',
          content: `${randomResponse}\n\n**Your Business One-Liner:**\n"${oneLiner}"\n\nHow does this capture your vision? Feel free to refine it!`,
        };
        newIdeaData.oneLiner = oneLiner;
        setIdeaData(newIdeaData);
      }

      setMessages(prev => [...prev, aiMessage]);
      setCurrentStep(responses.step);

      // Save idea when complete
      if (responses.step === 'complete') {
        const idea = {
          ideaId: Date.now().toString(),
          userId: state.user.userId,
          ...newIdeaData,
          createdAt: new Date().toISOString(),
        };
        dispatch({ type: 'ADD_IDEA', payload: idea });
      }
    }, 1000);

    setInput('');
  };

  const generateOneLiner = (data) => {
    const templates = [
      `We help ${data.targetAudience} solve ${data.problemStatement.toLowerCase()} so they can avoid ${data.urgency.toLowerCase()}.`,
      `${data.targetAudience} use our solution to eliminate ${data.problemStatement.toLowerCase()} and prevent ${data.urgency.toLowerCase()}.`,
      `We enable ${data.targetAudience} to overcome ${data.problemStatement.toLowerCase()} before it leads to ${data.urgency.toLowerCase()}.`,
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  };

  const progressSteps = [
    { id: 'problem', label: 'Problem', icon: Target, completed: ideaData.problemStatement },
    { id: 'audience', label: 'Audience', icon: Users, completed: ideaData.targetAudience },
    { id: 'urgency', label: 'Urgency', icon: MessageCircle, completed: ideaData.urgency },
    { id: 'oneliner', label: 'One-liner', icon: Lightbulb, completed: ideaData.oneLiner },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">AI-Powered Idea Refinement</h1>
        <p className="text-muted">Let's clarify your core problem and target audience</p>
      </div>

      {/* Progress Bar */}
      <div className="card">
        <div className="flex items-center justify-between">
          {progressSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = step.completed;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center space-x-2 ${
                  isActive ? 'text-primary' : isCompleted ? 'text-green-600' : 'text-muted'
                }`}>
                  <div className={`p-2 rounded-full ${
                    isActive ? 'bg-primary text-white' : 
                    isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100'
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-sm hidden sm:block">{step.label}</span>
                </div>
                {index < progressSteps.length - 1 && (
                  <div className={`w-8 sm:w-16 h-0.5 mx-2 sm:mx-4 ${
                    isCompleted ? 'bg-green-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="card">
        <div className="h-96 overflow-y-auto space-y-4 mb-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 ${
                message.type === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text'
              }`}>
                <div className="whitespace-pre-wrap">
                  {message.content.includes('**') 
                    ? message.content.split('**').map((part, i) => 
                        i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                      )
                    : message.content
                  }
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your response..."
            className="input-field"
            disabled={currentStep === 'complete'}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || currentStep === 'complete'}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed px-4"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Summary & Next Steps */}
      {ideaData.oneLiner && (
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Your Refined Idea</h3>
          <div className="space-y-3">
            <div>
              <span className="font-medium text-muted">Problem:</span>
              <p className="text-text">{ideaData.problemStatement}</p>
            </div>
            <div>
              <span className="font-medium text-muted">Target Audience:</span>
              <p className="text-text">{ideaData.targetAudience}</p>
            </div>
            <div>
              <span className="font-medium text-muted">Urgency Factor:</span>
              <p className="text-text">{ideaData.urgency}</p>
            </div>
            <div>
              <span className="font-medium text-muted">One-liner:</span>
              <p className="text-text font-medium bg-accent/10 p-3 rounded-lg">"{ideaData.oneLiner}"</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={() => onNavigate('mvp-generator')}
              className="btn-primary flex-1"
            >
              Generate MVP Ideas
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
            <button
              onClick={() => onNavigate('pain-point-mapper')}
              className="btn-secondary flex-1"
            >
              Map Pain Points
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeaRefinement;