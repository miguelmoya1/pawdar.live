import { MESSAGING_SERVICE, SNACKBAR_SERVICE, TOOLBAR_SERVICE } from '@/shared/utils';
import { Component, effect, inject, signal } from '@angular/core';
import { apply, form, submit } from '@angular/forms/signals';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ALL_PETS_SERVICE } from '../../data-access/all-pets/all-pets.service.contract';
import { CREATE_PET_SERVICE } from '../../data-access/create-pet/create-pet.service.contract';
import { OWNER_PET_SERVICE } from '../../data-access/owner-pets/owner-pet.service.contract';
import { PET_FORM_SERVICE } from '../../data-access/pet-form/pet-form.service.contract';
import { PetForm } from '../../ui/pet-form/pet-form';
import { SoftPromptNotificationsComponent } from '../../ui/soft-prompt-notifications/soft-prompt-notifications';

@Component({
  selector: 'app-new-pet',
  imports: [PetForm],
  template: `
    <app-pet-form
      mode="create"
      [form]="petForm"
      (onSubmit)="handleSubmit()"
      [disabled]="disableForm()"
    />
  `,
})
export class NewPet {
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #createPetService = inject(CREATE_PET_SERVICE);
  readonly #ownerPetService = inject(OWNER_PET_SERVICE);
  readonly #allPetsService = inject(ALL_PETS_SERVICE);
  readonly #petFormService = inject(PET_FORM_SERVICE);
  readonly #router = inject(Router);
  readonly #notify = inject(SNACKBAR_SERVICE);
  readonly #dialog = inject(MatDialog);
  readonly #messaging = inject(MESSAGING_SERVICE);

  protected readonly disableForm = signal(false);
  protected readonly petDefault = signal(this.#petFormService.buildDefaultProps());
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
      this.#toolbarService.title.set('NEW_PET.TITLE');
      this.#toolbarService.showBackButton.set(true);
      this.#toolbarService.showBrand.set(false);

      cleanup(() => this.#toolbarService.reset());
    });
  }

  protected async handleSubmit() {
    await submit(this.petForm, async (result) => {
      this.disableForm.set(true);
      try {
        const payload = result().value();

        const dto = {
          name: payload.name,
          birthDate: payload.birthDate,
          breed: payload.breed,
          sex: payload.sex,
          color: payload.color,
          size: payload.size,
          type: payload.type,
          description: payload.description,
        };

        await this.#createPetService.create(dto, payload.image as File);

        this.#notify.success('NOTIFY.PET_CREATED');

        if (this.#messaging.shouldShowSoftPrompt()) {
          this.#dialog.open(SoftPromptNotificationsComponent, {
            data: { name: dto.name },
            panelClass: 'soft-prompt-dialog',
            disableClose: true,
          });
        }

        this.#ownerPetService.reload();
        this.#allPetsService.reload();

        await this.#router.navigate(['/profile']);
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
