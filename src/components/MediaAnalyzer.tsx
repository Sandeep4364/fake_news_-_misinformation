import React, { useState, useRef } from 'react';
import { Upload, FileVideo, FileAudio, Loader, Play, Pause, Volume2 } from 'lucide-react';
import { AnalysisResult } from '../App';
import { OpenAIService } from '../services/openai';

interface MediaAnalyzerProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

const MediaAnalyzer: React.FC<MediaAnalyzerProps> = ({ onAnalysisComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Real transcription using Whisper API
  const transcribeMedia = async (file: File): Promise<string> => {
    try {
      return await OpenAIService.transcribeMedia(file);
    } catch (error) {
      console.error('Transcription failed:', error);
      throw new Error('Failed to transcribe media file. Please check your OpenAI API key.');
    }
  };

  // Real analysis using OpenAI GPT-4
  const analyzeTranscription = async (text: string, mediaType: 'video' | 'audio'): Promise<AnalysisResult> => {
    try {
      // Use OpenAI GPT-4 for analysis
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
        type: mediaType,
        credibilityScore: analysis.credibilityScore,
        biasLevel: analysis.biasLevel,
        classification: analysis.classification,
        sources: analysis.sources,
        explanation: `${analysis.explanation} (Transcribed from ${mediaType} content using Whisper API)`,
        timestamp: new Date(),
        infographic: infographicUrl
      };
    } catch (error) {
      console.error('Analysis failed:', error);
      throw error;
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setTranscription('');
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    try {
      // Step 1: Transcribe media
      const transcribedText = await transcribeMedia(file);
      setTranscription(transcribedText);
      
      // Step 2: Analyze transcription
      const mediaType = file.type.startsWith('video/') ? 'video' : 'audio';
      const result = await analyzeTranscription(transcribedText, mediaType);
      
      onAnalysisComplete(result);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Analysis failed: ${errorMessage}`);
      console.error('Media analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const togglePlayback = () => {
    if (file?.type.startsWith('audio/') && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else if (file?.type.startsWith('video/') && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 p-3 rounded-xl w-fit mx-auto mb-4">
          <Upload className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Media Analysis</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Upload audio or video files to transcribe and analyze for misinformation using our advanced AI system.
        </p>
      </div>

      {/* File Upload */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-200/50">
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-green-400 transition-colors duration-200">
          <input
            type="file"
            accept="audio/*,video/*"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            {file ? (
              <div>
                <div className="bg-green-100 p-3 rounded-xl w-fit mx-auto mb-4">
                  {file.type.startsWith('video/') ? (
                    <FileVideo className="h-8 w-8 text-green-600" />
                  ) : (
                    <FileAudio className="h-8 w-8 text-green-600" />
                  )}
                </div>
                <p className="text-lg font-semibold text-gray-900 mb-2">{file.name}</p>
                <p className="text-gray-500 mb-4">{formatFileSize(file.size)}</p>
                <p className="text-sm text-gray-600">Click to select a different file</p>
              </div>
            ) : (
              <div>
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-semibold text-gray-900 mb-2">Upload Media File</p>
                <p className="text-gray-500 mb-4">Support for MP4, MOV, MP3, WAV, and more</p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                  Choose File
                </button>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Media Preview */}
      {file && (
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-200/50">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Media Preview</h3>
          
          {file.type.startsWith('video/') ? (
            <div className="relative">
              <video
                ref={videoRef}
                src={URL.createObjectURL(file)}
                className="w-full max-w-2xl mx-auto rounded-lg"
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            </div>
          ) : (
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8">
              <audio
                ref={audioRef}
                src={URL.createObjectURL(file)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="hidden"
              />
              <div className="flex items-center justify-center space-x-6">
                <button
                  onClick={togglePlayback}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white p-4 rounded-full transition-all duration-200 transform hover:scale-105"
                >
                  {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                </button>
                <div className="text-center">
                  <Volume2 className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Audio File Ready</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Transcription Preview */}
      {transcription && (
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-200/50">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Transcription</h3>
          <div className="bg-gray-50 rounded-lg p-6 border">
            <p className="text-gray-700 leading-relaxed">{transcription}</p>
          </div>
        </div>
      )}

      {/* Analyze Button */}
      {file && (
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
        >
          {isAnalyzing ? (
            <>
              <Loader className="h-6 w-6 animate-spin" />
              <span>
                {transcription ? 'Analyzing with GPT-4...' : 'Transcribing with Whisper...'}
              </span>
            </>
          ) : (
            <>
              <Upload className="h-6 w-6" />
              <span>Analyze with AI</span>
            </>
          )}
        </button>
      )}

      {/* Info Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 mt-8 border border-blue-200/50">
        <h3 className="text-xl font-bold text-gray-900 mb-4">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-white p-3 rounded-xl w-fit mx-auto mb-3">
              <Upload className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">1. Upload Media</h4>
            <p className="text-gray-600 text-sm">Upload your audio or video file for analysis</p>
          </div>
          <div className="text-center">
            <div className="bg-white p-3 rounded-xl w-fit mx-auto mb-3">
              <FileAudio className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">2. Whisper Transcription</h4>
            <p className="text-gray-600 text-sm">Whisper API converts speech to text with high accuracy</p>
          </div>
          <div className="text-center">
            <div className="bg-white p-3 rounded-xl w-fit mx-auto mb-3">
              <Volume2 className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">3. GPT-4 Analysis</h4>
            <p className="text-gray-600 text-sm">GPT-4 analyzes transcribed content for credibility</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaAnalyzer;