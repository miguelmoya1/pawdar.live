import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { GoogleMap, MapMarker } from '@angular/google-maps';
import { TranslatePipe } from '@ngx-translate/core';
import { Loading } from '../../../../../../components';

type SightingVM = {
  uid: string;
  reporterName?: string | null;
  message: string;
  createdAt: Date;
  location?: google.maps.LatLngLiteral | null;
};

@Component({
  selector: 'app-sightings-list',
  imports: [Loading, TranslatePipe, DatePipe, GoogleMap, MapMarker],
  template: `
    <section class="mt-8">
      <h2 class="text-lg font-bold text-on-surface border-b border-outline pb-3 mb-4">
        {{ 'PET_DETAIL.SIGHTINGS' | translate }}
      </h2>

      @if (loading()) {
        <app-loading variant="bar" />
      }

      @if (!loading()) {
        @if (items()?.length) {
          <ul class="space-y-3">
            @for (s of items(); track s.uid) {
              <li class="p-3 rounded-lg border border-outline">
                <div class="text-sm text-muted">{{ s.reporterName }}</div>
                <div class="text-on-surface">{{ s.message }}</div>
                <div class="text-xs text-muted">
                  {{ s.createdAt | date: 'short' }}
                </div>
                @if (s.location) {
                  <div class="mt-2">
                    <google-map
                      height="140px"
                      width="100%"
                      [center]="s.location!"
                      [zoom]="15"
                      [options]="{ disableDefaultUI: true, zoomControl: false }"
                    >
                      <map-marker [position]="s.location!"></map-marker>
                    </google-map>
                  </div>
                }
              </li>
            }
          </ul>
        } @else {
          <div class="text-muted text-sm">
            {{ 'PET_DETAIL.NO_SIGHTINGS' | translate }}
          </div>
        }
      }
    </section>
  `,
})
export class SightingsListComponent {
  public readonly loading = input(false);
  public readonly items = input<SightingVM[] | null>([]);
}
