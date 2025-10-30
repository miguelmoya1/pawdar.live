import { Toolbar } from '@/shared/ui';
import {
  ANALYTICS_SERVICE,
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  MESSAGING_SERVICE,
  SUPPORTED_LANGS,
  type SupportedLang,
} from '@/shared/utils';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { skip } from 'rxjs/operators';
import { NOTIFICATION_SERVICE } from './notifications';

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
  readonly #messaging = inject(MESSAGING_SERVICE);
  readonly #notifications = inject(NOTIFICATION_SERVICE);

  constructor() {
    this.#initializeLanguage();
    void this.#messaging.state();
    void this.#notifications.notifications();
  }

  #initializeLanguage() {
    const langs = SUPPORTED_LANGS as readonly SupportedLang[];
    this.#translate.addLangs([...langs] as string[]);
    this.#translate.setFallbackLang(DEFAULT_LANG);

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

    this.#translate.onLangChange
      .pipe(skip(1), takeUntilDestroyed())
      .subscribe((e) => this.#analytics.languageChanged(e.lang));
  }
}
