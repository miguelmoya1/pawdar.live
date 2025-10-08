import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Auth } from '@angular/fire/auth';
import { Firestore } from '@angular/fire/firestore';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_SERVICE } from '../../../services';
import { AUTH_SERVICE } from './auth.service.contract';

// Mock AngularFire auth + firestore module functions used inside the service so that
// the implementation logic short‑circuits without hitting real Firebase APIs.
vi.mock('@angular/fire/auth', () => {
  return {
    Auth: class {},
    GoogleAuthProvider: class {
      addScope() {}
    },
    signInWithPopup: vi.fn(async () => ({ user: null })),
    signOut: vi.fn(async () => void 0),
    user: () => ({
      // very small observable facade for rxResource
      subscribe: (next: (u: unknown) => void) => {
        next(null);
        return { unsubscribe() {} };
      },
    }),
  };
});

vi.mock('@angular/fire/firestore', () => {
  return {
    Firestore: class {},
    doc: () => ({}),
    getDoc: async () => ({ exists: () => false }),
    setDoc: async () => void 0,
    serverTimestamp: () => new Date(),
  };
});

describe('AuthServiceImpl (token: AUTH_SERVICE)', () => {
  let service: any; // keep loose here; public surface validated indirectly

  beforeEach(() => {
    const analyticsStub = {
      setUserId: vi.fn(),
      authLogin: vi.fn(),
      authLogout: vi.fn(),
      error: vi.fn(),
    };

    const authStub: Partial<Auth> = {
      // matches only what our implementation touches in this test scenario
      currentUser: null,
      // called during #initialize()
      authStateReady: async () => void 0,
    } as any;

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Auth, useValue: authStub },
        { provide: Firestore, useValue: {} },
        { provide: ANALYTICS_SERVICE, useValue: analyticsStub },
      ],
    });

    service = TestBed.inject(AUTH_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
    expect(typeof service.loginGoogle).toBe('function');
    expect(typeof service.logout).toBe('function');
  });

  it('should eventually report readiness (isReady() true) after initialize', async () => {
    // Poll a few times (auth initialize awaits authStateReady) before failing
    for (let i = 0; i < 5; i++) {
      if (service.isReady()) {
        break;
      }
      await new Promise((r) => setTimeout(r, 0));
    }
    expect(service.isReady()).toBe(true);
  });
});
