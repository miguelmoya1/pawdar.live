import { TestBed } from '@angular/core/testing';

import { UserApiImpl } from './user-api';

describe('UserApiImpl', () => {
  let service: UserApiImpl;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserApiImpl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
