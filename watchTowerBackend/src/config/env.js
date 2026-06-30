import dotenv from 'dotenv';

dotenv.config();

const required = ['JWT_SECRET'];

for (const key of required) {
  if (!process.env[key] && process.env.NODE_ENV === 'production') {
    console.warn(`Warning: Missing environment variable ${key}. Using fallback defaults. This is not secure for production.`);
  }
}

if (!process.env.MONGO_URI && process.env.NODE_ENV === 'production') {
  console.warn('Warning: MONGO_URI is not set. WatchTower will run with in-memory storage instead of MongoDB. Data will not persist between restarts.');
}

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5173'),
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/watchtower',
  jwtSecret: process.env.JWT_SECRET || 'development-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  openAiApiKey: process.env.OPENAI_API_KEY || '',
  openAiModel: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || 'WatchTower Alerts <alerts@example.com>'
  },
  alertRiskThreshold: Number(process.env.ALERT_RISK_THRESHOLD || 70)
};
