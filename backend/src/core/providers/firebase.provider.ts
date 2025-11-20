import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import googleCredentials from '../../../google.json';

export const FIREBASE_APP = Symbol('FIREBASE_APP');

const factory = (configService: ConfigService) => {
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
