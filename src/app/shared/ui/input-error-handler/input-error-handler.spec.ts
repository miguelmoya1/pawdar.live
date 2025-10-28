import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { InputErrorHandler } from './input-error-handler';

describe('InputErrorHandler', () => {
  let component: InputErrorHandler;
  let fixture: ComponentFixture<InputErrorHandler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputErrorHandler],
      providers: [provideZonelessChangeDetection()],
    });

    fixture = TestBed.createComponent(InputErrorHandler);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
