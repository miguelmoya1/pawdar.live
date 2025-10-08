import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';

import { OwnedPets } from './owned-pets';

describe('OwnedPets', () => {
  let component: OwnedPets;
  let fixture: ComponentFixture<OwnedPets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnedPets, TranslateModule.forRoot()],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(OwnedPets);
    component = fixture.componentInstance;
    // Provide required input via setInput API
    fixture.componentRef.setInput('pets', [
      {
        uid: '1',
        ownerId: 'o',
        name: 'N',
        status: 'missing',
        mainImage: '',
        type: '',
        breed: '',
        age: '',
        sex: '',
        color: '',
        size: '',
        description: '',
        location: { latitude: 0, longitude: 0 },
        lastLocationUpdate: { toDate: () => new Date() },
        isMissing: () => true,
        isSafe: () => false,
        underReview: () => false,
        isArchived: () => false,
      } as any,
    ]);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
