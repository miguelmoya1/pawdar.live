import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { PET_FORM_SERVICE, type PetFormService } from './pet-form.service.contract';

describe('PetFormServiceImpl', () => {
  let service: PetFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(PET_FORM_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('buildDefaultProps returns default pet form values', () => {
    const defaults = service.buildDefaultProps();
    expect(defaults).toBeTruthy();
    expect(defaults.name).toBe('');
    expect(typeof defaults.birthDate).toBe('string');
    expect(defaults.breed).toBe(null);
    expect(defaults.sex).toBe('MALE');
    expect(defaults.color).toBe(null);
    expect(defaults.size).toBe('SMALL');
    expect(defaults.type).toBeTruthy();
    expect(defaults.description).toBe('');
    expect(defaults.image).toBe(null);
  });
});
