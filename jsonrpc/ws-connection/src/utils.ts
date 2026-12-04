// ts-node only loads this ambient module when the source file points at it.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./ws-module.d.ts" />

type WebSocketConstructor = new (
  url: string,
  protocols?: string | string[],
  options?: { rejectUnauthorized?: boolean },
) => WebSocket;

export const resolveWebSocketImplementation = async (): Promise<WebSocketConstructor> => {
  if (typeof WebSocket !== "undefined") {
    return WebSocket;
  } else if (typeof global !== "undefined" && typeof global.WebSocket !== "undefined") {
    return global.WebSocket;
  } else if (typeof window !== "undefined" && typeof window.WebSocket !== "undefined") {
    return window.WebSocket;
  } else if (typeof self !== "undefined" && typeof self.WebSocket !== "undefined") {
    return self.WebSocket;
  }

  // require() is not defined when the ESM build of this file is evaluated.
  const imported = await import("ws");
  if (typeof imported.default !== "function") {
    throw new Error("Could not load a WebSocket implementation");
  }
  return imported.default;
};

export const hasBuiltInWebSocket = () =>
  typeof WebSocket !== "undefined" ||
  (typeof global !== "undefined" && typeof global.WebSocket !== "undefined") ||
  (typeof window !== "undefined" && typeof window.WebSocket !== "undefined") ||
  (typeof self !== "undefined" && typeof self.WebSocket !== "undefined");

export const isBrowser = () => typeof window !== "undefined";

export const truncateQuery = (wssUrl: string) => wssUrl.split("?")[0];
