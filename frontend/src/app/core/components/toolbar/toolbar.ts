import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-toolbar',
  imports: [MatToolbar, MatIcon, MatIconButton, NgOptimizedImage, MatBadge, TranslatePipe],
  template: `
    <mat-toolbar>
      @if (showBackButton()) {
        <button mat-icon-button (click)="backClick.emit()">
          <mat-icon>arrow_back</mat-icon>
        </button>
      }

      <span class="truncate">{{ title() | translate }}</span>

      <span class="flex-1"></span>

      @if (showAdminButton()) {
        <button mat-icon-button (click)="adminClick.emit()">
          <mat-icon>admin_panel_settings</mat-icon>
        </button>
      }

      @if (showProfileButton()) {
        <button mat-icon-button (click)="profileClick.emit()">
          @let profilePhotoUrl = userPhotoUrl();

          @if (isLogged() && profilePhotoUrl) {
            <img [ngSrc]="profilePhotoUrl" alt="Profile" width="40" height="40" />
          } @else {
            <mat-icon>login</mat-icon>
          }
        </button>
      }

      @if (isLogged() && showNotificationButton()) {
        <button mat-icon-button (click)="notificationsClick.emit()">
          <mat-icon
            [matBadge]="unreadCount()"
            [matBadgeHidden]="!unreadCount()"
            matBadgeColor="warn"
          >
            notifications
          </mat-icon>
        </button>
      }
    </mat-toolbar>
  `,
})
export class Toolbar {
  public readonly title = input<string>('');
  public readonly showBackButton = input<boolean>(false);
  public readonly showProfileButton = input<boolean>(false);
  public readonly showAdminButton = input<boolean>(false);
  public readonly userPhotoUrl = input<string | null>(null);
  public readonly isLogged = input<boolean>(false);
  public readonly unreadCount = input<number>(0);
  public readonly showNotificationButton = input<boolean>(true);

  public readonly backClick = output<void>();
  public readonly profileClick = output<void>();
  public readonly notificationsClick = output<void>();
  public readonly adminClick = output<void>();
}
