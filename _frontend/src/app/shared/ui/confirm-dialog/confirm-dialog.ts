import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Field, form } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
  confirmColor?: 'primary' | 'accent' | 'warn';
  allowInput?: boolean;
  inputLabel?: string;
  inputPlaceholder?: string;
}

export interface ConfirmDialogResult {
  confirmed: boolean;
  inputValue?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  imports: [
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatFormField,
    MatLabel,
    MatInput,
    FormsModule,
    TranslatePipe,
    Field,
  ],
  template: `
    <h2 mat-dialog-title>{{ title | translate }}</h2>

    <mat-dialog-content>
      <p>{{ message }}</p>

      @if (allowInput) {
        <mat-form-field appearance="outline" class="mt-3 w-full">
          <mat-label>{{ inputLabel | translate }}</mat-label>
          <textarea
            matInput
            rows="3"
            [field]="form.inputValue"
            [placeholder]="inputPlaceholder || ''"
          ></textarea>
        </mat-form-field>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="cancel()" data-testid="confirm-cancel">
        {{ 'COMMON.CANCEL' | translate }}
      </button>
      <button
        mat-flat-button
        [color]="confirmColor"
        (click)="confirm()"
        cdkFocusInitial
        data-testid="confirm-ok"
      >
        {{ confirmLabel | translate }}
      </button>
    </mat-dialog-actions>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialog {
  readonly #data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
  readonly #dialogRef = inject(MatDialogRef<ConfirmDialog>);

  readonly title = this.#data.title || 'COMMON.CONFIRM_ACTION';
  readonly message = this.#data.message;
  readonly confirmLabel = this.#data.confirmLabel || 'COMMON.CONFIRM';
  readonly confirmColor = this.#data.confirmColor || 'warn';
  readonly allowInput = this.#data.allowInput || false;
  readonly inputLabel = this.#data.inputLabel || '';
  readonly inputPlaceholder = this.#data.inputPlaceholder || '';

  readonly value = signal({
    inputValue: '',
  });
  readonly form = form(this.value);

  cancel() {
    this.#dialogRef.close({ confirmed: false });
  }

  confirm() {
    const response: ConfirmDialogResult = { confirmed: true };

    if (this.allowInput) {
      response.inputValue = this.form.inputValue().value()?.trim() || undefined;
    }

    this.#dialogRef.close(response);
  }
}
