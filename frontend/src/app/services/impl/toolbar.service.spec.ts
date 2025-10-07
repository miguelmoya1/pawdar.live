import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AUTH_SERVICE } from '../../features/auth';
import { ToolbarServiceImpl } from './toolbar.service';

describe('ToolbarServiceImpl', () => {
  let service: ToolbarServiceImpl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        {
          provide: AUTH_SERVICE,
          useValue: {
            userResource: {
              hasValue: () => false,
              value: () => null,
              isLoading: () => false,
            },
          },
        },
      ],
    });
    service = TestBed.inject(ToolbarServiceImpl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
