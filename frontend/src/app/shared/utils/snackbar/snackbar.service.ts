import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { SnackbarService } from './snackbar.service.contract';

/**
 * Implementation of the Snackbar service for displaying toast notifications.
 */
@Injectable()
export class SnackbarServiceImpl implements SnackbarService {
  readonly #snack = inject(MatSnackBar);
  readonly #i18n = inject(TranslateService);

  success(key: string, params?: Record<string, unknown>) {
    this.#snack.open(this.#i18n.instant(key, params), undefined, {
      duration: 2500,
      panelClass: ['bg-[var(--mat-sys-secondary)]', 'text-[var(--mat-sys-on-secondary)]'],
    });
  }

  error(key: string, params?: Record<string, unknown>) {
    this.#snack.open(this.#i18n.instant(key, params), undefined, {
      duration: 3000,
      panelClass: ['bg-[var(--mat-sys-error)]', 'text-[var(--mat-sys-on-error)]'],
    });
  }

  info(key: string, params?: Record<string, unknown>) {
    this.#snack.open(this.#i18n.instant(key, params), undefined, {
      duration: 2500,
      panelClass: ['bg-[var(--mat-sys-surface)]', 'text-[var(--mat-sys-on-surface)]'],
    });
  }
}
