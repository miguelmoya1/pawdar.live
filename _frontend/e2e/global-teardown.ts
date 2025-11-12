import { FullConfig } from '@playwright/test';
import { getEmulatorProcess } from './global-setup';

/**
 * Global teardown runs once after all tests.
 * Stops Firebase emulators.
 */
async function globalTeardown(_config: FullConfig) {
  console.log('\n🧹 Cleaning up E2E test environment...\n');

  const emulatorProcess = getEmulatorProcess();

  if (emulatorProcess) {
    console.log('🔥 Stopping Firebase Emulators...');

    try {
      // On Windows, we need to kill the entire process tree
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', emulatorProcess.pid!.toString(), '/f', '/t']);
      } else {
        // On Unix, kill the process group
        process.kill(-emulatorProcess.pid!, 'SIGTERM');
      }

      // Wait a bit for graceful shutdown
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log('✓ Firebase Emulators stopped');
    } catch (error) {
      console.error('Error stopping emulators:', error);
      // Force kill if graceful shutdown failed
      try {
        emulatorProcess.kill('SIGKILL');
      } catch (killError) {
        console.error('Could not kill emulator process:', killError);
      }
    }
  }

  console.log('\n✅ E2E cleanup complete!\n');
}

function spawn(command: string, args: string[]) {
  const { spawn: nodeSpawn } = require('child_process');
  return nodeSpawn(command, args, { stdio: 'ignore' });
}

export default globalTeardown;
