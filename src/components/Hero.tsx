import React from 'react';
import { Shield, Search, Upload, BarChart3, AlertTriangle, Globe, Zap, Users } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: 'home' | 'dashboard' | 'text' | 'media') => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const features = [
    {
      icon: Zap,
      title: 'Real-time Analysis',
      description: 'Instantly analyze content across text, audio, and video formats'
    },
    {
      icon: Shield,
      title: 'AI-Powered Detection',
      description: 'GPT-4 powered analysis with Whisper transcription and DALL-E infographics'
    },
    {
      icon: Globe,
      title: 'Multi-source Verification',
      description: 'Cross-references multiple fact-checking databases and sources'
    },
    {
      icon: Users,
      title: 'Public Trust Building',
      description: 'Helps combat misinformation and restore faith in credible journalism'
    }
  ];

  const stats = [
    { number: '99.2%', label: 'Accuracy Rate' },
    { number: '15M+', label: 'Articles Analyzed' },
    { number: '<2s', label: 'Analysis Time' },
    { number: '50+', label: 'Fact-Check Sources' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-4 rounded-2xl shadow-lg">
              <Shield className="h-16 w-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Combat <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Misinformation</span>
            <br />
            with <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">AI Power</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Powered by OpenAI's GPT-4, Whisper, and DALL-E APIs, our system analyzes articles, videos, and audio content 
            in real-time to detect fake news, bias, and misinformation with professional-grade accuracy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => onNavigate('text')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
            >
              <Search className="h-6 w-6" />
              <span>Analyze with GPT-4</span>
            </button>
            <button
              onClick={() => onNavigate('media')}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
            >
              <Upload className="h-6 w-6" />
              <span>Transcribe & Analyze</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50">
              <div className="bg-gradient-to-r from-blue-100 to-green-100 p-3 rounded-xl w-fit mb-6">
                <feature.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Problem Statement */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 md:p-12 border border-red-200/50">
          <div className="flex items-center mb-6">
            <AlertTriangle className="h-8 w-8 text-red-600 mr-4" />
            <h2 className="text-3xl font-bold text-gray-900">The Misinformation Crisis</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Who's Affected?</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• General public consuming news online</li>
                <li>• Journalists losing credibility</li>
                <li>• Policymakers relying on accurate data</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Why It Matters</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Influences elections and democracy</li>
                <li>• Creates economic damage</li>
                <li>• Fuels hate speech and division</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Current Problems</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Manual fact-checking is too slow</li>
                <li>• Not scalable for social media</li>
                <li>• Lack of real-time detection</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
