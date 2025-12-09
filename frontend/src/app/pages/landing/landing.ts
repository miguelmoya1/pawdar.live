import { TOOLBAR_SERVICE } from '@/core/services';
import { Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-landing',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
class Landing {
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  constructor() {
    effect((onCleanup) => {
      this.#toolbar.showNotificationButton.set(false);

      onCleanup(() => {
        this.#toolbar.reset();
      });
    });
  }
}

export default Landing;
