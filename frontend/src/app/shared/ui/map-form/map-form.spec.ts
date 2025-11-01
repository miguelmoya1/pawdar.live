import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { MapForm } from './map-form';

describe('MapForm', () => {
  let component: MapForm;
  let fixture: ComponentFixture<MapForm>;

  beforeEach(async () => {
    // Stub global google maps namespace for @angular/google-maps components
    // @ts-ignore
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
    globalThis.google = {
      maps: {
        importLibrary: async () => ({ Map: DummyMap, Marker: DummyMarker }),
        Map: DummyMap,
        Marker: DummyMarker,
      },
    } as any;

    await TestBed.configureTestingModule({
      imports: [MapForm],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(MapForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
