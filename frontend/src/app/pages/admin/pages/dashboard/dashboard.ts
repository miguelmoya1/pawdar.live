import { ADMIN_STATS } from '@/admin';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'pawdar-admin-dashboard',
  imports: [MatCardModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <h1 class="text-2xl font-bold mb-6">Dashboard</h1>

    @if (adminStats.stats.isLoading()) {
      <div class="flex justify-center py-12">
        <mat-spinner diameter="48" />
      </div>
    } @else if (adminStats.stats.hasValue() && adminStats.stats.value()) {
      @let stats = adminStats.stats.value()!;
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <mat-card class="p-6">
          <div class="flex items-center gap-4">
            <mat-icon class="text-4xl! w-12! h-12! text-primary">people</mat-icon>
            <div>
              <p class="text-3xl font-bold">{{ stats.totalUsers }}</p>
              <p class="text-sm text-gray-500">Total Users</p>
            </div>
          </div>
        </mat-card>

        <mat-card class="p-6">
          <div class="flex items-center gap-4">
            <mat-icon class="text-4xl! w-12! h-12! text-primary">pets</mat-icon>
            <div>
              <p class="text-3xl font-bold">{{ stats.totalPets }}</p>
              <p class="text-sm text-gray-500">Total Pets</p>
            </div>
          </div>
        </mat-card>

        <mat-card class="p-6">
          <div class="flex items-center gap-4">
            <mat-icon class="text-4xl! w-12! h-12! text-warning">search_off</mat-icon>
            <div>
              <p class="text-3xl font-bold">{{ stats.missingPets }}</p>
              <p class="text-sm text-gray-500">Missing Pets</p>
            </div>
          </div>
        </mat-card>

        <mat-card class="p-6">
          <div class="flex items-center gap-4">
            <mat-icon class="text-4xl! w-12! h-12! text-success">where_to_vote</mat-icon>
            <div>
              <p class="text-3xl font-bold">{{ stats.foundPets }}</p>
              <p class="text-sm text-gray-500">Found Pets</p>
            </div>
          </div>
        </mat-card>

        <mat-card class="p-6">
          <div class="flex items-center gap-4">
            <mat-icon class="text-4xl! w-12! h-12! text-error">report</mat-icon>
            <div>
              <p class="text-3xl font-bold">{{ stats.totalReports }}</p>
              <p class="text-sm text-gray-500">Total Reports</p>
            </div>
          </div>
        </mat-card>

        <mat-card class="p-6">
          <div class="flex items-center gap-4">
            <mat-icon class="text-4xl! w-12! h-12! text-orange-500">pending</mat-icon>
            <div>
              <p class="text-3xl font-bold">{{ stats.pendingReports }}</p>
              <p class="text-sm text-gray-500">Pending Reports</p>
            </div>
          </div>
        </mat-card>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Dashboard {
  readonly adminStats = inject(ADMIN_STATS);
}
