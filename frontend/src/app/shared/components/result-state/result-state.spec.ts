import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultState } from './result-state';

describe('ResultState', () => {
  let component: ResultState;
  let fixture: ComponentFixture<ResultState>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultState]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResultState);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
