import { Toolbar } from '@/core/components';
import { DEFAULT_LANG, LANG_STORAGE_KEY, SUPPORTED_LANGS, SupportedLang } from '@/core/constants';
import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { take } from 'rxjs';
import { TOOLBAR_SERVICE } from './core/services/toolbar.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Toolbar],
  template: `
    <app-toolbar (onBackClick)="handleBackClick()" />

    <router-outlet />
  `,
})
export class App {
  readonly #translate = inject(TranslateService);
  readonly #onLangChange = toSignal(this.#translate.onLangChange.pipe(take(1)));
  readonly #router = inject(Router);
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  constructor() {
    const langs = SUPPORTED_LANGS;
    this.#translate.addLangs([...langs] as string[]);
    this.#translate.setFallbackLang(DEFAULT_LANG);

    let saved: string | null = null;
    try {
      saved = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_STORAGE_KEY) : null;
    } catch {
      // ignore storage errors, we'll fall back below
    }

    const browser = this.#translate.getBrowserLang();

    const initial =
      [saved, browser].find(
        (l): l is SupportedLang => !!l && (langs as readonly string[]).includes(l),
      ) ?? DEFAULT_LANG;

    this.#translate.use(initial);

    effect(() => {
      const lang = this.#onLangChange()?.lang;
      if (lang) {
        try {
          localStorage.setItem(LANG_STORAGE_KEY, lang);
        } catch {
          // ignore storage errors
        }
      }
    });
  }

  protected handleBackClick() {
    const navigation = this.#toolbar.backNavigation();

    if (navigation) {
      this.#router.navigate(navigation);
    }
  }
}
