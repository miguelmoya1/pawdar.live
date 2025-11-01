import { Loading } from '@/shared/ui';
import { SNACKBAR_SERVICE, TOOLBAR_SERVICE } from '@/shared/utils';
import { Component, effect, inject, input, linkedSignal, signal } from '@angular/core';
import { apply, form, submit } from '@angular/forms/signals';
import { Router } from '@angular/router';
import type { UpdatePetDto } from '@pawdar/shared';
import { ALL_PETS_SERVICE } from '../../data-access/all-pets/all-pets.service.contract';
import { OWNER_PET_SERVICE } from '../../data-access/owner-pets/owner-pet.service.contract';
import { PET_FORM_SERVICE } from '../../data-access/pet-form/pet-form.service.contract';
import { PET_SERVICE } from '../../data-access/pet/pet.service.contract';
import { UPDATE_PET_SERVICE } from '../../data-access/update-pet/update-pet.service.contract';
import { PetForm } from '../../ui/pet-form/pet-form';

@Component({
  selector: 'app-edit-pet',
  imports: [PetForm, Loading],
  template: `
    @if (petResource.isLoading()) {
      <app-loading variant="bar" />
    }

    @if (petResource.hasValue()) {
      <app-pet-form
        mode="edit"
        [form]="petForm"
        (onSubmit)="handleSubmit()"
        [disabled]="disableForm()"
      />
    }
  `,
})
export class EditPet {
  public readonly petId = input<string>();

  readonly #petService = inject(PET_SERVICE);
  readonly #updatePetService = inject(UPDATE_PET_SERVICE);
  readonly #ownerPetService = inject(OWNER_PET_SERVICE);
  readonly #allPetsService = inject(ALL_PETS_SERVICE);
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #notify = inject(SNACKBAR_SERVICE);
  readonly #petFormService = inject(PET_FORM_SERVICE);
  readonly #router = inject(Router);

  protected readonly petResource = this.#petService.petResource;
  protected readonly disableForm = signal(false);

  protected readonly petDefault = linkedSignal(() => {
    if (!this.petResource.hasValue()) {
      return this.#petFormService.buildDefaultProps();
    }

    const pet = this.petResource.value();

    return {
      name: pet.name,
      birthDate: pet.birthDate ? pet.birthDate.toDate().toISOString() : new Date().toISOString(),
      breed: pet.breed,
      type: pet.type,
      sex: pet.sex,
      image: pet.imagesUrl?.length ? pet.imagesUrl[0] : null,
      color: pet.color,
      size: pet.size,
      description: pet.description,
    };
  });

  protected readonly petForm = form(this.petDefault, (sch) => {
    apply(sch.name, this.#petFormService.nameSchema);
    apply(sch.birthDate, this.#petFormService.birthDateSchema);
    apply(sch.breed, this.#petFormService.breedSchema);
    apply(sch.sex, this.#petFormService.sexSchema);
    apply(sch.color, this.#petFormService.colorSchema);
    apply(sch.size, this.#petFormService.sizeSchema);
    apply(sch.type, this.#petFormService.typeSchema);
    apply(sch.description, this.#petFormService.descriptionSchema);
    apply(sch.image, this.#petFormService.imageSchema);
  });

  constructor() {
    effect((cleanup) => {
      this.#toolbarService.title.set('EDIT_PET.TITLE');
      this.#toolbarService.showBrand.set(false);
      this.#toolbarService.showBackButton.set(true);

      cleanup(() => {
        this.#toolbarService.reset();
      });
    });

    effect((cleanup) => {
      this.#petService.currentPetId.set(this.petId() || null);

      cleanup(() => {
        this.#petService.currentPetId.set(null);
      });
    });
  }

  protected async handleSubmit() {
    await submit(this.petForm, async (result) => {
      this.disableForm.set(true);
      try {
        if (!this.petResource.hasValue()) {
          return;
        }

        const payload = result().value();
        const pet = this.petResource.value();

        const dto: UpdatePetDto = {
          ownerId: pet?.owner.id ?? null,
          name: payload.name,
          birthDate: payload.birthDate,
          breed: payload.breed,
          sex: payload.sex,
          color: payload.color,
          size: payload.size,
          type: payload.type,
          imagesUrl: pet?.imagesUrl ?? [],
          description: payload.description,
          status: pet?.status ?? 'SAFE',
          isUnderReview: pet?.isUnderReview ?? null,
          location: {
            lat: pet?.location?.latitude ?? 0,
            lng: pet?.location?.longitude ?? 0,
          },
        };

        const id = this.petId() || '';

        await this.#updatePetService.update(
          id,
          dto,
          payload.image instanceof File ? payload.image : undefined,
        );

        this.#ownerPetService.reload();
        this.#allPetsService.reload();

        this.#notify.success('NOTIFY.PET_UPDATED');
        await this.#router.navigate(['/pets', id]);
        return;
      } catch {
        this.#notify.error('NOTIFY.ERROR');
        return [
          {
            kind: 'custom',
            message: 'NOTIFY.ERROR',
          },
        ];
      } finally {
        this.disableForm.set(false);
      }
    });
  }
}
