import React from 'react';
import { AnalysisResult } from '../App';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle, Clock, FileText } from 'lucide-react';
import CredibilityScore from './CredibilityScore';
import ResultsDisplay from './ResultsDisplay';

interface DashboardProps {
  results: AnalysisResult[];
  currentResult: AnalysisResult | null;
  onResultSelect: (result: AnalysisResult) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ results, currentResult, onResultSelect }) => {
  const stats = {
    total: results.length,
    credible: results.filter(r => r.classification === 'credible').length,
    misleading: results.filter(r => r.classification === 'misleading').length,
    fake: results.filter(r => r.classification === 'fake').length,
    avgScore: results.length > 0 ? Math.round(results.reduce((sum, r) => sum + r.credibilityScore, 0) / results.length) : 0
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats Overview */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
          <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
          Analysis Dashboard
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Analyses</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Credible</p>
                <p className="text-2xl font-bold text-green-600">{stats.credible}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Misleading</p>
                <p className="text-2xl font-bold text-orange-600">{stats.misleading}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Fake News</p>
                <p className="text-2xl font-bold text-red-600">{stats.fake}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg. Score</p>
                <p className="text-2xl font-bold text-blue-600">{stats.avgScore}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Analyses */}
        <div className="lg:col-span-1">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Analyses</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {results.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No analyses yet. Start by analyzing some content!</p>
              </div>
            ) : (
              results.map((result) => (
                <div
                  key={result.id}
                  onClick={() => onResultSelect(result)}
                  className={`bg-white rounded-lg p-4 cursor-pointer transition-all duration-200 border-2 ${
                    currentResult?.id === result.id 
                      ? 'border-blue-500 shadow-lg' 
                      : 'border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      result.classification === 'credible' 
                        ? 'bg-green-100 text-green-800'
                        : result.classification === 'misleading'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {result.classification.toUpperCase()}
                    </span>
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {result.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2 mb-2">
                    {result.content.substring(0, 100)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 capitalize">{result.type}</span>
                    <div className="flex items-center">
                      <span className="text-xs text-gray-500 mr-2">Score:</span>
                      <span className={`text-sm font-semibold ${
                        result.credibilityScore >= 70 ? 'text-green-600' 
                        : result.credibilityScore >= 40 ? 'text-orange-600' 
                        : 'text-red-600'
                      }`}>
                        {result.credibilityScore}%
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Detailed Results */}
        <div className="lg:col-span-2">
          {currentResult ? (
            <ResultsDisplay result={currentResult} />
          ) : results.length > 0 ? (
            <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select an analysis from the left to view detailed results</p>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No analyses to display. Start analyzing content to see results here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
