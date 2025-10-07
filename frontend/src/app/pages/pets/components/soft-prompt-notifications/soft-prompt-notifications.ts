import { Component, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { MESSAGING_SERVICE } from '../../../../services';

@Component({
  selector: 'app-soft-prompt-notifications',
  imports: [TranslatePipe, MatButtonModule],
  template: `
    <section class="flex flex-col gap-4 p-4 m-4">
      <h2 class="text-base font-semibold m-0 text-on-surface">
        {{ 'NOTIFICATION_CENTER.SOFT_PROMPT_TITLE' | translate }}
      </h2>
      <p class="m-0 leading-relaxed text-sm text-on-surface/80">
        {{ 'NOTIFICATION_CENTER.SOFT_PROMPT_DESC' | translate: { name: name() } }}
      </p>
      <div class="flex gap-3 justify-end pt-2">
        <button
          type="button"
          mat-stroked-button
          color="primary"
          (click)="decline()"
          class="text-sm"
        >
          {{ 'NOTIFICATION_CENTER.SOFT_PROMPT_DECLINE' | translate }}
        </button>
        <button
          type="button"
          mat-flat-button
          color="primary"
          (click)="accept()"
          class="text-sm font-semibold"
        >
          {{ 'NOTIFICATION_CENTER.SOFT_PROMPT_ACCEPT' | translate }}
        </button>
      </div>
    </section>
  `,
  host: {
    class: 'block p-6',
  },
})
export class SoftPromptNotificationsComponent {
  readonly name = signal('');
  constructor() {
    effect(() => {
      this.name.set(this.#data.name ?? '');
    });
  }
  readonly #dialogRef = inject(MatDialogRef<SoftPromptNotificationsComponent>);
  readonly #data = inject(MAT_DIALOG_DATA) as { name?: string };
  readonly #messaging = inject(MESSAGING_SERVICE);

  async accept() {
    await this.#messaging.markSoftPromptAccepted();
    this.#dialogRef.close(true);
  }

  decline() {
    this.#messaging.markSoftPromptDismissed();
    this.#dialogRef.close(false);
  }
}
