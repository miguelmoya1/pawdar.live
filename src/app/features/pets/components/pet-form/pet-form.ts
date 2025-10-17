import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Control, FieldTree } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { TranslatePipe } from '@ngx-translate/core';
import { ImageForm, InputErrorHandler } from '../../../../components';
import { PetType } from '../../../../constants/pet_type';
import { TEST_IDS } from '../../../../constants/test-ids';
import { PetEntity } from '../../entities/pet.entity';
import { PetFormFields } from '../../services/pet-form/pet-form.service.contract';

@Component({
  selector: 'app-pet-form',
  imports: [
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatSuffix,
    MatNativeDateModule,
    TranslatePipe,
    ImageForm,
    Control,
    InputErrorHandler,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      [attr.data-testid]="TEST_IDS.petForm.container"
      (submit)="submit($event)"
      class="space-y-4"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 px-4 py-3 items-start">
        <div class="col-span-1 md:col-span-1 flex flex-col items-center gap-2">
          <label for="image" class="px-1 text-muted font-medium">
            {{ 'PET_FORM.IMAGE' | translate }}
          </label>
          <app-image-form
            [attr.data-testid]="TEST_IDS.petForm.imageUpload"
            [control]="form().image"
          />
          <app-input-error-handler
            [attr.data-testid]="TEST_IDS.petForm.imageError"
            [errors]="form().image().errors()"
            [showErrors]="form().image().touched() && form().image().dirty()"
          />
        </div>

        <div class="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <mat-form-field appearance="outline">
            <mat-label>{{ 'PET_FORM.NAME' | translate }}</mat-label>
            <input
              [attr.data-testid]="TEST_IDS.petForm.nameInput"
              matInput
              name="name"
              [control]="form().name"
            />
            <app-input-error-handler
              [attr.data-testid]="TEST_IDS.petForm.nameError"
              [errors]="form().name().errors()"
              [showErrors]="form().name().touched() && form().name().dirty()"
            />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'PET_FORM.BIRTHDATE' | translate }}</mat-label>
            <input
              [attr.data-testid]="TEST_IDS.petForm.birthDateInput"
              matInput
              [matDatepicker]="picker"
              name="birthDate"
              [value]="dateDisplay()"
              (dateChange)="onDateChange($event.value)"
              (click)="picker.open()"
              readonly
            />
            <mat-datepicker-toggle matSuffix [for]="picker" />
            <mat-datepicker #picker></mat-datepicker>
            <app-input-error-handler
              [errors]="form().birthDate().errors()"
              [showErrors]="form().birthDate().touched() && form().birthDate().dirty()"
            />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'PET_FORM.BREED' | translate }}</mat-label>
            <input
              [attr.data-testid]="TEST_IDS.petForm.breedInput"
              matInput
              name="breed"
              [control]="form().breed"
            />
            <app-input-error-handler
              [errors]="form().breed().errors()"
              [showErrors]="form().breed().touched() && form().breed().dirty()"
            />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'PET_FORM.COLOR' | translate }}</mat-label>
            <input
              [attr.data-testid]="TEST_IDS.petForm.colorInput"
              matInput
              name="color"
              [control]="form().color"
            />
            <app-input-error-handler
              [errors]="form().color().errors()"
              [showErrors]="form().color().touched() && form().color().dirty()"
            />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'PET_FORM.SEX' | translate }}</mat-label>
            <!-- TODO: mat-select doesn't implement FormValueControl yet in Material v21-next.
                 Using manual binding as workaround. When fixed, use: [control]="form().sex" -->
            <mat-select
              [attr.data-testid]="TEST_IDS.petForm.sexSelect"
              name="sex"
              [value]="form().sex().value()"
              (valueChange)="form().sex().value.set($event)"
            >
              @for (s of sexOptions; track s) {
                <mat-option [value]="s">
                  {{ 'PET_FORM.SEX_' + s.toUpperCase() | translate }}
                </mat-option>
              }
            </mat-select>
            <app-input-error-handler
              [errors]="form().sex().errors()"
              [showErrors]="form().sex().touched() && form().sex().dirty()"
            />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'PET_FORM.SIZE' | translate }}</mat-label>
            <!-- TODO: mat-select doesn't implement FormValueControl yet in Material v21-next.
                 Using manual binding as workaround. When fixed, use: [control]="form().size" -->
            <mat-select
              [attr.data-testid]="TEST_IDS.petForm.sizeSelect"
              name="size"
              [value]="form().size().value()"
              (valueChange)="form().size().value.set($event)"
            >
              @for (s of sizeOptions; track s) {
                <mat-option [value]="s">
                  {{ 'PET_FORM.SIZE_' + s.toUpperCase() | translate }}
                </mat-option>
              }
            </mat-select>
            <app-input-error-handler
              [errors]="form().size().errors()"
              [showErrors]="form().size().touched() && form().size().dirty()"
            />
          </mat-form-field>

          <mat-form-field class="sm:col-span-2" appearance="outline">
            <mat-label>{{ 'PET_FORM.TYPE' | translate }}</mat-label>
            <!-- TODO: mat-select doesn't implement FormValueControl yet in Material v21-next.
                 Using manual binding as workaround. When fixed, use: [control]="form().type" -->
            <mat-select
              [attr.data-testid]="TEST_IDS.petForm.speciesSelect"
              name="type"
              [value]="form().type().value()"
              (valueChange)="form().type().value.set($event)"
            >
              @for (type of petOptions; track type) {
                <mat-option [value]="type">{{ type | translate }}</mat-option>
              }
            </mat-select>
            <app-input-error-handler
              [errors]="form().type().errors()"
              [showErrors]="form().type().touched() && form().type().dirty()"
            />
          </mat-form-field>

          <mat-form-field class="sm:col-span-2" appearance="outline">
            <mat-label>{{ 'PET_FORM.DESCRIPTION' | translate }}</mat-label>
            <textarea
              [attr.data-testid]="TEST_IDS.petForm.descriptionInput"
              matInput
              name="description"
              [control]="form().description"
              rows="3"
            ></textarea>
            <app-input-error-handler
              [attr.data-testid]="TEST_IDS.petForm.descriptionError"
              [errors]="form().description().errors()"
              [showErrors]="form().description().touched() && form().description().dirty()"
            />
          </mat-form-field>
        </div>
      </div>

      <div class="flex justify-center px-4 py-3">
        <button
          [attr.data-testid]="TEST_IDS.petForm.submitButton"
          [disabled]="disabled() || !form()().valid()"
          matButton
          type="submit"
          class="bg-brand rounded-lg px-6 py-2"
        >
          <span class="truncate">
            {{ buttonLabel() | translate }}
          </span>
        </button>
      </div>
    </form>
  `,
})
export class PetForm {
  protected readonly TEST_IDS = TEST_IDS;
  public readonly mode = input<'create' | 'edit'>('create');
  public readonly form = input.required<FieldTree<PetFormFields>>();
  public readonly disabled = input(false);

  protected readonly buttonLabel = computed(() =>
    this.mode() === 'create' ? 'PET_FORM.CREATE' : 'PET_FORM.EDIT',
  );

  public readonly onSubmit = output<void>();

  constructor() {}

  protected readonly dateDisplay = computed(() => {
    const iso = this.form().birthDate().value();
    if (!iso) return '';
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d;
    } catch {
      return '';
    }
  });

  protected readonly onDateChange = (value: unknown) => {
    if (value instanceof Date && !isNaN(value.getTime())) {
      const field = this.form().birthDate();
      field.value.set(value.toISOString());
    }
  };

  protected readonly petOptions = Object.values(PetType);
  protected readonly sexOptions = PetEntity.getAvailableSexOptions();
  protected readonly sizeOptions = PetEntity.getAvailableSizeOptions();

  protected readonly submit = (event: Event) => {
    event.preventDefault();
    this.onSubmit.emit();
  };
}
