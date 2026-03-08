import React, { useState, useEffect, useRef } from 'react';

function OptionsWebSocketData() {
  const [realTimeOptionsData, setRealTimeOptionsData] = useState({});
  const websocket = useRef(null); // Use useRef to persist WebSocket object

  useEffect(() => {
    const apiKey = 'kV6pjIifN6xz1IQTYd27kq8TYDfy66wU'; // Replace with your API key
    const wsUrl = `wss://socket.polygon.io/options`; // Options WebSocket URL

    websocket.current = new WebSocket(`${wsUrl}?apiKey=${apiKey}`);

    websocket.current.onopen = () => {
      console.log('WebSocket connection opened');
      // Subscribe to option aggregate streams (example for SPY options minute bars)
      subscribeToAggregates(['O:SPY']); // Example ticker pattern
    };

    websocket.current.onclose = () => {
      console.log('WebSocket connection closed');
    };

    websocket.current.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.ev === 'XA' || message.ev === 'XAS') { // Check for aggregate messages (adjust 'ev' based on stream)
          processAggregateMessage(message);
        } else if (message.ev === 'status') {
          console.log('WebSocket status message:', message); // Handle status messages
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error, event.data);
      }
    };

    websocket.current.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    // Cleanup function to close WebSocket when component unmounts
    return () => {
      if (websocket.current && websocket.current.readyState === WebSocket.OPEN) {
        websocket.current.close();
      }
    };
  }, []); // Run once on component mount

  const subscribeToAggregates = (tickers) => {
    if (websocket.current && websocket.current.readyState === WebSocket.OPEN) {
      tickers.forEach(ticker => {
        const subscribeMessage = {
          action: 'subscribe',
          params: `XA.${ticker}` // Example: Minute aggregates for option ticker pattern
          // You might also use 'XAS' for second aggregates, or other streams.
        };
        websocket.current.send(JSON.stringify(subscribeMessage));
      });
    }
  };

  const processAggregateMessage = (message) => {
    // Example processing of aggregate message (adjust based on actual message structure)
    const ticker = message.sym; // Symbol (option ticker)
    const timestamp = new Date(message.e); // End timestamp of the aggregate
    const open = message.o;
    const high = message.h;
    const low = message.l;
    const close = message.c;
    const volume = message.v;

    setRealTimeOptionsData(prevData => ({
      ...prevData,
      [ticker]: { timestamp, open, high, low, close, volume } // Store data by ticker
    }));
  };

  return (
    <div>
      <h2>Real-time Options Aggregated Data (WebSocket)</h2>
      {Object.keys(realTimeOptionsData).map(ticker => {
        const data = realTimeOptionsData[ticker];
        return (
          <div key={ticker}>
            <h3>{ticker}</h3>
            <p>Timestamp: {data.timestamp.toLocaleString()}</p>
            <p>Open: {data.open}, High: {data.high}, Low: {data.low}, Close: {data.close}, Volume: {data.volume}</p>
          </div>
        );
      })}
    </div>
  );
}

export default OptionsWebSocketData;