import * as Sentry from '@sentry/nestjs';
import { config } from 'dotenv';

config({ path: '.env', quiet: true });

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  sampleRate: 1.0,
  debug: true,
  enabled: true,
  environment: 'DEVELOPMENT',
});
