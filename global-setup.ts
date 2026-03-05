import { FullConfig } from '@playwright/test';
import { getEnvConfig } from './config/environment';

/**
 * Global setup — runs ONCE before all tests.
 * Use for: health checks, auth state, test-data seeding, etc.
 */
const globalSetup = async (config: FullConfig): Promise<void> => {
  const envConfig = getEnvConfig();

  console.log('═══════════════════════════════════════════');
  console.log(`  Global Setup`);
  console.log(`  Environment : ${envConfig.env}`);
  console.log(`  Base URL    : ${envConfig.baseURL}`);
  console.log(`  Workers     : ${config.workers}`);
  console.log(`  Projects    : ${config.projects.map((p) => p.name).join(', ')}`);
  console.log('═══════════════════════════════════════════');

  // ── Health check: verify the target site is reachable ──
  try {
    const response = await fetch(envConfig.baseURL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    console.log(`  Health check: OK (${response.status})`);
  } catch (error) {
    console.error(`  Health check FAILED: ${envConfig.baseURL}`);
    console.error(`  Error: ${error}`);
    throw new Error(`Target site unreachable: ${envConfig.baseURL}. Aborting tests.`);
  }

  // ── Add more global setup tasks below ──
  // Example: seed test data, generate auth storageState, etc.
};

export default globalSetup;
