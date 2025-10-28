import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  OnDestroy,
  output,
  signal,
} from '@angular/core';
import { MatButton, MatButtonAppearance } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-cooldown-button',
  imports: [MatButton, MatIcon, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-flex',
  },
  template: `
    <button
      [matButton]="matButtonAppearance()"
      type="button"
      [disabled]="isDisabled()"
      [attr.aria-disabled]="isDisabled()"
      data-testid="common-cooldown-button"
      (click)="onClick()"
    >
      @if (icon()) {
        <mat-icon>{{ icon() }}</mat-icon>
      }
      <span class="ml-1">
        @if (cooldown() === 0) {
          {{ idleLabelKey() | translate }}
        } @else {
          {{ cooldownLabelKey() | translate: { seconds: cooldown() } }}
        }
      </span>
    </button>
  `,
})
export class CooldownButton implements OnDestroy {
  // Inputs
  public readonly matButtonAppearance = input<MatButtonAppearance>('elevated');
  public readonly idleLabelKey = input.required<string>();
  public readonly cooldownLabelKey = input.required<string>();
  public readonly seconds = input(5);
  public readonly disabled = input(false);
  public readonly icon = input<string | undefined>(undefined);

  // Output when user clicks while enabled
  public readonly action = output<void>();

  // Internal cooldown state
  public readonly cooldown = signal(0);
  public readonly isDisabled = computed(() => this.disabled() || this.cooldown() > 0);

  #timer?: ReturnType<typeof setInterval>;

  onClick() {
    if (this.isDisabled()) return;
    this.start();
    this.action.emit();
  }

  // Public API to manually trigger cooldown if needed
  start() {
    const total = Math.max(0, Math.floor(Number(this.seconds())));
    if (total <= 0) return;
    if (this.#timer) {
      clearInterval(this.#timer);
      this.#timer = undefined;
    }
    this.cooldown.set(total);
    this.#timer = setInterval(() => {
      const next = Math.max(0, this.cooldown() - 1);
      this.cooldown.set(next);
      if (next === 0 && this.#timer) {
        clearInterval(this.#timer);
        this.#timer = undefined;
      }
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.#timer) {
      clearInterval(this.#timer);
      this.#timer = undefined;
    }
  }
}
