import { Inject, Injectable } from '@nestjs/common';
import { app, auth } from 'firebase-admin';
import { FIREBASE_APP } from '../providers/firebase.provider';

@Injectable()
export class FirebaseRepository {
  #firebaseApp: app.App;

  constructor(@Inject(FIREBASE_APP) firebaseApp: app.App) {
    firebaseApp.firestore();
    this.#firebaseApp = firebaseApp;
  }

  getAuth(): auth.Auth {
    return this.#firebaseApp.auth();
  }
}
