import { APP_ROUTES } from '@/core/constants';
import { FILE_MANAGER, TOOLBAR_SERVICE } from '@/core/services';
import { CREATE_PET, OWNED_PETS } from '@/pets';
import {
  ImageForm,
  validateBirthdateNotInFuture,
  validateImageMimetype,
  validateImageSize,
  validatePetBirthdateNotTooOld,
} from '@/shared';
import { CURRENT_USER } from '@/users';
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
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { CreatePetDto } from '@pawdar/shared';

interface FormType {
  birthDate: Date | null;
  imageUrl: File | string | null;
  name: string;
}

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
    MatProgressSpinner,
  ],
  providers: [provideNativeDateAdapter()],
  host: {
    class: 'flex flex-col justify-center items-center w-full gap-4 mt-16',
  },
  templateUrl: './pet-new.html',
})
class PetNew {
  readonly #title = inject(Title);
  readonly #router = inject(Router);
  readonly #translate = inject(TranslateService);

  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #createPet = inject(CREATE_PET);
  readonly #ownedPets = inject(OWNED_PETS);
  readonly #fileManager = inject(FILE_MANAGER);
  readonly #currentUser = inject(CURRENT_USER);
  readonly #routes = APP_ROUTES;

  protected readonly isLoading = signal(false);

  protected readonly basePetCreate = signal<FormType>({
    birthDate: null,
    imageUrl: null,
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
    this.#translate.get('PET_NEW.TITLE').subscribe((title) => {
      this.#title.setTitle(`PAWDAR - ${title}`);
    });

    effect((cleanup) => {
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.backNavigation.set(this.#routes.PETS.LIST());

      cleanup(() => {
        this.#toolbar.reset();
      });
    });
  }

  protected formIsValid(value: FormType): value is NonNullable<FormType> {
    return value !== null && value !== undefined;
  }

  protected handleSubmit(event: Event) {
    this.isLoading.set(true);
    event.preventDefault();
    event.stopPropagation();

    if (!this.form().valid()) {
      this.isLoading.set(false);
      return;
    }

    submit(this.form, async (formResult) => {
      const value = formResult().value();

      if (!this.formIsValid(value)) {
        this.isLoading.set(false);
        return;
      }

      const currentUser = this.#currentUser.current;

      if (!currentUser.hasValue()) {
        this.isLoading.set(false);
        return;
      }

      if (value.imageUrl instanceof File) {
        value.imageUrl = await this.#fileManager.uploadTemp(
          value.imageUrl,
          currentUser.value().uid,
        );
      }

      const createPetDto: CreatePetDto = {
        birthDate: value.birthDate?.toISOString() ?? '',
        imageUrl: value.imageUrl!,
        name: value.name,
      };

      // TODO: check try catch
      const pet = await this.#createPet.create(createPetDto);
      this.#ownedPets.reload();

      await this.#router.navigate(this.#routes.PETS.DETAIL(pet.id));

      this.isLoading.set(false);
      return null;
    });
  }
}

export default PetNew;
