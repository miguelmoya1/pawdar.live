import { ADMIN_REPORTS } from '@/admin';
import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'pawdar-admin-reports',
  imports: [
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    DatePipe,
  ],
  template: `
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Reports</h1>
      <mat-form-field appearance="outline" class="w-64">
        <mat-label>Search</mat-label>
        <input matInput [(ngModel)]="searchQuery" (keyup.enter)="search()" />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>
    </div>

    @if (adminReports.reports.isLoading()) {
      <div class="flex justify-center py-12">
        <mat-spinner diameter="48" />
      </div>
    } @else if (adminReports.reports.hasValue() && adminReports.reports.value()) {
      @let response = adminReports.reports.value()!;
      <table mat-table [dataSource]="response.data" class="w-full">
        <ng-container matColumnDef="pet">
          <th mat-header-cell *matHeaderCellDef>Pet</th>
          <td mat-cell *matCellDef="let report">{{ report.pet?.name || 'N/A' }}</td>
        </ng-container>

        <ng-container matColumnDef="reason">
          <th mat-header-cell *matHeaderCellDef>Reason</th>
          <td mat-cell *matCellDef="let report">
            <mat-chip>{{ report.reason }}</mat-chip>
          </td>
        </ng-container>

        <ng-container matColumnDef="reporter">
          <th mat-header-cell *matHeaderCellDef>Reporter</th>
          <td mat-cell *matCellDef="let report">{{ report.reporter?.name || 'N/A' }}</td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let report">
            <mat-chip
              [class.bg-orange-100]="report.resolutionStatus === 'none'"
              [class.bg-green-100]="report.resolutionStatus === 'dismissed'"
              [class.bg-red-100]="report.resolutionStatus === 'removed'"
            >
              {{ report.resolutionStatus }}
            </mat-chip>
          </td>
        </ng-container>

        <ng-container matColumnDef="date">
          <th mat-header-cell *matHeaderCellDef>Date</th>
          <td mat-cell *matCellDef="let report">{{ report.createdAt | date: 'short' }}</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef></th>
          <td mat-cell *matCellDef="let report">
            <a mat-icon-button [routerLink]="[report.id]">
              <mat-icon>visibility</mat-icon>
            </a>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
      </table>

      <mat-paginator
        [length]="response.meta.total"
        [pageSize]="response.meta.limit"
        [pageIndex]="response.meta.page - 1"
        [pageSizeOptions]="[10, 20, 50]"
        (page)="onPageChange($event)"
      />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Reports {
  readonly adminReports = inject(ADMIN_REPORTS);
  readonly displayedColumns = ['pet', 'reason', 'reporter', 'status', 'date', 'actions'];

  searchQuery = '';
  readonly #currentPage = signal(1);
  readonly #pageSize = signal(20);

  search() {
    this.#currentPage.set(1);
    this.adminReports.setQuery({
      page: 1,
      limit: this.#pageSize(),
      search: this.searchQuery || undefined,
    });
  }

  onPageChange(event: PageEvent) {
    this.#currentPage.set(event.pageIndex + 1);
    this.#pageSize.set(event.pageSize);
    this.adminReports.setQuery({
      page: event.pageIndex + 1,
      limit: event.pageSize,
      search: this.searchQuery || undefined,
    });
  }
}
