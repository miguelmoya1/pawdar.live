import { ADSENSE_SERVICE, DEFAULT_LANG, LANG_STORAGE_KEY, THEME_SERVICE } from '@/shared';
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
import { DataConnect } from '@angular/fire/data-connect';
import { getMessaging, provideMessaging } from '@angular/fire/messaging';
import { connectStorageEmulator, getStorage, provideStorage } from '@angular/fire/storage';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';

const HOST = 'localhost';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideClientHydration(withIncrementalHydration()),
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
    provideAppInitializer(() => {
      try {
        const svc = inject(ADSENSE_SERVICE);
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
    provideAnalytics(() => getAnalytics()),
    provideAuth(() => {
      const auth = getAuth();

      if (isDevMode()) {
        connectAuthEmulator(auth, `http://${HOST}:9099`);
      }
      return auth;
    }),
    provideStorage(() => {
      const storage = getStorage();

      if (isDevMode()) {
        connectStorageEmulator(storage, HOST, 9199);
      }
      return storage;
    }),

    provideMessaging(() => getMessaging()),
  ],
};
