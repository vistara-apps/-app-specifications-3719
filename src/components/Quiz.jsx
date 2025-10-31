import React, { useState } from 'react';
import { ChevronRight, CheckCircle } from 'lucide-react';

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
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-muted">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm text-text-muted">{Math.round(progress)}%</span>
        </div>
        
        <div className="w-full bg-surface rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold">{question.question}</h2>
        
        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = question.multiple 
              ? selectedOptions.includes(option.value)
              : answers[question.id] === option.value;
              
            return (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-700 bg-surface hover:border-gray-600'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="font-medium">{option.label}</span>
                      {isSelected && <CheckCircle size={16} className="text-primary" />}
                    </div>
                    <p className="text-sm text-text-muted mt-1">{option.description}</p>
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
            className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all ${
              canProceed
                ? 'bg-primary text-white hover:bg-primary/90'
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>{currentQuestion === questions.length - 1 ? 'Complete Quiz' : 'Next Question'}</span>
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}