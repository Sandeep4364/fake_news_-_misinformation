import { useEffect, useRef, useState } from 'react';

interface RealtimeEvent {
  type: string;
  session?: {
    type: string;
    instructions?: string;
  };
  // Add more event types as needed
}

export const useRealtimeAPI = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [events, setEvents] = useState<RealtimeEvent[]>([]);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!apiKey || apiKey === 'dummy-key-for-development') {
      console.warn('OpenAI API key not configured for Realtime API');
      return;
    }

    const url = 'wss://api.openai.com/v1/realtime?model=gpt-realtime';
    const ws = new WebSocket(url, [
      'realtime',
      `openai-insecure-api-key.${apiKey}`,
      // Optional: add organization and project if available
      ...(import.meta.env.VITE_OPENAI_ORG_ID && import.meta.env.VITE_OPENAI_ORG_ID !== 'your_org_id_here' ? [`openai-organization.${import.meta.env.VITE_OPENAI_ORG_ID}`] : []),
    ]);

    wsRef.current = ws;

    ws.onopen = () => {
      console.log('Connected to OpenAI Realtime API');
      setIsConnected(true);

      // Send initial session update
      ws.send(JSON.stringify({
        type: 'session.update',
        session: {
          type: 'realtime',
          instructions: 'You are a fact-checker for misinformation. Analyze content in real-time for credibility and bias.',
        },
      }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Received Realtime event:', data);
      setEvents(prev => [...prev, data]);
    };

    ws.onclose = () => {
      console.log('Disconnected from OpenAI Realtime API');
      setIsConnected(false);
    };

    ws.onerror = (error) => {
      console.error('Realtime API error:', error);
    };

    return () => {
      ws.close();
    };
  }, []);

  const sendEvent = (event: any) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(event));
    } else {
      console.warn('WebSocket not connected');
    }
  };

  return { isConnected, events, sendEvent };
};
