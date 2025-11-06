import React, { useState } from 'react';
import { ChevronRight, CheckCircle, Zap, Target } from 'lucide-react';

const questions = [
  {
    id: 'risk',
    question: 'How much risk can you stomach?',
    options: [
      { value: 'conservative', label: 'Conservative', description: 'I prefer safety over high returns' },
      { value: 'moderate', label: 'Moderate', description: 'I want balanced risk and returns' },
      { value: 'aggressive', label: 'Aggressive', description: 'I can handle high risk for high rewards' }
    ]
  },
  {
    id: 'timeHorizon',
    question: 'How long will you hold?',
    options: [
      { value: 'short', label: '< 1 month', description: 'Quick gains, need liquidity' },
      { value: 'medium', label: '1-6 months', description: 'Medium-term investment' },
      { value: 'long', label: '6+ months', description: 'Long-term wealth building' }
    ]
  },
  {
    id: 'chains',
    question: 'Preferred chains?',
    multiple: true,
    options: [
      { value: 'base', label: 'Base', description: 'Low fees, fast transactions' },
      { value: 'arbitrum', label: 'Arbitrum', description: 'Ethereum scaling solution' },
      { value: 'polygon', label: 'Polygon', description: 'Mature DeFi ecosystem' },
      { value: 'ethereum', label: 'Ethereum', description: 'Most secure, higher fees' }
    ]
  },
  {
    id: 'portfolioSize',
    question: 'Portfolio size?',
    options: [
      { value: 'small', label: '< $1,000', description: 'Starting my DeFi journey' },
      { value: 'medium', label: '$1,000 - $10,000', description: 'Growing my portfolio' },
      { value: 'large', label: '$10,000+', description: 'Significant DeFi investment' }
    ]
  },
  {
    id: 'taxSituation',
    question: 'Tax situation?',
    options: [
      { value: 'us', label: 'US Resident', description: 'Subject to US tax laws' },
      { value: 'non-us', label: 'Non-US', description: 'Different tax jurisdiction' },
      { value: 'dont-care', label: "Don't care", description: 'Not a primary concern' }
    ]
  }
];

export function Quiz({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOptions, setSelectedOptions] = useState([]);

  const handleAnswer = (value) => {
    const question = questions[currentQuestion];
    
    if (question.multiple) {
      const newSelected = selectedOptions.includes(value)
        ? selectedOptions.filter(v => v !== value)
        : [...selectedOptions, value];
      setSelectedOptions(newSelected);
      setAnswers(prev => ({ ...prev, [question.id]: newSelected }));
    } else {
      setAnswers(prev => ({ ...prev, [question.id]: value }));
      
      // Auto-advance for single-select questions
      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(prev => prev + 1);
          setSelectedOptions([]);
        } else {
          handleComplete();
        }
      }, 300);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOptions([]);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const profile = {
      riskProfile: answers.risk || 'moderate',
      timeHorizon: answers.timeHorizon || 'medium',
      preferredChains: answers.chains || ['base'],
      portfolioSize: answers.portfolioSize || 'medium',
      taxSituation: answers.taxSituation || 'dont-care'
    };
    
    onComplete(profile);
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const canProceed = question.multiple ? selectedOptions.length > 0 : answers[question.id];

  return (
    <div className="p-4 space-y-6">
      <div className="cyber-panel border-accent/40 shadow-glow-pink">
        <div className="flex items-center space-x-3 mb-4">
          <Target className="text-accent animate-pulse-glow" size={28} />
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-accent to-neon-purple bg-clip-text text-transparent text-glow-strong uppercase tracking-wider">
              Match Protocol
            </h1>
            <p className="text-xs text-text-muted" style={{ fontFamily: 'Courier New, monospace' }}>
              &gt; Initializing_profile_scan.exe
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-muted font-bold uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
            Question {currentQuestion + 1} / {questions.length}
          </span>
          <span className="text-sm text-primary font-bold text-glow">{Math.round(progress)}%</span>
        </div>
        
        <div className="w-full bg-surface/50 rounded-full h-3 border border-primary/30 overflow-hidden shadow-card">
          <div 
            className="bg-gradient-to-r from-primary via-neon-purple to-accent h-3 rounded-full transition-all duration-500 shadow-glow relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="cyber-panel border-primary/40">
          <div className="flex items-center space-x-2 mb-4">
            <Zap className="text-primary animate-pulse-glow" size={20} />
            <h2 className="text-xl font-bold text-primary text-glow uppercase tracking-wider">
              {question.question}
            </h2>
          </div>
        </div>
        
        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = question.multiple 
              ? selectedOptions.includes(option.value)
              : answers[question.id] === option.value;
              
            return (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 relative overflow-hidden group ${
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-glow'
                    : 'border-primary/20 bg-surface/50 hover:border-primary/50 hover:bg-primary/5'
                }`}
              >
                {/* Hover glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isSelected ? 'opacity-50' : ''}`}></div>
                
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`font-bold uppercase tracking-wider ${isSelected ? 'text-primary text-glow' : 'text-text'}`}>
                        {option.label}
                      </span>
                      {isSelected && (
                        <CheckCircle size={18} className="text-primary animate-pulse-glow" strokeWidth={3} />
                      )}
                    </div>
                    <p className="text-sm text-text-muted" style={{ fontFamily: 'Courier New, monospace' }}>
                      {option.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {question.multiple && (
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`w-full flex items-center justify-center space-x-2 py-4 px-4 rounded-lg font-bold transition-all uppercase tracking-wider ${
              canProceed
                ? 'btn-primary'
                : 'bg-surface/50 text-text-muted cursor-not-allowed border-2 border-primary/20'
            }`}
          >
            <span>{currentQuestion === questions.length - 1 ? 'Complete Protocol' : 'Next Question'}</span>
            <ChevronRight size={18} className={canProceed ? '' : 'opacity-50'} />
          </button>
        )}
      </div>
    </div>
  );
}
