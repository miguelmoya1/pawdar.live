import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  getAnalytics,
  provideAnalytics,
  ScreenTrackingService,
  UserTrackingService,
} from '@angular/fire/analytics';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { connectAuthEmulator, getAuth, provideAuth } from '@angular/fire/auth';
import {
  connectDataConnectEmulator,
  DataConnect,
  getDataConnect,
  provideDataConnect,
} from '@angular/fire/data-connect';
import { connectDatabaseEmulator, getDatabase, provideDatabase } from '@angular/fire/database';
import { connectFirestoreEmulator, getFirestore, provideFirestore } from '@angular/fire/firestore';
import { connectFunctionsEmulator, getFunctions, provideFunctions } from '@angular/fire/functions';
import { getMessaging, provideMessaging } from '@angular/fire/messaging';
import { connectStorageEmulator, getStorage, provideStorage } from '@angular/fire/storage';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { connectorConfig } from '@dataconnect/generated';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import {
  provideTanStackQuery,
  QueryClient,
  withDevtools,
} from '@tanstack/angular-query-experimental';
import { routes } from './app.routes';
import { DEFAULT_LANG, LANG_STORAGE_KEY } from './constants/i18n';
import { ADSENSE_SERVICE, THEME_SERVICE, type AdsenseService } from './services';

const HOST = 'localhost';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideClientHydration(withIncrementalHydration()),
    // Enable fetch-based HTTP client on the server so translation JSON and other
    // asset HTTP requests work during SSR/prerender (fixes 404/Unable to handle request for /i18n/en.json)
    provideHttpClient(withFetch()),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: './i18n/',
        suffix: '.json',
      }),
      fallbackLang: DEFAULT_LANG,
      lang:
        (typeof localStorage !== 'undefined' && localStorage.getItem(LANG_STORAGE_KEY)) ||
        DEFAULT_LANG,
    }),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'pawdar-6379f',
        appId: '1:532914901023:web:f8c5faf887982000c9452a',
        databaseURL: 'https://pawdar-6379f-default-rtdb.europe-west1.firebasedatabase.app',
        storageBucket: 'pawdar-6379f.firebasestorage.app',
        apiKey: 'AIzaSyAfGGhEACySwEhUYD3ZAamJNplB8AMBjIg',
        authDomain: 'pawdar-6379f.firebaseapp.com',
        messagingSenderId: '532914901023',
        measurementId: 'G-TPN9E0PMR5',
        projectNumber: '532914901023',
        version: '2',
      } as any),
    ),
    ScreenTrackingService,
    UserTrackingService,
    provideDataConnect(() => {
      const dc = getDataConnect(connectorConfig);

      // Always connect to emulator during development
      // Check both browser (window) and server (process) environments
      const isLocalDev =
        (typeof window !== 'undefined' && window.location.hostname === 'localhost') ||
        (typeof process !== 'undefined' && process.env?.['NODE_ENV'] !== 'production');

      if (isLocalDev || isDevMode()) {
        connectDataConnectEmulator(dc, 'localhost', 9399);
      }

      return dc;
    }),
    provideAnalytics(() => getAnalytics()),
    provideAuth(() => {
      const auth = getAuth();

      if (isDevMode()) {
        connectAuthEmulator(auth, `http://${HOST}:9099`);
      }
      return auth;
    }),
    provideFirestore(() => {
      const firestore = getFirestore();

      if (isDevMode()) {
        connectFirestoreEmulator(firestore, HOST, 8080);
      }
      return firestore;
    }),
    provideStorage(() => {
      const storage = getStorage();

      if (isDevMode()) {
        connectStorageEmulator(storage, HOST, 9199);
      }
      return storage;
    }),
    provideFunctions(() => {
      const functions = getFunctions(undefined, 'europe-west1');

      if (isDevMode()) {
        connectFunctionsEmulator(functions, HOST, 5001);
      }
      return functions;
    }),

    provideAppInitializer(() => {
      try {
        const svc = inject<AdsenseService>(ADSENSE_SERVICE);
        svc.init();
      } catch {
        // ignore in non-browser/test contexts
      }

      try {
        const theme = inject(THEME_SERVICE);
        theme.init();
      } catch {
        // ignore in non-browser/test contexts
      }

      // Force Data Connect initialization
      try {
        inject(DataConnect);
      } catch {
        // ignore in non-browser/test contexts
      }
    }),
    provideMessaging(() => getMessaging()),
    provideDatabase(() => {
      const db = getDatabase();

      if (isDevMode()) {
        connectDatabaseEmulator(db, HOST, 9000);
      }
      return db;
    }),
    provideTanStackQuery(new QueryClient(), withDevtools()),
  ],
};
