import { TestBed } from '@angular/core/testing';

import { CurrentUserImpl } from './current-user';

describe('CurrentUserImpl', () => {
  let service: CurrentUserImpl;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentUserImpl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
