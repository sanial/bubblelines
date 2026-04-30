const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

// Load API key from environment variable
const APIKEY = process.env.POLYGON_API_KEY;

if (!APIKEY) {
  console.error('Error: POLYGON_API_KEY environment variable is not set');
  process.exit(1);
}

// Use delayed feed (15-min delay) or real-time
const wsUrl = process.env.WS_URL || 'wss://delayed.polygon.io/stocks';
const ws = new WebSocket(wsUrl);

// Connection Opened:
ws.on('open', () => {
  console.log('Connected to Polygon WebSocket!');
  ws.send(`{"action":"auth","params":"${APIKEY}"}`);

  // Subscribe to aggregates (per second)
  ws.send(`{"action":"subscribe","params":"A.*"}`);
  
  // Uncomment to subscribe to specific feeds:
  // ws.send(`{"action":"subscribe","params":"AM.*"}`); // per minute
  // ws.send(`{"action":"subscribe","params":"T.*"}`); // all trades
  // ws.send(`{"action":"subscribe","params":"T.TSLA"}`); // specific ticker trades
  // ws.send(`{"action":"subscribe","params":"Q.*"}`); // all quotes
  // ws.send(`{"action":"subscribe","params":"Q.TSLA"}`); // specific ticker quotes
});

// Per message packet:
ws.on('message', (data) => {
  try {
    const messages = JSON.parse(data);
    messages.forEach((msg) => {
      if (msg.ev === 'status') {
        console.log('Status Update:', msg.message);
      } else {
        console.log(msg);
        
        // Broadcast to all connected WebSocket clients
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(msg));
          }
        });
      }
    });
  } catch (error) {
    console.error('Error parsing message:', error);
  }
});

ws.on('error', (error) => {
  console.error('WebSocket error:', error);
});

ws.on('close', () => {
  console.log('WebSocket connection closed');
});

// Handle WebSocket server connections
wss.on('connection', (clientWs) => {
  console.log('Client connected to WebSocket server');
  
  clientWs.on('close', () => {
    console.log('Client disconnected from WebSocket server');
  });
});

console.log('WebSocket server listening on port 8080');

// Made with Bob
