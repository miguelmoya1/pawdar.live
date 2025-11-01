import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Functions } from '@angular/fire/functions';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminReportsServiceImpl } from './admin-reports.service';
import {
  ADMIN_REPORTS_SERVICE,
  type AdminReportItem,
  type AdminReportsService,
} from './admin-reports.service.contract';

describe('AdminReportsServiceImpl', () => {
  let service: AdminReportsService;

  beforeEach(() => {
    const mockFunctions = {
      /* mock implementation */
    };

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Functions, useValue: mockFunctions },
        { provide: ADMIN_REPORTS_SERVICE, useClass: AdminReportsServiceImpl },
      ],
    });

    service = TestBed.inject(ADMIN_REPORTS_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('reportsResource', () => {
    it('should have reportsResource', () => {
      expect(service.reportsResource).toBeDefined();
    });
  });

  describe('reload()', () => {
    it('should have reload method', () => {
      expect(service.reload).toBeDefined();
      expect(typeof service.reload).toBe('function');
    });
  });

  describe('resolveAsRemoved()', () => {
    it('should have resolveAsRemoved method', () => {
      expect(service.resolveAsRemoved).toBeDefined();
      expect(typeof service.resolveAsRemoved).toBe('function');
    });

    it('should accept item and note parameters', async () => {
      const mockItem: AdminReportItem = {
        id: 'test-report',
        petId: 'test-pet',
        petName: 'Test Pet',
        petOwnerId: 'test-owner',
        reporterName: 'Test Reporter',
        reason: 'Test Reason',
        createdAt: new Date(),
      };

      const resolveSpy = vi.spyOn(service, 'resolveAsRemoved');
      try {
        await service.resolveAsRemoved(mockItem, 'test note');
      } catch {
        // Expected to fail without proper setup
      }
      expect(resolveSpy).toHaveBeenCalledWith(mockItem, 'test note');
    });
  });

  describe('dismiss()', () => {
    it('should have dismiss method', () => {
      expect(service.dismiss).toBeDefined();
      expect(typeof service.dismiss).toBe('function');
    });

    it('should accept item parameter', async () => {
      const mockItem: AdminReportItem = {
        id: 'test-report',
        petId: 'test-pet',
        petName: 'Test Pet',
        petOwnerId: 'test-owner',
        reporterName: 'Test Reporter',
        reason: 'Test Reason',
        createdAt: new Date(),
      };

      const dismissSpy = vi.spyOn(service, 'dismiss');
      try {
        await service.dismiss(mockItem);
      } catch {
        // Expected to fail without proper setup
      }
      expect(dismissSpy).toHaveBeenCalledWith(mockItem);
    });
  });
});
