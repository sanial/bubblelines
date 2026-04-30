import os
from polygon import WebSocketClient
from polygon.websocket.models import WebSocketMessage, Feed, Market
from typing import List

# Load API key from environment variable
api_key = os.getenv('POLYGON_API_KEY')

if not api_key:
    raise ValueError('POLYGON_API_KEY environment variable is not set')

client = WebSocketClient(
    api_key=api_key,
    feed=Feed.Delayed,
    market=Market.Options
)

# Subscribe to aggregates (per minute)
client.subscribe("AM.*")

def handle_msg(msgs: List[WebSocketMessage]):
    """Handle incoming WebSocket messages"""
    for m in msgs:
        print(m)

# Print messages
client.run(handle_msg)

# Made with Bob
