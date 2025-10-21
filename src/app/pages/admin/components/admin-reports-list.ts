import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { CooldownButton } from '../../../components';
import {
  ConfirmDialog,
  type ConfirmDialogResult,
} from '../../../components/impl/confirm-dialog/confirm-dialog';
import { ADMIN_REPORTS_SERVICE, type AdminReportItem } from '../../../features/admin';

@Component({
  selector: 'app-admin-reports-list',
  imports: [DatePipe, MatIcon, MatButton, TranslatePipe, CooldownButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="rounded-lg border border-outline shadow-sm"
      [style.backgroundColor]="'color-mix(in oklab, var(--mat-sys-surface) 90%, transparent)'"
    >
      <div class="flex items-center justify-between border-b px-3 py-2 sm:px-4 sm:py-3">
        <h3 class="text-base font-semibold">
          {{ 'ADMIN.REPORTS.TITLE' | translate }}
        </h3>
        <div class="flex items-center gap-2">
          <app-cooldown-button
            [idleLabelKey]="'ADMIN.REPORTS.REFRESH'"
            [cooldownLabelKey]="'COMMON.REFRESH_IN'"
            [seconds]="5"
            color="primary"
            icon="refresh"
            (action)="reload()"
          />
        </div>
      </div>

      @if (service.reportsResource.isLoading()) {
        <div class="p-4 sm:p-6 text-sm text-muted">
          {{ 'ADMIN.REPORTS.LOADING' | translate }}
        </div>
      } @else if (service.reportsResource.hasValue() && service.reportsResource.value().length) {
        <ul>
          @for (r of service.reportsResource.value(); track r.id) {
            <li
              class="flex flex-col sm:flex-row sm:items-start gap-3 border-b px-3 py-3 sm:px-4 last:border-none"
            >
              <div class="mt-0.5 shrink-0">
                <mat-icon style="color: var(--mat-sys-error)">flag</mat-icon>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-x-2">
                  <span class="font-medium truncate max-w-full">{{ r.petName }}</span>
                  <span class="text-xs text-muted break-all">#{{ r.petId }}</span>
                  <span class="text-xs text-muted"> · {{ r.createdAt | date: 'short' }} </span>
                </div>
                <div class="mt-1 text-sm text-on-surface">
                  <span
                    class="rounded px-2 py-0.5 text-xs uppercase tracking-wide"
                    [style.backgroundColor]="'var(--mat-sys-surface-container)'"
                    [style.color]="'var(--mat-sys-on-surface-variant)'"
                  >
                    {{ r.reason }}
                  </span>
                  @if (r.message) {
                    <span class="ml-2 break-words">— {{ r.message }}</span>
                  }
                </div>
                @if (r.resolution?.status === 'removed') {
                  <div class="mt-2 text-xs" style="color: var(--mat-sys-error)">
                    {{ 'ADMIN.REPORTS.RESOLVED_REMOVED' | translate }}
                    @if (r.resolution?.note) {
                      <span>({{ r.resolution?.note }})</span>
                    }
                  </div>
                }
              </div>
              <div
                class="flex items-center gap-2 sm:ml-2 mt-2 sm:mt-0 ml-auto self-end sm:self-auto"
              >
                <!-- Desktop/Large: Labeled actions -->
                <div class="hidden sm:flex items-center gap-2">
                  <button
                    mat-stroked-button
                    color="warn"
                    (click)="confirmRemove(r)"
                    [disabled]="r.resolution && r.resolution.status !== 'none'"
                  >
                    <mat-icon>block</mat-icon>
                    {{ 'ADMIN.REPORTS.MARK_INAPPROPRIATE' | translate }}
                  </button>
                  <button
                    mat-stroked-button
                    color="primary"
                    (click)="confirmDismiss(r)"
                    [disabled]="r.resolution && r.resolution.status !== 'none'"
                  >
                    <mat-icon>check_circle</mat-icon>
                    {{ 'ADMIN.REPORTS.NO_VIOLATION' | translate }}
                  </button>
                </div>
                <!-- Mobile: Icon-only -->
                <div class="flex sm:hidden items-center gap-1">
                  <button
                    mat-icon-button
                    color="warn"
                    (click)="confirmRemove(r)"
                    [disabled]="r.resolution && r.resolution.status !== 'none'"
                    aria-label="{{ 'ADMIN.REPORTS.MARK_INAPPROPRIATE' | translate }}"
                  >
                    <mat-icon>block</mat-icon>
                  </button>
                  <button
                    mat-icon-button
                    color="primary"
                    (click)="confirmDismiss(r)"
                    [disabled]="r.resolution && r.resolution.status !== 'none'"
                    aria-label="{{ 'ADMIN.REPORTS.NO_VIOLATION' | translate }}"
                  >
                    <mat-icon>check_circle</mat-icon>
                  </button>
                </div>
              </div>
            </li>
          }
        </ul>
      } @else {
        <div class="p-4 sm:p-6 text-sm text-muted">
          {{ 'ADMIN.REPORTS.EMPTY' | translate }}
        </div>
      }
    </div>
  `,
})
export class AdminReportsList {
  readonly service = inject(ADMIN_REPORTS_SERVICE);
  readonly #dialog = inject(MatDialog);

  reload() {
    this.service.reload();
  }

  confirmRemove(item: AdminReportItem) {
    this.#dialog
      .open(ConfirmDialog, {
        data: {
          title: 'ADMIN.REPORTS.CONFIRM_TITLE',
          message: 'ADMIN.REPORTS.CONFIRM_DESC',
          confirmLabel: 'COMMON.CONFIRM',
          confirmColor: 'warn',
          allowInput: true,
          inputLabel: 'ADMIN.REPORTS.OPTIONAL_NOTE',
        },
      })
      .afterClosed()
      .subscribe(async (result: ConfirmDialogResult) => {
        if (!result?.confirmed) return;
        await this.service.resolveAsRemoved(item, result.inputValue);
      });
  }

  confirmDismiss(item: AdminReportItem) {
    this.#dialog
      .open(ConfirmDialog, {
        data: {
          title: 'ADMIN.REPORTS.CONFIRM_DISMISS_TITLE',
          message: 'ADMIN.REPORTS.CONFIRM_DISMISS_DESC',
          confirmLabel: 'COMMON.CONFIRM',
          confirmColor: 'primary',
        },
      })
      .afterClosed()
      .subscribe(async (result: ConfirmDialogResult) => {
        if (!result?.confirmed) return;
        await this.service.dismiss(item);
      });
  }
}
