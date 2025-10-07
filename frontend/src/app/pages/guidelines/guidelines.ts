import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TOOLBAR_SERVICE } from '../../services';

@Component({
  selector: 'app-guidelines',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="max-w-3xl mx-auto px-4 py-6 md:py-8">
      <h1 class="text-2xl md:text-3xl font-bold">
        {{ 'GUIDELINES.TITLE' | translate }}
      </h1>
      <p class="mt-2 text-on-surface">{{ 'GUIDELINES.INTRO' | translate }}</p>

      <div class="mt-6 space-y-6">
        <section>
          <h2 class="text-xl font-semibold">
            {{ 'GUIDELINES.SECTIONS.RULES_TITLE' | translate }}
          </h2>
          <ul class="mt-2 list-disc pl-6 text-on-surface space-y-1">
            <li>{{ 'GUIDELINES.SECTIONS.NOT_ALLOWED_1' | translate }}</li>
            <li>{{ 'GUIDELINES.SECTIONS.NOT_ALLOWED_2' | translate }}</li>
            <li>{{ 'GUIDELINES.SECTIONS.NOT_ALLOWED_3' | translate }}</li>
            <li>{{ 'GUIDELINES.SECTIONS.NOT_ALLOWED_4' | translate }}</li>
          </ul>
        </section>

        <section>
          <h2 class="text-xl font-semibold">
            {{ 'GUIDELINES.SECTIONS.MODERATION_TITLE' | translate }}
          </h2>
          <ul class="mt-2 list-disc pl-6 text-on-surface space-y-1">
            <li>{{ 'GUIDELINES.SECTIONS.MODERATION_1' | translate }}</li>
            <li>{{ 'GUIDELINES.SECTIONS.MODERATION_2' | translate }}</li>
            <li>{{ 'GUIDELINES.SECTIONS.MODERATION_3' | translate }}</li>
          </ul>
        </section>

        <section>
          <h2 class="text-xl font-semibold">
            {{ 'GUIDELINES.SECTIONS.APPEALS_TITLE' | translate }}
          </h2>
          <p class="mt-2 text-on-surface">
            {{ 'GUIDELINES.SECTIONS.APPEALS_DESC' | translate }}
          </p>
        </section>
      </div>
    </section>
  `,
})
export class GuidelinesPage {
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  constructor() {
    effect((cleanup) => {
      this.#toolbar.title.set('GUIDELINES.TITLE');
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.showLoginIcon.set(true);
      this.#toolbar.showProfileIcon.set(true);
      this.#toolbar.showAdminButton.set(true);

      cleanup(() => this.#toolbar.reset());
    });
  }
}
