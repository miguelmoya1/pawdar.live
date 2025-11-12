import { TOOLBAR_SERVICE } from '@/shared/utils';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { NOTIFICATION_SERVICE } from 'src/app/notifications';
import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_PETS_SERVICE } from '../../data-access/all-pets/all-pets.service.contract';
import { OWNER_PET_SERVICE } from '../../data-access/owner-pets/owner-pet.service.contract';
import { PET_SERVICE } from '../../data-access/pet/pet.service.contract';
import { UPDATE_PET_SERVICE } from '../../data-access/update-pet/update-pet.service.contract';
import { EditPet } from './edit-pet';

class PetResourceStub {
  isLoading() {
    return false;
  }
  hasValue() {
    return true;
  }
  value() {
    return {
      uid: 'pet-1',
      ownerId: 'owner-1',
      name: 'Fido',
      age: 'adult',
      breed: 'mix',
      type: 'dog',
      sex: 'male',
      imagesUrl: ['https://placehold.co/1'],
      color: 'brown',
      size: 'm',
      description: 'desc',
      status: 'missing',
      location: null,
    } as any;
  }
}

describe('EditPet', () => {
  let component: EditPet;
  let fixture: ComponentFixture<EditPet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPet, TranslateModule.forRoot()],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: PET_SERVICE,
          useValue: {
            petResource: new PetResourceStub(),
            currentPetId: { set: () => void 0 },
          },
        },
        {
          provide: UPDATE_PET_SERVICE,
          useValue: { update: async () => void 0 },
        },
        { provide: OWNER_PET_SERVICE, useValue: { reload: () => void 0 } },
        { provide: ALL_PETS_SERVICE, useValue: { reload: () => void 0 } },
        {
          provide: TOOLBAR_SERVICE,
          useValue: {
            title: { set: () => void 0 },
            showBrand: { set: () => void 0 },
            showBackButton: { set: () => void 0 },
            reset: () => void 0,
          },
        },
        {
          provide: NOTIFICATION_SERVICE,
          useValue: { success: () => void 0, error: () => void 0 },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EditPet);
    component = fixture.componentInstance;
    // Provide required petId input prior to first change detection
    fixture.componentRef.setInput('petId', 'pet-1');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
