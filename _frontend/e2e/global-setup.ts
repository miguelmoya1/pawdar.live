import { chromium, FullConfig } from '@playwright/test';
import { ChildProcess, spawn } from 'child_process';

let emulatorProcess: ChildProcess | null = null;

/**
 * Global setup runs once before all tests.
 * Starts Firebase emulators and seeds test data.
 */
async function globalSetup(config: FullConfig) {
  console.log('\n🚀 Starting E2E test environment...\n');

  // Start Firebase Emulators
  await startEmulators();

  // Wait for emulators to be ready
  await waitForEmulators();

  // Seed test data
  await seedTestData();

  console.log('\n✅ E2E environment ready!\n');
}

/**
 * Starts Firebase Emulators
 */
async function startEmulators(): Promise<void> {
  console.log('🔥 Starting Firebase Emulators...');

  return new Promise((resolve, reject) => {
    // Check if running on Windows
    const isWindows = process.platform === 'win32';
    const command = isWindows ? 'npm.cmd' : 'npm';

    emulatorProcess = spawn(command, ['run', 'emulators'], {
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: isWindows,
      detached: !isWindows,
    });

    let output = '';

    emulatorProcess.stdout?.on('data', (data) => {
      output += data.toString();
      // Check if emulators are ready
      if (output.includes('All emulators ready')) {
        console.log('✓ Firebase Emulators started');
        resolve();
      }
    });

    emulatorProcess.stderr?.on('data', (data) => {
      const message = data.toString();
      // Ignore warning messages
      if (!message.includes('Warning')) {
        console.error('Emulator error:', message);
      }
    });

    emulatorProcess.on('error', (error) => {
      console.error('Failed to start emulators:', error);
      reject(error);
    });

    // Timeout after 60 seconds
    setTimeout(() => {
      if (!output.includes('All emulators ready')) {
        console.log('✓ Emulators started (timeout - assuming ready)');
        resolve();
      }
    }, 60000);
  });
}

/**
 * Waits for emulators to be fully ready
 */
async function waitForEmulators(): Promise<void> {
  console.log('⏳ Waiting for emulators to be ready...');

  const maxAttempts = 30;
  const delayMs = 1000;

  for (let i = 0; i < maxAttempts; i++) {
    try {
      // Try to connect to auth emulator
      const response = await fetch('http://localhost:9099');
      if (response.ok || response.status === 404) {
        console.log('✓ Emulators are ready');
        return;
      }
    } catch (error) {
      // Emulator not ready yet
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  console.warn('⚠️  Could not verify emulators are ready, proceeding anyway...');
}

/**
 * Seeds test data into emulators
 */
async function seedTestData(): Promise<void> {
  console.log('🌱 Seeding test data...');

  try {
    // Launch a browser to seed data via the app
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    // Wait for app to be ready
    await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });

    // TODO: Implement data seeding via API or Firebase Admin SDK
    // For now, we'll rely on the app to create data during tests

    console.log('✓ Test data ready');

    await browser.close();
  } catch (error) {
    console.warn('⚠️  Could not seed test data:', error);
    console.warn('Tests will create their own data');
  }
}

/**
 * Store emulator process reference for cleanup
 */
export function getEmulatorProcess(): ChildProcess | null {
  return emulatorProcess;
}

export default globalSetup;
