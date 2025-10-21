import { InjectionToken } from '@angular/core';
import { Schema } from '@angular/forms/signals';
import { PetSex, PetSize, PetType } from '../../../../constants/pet_type';
import { PetFormServiceImpl } from './pet-form.service';

export interface PetFormFields {
  readonly name: string;
  // Stored in the form as ISO 8601 string
  readonly birthDate: string;
  readonly breed: string | null;
  readonly sex: PetSex;
  readonly color: string | null;
  readonly size: PetSize;
  readonly type: PetType;
  readonly description: string;
  readonly image: File | string | null;
}

export interface PetFormService {
  readonly nameSchema: Schema<string>;
  readonly birthDateSchema: Schema<string | null>;
  readonly breedSchema: Schema<string | null>;
  readonly sexSchema: Schema<string>;
  readonly colorSchema: Schema<string | null>;
  readonly sizeSchema: Schema<string>;
  readonly typeSchema: Schema<string>;
  readonly descriptionSchema: Schema<string>;
  readonly imageSchema: Schema<File | string | null>;

  readonly buildDefaultProps: () => PetFormFields;
}

export const PET_FORM_SERVICE = new InjectionToken<PetFormService>('PET_FORM_SERVICE', {
  providedIn: 'root',
  factory: () => new PetFormServiceImpl(),
});
