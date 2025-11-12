import { TOOLBAR_SERVICE } from '@/shared';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, TranslatePipe],
  host: {
    class: 'block',
  },
  templateUrl: './landing.html',
  styleUrls: ['./landing.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage {
  protected readonly mobileMenuOpen = signal(false);
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #destroyRef = inject(DestroyRef);

  constructor() {
    // Hide back button on landing
    effect(() => {
      this.#toolbar.showBrand.set(true);
      this.#toolbar.showLandingNavLinks.set(true);

      // Reset toolbar when leaving the page
      this.#destroyRef.onDestroy(() => this.#toolbar.reset());
    });
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update((v) => !v);
  }
}
