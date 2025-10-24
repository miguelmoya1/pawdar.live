import { InjectionToken, isDevMode } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Capacitor } from '@capacitor/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AdsenseServiceImpl } from './adsense.service';
import { ADSENSE_SERVICE, AdsenseService } from './adsense.service.contract';

describe('ADSENSE_SERVICE', () => {
  it('should be defined', () => {
    expect(ADSENSE_SERVICE).toBeTruthy();
  });

  it('should be a instance of injectionToken', () => {
    expect(ADSENSE_SERVICE instanceof InjectionToken).toBe(true);
  });
});

describe('factory', () => {
  let service: AdsenseService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({}).compileComponents();

    service = TestBed.inject(ADSENSE_SERVICE);
  });

  it('should be defined', () => {
    expect(service).toBeTruthy();
  });

  it('should provide an instance of AdsenseServiceImpl', () => {
    expect(service instanceof AdsenseServiceImpl).toBeTruthy();
  });

  describe('init', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should be defined', () => {
      expect(service.init).toBeDefined();
      expect(typeof service.init).toBe('function');
    });

    it('should call the Capacitor getPlatform method', async () => {
      vi.mock('@angular/core', async (importActual) => {
        const actual = await importActual<typeof import('@angular/core')>();
        return {
          ...actual,
          isDevMode: vi.fn().mockReturnValue(false),
        };
      });

      const getPlatformSpy = vi.spyOn(Capacitor, 'getPlatform');

      service.init();

      expect(getPlatformSpy).toHaveBeenCalled();
    });

    it('should check if in dev mode', async () => {
      vi.mock('@angular/core', async (importActual) => {
        const actual = await importActual<typeof import('@angular/core')>();
        return {
          ...actual,
          isDevMode: vi.fn().mockReturnValue(true),
        };
      });

      service.init();

      expect(isDevMode).toHaveBeenCalled();
    });
  });
});
