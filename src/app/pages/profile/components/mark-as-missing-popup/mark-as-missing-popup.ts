import { Component, inject, linkedSignal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { MapForm } from '../../../../components';
import { GEOLOCATION_SERVICE } from '../../../../services';

@Component({
  selector: 'app-mark-as-missing-popup',
  imports: [MapForm, ReactiveFormsModule, TranslatePipe, MatButton],
  template: `
    <form [formGroup]="form" class="flex flex-col gap-4 p-6">
      <div class="mb-4">
        <label for="location" class="block text-sm font-medium text-on-surface">
          {{ 'MARK_AS_MISSING.LAST_SEEN_LOCATION' | translate }}
        </label>
        <p class="text-xs text-muted mt-1">
          {{ 'MARK_AS_MISSING.LAST_SEEN_LOCATION_HINT' | translate }}
        </p>
      </div>

      <app-map-form
        class="h-96"
        [(center)]="center"
        formControlName="location"
      />

      <div class="flex justify-end gap-2">
        <button matButton type="button" (click)="cancel()">
          {{ 'MARK_AS_MISSING.CANCEL' | translate }}
        </button>
        <button
          matButton
          type="button"
          (click)="confirm()"
          [disabled]="!form.valid"
        >
          {{ 'MARK_AS_MISSING.CONFIRM' | translate }}
        </button>
      </div>
    </form>
  `,
})
export class MarkAsMissingPopup {
  readonly #geolocation = inject(GEOLOCATION_SERVICE);
  readonly #dialogRef = inject(MatDialogRef<MarkAsMissingPopup>);

  protected readonly center = linkedSignal<google.maps.LatLngLiteral>(() => {
    const position = this.#geolocation.position;
    const hasValue = position.hasValue();

    if (!hasValue || !position.value()) {
      return {
        lat: 38.3452,
        lng: -0.4818,
      };
    }

    return {
      lat: position.value().coords.latitude,
      lng: position.value().coords.longitude,
    };
  });

  protected readonly form = new FormGroup({
    location: new FormControl<google.maps.LatLng | null>(null, {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  confirm() {
    if (!this.form.valid) {
      return;
    }

    const result = this.form.getRawValue();

    const location: google.maps.LatLngLiteral = {
      lat: result.location?.lat() ?? 0,
      lng: result.location?.lng() ?? 0,
    };

    this.#dialogRef.close({ location });
  }

  cancel() {
    this.#dialogRef.close();
  }
}
