import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Zap, Target, DollarSign, Clock, TrendingUp, ArrowRight, Star } from 'lucide-react';

const PrioritizationEngine = ({ onNavigate }) => {
  const { state } = useApp();
  const [prioritizedPainPoints, setPrioritizedPainPoints] = useState([]);
  const [selectedPainPoints, setSelectedPainPoints] = useState([]);

  const calculatePriorityScore = (painPoint) => {
    const frequencyScore = { high: 3, medium: 2, low: 1 }[painPoint.frequency] || 1;
    const payScore = { high: 3, medium: 2, low: 1 }[painPoint.willingnessToPay] || 1;
    const timeScore = parseInt(painPoint.estimatedSolverTime) <= 60 ? 3 : 
                     parseInt(painPoint.estimatedSolverTime) <= 120 ? 2 : 1;
    
    return (frequencyScore * 0.4) + (payScore * 0.4) + (timeScore * 0.2);
  };

  const getImpactLabel = (score) => {
    if (score >= 2.5) return { label: 'High Impact', color: 'text-green-600 bg-green-50' };
    if (score >= 2.0) return { label: 'Medium Impact', color: 'text-yellow-600 bg-yellow-50' };
    return { label: 'Low Impact', color: 'text-red-600 bg-red-50' };
  };

  const getQuickWinStatus = (painPoint) => {
    const score = calculatePriorityScore(painPoint);
    const isQuickWin = parseInt(painPoint.estimatedSolverTime) <= 60 && score >= 2.0;
    return isQuickWin;
  };

  useEffect(() => {
    if (state.painPoints.length > 0) {
      const scored = state.painPoints.map(pp => ({
        ...pp,
        priorityScore: calculatePriorityScore(pp),
        isQuickWin: getQuickWinStatus(pp),
      }));

      const sorted = scored.sort((a, b) => b.priorityScore - a.priorityScore);
      setPrioritizedPainPoints(sorted);
      
      // Auto-select top 2 pain points
      setSelectedPainPoints(sorted.slice(0, 2).map(pp => pp.painPointId));
    }
  }, [state.painPoints]);

  const toggleSelection = (painPointId) => {
    setSelectedPainPoints(prev => 
      prev.includes(painPointId)
        ? prev.filter(id => id !== painPointId)
        : [...prev, painPointId]
    );
  };

  const getCategoryIcon = (category) => {
    const icons = {
      operational: '⚡',
      financial: '💰',
      'user-experience': '👥',
      technical: '🔧',
      strategic: '🎯',
    };
    return icons[category] || '📍';
  };

  const getCategoryName = (category) => {
    const names = {
      operational: 'Operational',
      financial: 'Financial',
      'user-experience': 'User Experience',
      technical: 'Technical',
      strategic: 'Strategic',
    };
    return names[category] || 'Other';
  };

  const quickWins = prioritizedPainPoints.filter(pp => pp.isQuickWin);
  const highImpact = prioritizedPainPoints.filter(pp => pp.priorityScore >= 2.5);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">80/20 Prioritization Engine</h1>
        <p className="text-muted">Focus on high-frequency, high-willingness-to-pay issues for maximum impact</p>
      </div>

      {/* No Pain Points */}
      {state.painPoints.length === 0 && (
        <div className="card text-center">
          <h3 className="text-lg font-semibold text-text mb-2">No Pain Points Found</h3>
          <p className="text-muted mb-4">Please map your pain points first to use the prioritization engine.</p>
          <button
            onClick={() => onNavigate('pain-point-mapper')}
            className="btn-primary"
          >
            Map Pain Points
          </button>
        </div>
      )}

      {/* Analytics Dashboard */}
      {prioritizedPainPoints.length > 0 && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card text-center">
              <Zap className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-text">{quickWins.length}</div>
              <div className="text-sm text-muted">Quick Wins</div>
              <div className="text-xs text-muted mt-1">≤60min + High Impact</div>
            </div>
            <div className="card text-center">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-text">{highImpact.length}</div>
              <div className="text-sm text-muted">High Impact</div>
              <div className="text-xs text-muted mt-1">Score ≥2.5</div>
            </div>
            <div className="card text-center">
              <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-text">
                {state.painPoints.filter(pp => pp.willingnessToPay === 'high').length}
              </div>
              <div className="text-sm text-muted">High Pay Intent</div>
              <div className="text-xs text-muted mt-1">Willingness to Pay</div>
            </div>
            <div className="card text-center">
              <Clock className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-text">
                {Math.round(prioritizedPainPoints.slice(0, 3).reduce((sum, pp) => sum + parseInt(pp.estimatedSolverTime), 0) / 3)}
              </div>
              <div className="text-sm text-muted">Avg Time</div>
              <div className="text-xs text-muted mt-1">Top 3 Solutions</div>
            </div>
          </div>

          {/* Quick Wins Section */}
          {quickWins.length > 0 && (
            <div className="card">
              <div className="flex items-center space-x-2 mb-4">
                <Star className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold text-text">⚡ Quick Wins (80/20 Opportunities)</h2>
              </div>
              <p className="text-muted mb-4">
                These pain points offer the highest impact with the least effort - perfect for immediate action.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickWins.slice(0, 4).map((painPoint) => {
                  const impact = getImpactLabel(painPoint.priorityScore);
                  const isSelected = selectedPainPoints.includes(painPoint.painPointId);
                  
                  return (
                    <div
                      key={painPoint.painPointId}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        isSelected 
                          ? 'border-primary bg-primary/5' 
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                      onClick={() => toggleSelection(painPoint.painPointId)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{getCategoryIcon(painPoint.category)}</span>
                          <span className="text-xs font-medium text-muted">
                            {getCategoryName(painPoint.category)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs px-2 py-1 rounded ${impact.color}`}>
                            {impact.label}
                          </span>
                          {isSelected && <Star className="h-4 w-4 text-accent fill-current" />}
                        </div>
                      </div>
                      
                      <p className="text-sm text-text mb-3 leading-relaxed">
                        {painPoint.description}
                      </p>
                      
                      <div className="flex justify-between text-xs text-muted">
                        <span>Score: {painPoint.priorityScore.toFixed(1)}</span>
                        <span>{painPoint.estimatedSolverTime}min to solve</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* All Pain Points Ranked */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">📊 Complete Priority Ranking</h2>
            <div className="space-y-3">
              {prioritizedPainPoints.map((painPoint, index) => {
                const impact = getImpactLabel(painPoint.priorityScore);
                const isSelected = selectedPainPoints.includes(painPoint.painPointId);
                
                return (
                  <div
                    key={painPoint.painPointId}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                      isSelected 
                        ? 'border-primary bg-primary/5' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => toggleSelection(painPoint.painPointId)}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index < 3 ? 'bg-accent text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {index + 1}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{getCategoryIcon(painPoint.category)}</span>
                            <span className="text-xs font-medium text-muted">
                              {getCategoryName(painPoint.category)}
                            </span>
                            {painPoint.isQuickWin && (
                              <span className="text-xs bg-accent text-white px-2 py-1 rounded">
                                Quick Win
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`text-xs px-2 py-1 rounded ${impact.color}`}>
                              {impact.label}
                            </span>
                            {isSelected && <Star className="h-4 w-4 text-accent fill-current" />}
                          </div>
                        </div>
                        
                        <p className="text-sm text-text mb-2">{painPoint.description}</p>
                        
                        <div className="flex items-center justify-between text-xs text-muted">
                          <div className="flex space-x-4">
                            <span>Frequency: {painPoint.frequency}</span>
                            <span>Pay Intent: {painPoint.willingnessToPay}</span>
                            <span>Time: {painPoint.estimatedSolverTime}min</span>
                          </div>
                          <span className="font-medium">Score: {painPoint.priorityScore.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selection Summary & Next Steps */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Selected Pain Points for MVP Development</h3>
            
            {selectedPainPoints.length > 0 ? (
              <>
                <div className="space-y-2 mb-6">
                  {selectedPainPoints.map(ppId => {
                    const painPoint = prioritizedPainPoints.find(pp => pp.painPointId === ppId);
                    if (!painPoint) return null;
                    
                    return (
                      <div key={ppId} className="flex items-center space-x-3 bg-primary/5 p-3 rounded-lg">
                        <span className="text-lg">{getCategoryIcon(painPoint.category)}</span>
                        <div className="flex-1">
                          <p className="text-sm text-text">{painPoint.description}</p>
                          <p className="text-xs text-muted">
                            {getCategoryName(painPoint.category)} • Score: {painPoint.priorityScore.toFixed(1)} • 
                            {painPoint.estimatedSolverTime}min to solve
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-accent/10 p-4 rounded-lg mb-6">
                  <h4 className="font-medium text-text mb-2">💡 80/20 Recommendation</h4>
                  <p className="text-sm text-muted">
                    Focus on these {selectedPainPoints.length} pain points for your MVP. They represent the highest 
                    impact opportunities that can be solved quickly, following the 80/20 principle where 20% of your 
                    effort will generate 80% of the value.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onNavigate('launch-blueprint')}
                    className="btn-primary flex-1"
                  >
                    Create Launch Blueprint
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                  <button
                    onClick={() => onNavigate('validation')}
                    className="btn-secondary flex-1"
                  >
                    Start Validation Testing
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center text-muted">
                <Target className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Select pain points above to focus your MVP development</p>
                <p className="text-sm mt-1">Recommended: Choose 1-2 quick wins for maximum impact</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PrioritizationEngine;