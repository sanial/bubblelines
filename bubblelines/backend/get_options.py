from polygon import WebSocketClient
from polygon.websocket.models import WebSocketMessage, Feed, Market
from typing import List

client = WebSocketClient(
	api_key="kV6pjIifN6xz1IQTYd27kq8TYDfy66wU",
	feed=Feed.Delayed,
	market=Market.Options
	)

# aggregates (per minute)
client.subscribe("AM.*")

def handle_msg(msgs: List[WebSocketMessage]):
    for m in msgs:
        print(m)

# print messages
client.run(handle_msg)