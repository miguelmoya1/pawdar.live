import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Control, form, minLength, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatOption } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { TranslatePipe } from '@ngx-translate/core';
import { InputErrorHandler } from '../../../../components/impl/input-error-handler/input-error-handler';
import { TEST_IDS } from '../../../../constants/test-ids';
import { AUTH_SERVICE } from '../../../../features/auth';
import { CreateReportDto } from '../../../../features/reports';
import { ANALYTICS_SERVICE, NOTIFICATION_SERVICE } from '../../../../services';

@Component({
  selector: 'app-create-report-popup',
  imports: [
    Control,
    TranslatePipe,
    MatButton,
    MatFormField,
    MatLabel,
    MatHint,
    MatSelect,
    MatInput,
    MatOption,
    InputErrorHandler,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      [attr.data-testid]="TEST_IDS.createReport.popup"
      class="flex flex-col gap-5 p-6 w-[min(92vw,640px)]"
      (submit)="confirm($event)"
    >
      <h2 class="text-lg font-semibold">
        {{ 'CREATE_REPORT.TITLE' | translate }}
      </h2>

      <mat-form-field appearance="outline">
        <mat-label>{{ 'CREATE_REPORT.REASON' | translate }}</mat-label>
        <!-- TODO: mat-select doesn't implement FormValueControl yet in Material v21-next.
             Using manual binding as workaround. When fixed, use: [control]="form.reason" -->
        <mat-select
          [attr.data-testid]="TEST_IDS.createReport.typeSelect"
          name="reason"
          [value]="form.reason().value()"
          (valueChange)="form.reason().value.set($event)"
        >
          <mat-option value="spam">{{ 'CREATE_REPORT.REASONS.SPAM' | translate }}</mat-option>
          <mat-option value="inappropriate">{{
            'CREATE_REPORT.REASONS.INAPPROPRIATE' | translate
          }}</mat-option>
          <mat-option value="duplicate">{{
            'CREATE_REPORT.REASONS.DUPLICATE' | translate
          }}</mat-option>
          <mat-option value="other">{{ 'CREATE_REPORT.REASONS.OTHER' | translate }}</mat-option>
        </mat-select>
        <app-input-error-handler
          [errors]="form.reason().errors()"
          [showErrors]="form.reason().touched() && form.reason().dirty()"
        />
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>{{ 'CREATE_REPORT.MESSAGE' | translate }}</mat-label>
        <textarea
          [attr.data-testid]="TEST_IDS.createReport.descriptionInput"
          matInput
          rows="5"
          [control]="form.message"
          maxlength="500"
        ></textarea>
        <app-input-error-handler
          [errors]="form.message().errors()"
          [showErrors]="form.message().touched() && form.message().dirty()"
        />
        <mat-hint align="end">{{ (form.message().value() || '').length }}/500</mat-hint>
      </mat-form-field>

      <div class="flex justify-end gap-3">
        <button
          [attr.data-testid]="TEST_IDS.createReport.cancelButton"
          matButton
          type="button"
          class="rounded-lg"
          (click)="cancel($event)"
        >
          {{ 'CREATE_REPORT.CANCEL' | translate }}
        </button>
        <button
          [attr.data-testid]="TEST_IDS.createReport.submitButton"
          matButton
          type="submit"
          class="bg-[var(--mat-sys-primary)] text-[var(--mat-sys-on-primary)] rounded-lg px-4 disabled:opacity-50"
          [disabled]="!form().valid()"
        >
          {{ 'CREATE_REPORT.CREATE' | translate }}
        </button>
      </div>
    </form>
  `,
})
export class CreateReportPopup {
  protected readonly TEST_IDS = TEST_IDS;
  readonly #dialogRef = inject(MatDialogRef<CreateReportPopup>);
  readonly #data = inject<{ petId: string; source: 'detail' | 'list' }>(MAT_DIALOG_DATA);
  readonly #auth = inject(AUTH_SERVICE);
  readonly #notify = inject(NOTIFICATION_SERVICE);
  readonly #analytics = inject(ANALYTICS_SERVICE);

  protected readonly initial = signal({
    reason: 'other' as CreateReportDto['reason'],
    message: '' as CreateReportDto['message'],
  });

  protected readonly form = form(this.initial, (path) => {
    required(path.reason, { message: 'COMMON.REQUIRED' });
    minLength(path.reason, 4, { message: 'COMMON.MIN_LENGTH' });
    required(path.message, { message: 'COMMON.REQUIRED' });
    minLength(path.message, 4, { message: 'COMMON.MIN_LENGTH' });
  });

  protected async confirm(event?: Event) {
    event?.preventDefault();
    if (!this.form().valid()) return;

    await submit(this.form, async (result) => {
      try {
        const isLogged = this.#auth.userResource.hasValue() && !!this.#auth.userResource.value();

        if (!isLogged) {
          const ok = await this.#auth.loginGoogle();
          if (!ok) {
            this.#dialogRef.close();
            this.#notify.info('COMMON.LOGIN_REQUIRED_ACTION');
            try {
              this.#analytics.reportLoginAbandoned(this.#data.petId, this.#data.source);
            } catch {}
            // Respect original logic: dialog is closed when login is aborted.
            return [];
          }
        }

        this.#dialogRef.close(result().value());
        return [];
      } catch (e) {
        // Generic error message; do not leak details
        this.#notify.error('NOTIFY.ERROR');
        return [
          {
            kind: 'custom',
            message: 'NOTIFY.ERROR',
          },
        ];
      }
    });
  }

  protected cancel(event?: Event) {
    event?.preventDefault();
    this.#dialogRef.close();
  }
}
