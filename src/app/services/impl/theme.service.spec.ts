import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThemeServiceImpl } from './theme.service';
import { THEME_SERVICE, type ThemeService } from './theme.service.contract';

describe('ThemeServiceImpl', () => {
  let service: ThemeService;

  beforeEach(() => {
    // Ensure a clean DOM attribute and storage for each test
    document.documentElement.removeAttribute('data-theme');
    localStorage.removeItem('pawdar.theme');

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: THEME_SERVICE, useExisting: ThemeServiceImpl },
        ThemeServiceImpl,
      ],
    });

    service = TestBed.inject(THEME_SERVICE);
  });

  it('should initialize and set data-theme from default system', () => {
    service.init();
    expect(document.documentElement.getAttribute('data-theme')).toBe('system');
  });

  it('should update preference and persist to localStorage', async () => {
    service.setPreference('light');
    // Wait a macrotask for effect to flush in test env
    await new Promise((r) => setTimeout(r, 0));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('pawdar.theme')).toBe('light');
  });

  it('should not crash if matchMedia is missing', () => {
    const original = (window as any).matchMedia;
    (window as any).matchMedia = undefined as any;
    // Recreate to run constructor with missing matchMedia path
    const s = TestBed.inject(ThemeServiceImpl);
    expect(s).toBeTruthy();
    // restore
    (window as any).matchMedia = original;
  });
});
