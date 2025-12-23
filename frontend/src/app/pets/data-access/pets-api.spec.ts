import { apiEndpoints } from '@/api';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PetDto } from '@pawdar/shared';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PETS_API } from './pets-api';

describe('PetsApi', () => {
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should create a pet', async () => {
    const api = TestBed.inject(PETS_API);
    const mockPet = { id: '1', name: 'Buddy' } as PetDto;
    const createDto = { name: 'Buddy', type: 'DOG' };

    const promise = api.create(createDto as never);

    const req = httpMock.expectOne(apiEndpoints.pets.create);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(createDto);
    req.flush(mockPet);

    expect(await promise).toEqual(mockPet);
  });

  it('should update a pet', async () => {
    const api = TestBed.inject(PETS_API);
    const petId = '123';
    const mockPet = { id: petId, name: 'Updated Buddy' } as PetDto;
    const updateDto = { name: 'Updated Buddy' };

    const promise = api.update(petId, updateDto as never);

    const req = httpMock.expectOne(apiEndpoints.pets.update(petId));
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual(updateDto);
    req.flush(mockPet);

    expect(await promise).toEqual(mockPet);
  });

  it('should update pet status', async () => {
    const api = TestBed.inject(PETS_API);
    const petId = '123';
    const mockPet = { id: petId, status: 'MISSING' } as PetDto;
    const statusDto = { status: 'MISSING' };

    const promise = api.updateStatus(petId, statusDto as never);

    const req = httpMock.expectOne(apiEndpoints.pets.updateStatus(petId));
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(statusDto);
    req.flush(mockPet);

    expect(await promise).toEqual(mockPet);
  });
});
