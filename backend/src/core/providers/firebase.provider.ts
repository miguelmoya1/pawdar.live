import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import googleCredentials from '../../../google.json';

export const FIREBASE_APP = Symbol('FIREBASE_APP');

const factory = (configService: ConfigService) => {
  const nodeEnv = configService.get<string>('NODE_ENV');
  const isDev = nodeEnv === 'development' || !nodeEnv;

  if (isDev) {
    process.env['FIREBASE_AUTH_EMULATOR_HOST'] = 'localhost:9099';
    // Initialize without credentials in dev to use emulator
    return admin.initializeApp({
      projectId: configService.get('PROJECT_ID') || 'pawdar-6379f',
      storageBucket: `${configService.get('PROJECT_ID')}.appspot.com`,
    });
  }

  return admin.initializeApp({
    credential: admin.credential.cert(
      googleCredentials as admin.ServiceAccount,
    ),
    storageBucket: `${configService.get('PROJECT_ID')}.appspot.com`,
  });
};

export const firebaseProvider: Provider = {
  provide: FIREBASE_APP,
  useFactory: factory,
  inject: [ConfigService],
};
