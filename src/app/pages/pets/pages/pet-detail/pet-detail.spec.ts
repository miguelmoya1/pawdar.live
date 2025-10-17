import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import '../../../../../../vitest.setup';
import { AUTH_SERVICE } from '../../../../features/auth';
import {
  ALL_PETS_SERVICE,
  DELETE_PET_SERVICE,
  PET_SERVICE,
  UPDATE_PET_SERVICE,
} from '../../../../features/pets';
import { CREATE_REPORT_SERVICE } from '../../../../features/reports/services/create-report.service.contract';
import { CREATE_SIGHTING_SERVICE, SIGHTINGS_SERVICE } from '../../../../features/sightings';
import { ANALYTICS_SERVICE, NOTIFICATION_SERVICE, TOOLBAR_SERVICE } from '../../../../services';
import { PetDetail } from './pet-detail';

describe('PetDetail', () => {
  let component: PetDetail;
  let fixture: ComponentFixture<PetDetail>;

  beforeEach(async () => {
    class DummyMap {
      constructor(..._args: any[]) {}
      addListener() {
        return { remove: () => void 0 };
      }
    }
    class DummyMarker {
      constructor(..._args: any[]) {}
      addListener() {
        return { remove: () => void 0 };
      }
      setMap(_map?: any) {}
    }
    // @ts-ignore
    globalThis.google = {
      maps: {
        importLibrary: async () => ({ Map: DummyMap, Marker: DummyMarker }),
        Map: DummyMap,
        Marker: DummyMarker,
      },
    } as any;

    await TestBed.configureTestingModule({
      imports: [PetDetail, TranslateModule.forRoot()],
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
            userResource: { hasValue: () => false, value: () => null },
          },
        },
        {
          provide: PET_SERVICE,
          useValue: {
            currentPetId: { set: () => void 0 },
            petResource: {
              isLoading: () => false,
              hasValue: () => true,
              value: () => ({
                uid: '1',
                ownerId: 'o',
                owner: { id: 'o', name: 'Owner', photoUrl: null },
                name: 'N',
                status: 'MISSING',
                mainImage: 'https://placehold.co/1',
                type: '',
                breed: '',
                age: '',
                sex: '',
                color: '',
                size: '',
                description: '',
                location: { latitude: 0, longitude: 0 },
                lastLocationUpdate: { toDate: () => new Date() },
              }),
            },
            reload: () => void 0,
          },
        },
        {
          provide: UPDATE_PET_SERVICE,
          useValue: {
            markAsMissing: async () => void 0,
            markAsFound: async () => void 0,
            markAsSafe: async () => void 0,
          },
        },
        {
          provide: DELETE_PET_SERVICE,
          useValue: { delete: async () => void 0 },
        },
        {
          provide: ALL_PETS_SERVICE,
          useValue: { reload: () => void 0 },
        },
        {
          provide: SIGHTINGS_SERVICE,
          useValue: {
            currentPetId: { set: () => void 0 },
            sightingsResource: {
              isLoading: () => false,
              hasValue: () => true,
              value: () => [],
            },
            reload: () => void 0,
          },
        },
        {
          provide: CREATE_SIGHTING_SERVICE,
          useValue: { create: async () => void 0 },
        },
        {
          provide: CREATE_REPORT_SERVICE,
          useValue: { create: async () => void 0 },
        },
        {
          provide: NOTIFICATION_SERVICE,
          useValue: { success: () => void 0, error: () => void 0 },
        },
        {
          provide: TOOLBAR_SERVICE,
          useValue: {
            showBackButton: { set: () => void 0 },
            showProfileIcon: { set: () => void 0 },
            showAdminButton: { set: () => void 0 },
            reset: () => void 0,
          },
        },
        {
          provide: ANALYTICS_SERVICE,
          useValue: {
            screenView: () => void 0,
            logEvent: () => void 0,
            sightingCreated: () => void 0,
            reportCreated: () => void 0,
            error: () => void 0,
          },
        },
        provideClientHydration(withIncrementalHydration()),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PetDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
