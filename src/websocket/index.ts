import type { Server as HttpServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { URL } from 'url';
import { verifyToken } from '../utils/jwt';
import { logger } from '../utils/logger';

export interface AuthenticatedWebSocket extends WebSocket {
  userId?: string;
  isAlive?: boolean;
}

const HEARTBEAT_INTERVAL_MS = 30_000;

/**
 * Boots a WebSocket server on top of the existing HTTP server (same port,
 * separate upgrade path). This is intentionally minimal — message routing
 * for Gemini Live / function calling will plug in via `ws.on('message', ...)`
 * as those modules are implemented.
 */
export function initWebSocketServer(httpServer: HttpServer): WebSocketServer {
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: AuthenticatedWebSocket, request) => {
    try {
      const { searchParams } = new URL(request.url ?? '', 'http://localhost');
      const token = searchParams.get('token');
      if (token) {
        ws.userId = verifyToken(token).sub;
      }
    } catch {
      ws.close(4001, 'Invalid or expired token');
      return;
    }

    ws.isAlive = true;
    logger.info('WebSocket client connected', { userId: ws.userId });

    ws.on('pong', () => {
      ws.isAlive = true;
    });

    ws.on('message', (raw) => {
      logger.debug('WebSocket message received', { userId: ws.userId, size: raw.toString().length });
      // TODO: route to gemini / functions modules once implemented.
    });

    ws.on('close', () => {
      logger.info('WebSocket client disconnected', { userId: ws.userId });
    });

    ws.on('error', (error) => {
      logger.error('WebSocket error', error);
    });
  });

  const heartbeat = setInterval(() => {
    wss.clients.forEach((client) => {
      const ws = client as AuthenticatedWebSocket;
      if (ws.isAlive === false) {
        ws.terminate();
        return;
      }
      ws.isAlive = false;
      ws.ping();
    });
  }, HEARTBEAT_INTERVAL_MS);

  wss.on('close', () => clearInterval(heartbeat));

  logger.info('WebSocket server initialized on path /ws');
  return wss;
}

export function broadcast(wss: WebSocketServer, data: unknown): void {
  const payload = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}
