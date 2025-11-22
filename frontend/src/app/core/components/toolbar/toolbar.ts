import { Component, inject, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { TOOLBAR_SERVICE } from '../../services/toolbar/toolbar.service';

@Component({
  selector: 'app-toolbar',
  imports: [MatToolbar, MatIcon, MatIconButton],
  template: `
    <mat-toolbar>
      @if (showBackButton()) {
        <button mat-icon-button (click)="handleBackClick()">
          <mat-icon>arrow_back</mat-icon>
        </button>
      }

      <span>{{ title() }}</span>

      <span class="flex-1"></span>

      @if (showExtraButton()) {
        <button mat-icon-button>
          <mat-icon>more_vert</mat-icon>
        </button>
      }
    </mat-toolbar>
  `,
})
export class Toolbar {
  public readonly onBackClick = output<void>();

  readonly #toolbarService = inject(TOOLBAR_SERVICE);

  protected readonly title = this.#toolbarService.title;
  protected readonly showBackButton = this.#toolbarService.showBackButton;
  protected readonly showExtraButton = this.#toolbarService.showExtraButton;

  protected handleBackClick() {
    this.onBackClick.emit();
  }
}
