import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { MatDialog } from '@angular/material/dialog';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { AUTH_SERVICE } from '../../features/auth';
import {
  ALL_PETS_SERVICE,
  DELETE_PET_SERVICE,
  OWNER_PET_SERVICE,
  UPDATE_PET_SERVICE,
} from '../../features/pets';
import { NOTIFICATION_SERVICE, TOOLBAR_SERVICE } from '../../services';
import { MESSAGING_SERVICE } from '../../services/impl/messaging.service.contract';
import { Profile } from './profile';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profile, TranslateModule.forRoot()],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: MatDialog,
          useValue: {
            open: () => ({ afterClosed: () => ({ subscribe: () => void 0 }) }),
          },
        },
        {
          provide: AUTH_SERVICE,
          useValue: {
            userResource: {
              hasValue: () => true,
              value: () => ({ uid: 'u1' }),
            },
          },
        },
        {
          provide: OWNER_PET_SERVICE,
          useValue: {
            petsResource: {
              isLoading: () => false,
              hasValue: () => true,
              value: () => [],
            },
            reload: () => void 0,
          },
        },
        {
          provide: ALL_PETS_SERVICE,
          useValue: {
            reload: () => void 0,
            petsResource: {
              isLoading: () => false,
              hasValue: () => true,
              value: () => [],
            },
          },
        },
        {
          provide: UPDATE_PET_SERVICE,
          useValue: {
            markAsMissing: async () => void 0,
            markAsSafe: async () => void 0,
            markAsFound: async () => void 0, // Added missing method used by component
          },
        },
        {
          provide: DELETE_PET_SERVICE,
          useValue: { delete: async () => void 0 },
        },
        {
          provide: NOTIFICATION_SERVICE,
          useValue: { success: () => void 0, error: () => void 0 },
        },
        {
          provide: TOOLBAR_SERVICE,
          useValue: {
            title: { set: () => void 0 },
            showBackButton: { set: () => void 0 },
            showAdminButton: { set: () => void 0 }, // Added missing signals accessed in component effect
            showSettingsIcon: { set: () => void 0 },
            showBrand: { set: () => void 0 },
            showLandingNavLinks: { set: () => void 0 },
            showProfileIcon: { set: () => void 0 },
            showLoginIcon: { set: () => void 0 },
            showNotificationsIcon: { set: () => void 0 },
            reset: () => void 0,
          },
        },
        // Minimal Firestore stub for AngularFire injection
        { provide: Firestore, useValue: { app: {} } },
        {
          provide: MESSAGING_SERVICE,
          useValue: { state: () => ({ permission: 'default', hasToken: false, isEnabled: false }) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
