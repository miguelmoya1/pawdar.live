import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { skip } from 'rxjs/operators';
import { Toolbar } from './components';
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  SUPPORTED_LANGS,
  type SupportedLang,
} from './constants/i18n';
import { NOTIFICATIONS_SERVICE } from './features/notifications';
import { ANALYTICS_SERVICE } from './services';
import { MESSAGING_SERVICE } from './services/impl/messaging.service.contract';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Toolbar],
  template: `
    <app-toolbar class="md:col-start-2 md:row-start-1" />

    <main class="overflow-y-auto flex-1">
      <router-outlet />
    </main>
  `,
  host: {
    class: 'flex flex-col h-full w-full',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('pawdar');

  readonly #translate = inject(TranslateService);
  readonly #analytics = inject(ANALYTICS_SERVICE);
  // Ensure these services are initialized on app start (no UI exposure here)
  readonly #messaging = inject(MESSAGING_SERVICE);
  readonly #notifications = inject(NOTIFICATIONS_SERVICE);

  constructor() {
    this.#initializeLanguage();
    // Touch state to ensure tree-shakeable providers are constructed
    // Do not request permission here; only initialize listeners/state.
    void this.#messaging.state();
    void this.#notifications.notifications();
  }

  #initializeLanguage() {
    const langs = SUPPORTED_LANGS as readonly SupportedLang[];
    this.#translate.addLangs([...langs] as string[]);
    this.#translate.setFallbackLang(DEFAULT_LANG);

    // Determine initial language: saved -> browser -> fallback
    let saved: string | null = null;
    try {
      saved = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_STORAGE_KEY) : null;
    } catch {
      // ignore storage errors, we'll fall back below
    }

    const browser = this.#translate.getBrowserLang(); // e.g., 'en', 'es'

    const initial: SupportedLang =
      [saved, browser, DEFAULT_LANG].find(
        (l): l is SupportedLang => !!l && (langs as readonly string[]).includes(l),
      ) ?? DEFAULT_LANG;

    this.#translate.use(initial);

    // Ignore the initial emission to avoid logging a fake "language changed" on app load
    this.#translate.onLangChange
      .pipe(skip(1), takeUntilDestroyed())
      .subscribe((e) => this.#analytics.languageChanged(e.lang));
  }
}
