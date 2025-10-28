import { Injectable, computed, effect, signal } from '@angular/core';
import { ThemePreference, ThemeService } from './theme.service.contract';

export const STORAGE_KEY = 'pawdar.theme';

@Injectable()
export class ThemeServiceImpl implements ThemeService {
  readonly #userPreference = signal<ThemePreference>(this.#readInitial());
  readonly #systemTheme = signal<'light' | 'dark'>(this.#detectSystemTheme());

  // Exposed read-only signal for the user preference
  readonly preference = this.#userPreference.asReadonly();

  // Computed effective theme: resolves 'system' to actual light/dark
  readonly #effectiveTheme = computed(() => {
    const pref = this.#userPreference();
    if (pref === 'system') {
      return this.#systemTheme();
    }
    return pref;
  });

  constructor() {
    // Effect 1: Persist preference to localStorage
    effect(() => {
      const pref = this.#userPreference();
      try {
        localStorage.setItem(STORAGE_KEY, pref);
      } catch {
        // Fail silently if localStorage is unavailable
      }
    });

    // Effect 2: Apply effective theme to DOM
    effect(() => {
      const theme = this.#effectiveTheme();
      try {
        document.documentElement.setAttribute('data-theme', theme);
      } catch {
        // Fail silently if DOM is unavailable (SSR)
      }
    });

    // Effect 3: Listen to system color scheme changes
    effect((cleanup) => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return;
      }

      const mql = window.matchMedia('(prefers-color-scheme: dark)');

      const updateSystemTheme = (event: MediaQueryListEvent | MediaQueryList) => {
        this.#systemTheme.set(event.matches ? 'dark' : 'light');
      };

      // Initial sync
      updateSystemTheme(mql);

      // Listen for changes
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', updateSystemTheme);
        cleanup(() => mql.removeEventListener('change', updateSystemTheme));
      } else {
        // Fallback for older browsers
        mql.onchange = updateSystemTheme;
        cleanup(() => {
          mql.onchange = null;
        });
      }
    });
  }

  init() {
    // Force effect execution to apply theme immediately
    // Effects run automatically, but this ensures synchronous execution
    try {
      const theme = this.#effectiveTheme();
      document.documentElement.setAttribute('data-theme', theme);
    } catch {
      // Fail silently if DOM is unavailable (SSR)
    }
  }

  setPreference(pref: ThemePreference) {
    this.#userPreference.set(pref);
  }

  #readInitial(): ThemePreference {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && ['light', 'dark', 'system'].includes(saved)) {
        return saved as ThemePreference;
      }
    } catch {
      // Fail silently if localStorage is unavailable
    }
    return 'system';
  }

  #detectSystemTheme(): 'light' | 'dark' {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return 'light';
    }

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    return mql?.matches ? 'dark' : 'light';
  }
}
