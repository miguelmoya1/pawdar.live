import { InjectionToken, WritableSignal } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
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
  readonly buildDefaultProps: () => PetFormFields;
  readonly buildForm: (pet: WritableSignal<PetFormFields>) => FieldTree<PetFormFields>;
}

export const PET_FORM_SERVICE = new InjectionToken<PetFormService>('PET_FORM_SERVICE', {
  providedIn: 'root',
  factory: () => new PetFormServiceImpl(),
});
