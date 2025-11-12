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
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Initial State', () => {
    it('should have empty title by default', () => {
      expect(service.title()).toBe('');
    });

    it('should have all flags set to false by default', () => {
      expect(service.title()).toBe('');
      expect(service.showBackButton()).toBe(false);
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
  });

  describe('reset()', () => {
    it('should reset all signals to default values', () => {
      // Set some values
      service.title.set('Custom Title');
      service.showBackButton.set(true);

      // Reset
      service.reset();

      // Verify all are back to defaults
      expect(service.title()).toBe('');
      expect(service.showBackButton()).toBe(false);
    });
  });
});
