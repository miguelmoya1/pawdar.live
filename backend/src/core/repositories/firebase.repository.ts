import { Inject, Injectable } from '@nestjs/common';
import { app, auth } from 'firebase-admin';
import { FIREBASE_APP } from '../providers/firebase.provider';

@Injectable()
export class FirebaseRepository {
  #db: FirebaseFirestore.Firestore;
  #collection: FirebaseFirestore.CollectionReference;
  #firebaseApp: app.App;

  constructor(@Inject(FIREBASE_APP) firebaseApp: app.App) {
    this.#db = firebaseApp.firestore();
    this.#collection = this.#db.collection('<collection_name>');
    this.#firebaseApp = firebaseApp;
  }

  getCollection() {
    return this.#collection;
  }

  getAuth(): auth.Auth {
    return this.#firebaseApp.auth();
  }
}
