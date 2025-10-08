import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AUTH_SERVICE } from '../../features/auth';
import { MessagingServiceImpl } from './messaging.service';
import { MESSAGING_SERVICE, type MessagingService } from './messaging.service.contract';

// minimal auth service mock providing a user with uid 'u1'
class AuthMock {
  userResource = {
    hasValue: () => true,
    value: () => ({ uid: 'u1' }),
  } as any;
}

// Helper to mock Notification permission
function setPermission(value: NotificationPermission) {
  Object.defineProperty(global, 'Notification', {
    writable: true,
    value: class {
      public onclick: (() => void) | null = null;
      constructor(
        public title: string,
        public options?: any,
      ) {}
      static permission = value;
      static requestPermission = vi.fn().mockResolvedValue(value);
      close() {}
    },
  });
}

describe('MessagingServiceImpl', () => {
  let service: MessagingService;

  beforeEach(() => {
    // Provide default permission = 'default'
    setPermission('default');
    // simple in-memory localStorage mock
    const store: Record<string, string> = {};
    Object.defineProperty(global, 'localStorage', {
      value: {
        getItem: (k: string) => (k in store ? store[k] : null),
        setItem: (k: string, v: string) => {
          store[k] = v;
        },
        removeItem: (k: string) => delete store[k],
      },
      writable: true,
    });

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: AUTH_SERVICE, useClass: AuthMock },
        // Provide minimal Firestore stub for AngularFire inject(Firestore)
        { provide: Firestore, useValue: { app: {} } },
        { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
      ],
    });
    service = TestBed.inject(MESSAGING_SERVICE);
  });

  it('initial state default before any action', () => {
    expect(service.state().permission).toBe('default');
    expect(service.state().hasToken).toBe(false);
  });

  it('requestPermissionAndRegister updates permission when granted (no token because messaging mocked)', async () => {
    (Notification as any).requestPermission = vi.fn().mockResolvedValue('granted');
    const ok = await service.requestPermissionAndRegister();
    expect(ok).toBe(false); // token not actually retrieved in test env
    expect(service.state().permission).toBe('granted');
  });
});
