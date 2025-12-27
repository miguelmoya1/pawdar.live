import { APP_ROUTES } from '@/core/constants';
import { FILE_MANAGER, TOOLBAR_SERVICE } from '@/core/services';
import { PET, UPDATE_PET } from '@/pets';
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
  input,
  signal,
} from '@angular/core';
import { Field, form, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatOption, provideNativeDateAdapter } from '@angular/material/core';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSelect } from '@angular/material/select';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { PetSex, PetSize, PetType, UpdatePetDto } from '@pawdar/shared';

interface FormType {
  birthDate: Date | null;
  imageUrl: File | string | null;
  name: string;
  type: PetType;
  description: string;
  breed: string;
  color: string;
  sex: PetSex | null;
  size: PetSize | null;
}

@Component({
  selector: 'pawdar-pet-edit',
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
    MatSelect,
    MatOption,
  ],
  providers: [provideNativeDateAdapter()],
  host: {
    class: 'flex flex-col justify-center items-center w-full max-w-3xl mx-auto gap-4 mt-16',
  },
  templateUrl: './pet-edit.html',
})
export default class PetEdit {
  public readonly petId = input.required<string>();

  readonly #title = inject(Title);
  readonly #router = inject(Router);
  readonly #translate = inject(TranslateService);

  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #petService = inject(PET);
  readonly #updatePetService = inject(UPDATE_PET);
  readonly #fileManager = inject(FILE_MANAGER);
  readonly #currentUser = inject(CURRENT_USER);
  readonly #routes = APP_ROUTES;

  protected readonly isLoading = signal(false);

  protected readonly petTypes: PetType[] = ['DOG', 'CAT', 'BIRD', 'RODENT', 'OTHER'];
  protected readonly petSexes: PetSex[] = ['MALE', 'FEMALE'];
  protected readonly petSizes: PetSize[] = ['SMALL', 'MEDIUM', 'LARGE'];

  protected readonly basePetEdit = signal<FormType>({
    birthDate: null,
    imageUrl: null,
    name: '',
    type: 'DOG',
    description: '',
    breed: '',
    color: '',
    sex: null,
    size: null,
  });

  protected readonly form = form(this.basePetEdit, (schema) => {
    required(schema.name, { message: 'COMMON.NAME_REQUIRED' });
    required(schema.birthDate, { message: 'COMMON.BIRTHDATE_REQUIRED' });
    required(schema.imageUrl, { message: 'COMMON.IMAGE_REQUIRED' });
    required(schema.type, { message: 'COMMON.TYPE_REQUIRED' });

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

  protected readonly typeError = computed(() => {
    if (
      this.form.type().invalid() &&
      this.form.type().touched() &&
      this.form.type().errors().length > 0
    ) {
      return this.form.type().errors().at(0)?.message;
    }
    return null;
  });

  constructor() {
    this.#translate.get('PET_EDIT.TITLE').subscribe((title) => {
      this.#title.setTitle(`PAWDAR - ${title}`);
    });

    effect((cleanup) => {
      const id = this.petId();
      if (id) {
        this.#petService.petId.set(id);
        this.#toolbar.showBackButton.set(true);
        this.#toolbar.backNavigation.set(this.#routes.PETS.DETAIL(id));
      }

      cleanup(() => {
        this.#toolbar.reset();
      });
    });

    effect(() => {
      const pet = this.#petService.current.value();
      if (pet) {
        this.basePetEdit.set({
          name: pet.name,
          birthDate: new Date(pet.birthDate),
          imageUrl: pet.imagesUrl[0] || null,
          type: pet.type,
          description: pet.description || '',
          breed: pet.breed || '',
          color: pet.color || '',
          sex: pet.sex || null,
          size: pet.size || null,
        });
      }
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

      let imageUrl = value.imageUrl;

      if (value.imageUrl instanceof File) {
        imageUrl = await this.#fileManager.uploadTemp(value.imageUrl, currentUser.value().uid);
      }

      const updatePetDto: UpdatePetDto = {
        birthDate: value.birthDate ?? undefined,
        imagesUrl: [imageUrl as string],
        name: value.name,
        type: value.type,
        description: value.description || null,
        breed: value.breed || null,
        color: value.color || null,
        sex: value.sex || null,
        size: value.size || null,
      };

      try {
        await this.#updatePetService.update(this.petId(), updatePetDto);
        await this.#router.navigate(this.#routes.PETS.DETAIL(this.petId()));
      } catch (error) {
        console.error(error);
        // TODO: Show error
      }

      this.isLoading.set(false);
      return null;
    });
  }
}
