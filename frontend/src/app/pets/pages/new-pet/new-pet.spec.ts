import { MESSAGING_SERVICE, TOOLBAR_SERVICE } from '@/shared/utils';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { NewPet } from './new-pet';
import { NOTIFICATION_SERVICE } from 'src/app/notifications';
import { ALL_PETS_SERVICE } from '../../data-access/all-pets/all-pets.service.contract';
import { CREATE_PET_SERVICE } from '../../data-access/create-pet/create-pet.service.contract';
import { OWNER_PET_SERVICE } from '../../data-access/owner-pets/owner-pet.service.contract';

describe('NewPet', () => {
  let component: NewPet;
  let fixture: ComponentFixture<NewPet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewPet, TranslateModule.forRoot()],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: CREATE_PET_SERVICE,
          useValue: { create: async () => void 0 },
        },
        { provide: OWNER_PET_SERVICE, useValue: { reload: () => void 0 } },
        { provide: ALL_PETS_SERVICE, useValue: { reload: () => void 0 } },
        {
          provide: TOOLBAR_SERVICE,
          useValue: {
            title: { set: () => void 0 },
            showBackButton: { set: () => void 0 },
            showBrand: { set: () => void 0 },
            reset: () => void 0,
          },
        },
        {
          provide: NOTIFICATION_SERVICE,
          useValue: { success: () => void 0, error: () => void 0 },
        },
        // Minimal Firestore stub
        { provide: Firestore, useValue: { app: {} } },
        { provide: MESSAGING_SERVICE, useValue: { shouldShowSoftPrompt: () => false } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NewPet);
    component = fixture.componentInstance;
    // PetForm within NewPet requires a mode input, default to 'create'
    // If NewPet passes it internally, ensure initial change detection after any required inputs
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
