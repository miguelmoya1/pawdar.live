import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ToolbarServiceImpl } from './toolbar.service';
import { TOOLBAR_SERVICE, type ToolbarService } from './toolbar.service.contract';

describe('ToolbarServiceImpl', () => {
  let service: ToolbarService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: TOOLBAR_SERVICE, useClass: ToolbarServiceImpl },
      ],
    });
    service = TestBed.inject(TOOLBAR_SERVICE);
    TestBed.flushEffects();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Initial State', () => {
    it('should have empty title by default', () => {
      expect(service.title()).toBe('');
    });

    it('should have all flags set to false by default', () => {
      expect(service.showBackButton()).toBe(false);
      expect(service.showLandingNavLinks()).toBe(false);
      expect(service.showBrand()).toBe(false);
      expect(service.showLoginIcon()).toBe(false);
      expect(service.showProfileIcon()).toBe(false);
      expect(service.showAdminButton()).toBe(false);
      expect(service.showNotificationsIcon()).toBe(false);
      expect(service.showSettingsIcon()).toBe(false);
    });
  });

  describe('Signal Updates', () => {
    it('should update title signal', () => {
      service.title.set('Test Title');
      expect(service.title()).toBe('Test Title');
    });

    it('should update showBackButton signal', () => {
      service.showBackButton.set(true);
      expect(service.showBackButton()).toBe(true);
    });

    it('should update showLandingNavLinks signal', () => {
      service.showLandingNavLinks.set(true);
      expect(service.showLandingNavLinks()).toBe(true);
    });

    it('should update showBrand signal', () => {
      service.showBrand.set(true);
      expect(service.showBrand()).toBe(true);
    });

    it('should update showLoginIcon signal', () => {
      service.showLoginIcon.set(true);
      expect(service.showLoginIcon()).toBe(true);
    });

    it('should update showProfileIcon signal', () => {
      service.showProfileIcon.set(true);
      expect(service.showProfileIcon()).toBe(true);
    });

    it('should update showAdminButton signal', () => {
      service.showAdminButton.set(true);
      expect(service.showAdminButton()).toBe(true);
    });

    it('should update showNotificationsIcon signal', () => {
      service.showNotificationsIcon.set(true);
      expect(service.showNotificationsIcon()).toBe(true);
    });

    it('should update showSettingsIcon signal', () => {
      service.showSettingsIcon.set(true);
      expect(service.showSettingsIcon()).toBe(true);
    });
  });

  describe('reset()', () => {
    it('should reset all signals to default values', () => {
      // Set some values
      service.title.set('Custom Title');
      service.showBackButton.set(true);
      service.showLandingNavLinks.set(true);
      service.showBrand.set(true);
      service.showLoginIcon.set(true);
      service.showProfileIcon.set(true);
      service.showAdminButton.set(true);
      service.showNotificationsIcon.set(true);
      service.showSettingsIcon.set(true);

      // Reset
      service.reset();

      // Verify all are back to defaults
      expect(service.title()).toBe('');
      expect(service.showBackButton()).toBe(false);
      expect(service.showLandingNavLinks()).toBe(false);
      expect(service.showBrand()).toBe(false);
      expect(service.showLoginIcon()).toBe(false);
      expect(service.showProfileIcon()).toBe(false);
      expect(service.showAdminButton()).toBe(false);
      expect(service.showNotificationsIcon()).toBe(false);
      expect(service.showSettingsIcon()).toBe(false);
    });
  });
});
