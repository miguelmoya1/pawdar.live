import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

export const FIREBASE_APP = Symbol('FIREBASE_APP');

const factory = (configService: ConfigService) => {
  const firebaseConfig: admin.ServiceAccount = {
    projectId: configService.get('PROJECT_ID'),
    privateKey: configService.get('PRIVATE_KEY'),
    clientEmail: configService.get('CLIENT_EMAIL'),
  };

  return admin.initializeApp({
    credential: admin.credential.cert(firebaseConfig),
    databaseURL: `https://${firebaseConfig.projectId}.firebaseio.com`,
    storageBucket: `${firebaseConfig.projectId}.appspot.com`,
  });
};

export const firebaseProvider: Provider = {
  provide: FIREBASE_APP,
  useFactory: factory,
  inject: [ConfigService],
};
