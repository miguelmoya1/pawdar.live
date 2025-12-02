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
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { CreateSightingDto } from '@pawdar/shared';
import { CREATE_SIGHTING_API } from '../../services/create-sighting/create-sighting';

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
    MatProgressSpinner,
    TranslatePipe,
    MapsFormComponent,
    Field,
  ],
  template: `
    <h2 mat-dialog-title>{{ 'SIGHTING.TITLE' | translate }}</h2>

    <mat-dialog-content>
      <form id="sighting-form" class="flex flex-col gap-4" (submit)="handleSubmit($event)">
        <app-maps-form [field]="form.location" />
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
      <button mat-button mat-dialog-close [disabled]="isLoading()">
        {{ 'COMMON.CANCEL' | translate }}
      </button>
      <button
        mat-flat-button
        color="primary"
        type="submit"
        form="sighting-form"
        [disabled]="isLoading() || form().invalid()"
      >
        @if (isLoading()) {
          <mat-spinner diameter="20"></mat-spinner>
        } @else {
          {{ 'SIGHTING.SUBMIT' | translate }}
        }
      </button>
    </mat-dialog-actions>
  `,
})
export class SightingCreate {
  readonly #dialogRef = inject(MatDialogRef);
  readonly #data = inject<{ petId: string }>(MAT_DIALOG_DATA);
  readonly #createSighting = inject(CREATE_SIGHTING_API);

  protected readonly isLoading = signal(false);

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

    this.isLoading.set(true);

    submit(this.form, async (formResult) => {
      const value = formResult().value();

      if (!value.location) {
        this.isLoading.set(false);
        return;
      }

      const createSightingDto: CreateSightingDto = {
        petId: this.#data.petId,
        message: value.message,
        latitude: value.location.lat,
        longitude: value.location.lng,
      };

      try {
        await this.#createSighting.create(createSightingDto);
        this.#dialogRef.close(true);
      } catch (error) {
        console.error(error);
        // TODO: Handle error
      } finally {
        this.isLoading.set(false);
      }
      return null;
    });
  }
}
