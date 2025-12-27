import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const FIREBASE_APP = Symbol('FIREBASE_APP');

const getGoogleCredentials = (): admin.ServiceAccount | null => {
  // Try multiple paths to find the credentials file
  const possiblePaths = [
    join(process.cwd(), 'google.json'),
    join(__dirname, '../../../google.json'),
  ];

  for (const credentialsPath of possiblePaths) {
    if (existsSync(credentialsPath)) {
      return JSON.parse(readFileSync(credentialsPath, 'utf-8'));
    }
  }
  return null;
};

const factory = (configService: ConfigService) => {
  const nodeEnv = configService.get<string>('NODE_ENV');
  const isDev = nodeEnv === 'development' || !nodeEnv;

  if (isDev) {
    // Use host.docker.internal when running in Docker, localhost otherwise
    const emulatorHost = process.env['DOCKER_ENV']
      ? 'host.docker.internal:9099'
      : 'localhost:9099';
    process.env['FIREBASE_AUTH_EMULATOR_HOST'] = emulatorHost;
    console.log(
      `[Firebase] Using emulator at ${emulatorHost} (DOCKER_ENV=${process.env['DOCKER_ENV'] || 'false'})`,
    );
    // Initialize without credentials in dev to use emulator
    return admin.initializeApp({
      projectId: configService.get('PROJECT_ID') || 'pawdar-6379f',
      storageBucket: `${configService.get('PROJECT_ID')}.appspot.com`,
    });
  }

  const credentials = getGoogleCredentials();
  if (!credentials) {
    throw new Error(
      'google.json not found. Required for production environment.',
    );
  }

  return admin.initializeApp({
    credential: admin.credential.cert(credentials),
    storageBucket: `${configService.get('PROJECT_ID')}.appspot.com`,
  });
};

export const firebaseProvider: Provider = {
  provide: FIREBASE_APP,
  useFactory: factory,
  inject: [ConfigService],
};
