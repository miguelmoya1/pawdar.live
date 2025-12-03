import { MapsFormComponent } from '@/shared';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Field, form, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';

interface SightingForm {
  message: string;
  location: { lat: number; lng: number } | null;
}

@Component({
  selector: 'pawdar-sighting-create',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatFormField,
    MatLabel,
    MatInput,
    MatButton,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatError,
    TranslatePipe,
    MapsFormComponent,
    Field,
  ],
  template: `
    <h2 mat-dialog-title>{{ 'SIGHTING.TITLE' | translate }}</h2>

    <mat-dialog-content>
      <form id="sighting-form" class="flex flex-col gap-4" (submit)="handleSubmit($event)">
        <pawdar-maps-form [field]="form.location" />
        @if (form.location().touched() || form.location().dirty()) {
          <mat-error>
            {{ form.location().errors().at(0)?.message | translate }}
          </mat-error>
        }

        <mat-form-field appearance="outline">
          <mat-label>{{ 'SIGHTING.MESSAGE' | translate }}</mat-label>
          <textarea
            matInput
            [field]="form.message"
            rows="4"
            placeholder="{{ 'SIGHTING.MESSAGE_PLACEHOLDER' | translate }}"
          ></textarea>
          <mat-error>{{ form.message().errors().at(0)?.message | translate }}</mat-error>
        </mat-form-field>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>
        {{ 'COMMON.CANCEL' | translate }}
      </button>
      <button
        mat-flat-button
        color="primary"
        type="submit"
        form="sighting-form"
        [disabled]="form().invalid()"
      >
        {{ 'SIGHTING.SUBMIT' | translate }}
      </button>
    </mat-dialog-actions>
  `,
})
export class SightingCreate {
  readonly #dialogRef = inject(MatDialogRef);
  readonly #data = inject<{ petId: string }>(MAT_DIALOG_DATA);

  protected readonly baseSighting = signal<SightingForm>({
    message: '',
    location: null,
  });

  protected readonly form = form(this.baseSighting, (schema) => {
    required(schema.message, { message: 'COMMON.MESSAGE_REQUIRED' });
    required(schema.location, { message: 'COMMON.LOCATION_REQUIRED' });
  });

  protected handleSubmit(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.form().valid()) {
      return;
    }

    submit(this.form, async (formResult) => {
      const value = formResult().value();

      if (!value.location) {
        return;
      }

      this.#dialogRef.close({
        message: value.message,
        location: value.location,
      });

      return null;
    });
  }
}
