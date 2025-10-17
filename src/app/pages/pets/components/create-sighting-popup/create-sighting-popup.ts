import { Component, inject, linkedSignal, signal } from '@angular/core';
import { Control, form as buildForm, minLength, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';
import { InputErrorHandler, MapForm } from '../../../../components';
import { TEST_IDS } from '../../../../constants/test-ids';
import { AUTH_SERVICE } from '../../../../features/auth';
import { ANALYTICS_SERVICE, GEOLOCATION_SERVICE, NOTIFICATION_SERVICE } from '../../../../services';

@Component({
  selector: 'app-create-sighting-popup',
  imports: [
    MapForm,
    Control,
    MatButton,
    TranslatePipe,
    MatFormField,
    MatLabel,
    MatHint,
    MatInput,
    InputErrorHandler,
  ],
  template: `
    <form
      [attr.data-testid]="TEST_IDS.reportSighting.popup"
      class="flex flex-col gap-5 p-6"
      (submit)="confirm($event)"
    >
      <mat-form-field appearance="outline">
        <mat-label>{{ 'CREATE_SIGHTING.MESSAGE' | translate }}</mat-label>
        <textarea
          [attr.data-testid]="TEST_IDS.reportSighting.notesInput"
          matInput
          rows="4"
          [control]="form.message"
          maxlength="280"
        ></textarea>
        <app-input-error-handler
          [errors]="form.message().errors()"
          [showErrors]="form.message().touched() && form.message().dirty()"
        />
        <mat-hint>{{ 'CREATE_SIGHTING.LOCATION_HINT' | translate }}</mat-hint>
        <mat-hint align="end">{{ (form.message().value() || '').length }}/280</mat-hint>
      </mat-form-field>

      <div>
        <label class="block text-sm font-medium text-on-surface">{{
          'CREATE_SIGHTING.LOCATION' | translate
        }}</label>
        <p class="text-xs text-muted mt-1">
          {{ 'CREATE_SIGHTING.LOCATION_HINT' | translate }}
        </p>
      </div>

      @defer (on immediate; hydrate on interaction; hydrate on viewport) {
        <app-map-form
          [attr.data-testid]="TEST_IDS.reportSighting.mapForm"
          class="h-96"
          [(center)]="center"
          [control]="form.location"
        />
        <app-input-error-handler
          [errors]="form.location().errors()"
          [showErrors]="form.location().touched() && form.location().dirty()"
        />
      } @placeholder {
        <div
          class="h-96 bg-surface-1 border border-outline rounded-md flex items-center justify-center text-muted"
        >
          {{ 'COMMON.LOADING' | translate }}
        </div>
      }

      <div class="flex justify-end gap-3">
        <button
          [attr.data-testid]="TEST_IDS.reportSighting.cancelButton"
          matButton
          type="button"
          class="rounded-lg"
          (click)="cancel($event)"
        >
          {{ 'CREATE_SIGHTING.CANCEL' | translate }}
        </button>
        <button
          [attr.data-testid]="TEST_IDS.reportSighting.submitButton"
          matButton
          type="submit"
          class="bg-brand rounded-lg px-4"
          [disabled]="!form().valid()"
        >
          {{ 'CREATE_SIGHTING.CREATE' | translate }}
        </button>
      </div>
    </form>
  `,
})
export class CreateSightingPopup {
  protected readonly TEST_IDS = TEST_IDS;
  readonly #geolocation = inject(GEOLOCATION_SERVICE);
  readonly #dialogRef = inject(MatDialogRef<CreateSightingPopup>);
  readonly #data = inject<{ petId: string; source: 'detail' | 'list' }>(MAT_DIALOG_DATA, {
    optional: true,
  });
  readonly #auth = inject(AUTH_SERVICE);
  readonly #notify = inject(NOTIFICATION_SERVICE);
  readonly #analytics = inject(ANALYTICS_SERVICE);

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

  protected readonly initial = signal({
    message: '',
    location: null as google.maps.LatLng | null,
  });

  protected readonly form = buildForm(this.initial, (path) => {
    required(path.message, { message: 'CREATE_SIGHTING.MESSAGE_REQUIRED' });
    minLength(path.message, 4, { message: 'CREATE_SIGHTING.MESSAGE_MIN_LENGTH' });
    required(path.location, { message: 'CREATE_SIGHTING.LOCATION_REQUIRED' });
  });

  protected async confirm(event?: Event) {
    event?.preventDefault();
    if (!this.form().valid()) return;

    const isLogged = this.#auth.userResource.hasValue() && !!this.#auth.userResource.value();

    if (!isLogged) {
      const ok = await this.#auth.loginGoogle();

      if (!ok) {
        this.#dialogRef.close();
        this.#notify.info('COMMON.LOGIN_REQUIRED_ACTION');

        try {
          if (this.#data) {
            this.#analytics.sightingLoginAbandoned(this.#data.petId, this.#data.source);
          }
        } catch {}
        return;
      }
    }

    const result = this.form().value();

    const location: google.maps.LatLngLiteral = {
      lat: result.location?.lat() ?? 0,
      lng: result.location?.lng() ?? 0,
    };

    this.#dialogRef.close({ message: result.message, location });
  }

  protected cancel(event?: Event) {
    event?.preventDefault();
    this.#dialogRef.close();
  }
}
