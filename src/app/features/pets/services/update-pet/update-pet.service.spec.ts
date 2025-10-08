import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { beforeEach, describe, expect, it } from 'vitest';
import { UPLOAD_FILE_SERVICE } from '../../../../services';
import { UpdatePetServiceImpl } from './update-pet.service';
import { UPDATE_PET_SERVICE, type UpdatePetService } from './update-pet.service.contract';

describe('UpdatePetService', () => {
  let service: UpdatePetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Firestore, useValue: { app: {} } },
        {
          provide: UPLOAD_FILE_SERVICE,
          useValue: { uploadPetImage: async () => 'url' },
        },
        { provide: UPDATE_PET_SERVICE, useClass: UpdatePetServiceImpl },
      ],
    });
    service = TestBed.inject(UPDATE_PET_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
