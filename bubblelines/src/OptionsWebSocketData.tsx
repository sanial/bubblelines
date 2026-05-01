import { useState, useEffect, useRef } from 'react';
import { WebSocketMessage } from './types/polygon';

interface OptionsWebSocketDataProps {
  wsUrl?: string;
}

type ConnectionStatus = 'disconnected' | 'connected' | 'error';

function OptionsWebSocketData({ wsUrl = 'wss://delayed.polygon.io/options' }: OptionsWebSocketDataProps): JSX.Element {
  const [data, setData] = useState<WebSocketMessage[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_POLYGON_API_KEY;
    
    if (!apiKey) {
      console.error('VITE_POLYGON_API_KEY is not set');
      setConnectionStatus('error');
      return;
    }

    // Use browser's native WebSocket API
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('WebSocket connection established');
      setConnectionStatus('connected');
      
      // Authenticate with Polygon
      ws.send(JSON.stringify({ action: 'auth', params: apiKey }));
      
      // Subscribe to options aggregates
      ws.send(JSON.stringify({ action: 'subscribe', params: 'AM.*' }));
    };

    ws.onmessage = (event: MessageEvent) => {
      try {
        const messages: WebSocketMessage[] = JSON.parse(event.data);
        
        // Handle array of messages
        if (Array.isArray(messages)) {
          messages.forEach((msg) => {
            if (msg.ev === 'status') {
              console.log('Status Update:', msg.message);
            } else {
              setData((prevData) => [...prevData, msg]);
            }
          });
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    ws.onclose = () => {
      console.log('WebSocket connection closed');
      setConnectionStatus('disconnected');
    };

    ws.onerror = (error: Event) => {
      console.error('WebSocket error:', error);
      setConnectionStatus('error');
    };

    // Cleanup function to close WebSocket on unmount
    return () => {
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    };
  }, [wsUrl]);

  return (
    <div>
      <h2>Options WebSocket Data</h2>
      <p>Connection Status: <strong>{connectionStatus}</strong></p>
      
      {data.length === 0 ? (
        <p>Waiting for data...</p>
      ) : (
        <ul style={{ maxHeight: '400px', overflow: 'auto' }}>
          {data.slice(-50).map((item, index) => (
            <li key={index}>
              <pre>{JSON.stringify(item, null, 2)}</pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OptionsWebSocketData;

// Made with Bob
