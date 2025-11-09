import { AUTH } from '@/core/data-access';
import { TOOLBAR_SERVICE } from '@/shared';
import { CURRENT_USER } from '@/users';
import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatToolbar } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { NOTIFICATION_SERVICE } from '../../../notifications';

@Component({
  selector: 'app-toolbar',
  imports: [
    MatToolbar,
    MatIcon,
    TranslatePipe,
    RouterLink,
    MatIconButton,
    NgOptimizedImage,
    MatBadge,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-toolbar
      data-testid="nav-toolbar"
      class="sticky top-0 z-20 !pt-4 !pb-4 md:!py-5 mb-2 md:mb-3 border-b border-outline backdrop-blur"
      [style.background-color]="'color-mix(in oklab, var(--mat-sys-surface) 90%, transparent)'"
      [style.border-bottom-color]="'color-mix(in oklab, var(--mat-sys-outline) 35%, transparent)'"
    >
      <div class="mx-auto w-full px-6 md:px-10 flex items-center gap-2">
        @if (showBackButton()) {
          <button
            data-testid="nav-back-button"
            class="w-6 h-6"
            matIconButton
            aria-label="Back"
            (click)="goBack()"
          >
            <mat-icon>arrow_back</mat-icon>
          </button>
        }

        @if (showBrand()) {
          <div class="flex items-center gap-2">
            <img ngSrc="imgs/pawdar.webp" width="28" height="28" alt="pawdar" class="rounded-md" />
            <span class="text-base md:text-lg !font-medium leading-tight brand-title text-brand">
              pawdar
            </span>
          </div>
        } @else {
          <h2 class="text-base md:text-lg !font-medium leading-tight text-on-surface">
            {{ title() | translate }}
          </h2>
        }

        @if (showLandingNav()) {
          <div class="flex-1 flex justify-center">
            <nav class="hidden md:flex items-center gap-10">
              <a href="#features" class="text-on-surface hover:text-brand transition-colors">
                {{ 'LANDING.NAV.FEATURES' | translate }}
              </a>
              <a href="#how-it-works" class="text-on-surface hover:text-brand transition-colors">
                {{ 'LANDING.NAV.HOW' | translate }}
              </a>
              <a href="#community" class="text-on-surface hover:text-brand transition-colors">
                {{ 'LANDING.NAV.COMMUNITY' | translate }}
              </a>
            </nav>
          </div>
        } @else {
          <span class="grow"></span>
        }

        @if (finalShowLoginIcon()) {
          <button
            data-testid="auth-login-button"
            mat-icon-button
            aria-label="login"
            (click)="login()"
          >
            <mat-icon>login</mat-icon>
          </button>
        }
        @if (finalShowNotificationsIcon()) {
          <button
            data-testid="nav-notifications-button"
            mat-icon-button
            [matMenuTriggerFor]="notifMenu"
            aria-label="notifications"
            [matBadge]="isLoggedIn() ? unreadCount() || undefined : undefined"
            matBadgeColor="accent"
            matBadgeSize="small"
          >
            <mat-icon>notifications</mat-icon>
          </button>
          <mat-menu #notifMenu="matMenu">
            @if (latest5().length === 0) {
              <button mat-menu-item disabled>
                {{ 'NOTIFICATIONS.EMPTY' | translate }}
              </button>
            }
            @for (n of latest5(); track n.uid) {
              <button mat-menu-item (click)="openNotification(n.uid, n.petId)">
                <mat-icon>{{ n.isRead ? 'notifications_none' : 'notifications_active' }}</mat-icon>
                <span class="truncate max-w-[220px]">{{ n.message }}</span>
              </button>
            }
            <button mat-menu-item (click)="goAllNotifications()">
              <mat-icon>inbox</mat-icon>
              <span>{{ 'COMMON.GO_NOTIFICATIONS' | translate }}</span>
            </button>
          </mat-menu>
        }
        @if (finalShowProfileIcon()) {
          <button
            data-testid="nav-profile-link"
            mat-icon-button
            routerLink="/profile"
            aria-label="account"
          >
            @if (avatarUrl(); as url) {
              <img
                data-testid="auth-user-avatar"
                [src]="url"
                alt="avatar"
                class="w-7 h-7 rounded-full object-cover"
                referrerpolicy="no-referrer"
              />
            } @else {
              <mat-icon>account_circle</mat-icon>
            }
          </button>
        }
        @if (finalShowAdminButton()) {
          <button
            data-testid="nav-admin-button"
            mat-icon-button
            routerLink="/admin"
            [attr.aria-label]="'ADMIN.TITLE' | translate"
          >
            <mat-icon>admin_panel_settings</mat-icon>
          </button>
        }
        @if (finalShowSettingsIcon()) {
          <button
            data-testid="nav-settings-button"
            mat-icon-button
            routerLink="/settings"
            aria-label="settings"
          >
            <mat-icon>settings</mat-icon>
          </button>
        }
      </div>
    </mat-toolbar>
  `,
})
export class Toolbar {
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #auth = inject(AUTH);
  readonly #router = inject(Router);
  readonly #notifications = inject(NOTIFICATION_SERVICE);
  readonly #currentUser = inject(CURRENT_USER);

  readonly title = this.#toolbar.title;
  readonly showBackButton = this.#toolbar.showBackButton;
  readonly showBrand = this.#toolbar.showBrand;
  readonly showLandingNav = this.#toolbar.showLandingNavLinks;
  readonly showLoginIcon = this.#toolbar.showLoginIcon;
  readonly showProfileIcon = this.#toolbar.showProfileIcon;
  readonly showAdminButton = this.#toolbar.showAdminButton;
  readonly showNotificationsIcon = this.#toolbar.showNotificationsIcon;
  readonly showSettingsIcon = this.#toolbar.showSettingsIcon;

  // Combine auth state with page-controlled toggles
  readonly finalShowLoginIcon = computed(() => !this.isLoggedIn() && this.showLoginIcon());
  readonly finalShowProfileIcon = computed(() => this.isLoggedIn() && this.showProfileIcon());
  readonly finalShowAdminButton = computed(() => this.isAdmin() && this.showAdminButton());
  readonly finalShowNotificationsIcon = computed(
    () => this.isLoggedIn() && this.showNotificationsIcon(),
  );
  readonly finalShowSettingsIcon = computed(() => this.showSettingsIcon());

  readonly latest5 = this.#notifications.latest5;
  readonly unreadCount = this.#notifications.unreadCount;

  public isLoggedIn = this.#auth.isLogged;

  private isAdmin() {
    if (!this.#currentUser.current.hasValue()) return false;
    const user = this.#currentUser.current.value();
    return !!user && user.isAdmin();
  }

  public avatarUrl() {
    // TODO: FIX THIS avatar
    // return this.#currentUser.current.hasValue() ? this.#currentUser.current.value().photoURL : null;
  }

  public async logout() {
    await this.#auth.logout();
  }

  public async login() {
    await this.#auth.loginGoogle();
    this.#router.navigate(['/profile']);
  }

  public goBack() {
    history.back();
  }

  public async openNotification(id: string, petId: string | null) {
    await this.#notifications.markAsRead([id]);
    if (petId) this.#router.navigate(['/pets', petId]);
  }

  public goAllNotifications() {
    this.#router.navigate(['/notifications']);
  }
}
