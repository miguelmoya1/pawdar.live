import { inject, Injectable, InjectionToken } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';

export interface SnackbarService {
  success(messageKey: string): void;
  error(messageKey: string): void;
  info(messageKey: string): void;
}

@Injectable()
export class SnackbarServiceImpl implements SnackbarService {
  readonly #snackBar = inject(MatSnackBar);
  readonly #translate = inject(TranslateService);

  success(messageKey: string): void {
    this.show(messageKey, 'success-snackbar');
  }

  error(messageKey: string): void {
    this.show(messageKey, 'error-snackbar');
  }

  info(messageKey: string): void {
    this.show(messageKey, 'info-snackbar');
  }

  private show(key: string, panelClass: string) {
    this.#translate.get(key).subscribe((message) => {
      this.#snackBar.open(message, 'OK', {
        duration: 3000,
        panelClass,
      });
    });
  }
}

export const SNACKBAR_SERVICE = new InjectionToken<SnackbarService>('SNACKBAR_SERVICE', {
  providedIn: 'root',
  factory: () => new SnackbarServiceImpl(),
});
