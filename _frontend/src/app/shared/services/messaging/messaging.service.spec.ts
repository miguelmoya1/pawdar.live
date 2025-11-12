import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { AUTH_SERVICE } from 'src/app/core/services';
import { beforeEach, describe, expect, it, vi } from 'vitest';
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
  let localStorageStore: Record<string, string>;

  beforeEach(() => {
    // Provide default permission = 'default'
    setPermission('default');
    // simple in-memory localStorage mock
    localStorageStore = {};
    Object.defineProperty(global, 'localStorage', {
      value: {
        getItem: (k: string) => (k in localStorageStore ? localStorageStore[k] : null),
        setItem: (k: string, v: string) => {
          localStorageStore[k] = v;
        },
        removeItem: (k: string) => delete localStorageStore[k],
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
    TestBed.flushEffects();
  });

  describe('Initial State', () => {
    it('should have default permission state', () => {
      expect(service.state().permission).toBe('default');
      expect(service.state().hasToken).toBe(false);
      expect(service.state().isEnabled).toBe(false);
    });

    it('should detect denied permission', () => {
      setPermission('denied');
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          { provide: AUTH_SERVICE, useClass: AuthMock },
          { provide: Firestore, useValue: { app: {} } },
          { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
        ],
      });
      service = TestBed.inject(MESSAGING_SERVICE);
      TestBed.flushEffects();
      expect(service.state().permission).toBe('denied');
    });

    it('should detect granted permission', () => {
      setPermission('granted');
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          { provide: AUTH_SERVICE, useClass: AuthMock },
          { provide: Firestore, useValue: { app: {} } },
          { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
        ],
      });
      service = TestBed.inject(MESSAGING_SERVICE);
      TestBed.flushEffects();
      expect(service.state().permission).toBe('granted');
    });
  });

  describe('Permission Management', () => {
    it('should update permission when granted', async () => {
      (Notification as any).requestPermission = vi.fn().mockResolvedValue('granted');
      const ok = await service.requestPermissionAndRegister();
      expect(service.state().permission).toBe('granted');
      // ok is false because we can't actually get a token in test env
      expect(ok).toBe(false);
    });

    it('should not register token when permission denied', async () => {
      (Notification as any).requestPermission = vi.fn().mockResolvedValue('denied');
      const ok = await service.requestPermissionAndRegister();
      expect(service.state().permission).toBe('denied');
      expect(ok).toBe(false);
    });
  });

  describe('Soft Prompt', () => {
    it('should show soft prompt when permission is default and not previously interacted', () => {
      expect(service.shouldShowSoftPrompt()).toBe(true);
    });

    it('should not show soft prompt after being accepted', () => {
      service.markSoftPromptAccepted();
      expect(localStorageStore['msg_soft_prompt_accepted']).toBe('1');
      expect(service.shouldShowSoftPrompt()).toBe(false);
    });

    it('should not show soft prompt after being dismissed', () => {
      service.markSoftPromptDismissed();
      expect(localStorageStore['msg_soft_prompt_dismissed']).toBe('1');
      expect(service.shouldShowSoftPrompt()).toBe(false);
    });

    it('should not show soft prompt when permission is granted', () => {
      setPermission('granted');
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          { provide: AUTH_SERVICE, useClass: AuthMock },
          { provide: Firestore, useValue: { app: {} } },
          { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
        ],
      });
      service = TestBed.inject(MESSAGING_SERVICE);
      TestBed.flushEffects();
      expect(service.shouldShowSoftPrompt()).toBe(false);
    });

    it('should not show soft prompt when permission is denied', () => {
      setPermission('denied');
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          { provide: AUTH_SERVICE, useClass: AuthMock },
          { provide: Firestore, useValue: { app: {} } },
          { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
        ],
      });
      service = TestBed.inject(MESSAGING_SERVICE);
      TestBed.flushEffects();
      expect(service.shouldShowSoftPrompt()).toBe(false);
    });
  });

  describe('Token Management', () => {
    it('should not register token when no user', async () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          {
            provide: AUTH_SERVICE,
            useValue: {
              userResource: {
                hasValue: () => false,
                value: () => null,
              },
            },
          },
          { provide: Firestore, useValue: { app: {} } },
          { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
        ],
      });
      service = TestBed.inject(MESSAGING_SERVICE);
      TestBed.flushEffects();
      const ok = await service.registerToken();
      expect(ok).toBe(false);
    });

    it('should disable and clear local token', async () => {
      localStorageStore['msg_fcm_token'] = 'fake-token';
      await service.disable();
      expect(localStorageStore['msg_fcm_token']).toBeUndefined();
      expect(service.state().hasToken).toBe(false);
    });
  });

  describe('isEnabled computed state', () => {
    it('should be false when permission default', () => {
      expect(service.state().isEnabled).toBe(false);
    });

    it('should be false when permission granted but no token', () => {
      setPermission('granted');
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          { provide: AUTH_SERVICE, useClass: AuthMock },
          { provide: Firestore, useValue: { app: {} } },
          { provide: MESSAGING_SERVICE, useClass: MessagingServiceImpl },
        ],
      });
      service = TestBed.inject(MESSAGING_SERVICE);
      TestBed.flushEffects();
      expect(service.state().permission).toBe('granted');
      expect(service.state().hasToken).toBe(false);
      expect(service.state().isEnabled).toBe(false);
    });
  });
});
