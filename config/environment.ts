/**
 * Environment configuration.
 * Loads the correct .env.<ENV> file from the config/ folder.
 * Set ENV via: command line, pipeline variable, or defaults to 'dev'.
 *
 * Usage:
 *   ENV=test npx playwright test        → loads config/.env.test
 *   npx playwright test                 → loads config/.env.dev (default)
 */

import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

export type Environment = 'dev' | 'test';

export interface EnvironmentConfig {
  env: Environment;
  baseURL: string;
  privateBaseURL: string;
}

/** Resolve which .env file to load and inject its variables into process.env */
export const loadEnvFile = (): void => {
  const env = (process.env.ENV || 'dev') as Environment;
  const envFilePath = path.resolve(__dirname, `.env.${env}`);

  if (!fs.existsSync(envFilePath)) {
    throw new Error(
      `Environment file not found: ${envFilePath}\n` +
      `Available: .env.dev, .env.test`
    );
  }

  dotenv.config({ path: envFilePath });
};

/** Read the loaded environment values from process.env */
export const getEnvConfig = (): EnvironmentConfig => {
  const env = (process.env.ENV || 'dev') as Environment;

  return {
    env,
    baseURL: process.env.BASE_URL?.trim() || '',
    privateBaseURL: process.env.PRIVATE_BASE_URL?.trim() || '',
  };
};

export default getEnvConfig;
