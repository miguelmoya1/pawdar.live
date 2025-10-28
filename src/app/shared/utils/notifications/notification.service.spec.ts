import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationServiceImpl } from './notification.service';
import { NOTIFICATION_SERVICE, type NotificationService } from './notification.service.contract';

describe('NotificationServiceImpl', () => {
  let service: NotificationService;
  let snackBarSpy: { open: ReturnType<typeof vi.fn> };
  let translateSpy: { instant: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    snackBarSpy = {
      open: vi.fn(),
    };
    translateSpy = {
      instant: vi.fn((key: string, params?: Record<string, unknown>) => {
        // Simple mock: return the key with params stringified if present
        return params ? `${key}:${JSON.stringify(params)}` : key;
      }),
    };

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: MatSnackBar, useValue: snackBarSpy },
        { provide: TranslateService, useValue: translateSpy },
        { provide: NOTIFICATION_SERVICE, useClass: NotificationServiceImpl },
      ],
    });
    service = TestBed.inject(NOTIFICATION_SERVICE);
  });

  describe('success', () => {
    it('should call snackbar with translated message and success styling', () => {
      service.success('test.success');
      expect(translateSpy.instant).toHaveBeenCalledWith('test.success', undefined);
      expect(snackBarSpy.open).toHaveBeenCalledWith('test.success', undefined, {
        duration: 2500,
        panelClass: ['bg-[var(--mat-sys-secondary)]', 'text-[var(--mat-sys-on-secondary)]'],
      });
    });

    it('should pass params to translation', () => {
      const params = { count: 5 };
      service.success('test.success', params);
      expect(translateSpy.instant).toHaveBeenCalledWith('test.success', params);
      expect(snackBarSpy.open).toHaveBeenCalledWith(
        `test.success:${JSON.stringify(params)}`,
        undefined,
        {
          duration: 2500,
          panelClass: ['bg-[var(--mat-sys-secondary)]', 'text-[var(--mat-sys-on-secondary)]'],
        },
      );
    });
  });

  describe('error', () => {
    it('should call snackbar with translated message and error styling', () => {
      service.error('test.error');
      expect(translateSpy.instant).toHaveBeenCalledWith('test.error', undefined);
      expect(snackBarSpy.open).toHaveBeenCalledWith('test.error', undefined, {
        duration: 3000,
        panelClass: ['bg-[var(--mat-sys-error)]', 'text-[var(--mat-sys-on-error)]'],
      });
    });

    it('should pass params to translation', () => {
      const params = { message: 'Something went wrong' };
      service.error('test.error', params);
      expect(translateSpy.instant).toHaveBeenCalledWith('test.error', params);
      expect(snackBarSpy.open).toHaveBeenCalledWith(
        `test.error:${JSON.stringify(params)}`,
        undefined,
        {
          duration: 3000,
          panelClass: ['bg-[var(--mat-sys-error)]', 'text-[var(--mat-sys-on-error)]'],
        },
      );
    });
  });

  describe('info', () => {
    it('should call snackbar with translated message and info styling', () => {
      service.info('test.info');
      expect(translateSpy.instant).toHaveBeenCalledWith('test.info', undefined);
      expect(snackBarSpy.open).toHaveBeenCalledWith('test.info', undefined, {
        duration: 2500,
        panelClass: ['bg-[var(--mat-sys-surface)]', 'text-[var(--mat-sys-on-surface)]'],
      });
    });

    it('should pass params to translation', () => {
      const params = { data: 'test' };
      service.info('test.info', params);
      expect(translateSpy.instant).toHaveBeenCalledWith('test.info', params);
      expect(snackBarSpy.open).toHaveBeenCalledWith(
        `test.info:${JSON.stringify(params)}`,
        undefined,
        {
          duration: 2500,
          panelClass: ['bg-[var(--mat-sys-surface)]', 'text-[var(--mat-sys-on-surface)]'],
        },
      );
    });
  });
});
