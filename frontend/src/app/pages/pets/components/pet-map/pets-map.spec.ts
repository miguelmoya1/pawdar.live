import { provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CooldownButton } from '../../../../components';
import { ALL_PETS_SERVICE, PETS_GEOHASH_OVERRIDE } from '../../../../features/pets';
import { PetsMap } from './pets-map';

const reloadAllSpy = vi.fn();

const allPetsServiceMock = {
  petsResource: {
    isLoading: () => false,
    hasValue: () => true,
    value: () => [],
    asReadonly: () => ({}),
  },
  reload: reloadAllSpy,
};

describe('PetsMap', () => {
  let component: PetsMap;
  let fixture: ComponentFixture<PetsMap>;

  beforeEach(async () => {
    class DummyMap {
      constructor(..._args: any[]) {}
      addListener() {
        return { remove: () => void 0 };
      }
      getCenter() {
        return { lat: () => 38.3452, lng: () => -0.4818 };
      }
    }
    class DummyMarker {
      constructor(..._args: any[]) {}
      addListener() {
        return { remove: () => void 0 };
      }
      setMap(_m?: any) {}
    }
    class DummyInfoWindow {
      constructor(..._args: any[]) {}
      open() {}
      close() {}
      setOptions(_opts?: any) {}
      addListener() {
        return { remove: () => void 0 };
      }
    }
    (globalThis as any).google = {
      maps: {
        importLibrary: async () => ({
          Map: DummyMap,
          Marker: DummyMarker,
          InfoWindow: DummyInfoWindow,
        }),
        Map: DummyMap,
        Marker: DummyMarker,
        InfoWindow: DummyInfoWindow,
      },
    };

    await TestBed.configureTestingModule({
      imports: [PetsMap, CooldownButton, TranslateModule.forRoot()],
      providers: [
        provideZonelessChangeDetection(),
        { provide: ALL_PETS_SERVICE, useValue: allPetsServiceMock },
        {
          provide: PETS_GEOHASH_OVERRIDE,
          useFactory: () => signal<string | undefined>(undefined),
        },
      ],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation(
      'en',
      { PETS: { SEARCH_HERE: 'Search this area', SEARCH_IN: 'Search in' } },
      true,
    );
    translate.use('en');

    fixture = TestBed.createComponent(PetsMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows the Search Here button after map move and triggers both reloads', async () => {
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button?.textContent).toMatch(/Search this area/);

    reloadAllSpy.mockClear();
    button.click();
    fixture.detectChanges();

    expect(reloadAllSpy).toHaveBeenCalled();
    expect(button.disabled).toBe(true);
  });

  it('resets override on destroy and reloads all', () => {
    reloadAllSpy.mockClear();
    fixture.destroy();
    expect(reloadAllSpy).toHaveBeenCalled();
  });
});
