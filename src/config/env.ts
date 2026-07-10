import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
  mongoUri: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  corsOrigin: string;
  geminiApiKey: string | undefined;
  isProduction: boolean;
  isDevelopment: boolean;
}

/**
 * Reads a required env var or throws at boot time.
 * Fail-fast: a missing secret should never surface as a runtime bug later.
 */
function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function loadEnv(): EnvConfig {
  const nodeEnv = (process.env.NODE_ENV ?? 'development') as EnvConfig['nodeEnv'];

  return {
    nodeEnv,
    port: Number(process.env.PORT ?? 5000),
    mongoUri: requireEnv('MONGODB_URI'),
    jwtSecret: requireEnv('JWT_SECRET'),
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
    corsOrigin: process.env.CORS_ORIGIN ?? '*',
    geminiApiKey: process.env.GEMINI_API_KEY,
    isProduction: nodeEnv === 'production',
    isDevelopment: nodeEnv === 'development',
  };
}

export const env = loadEnv();
