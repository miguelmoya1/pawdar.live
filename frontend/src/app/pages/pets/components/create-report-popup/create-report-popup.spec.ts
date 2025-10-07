import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, expect, it, vi } from 'vitest';
import { AUTH_SERVICE } from '../../../../features/auth';
import { ANALYTICS_SERVICE, NOTIFICATION_SERVICE } from '../../../../services';
import { CreateReportPopup } from './create-report-popup';

describe('CreateReportPopup', () => {
  it('should close and log abandoned when login fails', async () => {
    const closeMock = vi.fn();
    const loginGoogle = vi.fn().mockResolvedValue(false);
    const reportLoginAbandoned = vi.fn();
    const info = vi.fn();

    await TestBed.configureTestingModule({
      imports: [CreateReportPopup],
      providers: [
        provideZonelessChangeDetection(),
        provideTranslateService(),
        { provide: MatDialogRef, useValue: { close: closeMock } },
        {
          provide: MAT_DIALOG_DATA,
          useValue: { petId: 'pet-1', source: 'detail' as const },
        },
        {
          provide: AUTH_SERVICE,
          useValue: {
            userResource: { hasValue: () => false, value: () => undefined },
            loginGoogle,
          },
        },
        { provide: ANALYTICS_SERVICE, useValue: { reportLoginAbandoned } },
        { provide: NOTIFICATION_SERVICE, useValue: { info } },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(CreateReportPopup);
    const cmp = fixture.componentInstance;
    fixture.detectChanges();

    // Fill minimal valid form via DOM interaction
    const textarea: HTMLTextAreaElement | null = fixture.nativeElement.querySelector('textarea');
    if (!textarea) throw new Error('Textarea not found');
    textarea.value = 'abcd';
    textarea.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    await cmp['confirm']();

    expect(loginGoogle).toHaveBeenCalledTimes(1);
    expect(closeMock).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith('COMMON.LOGIN_REQUIRED_ACTION');
    expect(reportLoginAbandoned).toHaveBeenCalledWith('pet-1', 'detail');
  });
});
