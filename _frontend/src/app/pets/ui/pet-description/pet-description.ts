import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-pet-description',
  imports: [TranslatePipe],
  template: `
    <section class="mb-6">
      <h2
        class="text-lg font-bold text-on-surface border-b border-outline pb-3 mb-4"
      >
        {{ 'PET_DETAIL.DESCRIPTION' | translate }}
      </h2>
      <p class="text-on-surface leading-relaxed">{{ description() }}</p>
    </section>
  `,
})
export class PetDescriptionComponent {
  public readonly description = input.required<string>();
}
