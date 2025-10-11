import { Injectable, WritableSignal } from '@angular/core';
import { apply, form, required, schema } from '@angular/forms/signals';
import { PetSex, PetSize, PetType } from '../../../../constants/pet_type';
import type { PetFormFields, PetFormService } from './pet-form.service.contract';

@Injectable()
export class PetFormServiceImpl implements PetFormService {
  readonly #nameSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.NAME_REQUIRED' });
  });

  readonly #descriptionSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.DESCRIPTION_REQUIRED' });
  });

  readonly #birthDateSchema = schema<string | null>((path) => {
    required(path, { message: 'PET_FORM.BIRTHDATE_REQUIRED' });
  });

  readonly #breedSchema = schema<string | null>((_path) => {
    // Breed is optional
  });

  readonly #colorSchema = schema<string | null>((_path) => {
    // Color is optional
  });

  readonly #sexSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.SEX_REQUIRED' });
  });

  readonly #sizeSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.SIZE_REQUIRED' });
  });

  readonly #typeSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.TYPE_REQUIRED' });
  });

  readonly #imageSchema = schema<File | string | null>((_path) => {});

  public buildForm(pet: WritableSignal<PetFormFields>) {
    return form<PetFormFields>(pet, (path) => {
      apply(path.name, this.#nameSchema);
      apply(path.description, this.#descriptionSchema);
      apply(path.birthDate, this.#birthDateSchema);
      apply(path.breed, this.#breedSchema);
      apply(path.color, this.#colorSchema);
      apply(path.sex, this.#sexSchema);
      apply(path.size, this.#sizeSchema);
      apply(path.type, this.#typeSchema);
      apply(path.image, this.#imageSchema);
    });
  }

  public buildDefaultProps(): PetFormFields {
    return {
      name: '',
      birthDate: new Date().toISOString(),
      breed: null,
      sex: PetSex.MALE,
      color: null,
      size: PetSize.SMALL,
      type: PetType.DOG,
      description: '',
      image: null,
    };
  }
}
