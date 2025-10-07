import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';
import { MatError } from '@angular/material/form-field';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-input-error-handler',
  imports: [MatError, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (showErrors() && errors().length > 0) {
      @for (error of errors(); track $index) {
        <mat-error>{{ error.message | translate }}</mat-error>
      }
    }
  `,
})
export class InputErrorHandler {
  public readonly errors = input.required<ValidationError[]>();
  public readonly showErrors = input<boolean>(false);
}
