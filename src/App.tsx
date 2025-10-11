import React, { useState } from 'react';
import { Shield, Search, Upload, BarChart3, AlertTriangle, CheckCircle, XCircle, Mic } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import TextAnalyzer from './components/TextAnalyzer';
import MediaAnalyzer from './components/MediaAnalyzer';
import RealtimeAnalyzer from './components/RealtimeAnalyzer';
import ResultsDisplay from './components/ResultsDisplay';

export interface AnalysisResult {
  id: string;
  content: string;
  type: 'text' | 'audio' | 'video';
  credibilityScore: number;
  biasLevel: 'low' | 'moderate' | 'high';
  classification: 'credible' | 'misleading' | 'fake';
  sources: string[];
  explanation: string;
  timestamp: Date;
  infographic?: string;
}

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'text' | 'media' | 'realtime'>('home');
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResults(prev => [result, ...prev]);
    setCurrentResult(result);
    setCurrentView('dashboard');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            results={analysisResults} 
            currentResult={currentResult}
            onResultSelect={setCurrentResult}
          />
        );
      case 'text':
        return <TextAnalyzer onAnalysisComplete={handleAnalysisComplete} />;
      case 'media':
        return <MediaAnalyzer onAnalysisComplete={handleAnalysisComplete} />;
      case 'realtime':
        return <RealtimeAnalyzer />;
      default:
        return <Hero onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      {renderCurrentView()}
      
      {/* Floating Action Buttons */}
      {currentView === 'home' && (
        <div className="fixed bottom-8 right-8 flex flex-col gap-4">
          <button
            onClick={() => setCurrentView('text')}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            title="Text Analysis"
          >
            <Search className="h-6 w-6" />
          </button>
          <button
            onClick={() => setCurrentView('media')}
            className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            title="Media Analysis"
          >
            <Upload className="h-6 w-6" />
          </button>
          <button
            onClick={() => setCurrentView('realtime')}
            className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            title="Real-Time Analysis"
          >
            <Mic className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
