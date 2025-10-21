import { Injectable } from '@angular/core';
import { required, schema } from '@angular/forms/signals';
import { PetSex, PetSize, PetType } from '../../../../constants/pet_type';
import type { PetFormFields, PetFormService } from './pet-form.service.contract';

@Injectable()
export class PetFormServiceImpl implements PetFormService {
  public readonly nameSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.NAME_REQUIRED' });
  });

  public readonly descriptionSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.DESCRIPTION_REQUIRED' });
  });

  public readonly birthDateSchema = schema<string | null>((path) => {
    required(path, { message: 'PET_FORM.BIRTHDATE_REQUIRED' });
  });

  public readonly breedSchema = schema<string | null>((_path) => {
    // Breed is optional
  });

  public readonly colorSchema = schema<string | null>((_path) => {
    // Color is optional
  });

  public readonly sexSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.SEX_REQUIRED' });
  });

  public readonly sizeSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.SIZE_REQUIRED' });
  });

  public readonly typeSchema = schema<string>((path) => {
    required(path, { message: 'PET_FORM.TYPE_REQUIRED' });
  });

  public readonly imageSchema = schema<File | string | null>((_path) => {});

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
