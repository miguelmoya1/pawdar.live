import { Component, inject, linkedSignal, signal } from '@angular/core';
import { Control, form, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { MapForm } from '../../../../components';
import { TEST_IDS } from '../../../../constants/test-ids';
import { GEOLOCATION_SERVICE } from '../../../../services';

// Single source of truth for form shape
export type UpdateStatusFormValue = {
  status: 'MISSING' | 'FOUND' | 'SAFE';
  location: google.maps.LatLng | null;
};

@Component({
  selector: 'app-update-status-popup',
  imports: [MapForm, Control, TranslatePipe, MatButton, MatButtonToggleModule, MatIcon],
  styles: [
    `
      :host {
        --mat-button-toggle-height: 30px;
      }

      ::ng-deep .mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
        padding: 0 8px;
      }
    `,
  ],
  template: `
    <form
      [attr.data-testid]="TEST_IDS.markMissing.popup"
      class="flex flex-col gap-3 px-4 py-4"
      (submit)="confirm($event)"
    >
      <div>
        <label class="block text-sm font-medium text-on-surface">
          {{ 'UPDATE_STATUS.STATUS' | translate }}
        </label>
        <!-- TODO: mat-button-toggle-group doesn't implement FormValueControl yet in Material v21-next.
             Using manual binding as workaround. When fixed, use: [control]="form.status" -->
        <mat-button-toggle-group
          class="mt-1 grid grid-cols-3 dense-toggles"
          [value]="form.status().value()"
          (change)="form.status().value.set($event.value)"
        >
          <mat-button-toggle value="MISSING" aria-label="{{ 'PET.STATUS.MISSING' | translate }}">
            <mat-icon class="!text-[14px] !w-4 !h-4"> report </mat-icon>
            {{ 'PET.STATUS.MISSING' | translate }}
          </mat-button-toggle>
          <mat-button-toggle value="FOUND" aria-label="{{ 'PET.STATUS.FOUND' | translate }}">
            <mat-icon class="!text-[14px] !w-4 !h-4"> check_circle </mat-icon>
            {{ 'PET.STATUS.FOUND' | translate }}
          </mat-button-toggle>
          <mat-button-toggle value="SAFE" aria-label="{{ 'PET.STATUS.SAFE' | translate }}">
            <mat-icon class="!text-[14px] !w-4 !h-4"> verified </mat-icon>
            {{ 'PET.STATUS.SAFE' | translate }}
          </mat-button-toggle>
        </mat-button-toggle-group>
      </div>

      @if (form().value().status === 'MISSING' || form().value().status === 'FOUND') {
        <label class="block text-sm font-medium text-on-surface mt-4">
          {{ 'UPDATE_STATUS.LOCATION' | translate }}
        </label>
        <p class="text-xs text-muted">
          {{ 'UPDATE_STATUS.LOCATION_HINT' | translate }}
        </p>
        <app-map-form
          [attr.data-testid]="TEST_IDS.markMissing.mapForm"
          class="h-96"
          [(center)]="center"
          [control]="form.location"
        />
      }

      <div class="flex justify-end gap-2">
        <button
          [attr.data-testid]="TEST_IDS.markMissing.cancelButton"
          matButton
          type="button"
          (click)="cancel($event)"
        >
          {{ 'UPDATE_STATUS.CANCEL' | translate }}
        </button>
        <button
          [attr.data-testid]="TEST_IDS.markMissing.confirmButton"
          matButton
          type="submit"
          [disabled]="!form().valid()"
        >
          {{ 'UPDATE_STATUS.CONFIRM' | translate }}
        </button>
      </div>
    </form>
  `,
})
export class UpdateStatusPopup {
  protected readonly TEST_IDS = TEST_IDS;
  readonly #geolocation = inject(GEOLOCATION_SERVICE);
  readonly #dialogRef = inject(MatDialogRef<UpdateStatusPopup>);

  protected readonly center = linkedSignal<google.maps.LatLngLiteral>(() => {
    const position = this.#geolocation.position;
    const hasValue = position.hasValue();
    if (!hasValue || !position.value()) {
      return { lat: 38.3452, lng: -0.4818 };
    }
    return {
      lat: position.value().coords.latitude,
      lng: position.value().coords.longitude,
    };
  });

  protected readonly initial = signal<UpdateStatusFormValue>({ status: 'MISSING', location: null });

  protected readonly form = form<UpdateStatusFormValue>(this.initial, (path) => {
    required(path.status, { message: 'COMMON.REQUIRED' });
    required(path.location, {
      when: ({ valueOf }) => valueOf(path.status) !== 'SAFE',
      message: 'COMMON.REQUIRED',
    });
  });

  async confirm(event?: Event) {
    event?.preventDefault();

    if (!this.form().valid()) {
      return;
    }

    await submit(this.form, async (result) => {
      try {
        const v = result().value();
        const status = v.status;
        const location = v.location ? { lat: v.location.lat(), lng: v.location.lng() } : undefined;
        this.#dialogRef.close({ status, location });
        return [];
      } catch {
        // Generic error pathway for consistency with other submit handlers
        return [
          {
            kind: 'custom',
            message: 'NOTIFY.ERROR',
          },
        ];
      }
    });
  }

  cancel(event?: Event) {
    event?.preventDefault();
    this.#dialogRef.close();
  }
}
