import { ADMIN_PETS } from '@/admin';
import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'pawdar-admin-pets',
  imports: [
    MatTableModule,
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
      <h1 class="text-2xl font-bold">Pets</h1>
      <mat-form-field appearance="outline" class="w-64">
        <mat-label>Search</mat-label>
        <input matInput [(ngModel)]="searchQuery" (keyup.enter)="search()" />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>
    </div>

    @if (adminPets.pets.isLoading()) {
      <div class="flex justify-center py-12">
        <mat-spinner diameter="48" />
      </div>
    } @else if (adminPets.pets.hasValue() && adminPets.pets.value()) {
      @let response = adminPets.pets.value()!;
      <table mat-table [dataSource]="response.data" class="w-full">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let pet">{{ pet.name }}</td>
        </ng-container>

        <ng-container matColumnDef="type">
          <th mat-header-cell *matHeaderCellDef>Type</th>
          <td mat-cell *matCellDef="let pet">{{ pet.type }}</td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let pet">
            <mat-chip
              [class.bg-green-100]="pet.status === 'SAFE'"
              [class.bg-orange-100]="pet.status === 'MISSING'"
              [class.bg-blue-100]="pet.status === 'FOUND'"
            >
              {{ pet.status }}
            </mat-chip>
          </td>
        </ng-container>

        <ng-container matColumnDef="owner">
          <th mat-header-cell *matHeaderCellDef>Owner</th>
          <td mat-cell *matCellDef="let pet">{{ pet.owner?.name || 'N/A' }}</td>
        </ng-container>

        <ng-container matColumnDef="createdAt">
          <th mat-header-cell *matHeaderCellDef>Created</th>
          <td mat-cell *matCellDef="let pet">{{ pet.createdAt | date: 'shortDate' }}</td>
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
export default class AdminPets {
  readonly adminPets = inject(ADMIN_PETS);
  readonly displayedColumns = ['name', 'type', 'status', 'owner', 'createdAt'];

  searchQuery = '';
  readonly #currentPage = signal(1);
  readonly #pageSize = signal(20);

  search() {
    this.#currentPage.set(1);
    this.adminPets.setQuery({
      page: 1,
      limit: this.#pageSize(),
      search: this.searchQuery || undefined,
    });
  }

  onPageChange(event: PageEvent) {
    this.#currentPage.set(event.pageIndex + 1);
    this.#pageSize.set(event.pageSize);
    this.adminPets.setQuery({
      page: event.pageIndex + 1,
      limit: event.pageSize,
      search: this.searchQuery || undefined,
    });
  }
}
