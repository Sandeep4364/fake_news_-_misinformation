import React from 'react';

interface CredibilityScoreProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

const CredibilityScore: React.FC<CredibilityScoreProps> = ({ 
  score, 
  size = 'medium', 
  showLabel = true 
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 70) return 'from-green-400 to-green-600';
    if (score >= 40) return 'from-orange-400 to-orange-600';
    return 'from-red-400 to-red-600';
  };

  const sizeClasses = {
    small: { container: 'w-16 h-16', text: 'text-sm' },
    medium: { container: 'w-20 h-20', text: 'text-lg' },
    large: { container: 'w-24 h-24', text: 'text-xl' }
  };

  const radius = size === 'small' ? 28 : size === 'medium' ? 35 : 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className={`relative ${sizeClasses[size].container} flex items-center justify-center`}>
        <svg 
          className="transform -rotate-90" 
          width="100%" 
          height="100%" 
          viewBox={`0 0 ${radius * 2 + 8} ${radius * 2 + 8}`}
        >
          {/* Background circle */}
          <circle
            cx={radius + 4}
            cy={radius + 4}
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-gray-200"
          />
          {/* Progress circle */}
          <circle
            cx={radius + 4}
            cy={radius + 4}
            r={radius}
            stroke="url(#gradient)"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className={`text-current ${getScoreBackground(score).split(' ')[0].replace('from-', '')}`} stopColor="currentColor" />
              <stop offset="100%" className={`text-current ${getScoreBackground(score).split(' ')[1].replace('to-', '')}`} stopColor="currentColor" />
            </linearGradient>
          </defs>
        </svg>
        <div className={`absolute inset-0 flex items-center justify-center ${sizeClasses[size].text} font-bold ${getScoreColor(score)}`}>
          {score}%
        </div>
      </div>
      
      {showLabel && (
        <div className="text-center">
          <p className="text-sm font-medium text-gray-900">Credibility Score</p>
          <p className={`text-xs ${getScoreColor(score)}`}>
            {score >= 70 ? 'High' : score >= 40 ? 'Moderate' : 'Low'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CredibilityScore;
