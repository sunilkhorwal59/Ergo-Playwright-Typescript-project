import { FullConfig } from '@playwright/test';

/**
 * Global teardown — runs ONCE after all tests complete.
 * Use for: cleanup test data, close DB connections, send notifications, etc.
 */
const globalTeardown = async (_config: FullConfig): Promise<void> => {
  console.log('═══════════════════════════════════════════');
  console.log('  Global Teardown');
  console.log('  All tests completed.');
  console.log('═══════════════════════════════════════════');

  // ── Add cleanup tasks below ──
  // Example: delete test data, revoke tokens, close connections, etc.
};

export default globalTeardown;
