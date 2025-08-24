import React from 'react';
import { AnalysisResult } from '../App';
import { BarChart3, PieChart, TrendingUp, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface InfographicDisplayProps {
  result: AnalysisResult;
}

const InfographicDisplay: React.FC<InfographicDisplayProps> = ({ result }) => {
  const getVisualizationData = () => {
    const trustFactors = [
      { name: 'Source Reliability', value: Math.min(90, result.credibilityScore + 15) },
      { name: 'Content Quality', value: result.credibilityScore },
      { name: 'Fact Verification', value: Math.max(10, result.credibilityScore - 10) },
      { name: 'Bias Detection', value: 100 - (result.biasLevel === 'high' ? 70 : result.biasLevel === 'moderate' ? 40 : 15) }
    ];

    const riskFactors = [
      { name: 'Emotional Language', risk: result.biasLevel === 'high' ? 85 : result.biasLevel === 'moderate' ? 45 : 15 },
      { name: 'Missing Sources', risk: result.sources.length < 2 ? 70 : 20 },
      { name: 'Sensational Claims', risk: result.classification === 'fake' ? 90 : result.classification === 'misleading' ? 50 : 10 }
    ];

    return { trustFactors, riskFactors };
  };

  const { trustFactors, riskFactors } = getVisualizationData();

  const getClassificationIcon = () => {
    switch (result.classification) {
      case 'credible':
        return <CheckCircle className="h-8 w-8 text-green-600" />;
      case 'misleading':
        return <AlertTriangle className="h-8 w-8 text-orange-600" />;
      case 'fake':
        return <XCircle className="h-8 w-8 text-red-600" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200/50">
      <div className="flex items-center mb-6">
        <BarChart3 className="h-6 w-6 text-blue-600 mr-3" />
        <h4 className="text-xl font-bold text-gray-900">Visual Analysis</h4>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Trust Factors Chart */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 border border-green-200/50">
          <h5 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
            Trust Factors
          </h5>
          <div className="space-y-4">
            {trustFactors.map((factor, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{factor.name}</span>
                  <span className="text-sm font-bold text-green-600">{factor.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${factor.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Factors Chart */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 border border-orange-200/50">
          <h5 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 text-orange-600 mr-2" />
            Risk Factors
          </h5>
          <div className="space-y-4">
            {riskFactors.map((factor, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{factor.name}</span>
                  <span className="text-sm font-bold text-red-600">{factor.risk}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-400 to-red-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${factor.risk}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Classification Summary */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200/50">
        <div className="flex items-center justify-center mb-4">
          {getClassificationIcon()}
        </div>
        <h5 className="text-center text-xl font-bold text-gray-900 mb-2">
          Classification: {result.classification.toUpperCase()}
        </h5>
        <div className="text-center">
          <div className="inline-flex items-center space-x-4 bg-white rounded-full px-6 py-3 shadow-sm">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{result.credibilityScore}%</p>
              <p className="text-xs text-gray-600">Credibility</p>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <p className={`text-2xl font-bold capitalize ${
                result.biasLevel === 'low' ? 'text-green-600' 
                : result.biasLevel === 'moderate' ? 'text-orange-600' 
                : 'text-red-600'
              }`}>
                {result.biasLevel}
              </p>
              <p className="text-xs text-gray-600">Bias Level</p>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{result.sources.length}</p>
              <p className="text-xs text-gray-600">Sources</p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white border-2 border-green-200 rounded-lg p-4 text-center">
          <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-2" />
          <p className="text-sm font-medium text-gray-900">Strengths</p>
          <p className="text-xs text-gray-600 mt-1">
            {result.sources.length > 1 ? 'Multiple sources cited' : 'Content structure is clear'}
          </p>
        </div>
        <div className="bg-white border-2 border-orange-200 rounded-lg p-4 text-center">
          <AlertTriangle className="h-6 w-6 text-orange-600 mx-auto mb-2" />
          <p className="text-sm font-medium text-gray-900">Concerns</p>
          <p className="text-xs text-gray-600 mt-1">
            {result.biasLevel === 'high' ? 'High bias detected' : 'Moderate verification needed'}
          </p>
        </div>
        <div className="bg-white border-2 border-blue-200 rounded-lg p-4 text-center">
          <PieChart className="h-6 w-6 text-blue-600 mx-auto mb-2" />
          <p className="text-sm font-medium text-gray-900">Overall</p>
          <p className="text-xs text-gray-600 mt-1">
            {result.credibilityScore >= 70 ? 'Trustworthy content' 
            : result.credibilityScore >= 40 ? 'Proceed with caution'
            : 'High risk content'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfographicDisplay;
