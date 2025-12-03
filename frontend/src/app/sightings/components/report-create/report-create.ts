import { UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { Field, form, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelect } from '@angular/material/select';
import { TranslatePipe } from '@ngx-translate/core';
import { ReportReason } from '@pawdar/shared';

interface ReportForm {
  reason: ReportReason | null;
  message: string;
}

@Component({
  selector: 'pawdar-report-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatInput,
    MatButton,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatError,
    MatProgressSpinner,
    TranslatePipe,
    Field,
    UpperCasePipe,
  ],
  templateUrl: './report-create.html',
})
export class ReportCreate {
  readonly #dialogRef = inject(MatDialogRef);
  public readonly isLoading = input.required<boolean>();

  public readonly submitReport = output<{
    reason: ReportReason;
    message: string;
  }>();

  protected readonly reasons: ReportReason[] = ['spam', 'inappropriate', 'duplicate', 'other'];

  protected readonly baseReport = signal<ReportForm>({
    reason: null,
    message: '',
  });

  protected readonly form = form(this.baseReport, (schema) => {
    required(schema.reason, { message: 'COMMON.REASON_REQUIRED' });
    required(schema.message, { message: 'COMMON.MESSAGE_REQUIRED' });
  });

  protected handleSubmit(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.form().valid()) {
      return;
    }

    submit(this.form, async (formResult) => {
      const value = formResult().value();

      if (!value.reason) {
        return;
      }

      this.submitReport.emit({
        reason: value.reason,
        message: value.message,
      });

      return null;
    });
  }
}
