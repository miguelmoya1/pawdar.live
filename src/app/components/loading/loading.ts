import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-loading',
  imports: [MatProgressBar, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (variant()) {
      @case ('bar') {
        <mat-progress-bar mode="indeterminate" />
      }
      @case ('block') {
        <div
          class="border border-outline bg-surface-1 rounded-lg p-5 flex items-center justify-center text-muted text-sm min-h-40"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          {{ message() || ('COMMON.LOADING' | translate) }}
        </div>
      }
    }
  `,
})
export class Loading {
  readonly variant = input<'bar' | 'block'>('bar');
  readonly message = input<string | null>(null);
}
