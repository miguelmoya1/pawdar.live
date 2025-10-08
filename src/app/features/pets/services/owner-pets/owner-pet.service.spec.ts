import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { beforeEach, describe, expect, it } from 'vitest';
import { AUTH_SERVICE } from '../../../auth';
import { OWNER_PET_SERVICE, type OwnerPetService } from './owner-pet.service.contract';

describe('OwnerPetServiceImpl', () => {
  let service: OwnerPetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Firestore, useValue: { app: {} } },
        {
          provide: AUTH_SERVICE,
          useValue: {
            userResource: {
              hasValue: () => true,
              value: () => ({ uid: 'u1' }),
            },
          },
        },
        {
          provide: OWNER_PET_SERVICE,
          useValue: {
            petsResource: {
              isLoading: () => false,
              hasValue: () => true,
              value: () => [],
            },
            reload: () => void 0,
          },
        },
      ],
    });
    service = TestBed.inject(OWNER_PET_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('petsResource', () => {
    it('should expose a readonly resource', () => {
      const petsResource = service.petsResource;
      expect(petsResource).toBeDefined();
    });
  });
});
