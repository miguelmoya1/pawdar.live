import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, expect, it, vi } from 'vitest';
import { AUTH_SERVICE } from '../../../../features/auth';
import { ANALYTICS_SERVICE, GEOLOCATION_SERVICE, NOTIFICATION_SERVICE } from '../../../../services';
import { CreateSightingPopup } from './create-sighting-popup';

// NOTE: Using @defer in template; enable incremental hydration in test to avoid NG0508 warning.

// minimal fake geo service to avoid map interactions
const fakeGeo = {
  position: {
    hasValue: () => false,
    value: () => undefined,
  },
};

describe('CreateSightingPopup', () => {
  it('should close and log abandoned when login fails', async () => {
    const closeMock = vi.fn();
    const loginGoogle = vi.fn().mockResolvedValue(false);
    const sightingLoginAbandoned = vi.fn();
    const info = vi.fn();

    // stub minimal google maps API used by MapForm
    class DummyMap {
      constructor(..._args: any[]) {}
      addListener() {
        return { remove: () => void 0 };
      }
    }
    class DummyMarker {
      constructor(..._args: any[]) {}
      addListener() {
        return { remove: () => void 0 };
      }
      setMap(_map?: any) {}
    }
    // @ts-ignore
    globalThis.google = {
      maps: {
        importLibrary: async () => ({ Map: DummyMap, Marker: DummyMarker }),
        Map: DummyMap,
        Marker: DummyMarker,
      },
    } as any;

    await TestBed.configureTestingModule({
      imports: [CreateSightingPopup],
      providers: [
        provideZonelessChangeDetection(),
        provideTranslateService(),
        provideClientHydration(withIncrementalHydration()),
        { provide: MatDialogRef, useValue: { close: closeMock } },
        {
          provide: MAT_DIALOG_DATA,
          useValue: { petId: 'pet-2', source: 'list' as const },
        },
        { provide: GEOLOCATION_SERVICE, useValue: fakeGeo },
        {
          provide: AUTH_SERVICE,
          useValue: {
            userResource: { hasValue: () => false, value: () => undefined },
            loginGoogle,
          },
        },
        { provide: ANALYTICS_SERVICE, useValue: { sightingLoginAbandoned } },
        { provide: NOTIFICATION_SERVICE, useValue: { info } },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(CreateSightingPopup);
    const cmp = fixture.componentInstance as any;
    fixture.detectChanges();

    // Fill message via DOM
    const textarea: HTMLTextAreaElement | null = fixture.nativeElement.querySelector('textarea');
    if (!textarea) throw new Error('Textarea not found');
    textarea.value = 'hello world';
    textarea.dispatchEvent(new Event('input'));

    // Set form initial state directly via component's signal to ensure validity
    const fakeLatLng = { lat: () => 40, lng: () => -3 } as any;
    cmp['initial'].set({ message: 'hello world', location: fakeLatLng });
    fixture.detectChanges();
    const form: HTMLFormElement | null = fixture.nativeElement.querySelector('form');
    if (!form) throw new Error('Form not found');
    form.dispatchEvent(new Event('submit'));
    await Promise.resolve();

    expect(loginGoogle).toHaveBeenCalledTimes(1);
    expect(closeMock).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith('COMMON.LOGIN_REQUIRED_ACTION');
    expect(sightingLoginAbandoned).toHaveBeenCalledWith('pet-2', 'list');
  });
});
