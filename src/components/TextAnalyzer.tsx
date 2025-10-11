import React, { useState } from 'react';
import { Search, FileText, Globe, AlertCircle, Loader } from 'lucide-react';
import { AnalysisResult } from '../App';
import { OpenAIService } from '../services/openai';

interface TextAnalyzerProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

const TextAnalyzer: React.FC<TextAnalyzerProps> = ({ onAnalysisComplete }) => {
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'text' | 'url'>('text');

  // Real AI analysis using OpenAI APIs
  const analyzeContent = async (text: string): Promise<AnalysisResult> => {
    try {
      // Use OpenAI GPT-4 for real analysis
      const analysis = await OpenAIService.analyzeContent(text);
      
      // Generate infographic using DALL-E
      let infographicUrl: string | undefined;
      try {
        infographicUrl = await OpenAIService.generateInfographic(analysis, text);
      } catch (error) {
        console.warn('Failed to generate infographic:', error);
      }

      return {
        id: Date.now().toString(),
        content: text,
        type: 'text',
        credibilityScore: analysis.credibilityScore,
        biasLevel: analysis.biasLevel,
        classification: analysis.classification,
        sources: analysis.sources,
        explanation: analysis.explanation,
        timestamp: new Date(),
        infographic: infographicUrl
      };
    } catch (error) {
      console.error('Analysis failed:', error);
      throw error;
    }
  };

  const handleAnalyze = async () => {
    const textToAnalyze = activeTab === 'text' ? content : url;
    if (!textToAnalyze.trim()) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeContent(textToAnalyze);
      onAnalysisComplete(result);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Analysis failed: ${errorMessage}`);
      console.error('Analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const exampleTexts = [
    "BREAKING: Scientists discover shocking truth about climate change that will change everything!!! The government doesn't want you to know this!!!",
    "According to a peer-reviewed study published in Nature Climate Change, researchers at MIT have found evidence suggesting that carbon emissions may be affecting ocean temperatures more rapidly than previously estimated.",
    "You won't believe what this celebrity said about vaccines! Doctors hate this one simple trick that Big Pharma doesn't want you to know!"
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl w-fit mx-auto mb-4">
          <Search className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Text Analysis</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Analyze articles, posts, or any text content for misinformation, bias, and credibility using advanced AI.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
            activeTab === 'text'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          <FileText className="h-5 w-5 inline mr-2" />
          Analyze Text
        </button>
        <button
          onClick={() => setActiveTab('url')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
            activeTab === 'url'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          <Globe className="h-5 w-5 inline mr-2" />
          Analyze URL
        </button>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-200/50">
        {activeTab === 'text' ? (
          <div>
            <label htmlFor="content" className="block text-lg font-semibold text-gray-900 mb-4">
              Paste your content here:
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste the article, social media post, or any text content you want to analyze..."
              className="w-full h-64 p-4 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        ) : (
          <div>
            <label htmlFor="url" className="block text-lg font-semibold text-gray-900 mb-4">
              Enter article or webpage URL:
            </label>
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/article"
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || (!content.trim() && !url.trim())}
          className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
        >
          {isAnalyzing ? (
            <>
              <Loader className="h-6 w-6 animate-spin" />
              <span>Analyzing with AI...</span>
            </>
          ) : (
            <>
              <Search className="h-6 w-6" />
              <span>Analyze with AI</span>
            </>
          )}
        </button>
      </div>

      {/* Example Texts */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200/50">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <AlertCircle className="h-6 w-6 mr-2 text-blue-600" />
          Try These Examples
        </h3>
        <p className="text-gray-600 mb-6">
          Click on any example below to see how GPT-4 analyzes different types of content:
        </p>
        <div className="space-y-4">
          {exampleTexts.map((example, index) => (
            <div
              key={index}
              onClick={() => {
                setActiveTab('text');
                setContent(example);
              }}
              className="bg-white p-4 rounded-lg border border-gray-200 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <p className="text-sm text-gray-700 flex-1 mr-4">"{example}"</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  index === 0 || index === 2
                    ? 'bg-red-100 text-red-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {index === 0 || index === 2 ? 'Likely Fake' : 'Likely Credible'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* API Key Notice */}
      {!import.meta.env.VITE_OPENAI_API_KEY && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mt-8">
          <div className="flex items-center mb-3">
            <AlertCircle className="h-6 w-6 text-yellow-600 mr-2" />
            <h3 className="text-lg font-semibold text-yellow-800">OpenAI API Key Required</h3>
          </div>
          <p className="text-yellow-700 mb-4">
            To use real AI analysis, you need to add your OpenAI API key to the environment variables.
          </p>
          <div className="bg-yellow-100 rounded-lg p-4">
            <p className="text-sm text-yellow-800 font-mono">
              VITE_OPENAI_API_KEY=your_api_key_here
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TextAnalyzer;