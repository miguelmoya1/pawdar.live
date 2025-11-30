import { TestBed } from '@angular/core/testing';

import { OwnedPets } from './owned-pets';

describe('OwnedPets', () => {
  let service: OwnedPets;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OwnedPets);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
