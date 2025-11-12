import { InjectionToken } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Analytics, isSupported, logEvent, setUserId } from '@angular/fire/analytics';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AnalyticsServiceImpl } from './analytics.service';
import { ANALYTICS_SERVICE, AnalyticsService } from './analytics.service.contract';

vi.mock('@angular/fire/analytics', async (importActual) => {
  const actual = await importActual<typeof import('@angular/fire/analytics')>();
  return {
    ...actual,
    isSupported: vi.fn().mockResolvedValue(true),
    logEvent: vi.fn(),
    setUserId: vi.fn(),
  };
});

describe('ANALYTICS_SERVICE', () => {
  it('should be defined', () => {
    expect(ANALYTICS_SERVICE).toBeTruthy();
  });

  it('should be a instance of injectionToken', () => {
    expect(ANALYTICS_SERVICE instanceof InjectionToken).toBe(true);
  });
});

describe('factory', () => {
  let service: AnalyticsService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        {
          provide: Analytics,
          useValue: {},
        },
      ],
    }).compileComponents();

    service = TestBed.inject(ANALYTICS_SERVICE);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeTruthy();
  });

  it('should provide an instance of AnalyticsServiceImpl', () => {
    expect(service instanceof AnalyticsServiceImpl).toBeTruthy();
  });

  describe('logEvent', () => {
    it('should be defined', () => {
      expect(service.logEvent).toBeDefined();
      expect(typeof service.logEvent).toBe('function');
    });

    it('should check if supported', async () => {
      await service.logEvent('test_event');

      expect(isSupported).toHaveBeenCalled();
    });

    it('should call the logEvent method', async () => {
      await service.logEvent('test_event');

      expect(logEvent).toHaveBeenCalled();
    });
  });

  describe('setUserId', () => {
    it('should be defined', () => {
      expect(service.setUserId).toBeDefined();
      expect(typeof service.setUserId).toBe('function');
    });

    it('should check if supported', async () => {
      await service.setUserId('test_user');

      expect(isSupported).toHaveBeenCalled();
    });

    it('should call the setUserId method', async () => {
      await service.setUserId('test_user');

      expect(setUserId).toHaveBeenCalled();
    });
  });

  describe('screenView', () => {
    it('should be defined', () => {
      expect(service.screenView).toBeDefined();
      expect(typeof service.screenView).toBe('function');
    });

    it('should call logEvent with screen_view', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.screenView('HomePage');

      expect(logEventSpy).toHaveBeenCalledWith('screen_view', { screen_name: 'HomePage' });
    });

    it('should call logEvent with screen_view and params', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.screenView('HomePage', { extra: 'data' });

      expect(logEventSpy).toHaveBeenCalledWith('screen_view', {
        screen_name: 'HomePage',
        extra: 'data',
      });
    });
  });

  describe('petCreated', () => {
    it('should be defined', () => {
      expect(service.petCreated).toBeDefined();
      expect(typeof service.petCreated).toBe('function');
    });

    it('should call logEvent with pet_created', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.petCreated('pet123');

      expect(logEventSpy).toHaveBeenCalledWith('pet_created', { pet_id: 'pet123' });
    });
  });

  describe('imageUploaded', () => {
    it('should be defined', () => {
      expect(service.imageUploaded).toBeDefined();
      expect(typeof service.imageUploaded).toBe('function');
    });

    it('should call logEvent with image_uploaded', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.imageUploaded('/path/to/image.jpg', 2048);

      expect(logEventSpy).toHaveBeenCalledWith('image_uploaded', {
        path: '/path/to/image.jpg',
        bytes: 2048,
      });
    });
  });

  describe('sightingCreated', () => {
    it('should be defined', () => {
      expect(service.sightingCreated).toBeDefined();
      expect(typeof service.sightingCreated).toBe('function');
    });

    it('should call logEvent with sighting_created', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.sightingCreated('pet123');

      expect(logEventSpy).toHaveBeenCalledWith('sighting_created', { pet_id: 'pet123' });
    });
  });

  describe('reportCreated', () => {
    it('should be defined', () => {
      expect(service.reportCreated).toBeDefined();
      expect(typeof service.reportCreated).toBe('function');
    });

    it('should call logEvent with report_created', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.reportCreated('pet123', 'lost');

      expect(logEventSpy).toHaveBeenCalledWith('report_created', {
        pet_id: 'pet123',
        reason: 'lost',
      });
    });
  });

  describe('reportLoginAbandoned', () => {
    it('should be defined', () => {
      expect(service.reportLoginAbandoned).toBeDefined();
      expect(typeof service.reportLoginAbandoned).toBe('function');
    });

    it('should call logEvent with report_login_abandoned', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.reportLoginAbandoned('pet123', 'detail');

      expect(logEventSpy).toHaveBeenCalledWith('report_login_abandoned', {
        pet_id: 'pet123',
        source: 'detail',
      });
    });
  });

  describe('sightingLoginAbandoned', () => {
    it('should be defined', () => {
      expect(service.sightingLoginAbandoned).toBeDefined();
      expect(typeof service.sightingLoginAbandoned).toBe('function');
    });

    it('should call logEvent with sighting_login_abandoned', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.sightingLoginAbandoned('pet123', 'list');

      expect(logEventSpy).toHaveBeenCalledWith('sighting_login_abandoned', {
        pet_id: 'pet123',
        source: 'list',
      });
    });
  });

  describe('authLogin', () => {
    it('should be defined', () => {
      expect(service.authLogin).toBeDefined();
      expect(typeof service.authLogin).toBe('function');
    });

    it('should call logEvent with login', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.authLogin('google');

      expect(logEventSpy).toHaveBeenCalledWith('login', { method: 'google' });
    });
  });

  describe('authLogout', () => {
    it('should be defined', () => {
      expect(service.authLogout).toBeDefined();
      expect(typeof service.authLogout).toBe('function');
    });

    it('should call logEvent with logout', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.authLogout();

      expect(logEventSpy).toHaveBeenCalledWith('logout');
    });
  });

  describe('languageChanged', () => {
    it('should be defined', () => {
      expect(service.languageChanged).toBeDefined();
      expect(typeof service.languageChanged).toBe('function');
    });

    it('should call logEvent with language_changed', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.languageChanged('en');

      expect(logEventSpy).toHaveBeenCalledWith('language_changed', { code: 'en' });
    });
  });

  describe('error', () => {
    it('should be defined', () => {
      expect(service.error).toBeDefined();
      expect(typeof service.error).toBe('function');
    });

    it('should call logEvent with app_error', async () => {
      const logEventSpy = vi.spyOn(service, 'logEvent').mockResolvedValue();

      await service.error('featureX', 'actionY', new Error('Test error'), { extra: 'data' });

      expect(logEventSpy).toHaveBeenCalledWith('app_error', {
        feature: 'featureX',
        action: 'actionY',
        name: 'Error',
        message: 'Test error',
        code: undefined,
        extra: 'data',
      });
    });
  });
});
