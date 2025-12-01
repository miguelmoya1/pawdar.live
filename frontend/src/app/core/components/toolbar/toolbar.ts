import { AUTH, CURRENT_USER } from '@/core/services';
import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { TOOLBAR_SERVICE } from '../../services/toolbar/toolbar.service';

@Component({
  selector: 'app-toolbar',
  imports: [MatToolbar, MatIcon, MatIconButton, NgOptimizedImage],
  template: `
    <mat-toolbar>
      @if (showBackButton()) {
        <button mat-icon-button (click)="handleBackClick()">
          <mat-icon>arrow_back</mat-icon>
        </button>
      }

      <span>{{ title() }}</span>

      <span class="flex-1"></span>

      @if (showProfileButton()) {
        <button mat-icon-button (click)="handleProfileClick()">
          @let profilePhotoUrl = userPhotoUrl();

          @if (isLogged() && profilePhotoUrl) {
            <img [ngSrc]="profilePhotoUrl" alt="Profile" width="40" height="40" />
          } @else {
            <mat-icon>login</mat-icon>
          }
        </button>
      }
    </mat-toolbar>
  `,
})
export class Toolbar {
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #auth = inject(AUTH);
  readonly #currentUser = inject(CURRENT_USER);
  readonly #router = inject(Router);

  public readonly onBackClick = output<void>();

  protected readonly title = this.#toolbarService.title;
  protected readonly showBackButton = this.#toolbarService.showBackButton;
  protected readonly showProfileButton = this.#toolbarService.showProfileButton;

  protected readonly isLogged = this.#auth.isLoggedIn;
  protected readonly userPhotoUrl = computed(
    () => this.#currentUser.current.value()?.image ?? null,
  );

  protected handleBackClick() {
    this.onBackClick.emit();
  }

  protected async handleProfileClick() {
    if (!this.isLogged()) {
      const logged = await this.#auth.loginGoogle();

      if (!logged) {
        return;
      }
    }

    return await this.#router.navigate(['/profile']);
  }
}
