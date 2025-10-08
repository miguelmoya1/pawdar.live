import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  effect,
  inject,
  isDevMode,
  signal,
} from '@angular/core';
import { ThemePreference, ThemeService } from './theme.service.contract';

const STORAGE_KEY = 'pawdar.theme';

@Injectable({ providedIn: 'root' })
export class ThemeServiceImpl implements ThemeService {
  readonly #platformId = inject(PLATFORM_ID);
  readonly #isBrowser = isPlatformBrowser(this.#platformId);
  readonly #destroyRef = inject(DestroyRef);

  readonly #preference = signal(this.#readInitial());
  readonly preference = this.#preference.asReadonly();

  constructor() {
    this.#setupReflectEffect();
    this.#setupSystemListener();
  }

  // Public API to initialize theme at app startup
  init() {
    if (!this.#isBrowser) {
      return;
    }

    try {
      this.#applyPreferenceToDOM(this.#preference());
    } catch {}
  }

  setPreference(pref: ThemePreference) {
    this.#preference.set(pref);
  }

  #readInitial(): ThemePreference {
    if (!this.#isBrowser) {
      return 'system';
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemePreference | null;
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {}
    return 'system';
  }

  #setupReflectEffect() {
    // Reflect into DOM attr and persist on preference changes
    effect(() => {
      const pref = this.#preference();
      if (!this.#isBrowser) {
        return;
      }
      try {
        this.#applyPreferenceToDOM(pref);
        localStorage.setItem(STORAGE_KEY, pref);
        if (isDevMode()) {
          // eslint-disable-next-line no-console
          console.debug('[ThemeService] preference:', pref);
        }
      } catch {}
    });
  }

  #setupSystemListener() {
    if (!this.#isBrowser) {
      return;
    }
    if (typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (this.#preference() === 'system') {
        // Re-set to system to ensure CSS picks up media change
        document.documentElement.setAttribute('data-theme', 'system');
      }
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
      this.#destroyRef.onDestroy(() => mql.removeEventListener('change', onChange));
    } else {
      mql.onchange = onChange;

      this.#destroyRef.onDestroy(() => {
        mql.onchange = null;
      });
    }
  }

  #applyPreferenceToDOM(pref: ThemePreference) {
    document.documentElement.setAttribute('data-theme', pref);
  }
}
