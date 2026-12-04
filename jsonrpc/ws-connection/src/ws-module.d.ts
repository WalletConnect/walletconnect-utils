declare module "ws" {
  const WebSocketImpl: new (
    url: string,
    protocols?: string | string[],
    options?: { rejectUnauthorized?: boolean },
  ) => WebSocket;
  export default WebSocketImpl;
}
