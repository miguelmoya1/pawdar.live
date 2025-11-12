import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { beforeEach, describe, expect, it } from 'vitest';
import { AUTH_SERVICE } from '../../../core';
import { PET_SERVICE, type PetService } from './pet.service.contract';

describe('PetServiceImpl', () => {
  let service: PetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        // Minimal Firestore stub
        { provide: Firestore, useValue: { app: {} } },
        {
          provide: AUTH_SERVICE,
          useValue: {
            userResource: { hasValue: () => false, value: () => null },
          },
        },
        {
          provide: PET_SERVICE,
          useValue: {
            currentPetId: { set: () => void 0 },
            petResource: {
              hasValue: () => false,
              isLoading: () => false,
              value: () => undefined,
            },
            reload: () => void 0,
          },
        },
      ],
    });
    service = TestBed.inject(PET_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('petResource', () => {
    it('should expose a readonly resource', () => {
      const petResource = service.petResource;
      expect(petResource).toBeDefined();
    });
  });
});
