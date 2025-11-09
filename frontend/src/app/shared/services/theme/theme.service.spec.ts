import { InjectionToken } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeServiceImpl } from './theme.service';
import { THEME_SERVICE, ThemeService } from './theme.service.contract';

describe('THEME_SERVICE', () => {
  it('should be defined', () => {
    expect(THEME_SERVICE).toBeDefined();
  });

  it('should be an instance of InjectionToken', () => {
    expect(THEME_SERVICE instanceof InjectionToken).toBe(true);
  });
});

describe('ThemeServiceImpl', () => {
  let service: ThemeService;
  let mockMatchMedia: ReturnType<typeof vi.fn>;
  let localStorageSpy: {
    getItem: ReturnType<typeof vi.fn>;
    setItem: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    // Mock localStorage
    localStorageSpy = {
      getItem: vi.fn(),
      setItem: vi.fn(),
    };

    Object.defineProperty(window, 'localStorage', {
      value: localStorageSpy,
      writable: true,
    });

    // Mock matchMedia
    mockMatchMedia = vi.fn();
    Object.defineProperty(window, 'matchMedia', {
      value: mockMatchMedia,
      writable: true,
    });

    await TestBed.configureTestingModule({}).compileComponents();
  });

  describe('factory', () => {
    it('should create an instance of ThemeServiceImpl', () => {
      localStorageSpy.getItem.mockReturnValue(null);
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);
      expect(service).toBeDefined();
      expect(service instanceof ThemeServiceImpl).toBe(true);
    });
  });

  describe('initialization', () => {
    it('should initialize with system preference when no saved preference exists', () => {
      localStorageSpy.getItem.mockReturnValue(null);
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);

      expect(service.preference()).toBe('system');
      expect(localStorageSpy.getItem).toHaveBeenCalledWith('pawdar.theme');
    });

    it('should initialize with saved preference from localStorage', () => {
      localStorageSpy.getItem.mockReturnValue('dark');
      mockMatchMedia.mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);

      expect(service.preference()).toBe('dark');
    });

    it('should default to system if localStorage has invalid value', () => {
      localStorageSpy.getItem.mockReturnValue('invalid-theme');
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);

      expect(service.preference()).toBe('system');
    });

    it('should detect system theme as dark when prefers-color-scheme: dark', () => {
      localStorageSpy.getItem.mockReturnValue('system');
      mockMatchMedia.mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);
      service.init();

      const dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');
    });

    it('should detect system theme as light when prefers-color-scheme: light', () => {
      localStorageSpy.getItem.mockReturnValue('system');
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);
      service.init();

      const dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light');
    });
  });

  describe('setPreference', () => {
    let addEventListenerSpy: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      addEventListenerSpy = vi.fn();
      localStorageSpy.getItem.mockReturnValue(null);
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: addEventListenerSpy,
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);
    });

    it('should update preference signal', () => {
      service.setPreference('dark');
      expect(service.preference()).toBe('dark');

      service.setPreference('light');
      expect(service.preference()).toBe('light');

      service.setPreference('system');
      expect(service.preference()).toBe('system');
    });

    it('should persist preference to localStorage', async () => {
      service.setPreference('dark');

      TestBed.tick();

      expect(localStorageSpy.setItem).toHaveBeenCalledWith('pawdar.theme', 'dark');
    });

    it('should apply theme to DOM when preference is light or dark', async () => {
      service.setPreference('dark');
      TestBed.tick();

      let dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');

      service.setPreference('light');
      TestBed.tick();

      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light');
    });

    it('should resolve system preference to actual system theme', async () => {
      mockMatchMedia.mockReturnValue({
        matches: true, // System is dark
        addEventListener: addEventListenerSpy,
        removeEventListener: vi.fn(),
      });

      // Recreate service to pick up new matchMedia mock
      TestBed.resetTestingModule();
      await TestBed.configureTestingModule({}).compileComponents();
      service = TestBed.inject(THEME_SERVICE);

      service.setPreference('system');
      TestBed.tick();

      const dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');
    });
  });

  describe('system theme change detection', () => {
    let changeListener: ((event: MediaQueryListEvent) => void) | null = null;
    let addEventListenerSpy: ReturnType<typeof vi.fn>;
    let removeEventListenerSpy: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      addEventListenerSpy = vi.fn((_, listener) => {
        changeListener = listener;
      });
      removeEventListenerSpy = vi.fn();

      localStorageSpy.getItem.mockReturnValue('system');
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: addEventListenerSpy,
        removeEventListener: removeEventListenerSpy,
      });

      // Reset TestBed to avoid state leakage from previous tests
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({});
      service = TestBed.inject(THEME_SERVICE);
    });

    it('should listen to system color scheme changes', async () => {
      TestBed.tick();
      expect(addEventListenerSpy).toHaveBeenCalledWith('change', expect.any(Function));
    });

    it('should update DOM when system theme changes and preference is system', async () => {
      expect(service.preference()).toBe('system');

      TestBed.tick();

      let dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light');

      // Simulate system theme change to dark
      if (changeListener) {
        changeListener({ matches: true } as MediaQueryListEvent);
      }

      TestBed.tick();

      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');
    });

    it('should update DOM when system theme changes back to light', async () => {
      // Start with dark system theme
      mockMatchMedia.mockReturnValue({
        matches: true,
        addEventListener: addEventListenerSpy,
        removeEventListener: removeEventListenerSpy,
      });

      TestBed.resetTestingModule();
      await TestBed.configureTestingModule({}).compileComponents();
      service = TestBed.inject(THEME_SERVICE);

      TestBed.tick();

      let dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');

      // Simulate system theme change to light
      if (changeListener) {
        changeListener({ matches: false } as MediaQueryListEvent);
      }

      TestBed.tick();

      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light');
    });

    it('should NOT update DOM when system changes but user has explicit preference', async () => {
      service.setPreference('light');
      TestBed.tick();

      let dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light');

      // Simulate system theme change to dark (should not affect explicit light preference)
      if (changeListener) {
        changeListener({ matches: true } as MediaQueryListEvent);
      }

      TestBed.tick();

      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light'); // Should remain light
    });
  });

  describe('bug fix: system theme restoration', () => {
    let changeListener: ((event: MediaQueryListEvent) => void) | null = null;
    let addEventListenerSpy: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      addEventListenerSpy = vi.fn((_, listener) => {
        changeListener = listener;
      });

      // Simulate system is dark
      localStorageSpy.getItem.mockReturnValue('system');
      mockMatchMedia.mockReturnValue({
        matches: true,
        addEventListener: addEventListenerSpy,
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);
    });

    it('should correctly restore system theme after switching from explicit preference', async () => {
      // 1. User starts with system-dark
      TestBed.tick();
      let dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');
      expect(service.preference()).toBe('system');

      // 2. User changes to explicit dark
      service.setPreference('dark');
      TestBed.tick();
      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');

      // 3. User changes back to system
      service.setPreference('system');
      TestBed.tick();

      // Should still be dark because system is dark
      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');

      // 4. Simulate system change to light
      if (changeListener) {
        changeListener({ matches: false } as MediaQueryListEvent);
      }
      TestBed.tick();

      // Should now be light
      dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('light');
    });

    it('should correctly handle system-dark -> explicit-dark -> system when system changes to light', async () => {
      // 1. Start: system-dark
      TestBed.tick();
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

      // 2. Change to explicit dark
      service.setPreference('dark');
      TestBed.tick();
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

      // 3. System changes to light (but user has explicit dark, so should stay dark)
      if (changeListener) {
        changeListener({ matches: false } as MediaQueryListEvent);
      }
      TestBed.tick();
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

      // 4. User changes back to system (which is now light)
      service.setPreference('system');
      TestBed.tick();

      // Should now be light
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });
  });

  describe('init', () => {
    beforeEach(() => {
      localStorageSpy.getItem.mockReturnValue('dark');
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);
    });

    it('should apply current preference to DOM', () => {
      document.documentElement.removeAttribute('data-theme');

      service.init();

      const dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');
    });
  });

  describe('fallback for older browsers', () => {
    it('should use onchange property if addEventListener is not available', async () => {
      const mockMql: {
        matches: boolean;
        onchange: ((event: MediaQueryListEvent) => void) | null;
      } = {
        matches: false,
        onchange: null,
      };

      mockMatchMedia.mockReturnValue(mockMql);
      localStorageSpy.getItem.mockReturnValue('system');

      service = TestBed.inject(THEME_SERVICE);
      TestBed.tick();

      expect(mockMql.onchange).toBeTypeOf('function');

      // Simulate change via onchange
      if (mockMql.onchange) {
        mockMql.onchange({ matches: true } as MediaQueryListEvent);
      }

      TestBed.tick();

      const dataTheme = document.documentElement.getAttribute('data-theme');
      expect(dataTheme).toBe('dark');
    });
  });

  describe('error handling', () => {
    it('should handle localStorage errors gracefully', () => {
      localStorageSpy.getItem.mockImplementation(() => {
        throw new Error('Storage error');
      });
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      expect(() => {
        service = TestBed.inject(THEME_SERVICE);
      }).not.toThrow();

      expect(service.preference()).toBe('system');
    });

    it('should handle setItem errors gracefully', async () => {
      localStorageSpy.setItem.mockImplementation(() => {
        throw new Error('Storage full');
      });
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });

      service = TestBed.inject(THEME_SERVICE);

      expect(() => {
        service.setPreference('dark');
      }).not.toThrow();
    });
  });
});
