import { RESOLVE_REPORT } from '@/admin';
import { SNACKBAR_SERVICE } from '@/core/services';
import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router } from '@angular/router';
import { ReportResolutionStatus, ReportWithDetailsDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-admin-report-detail',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    DatePipe,
  ],
  template: `
    @if (loading()) {
      <div class="flex justify-center py-12">
        <mat-spinner diameter="48" />
      </div>
    } @else if (report()) {
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <mat-card class="p-6">
          <h2 class="text-xl font-bold mb-4">Report Details</h2>
          <div class="space-y-4">
            <div>
              <label class="text-sm text-gray-500">Reason</label>
              <p class="text-lg">
                <mat-chip>{{ report()!.reason }}</mat-chip>
              </p>
            </div>
            <div>
              <label class="text-sm text-gray-500">Message</label>
              <p class="text-lg">{{ report()!.message }}</p>
            </div>
            <div>
              <label class="text-sm text-gray-500">Status</label>
              <p class="text-lg">
                <mat-chip
                  [class.bg-orange-100]="report()!.resolutionStatus === 'none'"
                  [class.bg-green-100]="report()!.resolutionStatus === 'dismissed'"
                  [class.bg-red-100]="report()!.resolutionStatus === 'removed'"
                >
                  {{ report()!.resolutionStatus }}
                </mat-chip>
              </p>
            </div>
            <div>
              <label class="text-sm text-gray-500">Created</label>
              <p class="text-lg">{{ report()!.createdAt | date: 'medium' }}</p>
            </div>
          </div>
        </mat-card>

        <mat-card class="p-6">
          <h2 class="text-xl font-bold mb-4">Pet Info</h2>
          <div class="space-y-4">
            <div>
              <label class="text-sm text-gray-500">Name</label>
              <p class="text-lg">{{ report()!.pet.name }}</p>
            </div>
            <div>
              <label class="text-sm text-gray-500">Status</label>
              <p class="text-lg">{{ report()!.pet.status }}</p>
            </div>
            @if (report()!.pet.imagesUrl.length) {
              <div>
                <label class="text-sm text-gray-500">Image</label>
                <img
                  [src]="report()!.pet!.imagesUrl![0]"
                  class="w-32 h-32 object-cover rounded-lg mt-2"
                />
              </div>
            }
          </div>
        </mat-card>

        <mat-card class="p-6">
          <h2 class="text-xl font-bold mb-4">Reporter</h2>
          <div class="space-y-4">
            <div>
              <label class="text-sm text-gray-500">Name</label>
              <p class="text-lg">{{ report()!.reporter.name }}</p>
            </div>
            <div>
              <label class="text-sm text-gray-500">Email</label>
              <p class="text-lg">{{ report()!.reporter.email }}</p>
            </div>
          </div>
        </mat-card>

        @if (report()!.resolutionStatus === 'none') {
          <mat-card class="p-6">
            <h2 class="text-xl font-bold mb-4">Resolve Report</h2>
            <div class="space-y-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Resolution</mat-label>
                <mat-select [(ngModel)]="resolutionStatus">
                  <mat-option value="dismissed">Dismiss</mat-option>
                  <mat-option value="removed">Remove Pet</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Note (optional)</mat-label>
                <textarea matInput [(ngModel)]="resolutionNote" rows="3"></textarea>
              </mat-form-field>

              <button
                mat-flat-button
                color="primary"
                [disabled]="!resolutionStatus || resolving()"
                (click)="resolveReport()"
              >
                @if (resolving()) {
                  <mat-spinner diameter="20" />
                } @else {
                  Resolve Report
                }
              </button>
            </div>
          </mat-card>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReportDetail implements OnInit {
  readonly #route = inject(ActivatedRoute);
  readonly #router = inject(Router);
  readonly #resolveReport = inject(RESOLVE_REPORT);
  readonly #snackbar = inject(SNACKBAR_SERVICE);

  readonly loading = signal(true);
  readonly resolving = signal(false);
  readonly report = signal<ReportWithDetailsDto | null>(null);

  resolutionStatus: ReportResolutionStatus | '' = '';
  resolutionNote = '';

  async ngOnInit() {
    const id = this.#route.snapshot.params['id'];
    if (!id) {
      this.#router.navigate(['/admin/reports']);
      return;
    }

    try {
      const data = await this.#resolveReport.getById(id);
      this.report.set(data);
    } finally {
      this.loading.set(false);
    }
  }

  async resolveReport() {
    if (!this.resolutionStatus || !this.report()) return;

    this.resolving.set(true);
    try {
      await this.#resolveReport.resolve(this.report()!.id, {
        resolutionStatus: this.resolutionStatus as ReportResolutionStatus,
        resolutionNote: this.resolutionNote || undefined,
      });
      this.#snackbar.success('Report resolved successfully');
      this.#router.navigate(['/admin/reports']);
    } finally {
      this.resolving.set(false);
    }
  }
}
