import { ADMIN_USERS } from '@/admin';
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
  selector: 'pawdar-admin-users',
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
      <h1 class="text-2xl font-bold">Users</h1>
      <mat-form-field appearance="outline" class="w-64">
        <mat-label>Search</mat-label>
        <input matInput [(ngModel)]="searchQuery" (keyup.enter)="search()" />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>
    </div>

    @if (adminUsers.users.isLoading()) {
      <div class="flex justify-center py-12">
        <mat-spinner diameter="48" />
      </div>
    } @else if (adminUsers.users.hasValue() && adminUsers.users.value()) {
      @let response = adminUsers.users.value()!;
      <table mat-table [dataSource]="response.data" class="w-full">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let user">{{ user.name }}</td>
        </ng-container>

        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef>Email</th>
          <td mat-cell *matCellDef="let user">{{ user.email }}</td>
        </ng-container>

        <ng-container matColumnDef="role">
          <th mat-header-cell *matHeaderCellDef>Role</th>
          <td mat-cell *matCellDef="let user">
            <mat-chip [class.bg-primary/20]="user.role === 'ADMIN'">
              {{ user.role }}
            </mat-chip>
          </td>
        </ng-container>

        <ng-container matColumnDef="createdAt">
          <th mat-header-cell *matHeaderCellDef>Joined</th>
          <td mat-cell *matCellDef="let user">{{ user.createdAt | date: 'shortDate' }}</td>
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
export default class Users {
  readonly adminUsers = inject(ADMIN_USERS);
  readonly displayedColumns = ['name', 'email', 'role', 'createdAt'];

  searchQuery = '';
  readonly #currentPage = signal(1);
  readonly #pageSize = signal(20);

  search() {
    this.#currentPage.set(1);
    this.adminUsers.setQuery({
      page: 1,
      limit: this.#pageSize(),
      search: this.searchQuery || undefined,
    });
  }

  onPageChange(event: PageEvent) {
    this.#currentPage.set(event.pageIndex + 1);
    this.#pageSize.set(event.pageSize);
    this.adminUsers.setQuery({
      page: event.pageIndex + 1,
      limit: event.pageSize,
      search: this.searchQuery || undefined,
    });
  }
}
