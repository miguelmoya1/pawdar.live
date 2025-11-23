import { TestBed } from '@angular/core/testing';

import { CreatePet } from './create-pet';

describe('CreatePet', () => {
  let service: CreatePet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreatePet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
