import { Component, effect, inject, signal } from '@angular/core';
import { submit } from '@angular/forms/signals';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import {
  ALL_PETS_SERVICE,
  CREATE_PET_SERVICE,
  CreatePetDto,
  OWNER_PET_SERVICE,
  PET_FORM_SERVICE,
  PetForm,
} from '../../../../features/pets';
import { MESSAGING_SERVICE, NOTIFICATION_SERVICE, TOOLBAR_SERVICE } from '../../../../services';
import { SoftPromptNotificationsComponent } from '../../components/soft-prompt-notifications/soft-prompt-notifications';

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
  readonly #notify = inject(NOTIFICATION_SERVICE);
  readonly #dialog = inject(MatDialog);
  readonly #messaging = inject(MESSAGING_SERVICE);

  protected readonly disableForm = signal(false);
  protected readonly petDefault = signal(this.#petFormService.buildDefaultProps());
  protected readonly petForm = this.#petFormService.buildForm(this.petDefault);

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
