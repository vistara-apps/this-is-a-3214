import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Target, Plus, DollarSign, Clock, Users, ArrowRight, Brain } from 'lucide-react';

const PainPointMapper = ({ onNavigate }) => {
  const { state, dispatch } = useApp();
  const [categories, setCategories] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [newPainPoint, setNewPainPoint] = useState({
    description: '',
    frequency: 'medium',
    willingnessToPay: 'medium',
    estimatedSolverTime: '60',
  });

  const meceCategories = [
    {
      id: 'operational',
      name: 'Operational Efficiency',
      icon: '⚡',
      description: 'Day-to-day process improvements and workflow optimization',
      color: 'blue',
    },
    {
      id: 'financial',
      name: 'Financial Impact',
      icon: '💰',
      description: 'Cost reduction, revenue generation, and financial optimization',
      color: 'green',
    },
    {
      id: 'user-experience',
      name: 'User Experience',
      icon: '👥',
      description: 'Interface, usability, and customer satisfaction issues',
      color: 'purple',
    },
    {
      id: 'technical',
      name: 'Technical Limitations',
      icon: '🔧',
      description: 'Platform constraints, integration issues, and technical debt',
      color: 'red',
    },
    {
      id: 'strategic',
      name: 'Strategic Positioning',
      icon: '🎯',
      description: 'Market positioning, competitive advantage, and growth barriers',
      color: 'orange',
    },
  ];

  const generatePainPoints = () => {
    if (!state.currentIdea) {
      alert('Please complete idea refinement first!');
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const generatedPainPoints = meceCategories.map(category => {
        const painPoints = generateCategoryPainPoints(category, state.currentIdea);
        return {
          category: category.id,
          painPoints: painPoints,
        };
      });

      const allPainPoints = generatedPainPoints.flatMap(cat => 
        cat.painPoints.map(pp => ({
          painPointId: `pp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          ideaId: state.currentIdea.ideaId,
          category: cat.category,
          ...pp,
        }))
      );

      dispatch({ type: 'ADD_PAIN_POINTS', payload: allPainPoints });
      setCategories(generatedPainPoints);
      setIsGenerating(false);
    }, 2000);
  };

  const generateCategoryPainPoints = (category, idea) => {
    const templates = {
      operational: [
        {
          description: `Manual processes causing ${idea.targetAudience} to waste time on ${idea.problemStatement.toLowerCase()}`,
          frequency: 'high',
          willingnessToPay: 'medium',
          estimatedSolverTime: '45',
        },
        {
          description: `Lack of automation in handling ${idea.problemStatement.toLowerCase()}`,
          frequency: 'medium',
          willingnessToPay: 'high',
          estimatedSolverTime: '30',
        },
      ],
      financial: [
        {
          description: `${idea.targetAudience} losing money due to ${idea.problemStatement.toLowerCase()}`,
          frequency: 'high',
          willingnessToPay: 'high',
          estimatedSolverTime: '60',
        },
        {
          description: `Hidden costs from not solving ${idea.problemStatement.toLowerCase()}`,
          frequency: 'medium',
          willingnessToPay: 'high',
          estimatedSolverTime: '45',
        },
      ],
      'user-experience': [
        {
          description: `Confusing interface when ${idea.targetAudience} try to solve ${idea.problemStatement.toLowerCase()}`,
          frequency: 'medium',
          willingnessToPay: 'medium',
          estimatedSolverTime: '30',
        },
        {
          description: `Frustrating user journey for ${idea.problemStatement.toLowerCase()}`,
          frequency: 'high',
          willingnessToPay: 'medium',
          estimatedSolverTime: '40',
        },
      ],
      technical: [
        {
          description: `Lack of proper tools for ${idea.targetAudience} to handle ${idea.problemStatement.toLowerCase()}`,
          frequency: 'medium',
          willingnessToPay: 'high',
          estimatedSolverTime: '90',
        },
        {
          description: `Integration problems when solving ${idea.problemStatement.toLowerCase()}`,
          frequency: 'low',
          willingnessToPay: 'high',
          estimatedSolverTime: '120',
        },
      ],
      strategic: [
        {
          description: `Competitive disadvantage from unsolved ${idea.problemStatement.toLowerCase()}`,
          frequency: 'low',
          willingnessToPay: 'high',
          estimatedSolverTime: '60',
        },
        {
          description: `Market positioning issues related to ${idea.problemStatement.toLowerCase()}`,
          frequency: 'medium',
          willingnessToPay: 'medium',
          estimatedSolverTime: '90',
        },
      ],
    };

    return templates[category.id] || [
      {
        description: `Generic pain point related to ${idea.problemStatement.toLowerCase()}`,
        frequency: 'medium',
        willingnessToPay: 'medium',
        estimatedSolverTime: '60',
      },
    ];
  };

  const addPainPoint = () => {
    if (!newPainPoint.description.trim() || !selectedCategory) return;

    const painPoint = {
      painPointId: `pp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ideaId: state.currentIdea?.ideaId,
      category: selectedCategory,
      ...newPainPoint,
    };

    dispatch({ type: 'ADD_PAIN_POINTS', payload: [painPoint] });

    // Update local categories
    setCategories(prev => prev.map(cat => 
      cat.category === selectedCategory 
        ? { ...cat, painPoints: [...cat.painPoints, newPainPoint] }
        : cat
    ));

    setNewPainPoint({
      description: '',
      frequency: 'medium',
      willingnessToPay: 'medium',
      estimatedSolverTime: '60',
    });
    setSelectedCategory(null);
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-700 border-blue-200',
      green: 'bg-green-50 text-green-700 border-green-200',
      purple: 'bg-purple-50 text-purple-700 border-purple-200',
      red: 'bg-red-50 text-red-700 border-red-200',
      orange: 'bg-orange-50 text-orange-700 border-orange-200',
    };
    return colors[color] || colors.blue;
  };

  const getFrequencyColor = (frequency) => {
    const colors = {
      high: 'text-red-600 bg-red-50',
      medium: 'text-yellow-600 bg-yellow-50',
      low: 'text-green-600 bg-green-50',
    };
    return colors[frequency] || colors.medium;
  };

  const getWillingnessColor = (willingness) => {
    const colors = {
      high: 'text-green-600 bg-green-50',
      medium: 'text-yellow-600 bg-yellow-50',
      low: 'text-red-600 bg-red-50',
    };
    return colors[willingness] || colors.medium;
  };

  useEffect(() => {
    if (state.currentIdea && categories.length === 0 && state.painPoints.length === 0) {
      generatePainPoints();
    } else if (state.painPoints.length > 0 && categories.length === 0) {
      // Organize existing pain points by category
      const organized = meceCategories.map(category => ({
        category: category.id,
        painPoints: state.painPoints
          .filter(pp => pp.category === category.id)
          .map(pp => ({
            description: pp.description,
            frequency: pp.frequency,
            willingnessToPay: pp.willingnessToPay,
            estimatedSolverTime: pp.estimatedSolverTime,
          })),
      }));
      setCategories(organized);
    }
  }, [state.currentIdea, state.painPoints]);

  const totalPainPoints = categories.reduce((sum, cat) => sum + cat.painPoints.length, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">MECE Pain Point Mapper</h1>
        <p className="text-muted">Break down your problem into comprehensive, mutually exclusive categories</p>
      </div>

      {/* Current Idea Context */}
      {state.currentIdea && (
        <div className="card bg-accent/5 border border-accent/20">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Analyzing Problem</h3>
              <p className="text-sm text-muted mt-1">"{state.currentIdea.oneLiner}"</p>
              <p className="text-xs text-muted mt-2">
                Found {totalPainPoints} pain points across {meceCategories.length} categories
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
          <Brain className="h-8 w-8 text-primary mx-auto mb-4 animate-pulse" />
          <h3 className="text-lg font-semibold text-text mb-2">Mapping Pain Points...</h3>
          <p className="text-muted">Analyzing problem across MECE framework</p>
        </div>
      )}

      {/* MECE Categories */}
      {categories.length > 0 && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {meceCategories.map((category) => {
              const categoryData = categories.find(c => c.category === category.id);
              const painPoints = categoryData?.painPoints || [];

              return (
                <div key={category.id} className="card">
                  <div className="space-y-4">
                    {/* Category Header */}
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg border ${getColorClasses(category.color)}`}>
                        <span className="text-lg">{category.icon}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text">{category.name}</h3>
                        <p className="text-xs text-muted">{category.description}</p>
                      </div>
                    </div>

                    {/* Pain Points */}
                    <div className="space-y-3">
                      {painPoints.map((painPoint, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-text mb-2">{painPoint.description}</p>
                          <div className="flex flex-wrap gap-2">
                            <span className={`text-xs px-2 py-1 rounded ${getFrequencyColor(painPoint.frequency)}`}>
                              {painPoint.frequency} freq
                            </span>
                            <span className={`text-xs px-2 py-1 rounded ${getWillingnessColor(painPoint.willingnessToPay)}`}>
                              {painPoint.willingnessToPay} pay
                            </span>
                            <span className="text-xs px-2 py-1 rounded bg-gray-200 text-gray-700">
                              {painPoint.estimatedSolverTime}min
                            </span>
                          </div>
                        </div>
                      ))}

                      {/* Add Pain Point */}
                      <button
                        onClick={() => setSelectedCategory(category.id)}
                        className="w-full p-2 border-2 border-dashed border-muted rounded-lg text-muted hover:border-primary hover:text-primary transition-colors duration-200 text-sm"
                      >
                        <Plus className="h-4 w-4 mx-auto mb-1" />
                        Add Pain Point
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Pain Point Modal */}
          {selectedCategory && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="card max-w-md w-full">
                <h3 className="text-lg font-semibold text-text mb-4">
                  Add Pain Point to {meceCategories.find(c => c.id === selectedCategory)?.name}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Description</label>
                    <textarea
                      value={newPainPoint.description}
                      onChange={(e) => setNewPainPoint(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe the specific pain point..."
                      className="textarea-field h-20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">Frequency</label>
                      <select
                        value={newPainPoint.frequency}
                        onChange={(e) => setNewPainPoint(prev => ({ ...prev, frequency: e.target.value }))}
                        className="input-field"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text mb-2">Willingness to Pay</label>
                      <select
                        value={newPainPoint.willingnessToPay}
                        onChange={(e) => setNewPainPoint(prev => ({ ...prev, willingnessToPay: e.target.value }))}
                        className="input-field"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Estimated Time to Solve (minutes)
                    </label>
                    <input
                      type="number"
                      value={newPainPoint.estimatedSolverTime}
                      onChange={(e) => setNewPainPoint(prev => ({ ...prev, estimatedSolverTime: e.target.value }))}
                      className="input-field"
                      min="1"
                      max="300"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={addPainPoint}
                      className="btn-primary flex-1"
                      disabled={!newPainPoint.description.trim()}
                    >
                      Add Pain Point
                    </button>
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className="btn-outline flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Summary & Next Steps */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Pain Point Analysis Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{totalPainPoints}</div>
                <div className="text-sm text-muted">Total Pain Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {state.painPoints.filter(pp => pp.willingnessToPay === 'high').length}
                </div>
                <div className="text-sm text-muted">High Pay Willingness</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {state.painPoints.filter(pp => pp.frequency === 'high').length}
                </div>
                <div className="text-sm text-muted">High Frequency</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">
                  {state.painPoints.filter(pp => parseInt(pp.estimatedSolverTime) <= 60).length}
                </div>
                <div className="text-sm text-muted">Quick Wins (&lt;60min)</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('prioritization')}
                className="btn-primary flex-1"
              >
                Prioritize with 80/20 Engine
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
              <button
                onClick={() => onNavigate('launch-blueprint')}
                className="btn-secondary flex-1"
              >
                Skip to Launch Blueprint
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PainPointMapper;