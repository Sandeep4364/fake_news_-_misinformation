import React from 'react';
import { Mic, Send, Shield } from 'lucide-react';
import { useRealtimeAPI } from '../services/realtime';

const RealtimeAnalyzer: React.FC = () => {
  const { isConnected, events, sendEvent } = useRealtimeAPI();
  const [inputText, setInputText] = React.useState('');
  const [isListening, setIsListening] = React.useState(false);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      // Send text input as a conversation update for real-time analysis
      sendEvent({
        type: 'conversation.item.create',
        item: {
          type: 'message',
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: inputText,
            },
          ],
        },
      });
      setInputText('');
    }
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Start real-time audio input (simplified; in full impl, use MediaRecorder)
      sendEvent({
        type: 'session.update',
        session: {
          modalities: ['text', 'audio'],
          instructions: 'Listen to audio and analyze for misinformation in real-time.',
          voice: 'alloy',
          input_audio_format: 'pcm16',
          output_audio_format: 'pcm16',
          input_audio_transcription: {
            model: 'whisper-1',
          },
        },
      });
      // Note: Full audio streaming requires MediaRecorder and base64 encoding; this is placeholder
      console.log('Started listening for real-time analysis');
    } else {
      sendEvent({
        type: 'response.cancel',
      });
      console.log('Stopped listening');
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Shield className="h-8 w-8 text-blue-600" />
        Real-Time Misinformation Analyzer
      </h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={toggleListening}
            className={`p-3 rounded-full transition-all ${
              isListening
                ? 'bg-red-500 text-white'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            <Mic className={`h-6 w-6 ${isConnected ? '' : 'text-gray-400'}`} />
          </button>
          <span className={`text-sm font-medium ${
            isConnected ? 'text-green-600' : 'text-red-600'
          }`}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        
        <div className="mb-4">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message or article snippet for real-time analysis..."
            className="w-full p-3 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500"
            rows={4}
          />
          <button
            onClick={handleSendMessage}
            disabled={!isConnected || !inputText.trim()}
            className="mt-2 bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            Analyze in Real-Time
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Recent Events:</h3>
        <ul className="space-y-2 max-h-96 overflow-y-auto">
          {events.slice(-10).map((event, index) => (
            <li key={index} className="text-sm p-2 bg-white rounded border-l-4 border-blue-500">
              <strong>{event.type}</strong>: {JSON.stringify(event, null, 2)}
            </li>
          ))}
          {events.length === 0 && (
            <li className="text-gray-500 italic">No events yet. Start a conversation!</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default RealtimeAnalyzer;
