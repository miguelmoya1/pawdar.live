import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { GoogleMap, MapMarker } from '@angular/google-maps';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-last-seen-map',
  imports: [GoogleMap, MapMarker, MatIcon, DatePipe, TranslatePipe],
  template: `
    <section class="bg-surface-1 border border-outline rounded-lg p-5 mb-8">
      <h3 class="font-bold text-lg text-on-surface mb-3">
        {{ 'PET_DETAIL.LAST_SEEN' | translate }}
      </h3>
      <div class="space-y-3 text-on-surface">
        <div class="flex items-center gap-2">
          <mat-icon class="![color:var(--mat-sys-primary)]"
            >calendar_today</mat-icon
          >
          @if (lastUpdated()) {
            <span>{{ lastUpdated() | date: 'medium' }}</span>
          } @else {
            <span class="text-muted">-</span>
          }
        </div>

        <google-map
          height="300px"
          width="100%"
          [center]="center()"
          [zoom]="zoom()"
          [options]="options()"
        >
          <map-marker
            [position]="center()"
            [title]="
              'PET_DETAIL.LAST_SEEN_LOCATION' | translate: { name: name() }
            "
          ></map-marker>
        </google-map>
      </div>
    </section>
  `,
})
export class LastSeenMapComponent {
  public readonly name = input.required<string>();
  public readonly center = input.required<google.maps.LatLngLiteral>();
  public readonly zoom = input.required<number>();
  public readonly options = input.required<google.maps.MapOptions>();
  public readonly lastUpdated = input<Date | null>(null);
}
