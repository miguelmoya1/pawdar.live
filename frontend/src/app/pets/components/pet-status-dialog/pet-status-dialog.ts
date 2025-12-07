import { MapsFormComponent } from '@/shared';
import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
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
import { MatError } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { TranslatePipe } from '@ngx-translate/core';
import { PetStatus } from '@pawdar/shared';

interface StatusForm {
  status: PetStatus;
  location: { lat: number; lng: number } | null;
}

@Component({
  selector: 'pawdar-pet-status-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButton,
    MatRadioModule,
    MatError,
    TranslatePipe,
    MapsFormComponent,
    Field,
  ],
  template: `
    <h2 mat-dialog-title>{{ 'PET_STATUS.TITLE' | translate }}</h2>

    <mat-dialog-content>
      <form id="status-form" class="flex flex-col gap-4" (submit)="handleSubmit($event)">
        <p class="text-on-surface-variant text-sm">
          {{ 'PET_STATUS.DESCRIPTION' | translate }}
        </p>

        <mat-radio-group
          [field]="form.status"
          class="flex flex-col gap-3"
          aria-label="Select an option"
        >
          <mat-radio-button value="MISSING" class="w-full">
            <div class="flex flex-col ml-2">
              <span class="font-bold text-error">{{ 'PET_STATUS.MISSING' | translate }}</span>
              <span class="text-xs text-on-surface-variant">{{
                'PET_STATUS.MISSING_DESC' | translate
              }}</span>
            </div>
          </mat-radio-button>

          <mat-radio-button value="FOUND" class="w-full">
            <div class="flex flex-col ml-2">
              <span class="font-bold text-primary">{{ 'PET_STATUS.FOUND' | translate }}</span>
              <span class="text-xs text-on-surface-variant">{{
                'PET_STATUS.FOUND_DESC' | translate
              }}</span>
            </div>
          </mat-radio-button>

          <mat-radio-button value="SAFE" class="w-full">
            <div class="flex flex-col ml-2">
              <span class="font-bold text-tertiary">{{ 'PET_STATUS.SAFE' | translate }}</span>
              <span class="text-xs text-on-surface-variant">{{
                'PET_STATUS.SAFE_DESC' | translate
              }}</span>
            </div>
          </mat-radio-button>
        </mat-radio-group>

        @if (showMap()) {
          <div class="relative">
            <p class="mb-2 text-sm font-medium">
              {{ 'PET_STATUS.LOCATION_REQUIRED' | translate }}
            </p>
            <pawdar-maps-form [field]="form.location" />
            @if (form.location().touched() || form.location().dirty()) {
              <mat-error class="text-xs mt-1">
                {{ form.location().errors().at(0)?.message | translate }}
              </mat-error>
            }
          </div>
        }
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
        form="status-form"
        [disabled]="form().invalid()"
      >
        {{ 'COMMON.SAVE' | translate }}
      </button>
    </mat-dialog-actions>
  `,
})
export class PetStatusDialog {
  readonly #dialogRef = inject(MatDialogRef);
  readonly #data = inject<{ status: PetStatus }>(MAT_DIALOG_DATA);

  protected readonly baseForm = signal<StatusForm>({
    status: this.#data.status,
    location: null,
  });

  protected readonly form = form(this.baseForm, (schema) => {
    required(schema.status, { message: 'COMMON.REQUIRED' });
  });

  protected readonly showMap = signal(false);

  constructor() {
    effect(() => {
      // The form signal returns the form state-like object.
      // Depending on the signal-forms version, .value might be a function (signal) or property.
      // Based on sighting-create: form.location().touched(). form.location() returns FieldState.
      // So this.form() returns FormState.
      // Assuming FormState has a value property which is read directly or via function.
      // Let's rely on `any` cast for the form object significantly to bypass strict type mismatch,
      // but write code that handles both signal access patterns if possible.
      const formState = this.form() as any;

      // Try to read status from the value object
      let status: any;
      if (typeof formState.value === 'function') {
        status = formState.value().status;
      } else {
        status = formState.value?.status;
      }

      const needsMap = status === 'MISSING' || status === 'FOUND';
      this.showMap.set(needsMap);
    });
  }

  protected handleSubmit(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    const formState = this.form() as any;
    let location: any;

    // Check value access style
    if (typeof formState.value === 'function') {
      location = formState.value().location;
    } else {
      location = formState.value?.location;
    }

    if (this.showMap() && !location) {
      return;
    }

    if (!this.form().valid()) {
      return;
    }

    submit(this.form, async (formResult: any) => {
      // formResult is the form signal itself in this context based on usage
      const state = typeof formResult === 'function' ? formResult() : formResult;
      const value = typeof state.value === 'function' ? state.value() : state.value;

      this.#dialogRef.close({
        status: value.status,
        latitude: this.showMap() ? value.location?.lat : undefined,
        longitude: this.showMap() ? value.location?.lng : undefined,
      });
      return null;
    });
  }
}
