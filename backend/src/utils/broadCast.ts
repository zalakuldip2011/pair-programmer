import WebSocket from "ws";
import type { RoomServerMessage } from "../../../shared/roomProtocol";
import type { RoomManagerApi } from "../rooms/RoomManager";

export function broadcast(
  roomManager: RoomManagerApi,
  roomId: string,
  message: RoomServerMessage,
  excludeSocket?: WebSocket
): void {
  const serialized = JSON.stringify(message);
  for (const socket of roomManager.getConnectedSockets(roomId)) {
    if (socket !== excludeSocket && socket.readyState === WebSocket.OPEN) {
      socket.send(serialized);
    }
  }
}
