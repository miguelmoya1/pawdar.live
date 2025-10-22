import { InjectionToken } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Geolocation } from '@capacitor/geolocation';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GeolocationServiceImpl } from './geolocation.service';
import { GEOLOCATION_SERVICE, GeolocationService } from './geolocation.service.contract';

vi.mock('@capacitor/geolocation', async (importActual) => {
  const actual = await importActual<typeof import('@capacitor/geolocation')>();
  return {
    ...actual,
    Geolocation: {
      ...actual.Geolocation,
      getCurrentPosition: vi.fn().mockResolvedValue({
        coords: {
          latitude: 0,
          longitude: 0,
        },
      }),
      checkPermissions: vi.fn().mockResolvedValue({ location: 'granted' }),
      requestPermissions: vi.fn().mockResolvedValue({ location: 'granted' }),
    },
  };
});

describe('GEOLOCATION_SERVICE', () => {
  it('should be defined', () => {
    expect(GEOLOCATION_SERVICE).toBeDefined();
  });

  it('should be a instance of InjectionToken', () => {
    expect(GEOLOCATION_SERVICE instanceof InjectionToken).toBe(true);
  });
});

describe('factory', () => {
  let service: GeolocationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({}).compileComponents();

    service = TestBed.inject(GEOLOCATION_SERVICE);
  });

  it('should create an instance of GeolocationServiceImpl', () => {
    expect(service).toBeDefined();

    expect(service instanceof GeolocationServiceImpl).toBe(true);
  });

  describe('position', () => {
    it('should be defined', () => {
      expect(service.position).toBeDefined();
    });

    beforeEach(() => {
      // Clear all mocks before each test
      vi.clearAllMocks();
    });

    it('should call the checkPermissions method of Geolocation', async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(Geolocation.checkPermissions).toHaveBeenCalled();
    });

    it('should call Geolocation.getCurrentPosition and update position', async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(service.position.isLoading()).toBe(false);
      expect(service.position.hasValue()).toBe(true);
      expect(service.position.value()).toEqual({
        coords: {
          latitude: 0,
          longitude: 0,
        },
      });
      expect(service.position.error()).toBeUndefined();
    });

    it('should handle permission denied error', async () => {
      vi.spyOn(Geolocation, 'checkPermissions').mockResolvedValueOnce({
        location: 'denied',
        coarseLocation: 'denied',
      });

      // Wait for the resource to load
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(service.position.isLoading()).toBe(false);
      expect(service.position.hasValue()).toBe(false);
      expect(service.position.error()).toBeDefined();
      expect(service.position.error()?.message).toBe('GEOLOCATION.PERMISSION_DENIED');
    });

    it('should handle requesting permissions and getting position', async () => {
      vi.spyOn(Geolocation, 'checkPermissions').mockResolvedValueOnce({
        location: 'prompt',
        coarseLocation: 'prompt',
      });
      vi.spyOn(Geolocation, 'requestPermissions').mockResolvedValueOnce({
        location: 'granted',
        coarseLocation: 'granted',
      });

      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(Geolocation.requestPermissions).toHaveBeenCalled();
      expect(service.position.isLoading()).toBe(false);
      expect(service.position.hasValue()).toBe(true);
      expect(service.position.value()).toEqual({
        coords: {
          latitude: 0,
          longitude: 0,
        },
      });
      expect(service.position.error()).toBeUndefined();
    });
  });

  describe('reload', () => {
    it('should be defined', () => {
      expect(service.reload).toBeDefined();
    });

    it('should be a function', () => {
      expect(typeof service.reload).toBe('function');
    });
  });
});
