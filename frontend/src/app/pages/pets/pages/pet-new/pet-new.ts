import { APP_ROUTES } from '@/core/constants';
import { Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TOOLBAR_SERVICE } from 'src/app/core/services/toolbar.service';

@Component({
  selector: 'pawdar-pet-new',
  imports: [],
  template: ``,
})
class PetNew {
  readonly #title = inject(Title);
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #routes = APP_ROUTES;

  constructor() {
    // TODO: Translate
    this.#title.setTitle('PAWDAR - New Pet');

    effect((cleanup) => {
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.backNavigation.set(this.#routes.PETS.LIST());

      cleanup(() => {
        this.#toolbar.reset();
      });
    });
  }
}

export default PetNew;
