import { ASSETS } from '@/core/constants';
import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export type StatusVariant = 'error' | 'primary';

@Component({
  selector: 'pawdar-result-state',
  imports: [NgOptimizedImage, TranslatePipe],
  template: `
    <img
      animate.enter="fade-in"
      class="min-w-32 w-11/12 max-w-2xl"
      [ngSrc]="imageUrl()"
      [alt]="label() | translate"
      width="120"
      height="120"
      priority
    />

    <div
      animate.enter="fade-in-up"
      class="p-4 rounded-xl -mt-14 text-center z-10 gap-4 flex flex-col items-center justify-center max-w-md bg-linear-to-b to-transparent"
      [class.from-error/20]="variant() === 'error'"
      [class.from-primary/20]="variant() === 'primary'"
    >
      <h2 class="text-2xl font-semibold">{{ label() | translate }}</h2>
      <p class="text-sm">{{ subtitle() | translate }}</p>
    </div>
  `,
  host: { class: 'flex flex-col items-center justify-center w-full mt-8' },
  styles: `
    img {
      mask-image: radial-gradient(circle, white 20%, rgba(255, 255, 255, 0.8) 50%, transparent 75%);
      -webkit-mask-image: radial-gradient(
        circle,
        white 20%,
        rgba(255, 255, 255, 0.8) 50%,
        transparent 75%
      );
    }
  `,
})
export class ResultState {
  public readonly label = input.required<string>();
  public readonly subtitle = input<string>();

  public readonly variant = input<StatusVariant>('primary');
  public readonly imageUrl = input<string>(ASSETS.PETS.SAD_DOG);
}
