import { APP_ROUTES } from '@/core/constants';
import { TOOLBAR_SERVICE } from '@/core/services';
import {
  ImageForm,
  validateBirthdateNotInFuture,
  validateImageMimetype,
  validateImageSize,
  validatePetBirthdateNotTooOld,
} from '@/shared';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Field, form, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Title } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { CreatePetDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-pet-new',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ImageForm,
    MatFormField,
    MatInput,
    TranslatePipe,
    MatLabel,
    MatDatepicker,
    MatDatepickerToggle,
    MatDatepickerInput,
    MatSuffix,
    MatButton,
    MatError,
    Field,
  ],
  providers: [provideNativeDateAdapter()],
  host: {
    class: 'flex flex-col justify-center items-center w-full gap-4 mt-16',
  },
  template: `
    <form
      class="flex flex-col justify-center items-center gap-8 min-w-3xs w-10/12 max-w-3xl"
      (submit)="handleSubmit($event)"
    >
      <app-image-form class="w-full" />
      @if (imageError(); as error) {
        <mat-error>{{ error }}</mat-error>
      }

      <mat-form-field appearance="outline" class="w-full">
        <mat-label>{{ 'COMMON.NAME' | translate }}</mat-label>
        <input matInput [field]="form.name" placeholder="Ex. Mushu" />
        @if (nameError(); as error) {
          <mat-error>{{ error }}</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-full">
        <mat-label>{{ 'COMMON.BIRTHDATE' | translate }}</mat-label>
        <input matInput [matDatepicker]="picker" [field]="$any(form.birthDate)" />
        <mat-datepicker-toggle matSuffix [for]="picker" />
        <mat-datepicker #picker />
        @if (birthdateError(); as error) {
          <mat-error>{{ error }}</mat-error>
        }
      </mat-form-field>

      <div class="w-full flex justify-end">
        <button type="submit" mat-button [disabled]="!form().valid()">
          {{ 'COMMON.CREATE' | translate }}
        </button>
      </div>
    </form>
  `,
})
class PetNew {
  readonly #title = inject(Title);
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #routes = APP_ROUTES;

  protected readonly basePetCreate = signal({
    birthDate: '',
    imageUrl: '',
    name: '',
  });
  protected readonly form = form(this.basePetCreate, (schema) => {
    required(schema.name, { message: 'COMMON.NAME_REQUIRED' });
    required(schema.birthDate, { message: 'COMMON.BIRTHDATE_REQUIRED' });
    required(schema.imageUrl, { message: 'COMMON.IMAGE_REQUIRED' });

    validateImageMimetype(schema.imageUrl);
    validateImageSize(schema.imageUrl);

    validateBirthdateNotInFuture(schema.birthDate);
    validatePetBirthdateNotTooOld(schema.birthDate);
  });
  protected readonly nameError = computed(() => {
    if (
      this.form.name().invalid() &&
      this.form.name().touched() &&
      this.form.name().errors().length > 0
    ) {
      return this.form.name().errors().at(0)?.message;
    }

    return null;
  });
  protected readonly birthdateError = computed(() => {
    if (
      this.form.birthDate().invalid() &&
      this.form.birthDate().touched() &&
      this.form.birthDate().errors().length > 0
    ) {
      return this.form.birthDate().errors().at(0)?.message;
    }

    return null;
  });
  protected readonly imageError = computed(() => {
    if (
      this.form.imageUrl().invalid() &&
      this.form.imageUrl().touched() &&
      this.form.imageUrl().errors().length > 0
    ) {
      return this.form.imageUrl().errors().at(0)?.message;
    }

    return null;
  });

  constructor() {
    this.form.name().errors;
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

  protected handleSubmit(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.form().valid()) {
      return;
    }

    submit(this.form, async (formResult) => {
      const createPetDto: CreatePetDto = {
        birthDate: new Date(formResult.birthDate().value()),
        imagesUrl: [formResult.imageUrl().value()],
        name: formResult.name().value(),
      };

      console.log(createPetDto);
    });
  }
}

export default PetNew;
