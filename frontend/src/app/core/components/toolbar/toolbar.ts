import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'pawdar-toolbar',
  imports: [MatToolbar, MatIcon, MatIconButton, NgOptimizedImage],
  template: `
    <mat-toolbar>
      @if (showBackButton()) {
        <button mat-icon-button (click)="backClick.emit()">
          <mat-icon>arrow_back</mat-icon>
        </button>
      }

      <span>{{ title() }}</span>

      <span class="flex-1"></span>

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
    </mat-toolbar>
  `,
})
export class Toolbar {
  public readonly title = input<string>('');
  public readonly showBackButton = input<boolean>(false);
  public readonly showProfileButton = input<boolean>(false);
  public readonly userPhotoUrl = input<string | null>(null);
  public readonly isLogged = input<boolean>(false);

  public readonly backClick = output<void>();
  public readonly profileClick = output<void>();
}
