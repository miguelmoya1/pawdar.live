import { Toolbar } from '@/core/components';
import {
  APP_ROUTES,
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  SUPPORTED_LANGS,
  SupportedLang,
} from '@/core/constants';
import { AUTH, NOTIFICATIONS, TOOLBAR_SERVICE } from '@/core/services';
import { CURRENT_USER } from '@/users';
import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { take } from 'rxjs';

@Component({
  selector: 'pawdar-root',
  imports: [RouterOutlet, Toolbar],
  template: `
    <pawdar-toolbar
      [title]="title()"
      [showBackButton]="showBackButton()"
      [showProfileButton]="showProfileButton()"
      [userPhotoUrl]="userPhotoUrl()"
      [isLogged]="isLogged()"
      [showAdminButton]="showAdminButton()"
      [showNotificationButton]="showNotificationButton()"
      [unreadCount]="unreadCount()"
      (backClick)="handleBackClick()"
      (profileClick)="handleProfileClick()"
      (notificationsClick)="handleNotificationsClick()"
      (adminClick)="handleAdminClick()"
    />

    <router-outlet />
  `,
})
export class App {
  readonly #translate = inject(TranslateService);
  readonly #onLangChange = toSignal(this.#translate.onLangChange.pipe(take(1)));
  readonly #router = inject(Router);
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #auth = inject(AUTH);
  readonly #currentUser = inject(CURRENT_USER);
  readonly #notifications = inject(NOTIFICATIONS);

  protected readonly title = this.#toolbar.title;
  protected readonly showBackButton = this.#toolbar.showBackButton;
  protected readonly showProfileButton = this.#toolbar.showProfileButton;
  protected readonly showNotificationButton = this.#toolbar.showNotificationButton;

  protected readonly isLogged = this.#auth.isLoggedIn;
  protected readonly showAdminButton = computed(() => {
    const isAdmin = this.#currentUser.current.value()?.role === 'ADMIN';
    return isAdmin && this.#toolbar.showAdminButton();
  });
  protected readonly userPhotoUrl = computed(() =>
    this.#currentUser.current.hasValue() ? this.#currentUser.current.value()?.image : null,
  );
  protected readonly unreadCount = this.#notifications.unreadCount;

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

  protected async handleProfileClick() {
    if (!this.isLogged()) {
      const logged = await this.#auth.loginGoogle();

      if (!logged) {
        return;
      }
    }

    return await this.#router.navigate(APP_ROUTES.PROFILE.ME());
  }

  protected handleNotificationsClick() {
    this.#router.navigate(APP_ROUTES.NOTIFICATIONS.LIST());
  }

  protected handleAdminClick() {
    this.#router.navigate(['/admin']);
  }
}
