import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp();

const db = getFirestore();

// Configure Firestore depending on environment: use emulator only when available
const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;
if (emulatorHost) {
  db.settings({
    host: emulatorHost,
    ssl: false,
    ignoreUndefinedProperties: true,
  });
} else {
  db.settings({
    ignoreUndefinedProperties: true,
  });
}

export { db };
