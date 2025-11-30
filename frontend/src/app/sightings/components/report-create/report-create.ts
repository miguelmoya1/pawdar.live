import { UpperCasePipe } from '@angular/common';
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
import { MatOption, MatSelect } from '@angular/material/select';
import { TranslatePipe } from '@ngx-translate/core';
import { CreateReportDto, ReportReason } from '@pawdar/shared';
import { CREATE_REPORT } from '../../services/create-report/create-report';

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
  readonly #data = inject<{ petId: string }>(MAT_DIALOG_DATA);
  readonly #createReport = inject(CREATE_REPORT);

  protected readonly isLoading = signal(false);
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

    this.isLoading.set(true);

    submit(this.form, async (formResult) => {
      const value = formResult().value();

      if (!value.reason) {
        this.isLoading.set(false);
        return;
      }

      const createReportDto: CreateReportDto = {
        petId: this.#data.petId,
        reason: value.reason,
        message: value.message,
      };

      try {
        await this.#createReport.create(createReportDto);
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
