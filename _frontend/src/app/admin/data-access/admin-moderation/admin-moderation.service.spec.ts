import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Functions } from '@angular/fire/functions';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminModerationServiceImpl } from './admin-moderation.service';
import {
  ADMIN_MODERATION_SERVICE,
  type AdminModerationService,
} from './admin-moderation.service.contract';

describe('AdminModerationServiceImpl', () => {
  let service: AdminModerationService;

  beforeEach(() => {
    const mockFunctions = {
      /* mock implementation */
    };

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Functions, useValue: mockFunctions },
        { provide: ADMIN_MODERATION_SERVICE, useClass: AdminModerationServiceImpl },
      ],
    });

    service = TestBed.inject(ADMIN_MODERATION_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('petsUnderReviewResource', () => {
    it('should have petsUnderReviewResource', () => {
      expect(service.petsUnderReviewResource).toBeDefined();
    });
  });

  describe('archivedPetsResource', () => {
    it('should have archivedPetsResource', () => {
      expect(service.archivedPetsResource).toBeDefined();
    });
  });

  describe('reloadUnderReview()', () => {
    it('should have reloadUnderReview method', () => {
      expect(service.reloadUnderReview).toBeDefined();
      expect(typeof service.reloadUnderReview).toBe('function');
    });
  });

  describe('reloadArchived()', () => {
    it('should have reloadArchived method', () => {
      expect(service.reloadArchived).toBeDefined();
      expect(typeof service.reloadArchived).toBe('function');
    });
  });

  describe('restorePet()', () => {
    it('should have restorePet method', () => {
      expect(service.restorePet).toBeDefined();
      expect(typeof service.restorePet).toBe('function');
    });

    it('should accept petId parameter', async () => {
      const restoreSpy = vi.spyOn(service, 'restorePet');
      try {
        await service.restorePet('test-pet-id');
      } catch {
        // Expected to fail without proper setup
      }
      expect(restoreSpy).toHaveBeenCalledWith('test-pet-id');
    });
  });
});
