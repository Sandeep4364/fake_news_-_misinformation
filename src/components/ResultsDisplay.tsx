import React from 'react';
import { AnalysisResult } from '../App';
import { CheckCircle, XCircle, AlertTriangle, Clock, FileText, Video, Headphones, ExternalLink, TrendingUp } from 'lucide-react';
import CredibilityScore from './CredibilityScore';
import InfographicDisplay from './InfographicDisplay';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const getClassificationIcon = () => {
    switch (result.classification) {
      case 'credible':
        return <CheckCircle className="h-6 w-6 text-green-600" />;
      case 'misleading':
        return <AlertTriangle className="h-6 w-6 text-orange-600" />;
      case 'fake':
        return <XCircle className="h-6 w-6 text-red-600" />;
    }
  };

  const getClassificationColor = () => {
    switch (result.classification) {
      case 'credible':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'misleading':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'fake':
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  const getBiasColor = () => {
    switch (result.biasLevel) {
      case 'low':
        return 'text-green-600 bg-green-100';
      case 'moderate':
        return 'text-orange-600 bg-orange-100';
      case 'high':
        return 'text-red-600 bg-red-100';
    }
  };

  const getTypeIcon = () => {
    switch (result.type) {
      case 'text':
        return <FileText className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'audio':
        return <Headphones className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Analysis Results</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>{result.timestamp.toLocaleString()}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Classification */}
          <div className={`p-6 rounded-lg border-2 ${getClassificationColor()}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold">Classification</h4>
              {getClassificationIcon()}
            </div>
            <p className="text-2xl font-bold capitalize">{result.classification}</p>
            <p className="text-sm opacity-75 mt-2">
              {result.classification === 'credible' && 'Information appears trustworthy'}
              {result.classification === 'misleading' && 'Contains potentially misleading elements'}
              {result.classification === 'fake' && 'Likely contains false information'}
            </p>
          </div>

          {/* Credibility Score */}
          <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Credibility Score</h4>
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <CredibilityScore score={result.credibilityScore} size="large" />
          </div>

          {/* Bias Level */}
          <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Bias Level</h4>
              <AlertTriangle className="h-6 w-6 text-gray-600" />
            </div>
            <span className={`inline-flex px-3 py-2 rounded-full text-sm font-medium capitalize ${getBiasColor()}`}>
              {result.biasLevel}
            </span>
            <p className="text-sm text-gray-600 mt-2">
              {result.biasLevel === 'low' && 'Minimal bias detected'}
              {result.biasLevel === 'moderate' && 'Some bias present'}
              {result.biasLevel === 'high' && 'Significant bias detected'}
            </p>
          </div>
        </div>

        {/* Content Type */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          {getTypeIcon()}
          <span className="capitalize font-medium">{result.type} Content</span>
        </div>

        {/* Content Preview */}
        <div className="bg-gray-50 rounded-lg p-6 border">
          <h4 className="font-semibold text-gray-900 mb-3">Content</h4>
          <p className="text-gray-700 leading-relaxed">
            {result.content.length > 500 ? `${result.content.substring(0, 500)}...` : result.content}
          </p>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200/50">
        <h4 className="text-xl font-bold text-gray-900 mb-4">Detailed Analysis</h4>
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <p className="text-gray-700 leading-relaxed">{result.explanation}</p>
        </div>
      </div>

      {/* Sources */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200/50">
        <h4 className="text-xl font-bold text-gray-900 mb-4">Fact-Checking Sources</h4>
        <div className="grid md:grid-cols-2 gap-4">
          {result.sources.map((source, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="font-medium text-gray-900">{source}</span>
              </div>
              <ExternalLink className="h-4 w-4 text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Infographic */}
      {result.infographic ? (
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200/50">
          <h4 className="text-xl font-bold text-gray-900 mb-4">AI-Generated Infographic</h4>
          <div className="text-center">
            <img 
              src={result.infographic} 
              alt="AI-generated analysis infographic"
              className="max-w-full h-auto rounded-lg shadow-md mx-auto"
            />
            <p className="text-sm text-gray-500 mt-4">
              Generated by DALL-E based on the analysis results
            </p>
          </div>
        </div>
      ) : (
        <InfographicDisplay result={result} />
      )}

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 border border-blue-200">
        <h4 className="text-xl font-bold text-gray-900 mb-4">Recommendations</h4>
        <div className="space-y-3">
          {result.classification === 'credible' && (
            <>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">This content appears to be from reliable sources and contains factual information.</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">Safe to share, but always encourage readers to verify information independently.</p>
              </div>
            </>
          )}
          {result.classification === 'misleading' && (
            <>
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">Exercise caution when sharing. Verify claims through multiple reliable sources.</p>
              </div>
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">Consider the source's credibility and check for potential bias or missing context.</p>
              </div>
            </>
          )}
          {result.classification === 'fake' && (
            <>
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">Do not share this content. It likely contains false or fabricated information.</p>
              </div>
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">Report as misinformation if found on social media platforms.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
