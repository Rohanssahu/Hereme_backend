import { env } from '../config/env';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

const COLORS: Record<LogLevel, string> = {
  info: '\x1b[36m', // cyan
  warn: '\x1b[33m', // yellow
  error: '\x1b[31m', // red
  debug: '\x1b[35m', // magenta
};
const RESET = '\x1b[0m';

function write(level: LogLevel, message: string, meta?: unknown): void {
  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] [${level.toUpperCase()}]`;

  if (env.isDevelopment) {
    const color = COLORS[level];
    // eslint-disable-next-line no-console
    console[level === 'debug' ? 'log' : level](`${color}${prefix}${RESET} ${message}`, meta ?? '');
    return;
  }

  // Production: plain, structured, log-shipper friendly.
  const line = JSON.stringify({ timestamp, level, message, ...(meta ? { meta } : {}) });
  // eslint-disable-next-line no-console
  console[level === 'debug' ? 'log' : level](line);
}

export const logger = {
  info: (message: string, meta?: unknown): void => write('info', message, meta),
  warn: (message: string, meta?: unknown): void => write('warn', message, meta),
  error: (message: string, meta?: unknown): void => write('error', message, meta),
  debug: (message: string, meta?: unknown): void => {
    if (env.isDevelopment) write('debug', message, meta);
  },
  /** Stream adapter so morgan can pipe HTTP access logs through this logger. */
  stream: {
    write: (message: string): void => write('info', message.trim()),
  },
};
