import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';
import { CooldownButton } from '../../../components';
import {
  ADMIN_REPORTS_SERVICE,
  type AdminReportItem,
} from '../../../features/admin';

@Component({
  selector: 'app-admin-reports-list',
  imports: [
    DatePipe,
    MatIcon,
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    TranslatePipe,
    FormsModule,
    CooldownButton,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="rounded-lg border border-outline shadow-sm"
      [style.backgroundColor]="
        'color-mix(in oklab, var(--mat-sys-surface) 90%, transparent)'
      "
    >
      <div
        class="flex items-center justify-between border-b px-3 py-2 sm:px-4 sm:py-3"
      >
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
      } @else if (
        service.reportsResource.hasValue() &&
        service.reportsResource.value().length
      ) {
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
                  <span class="font-medium truncate max-w-full">{{
                    r.petName
                  }}</span>
                  <span class="text-xs text-muted break-all"
                    >#{{ r.petId }}</span
                  >
                  <span class="text-xs text-muted">
                    · {{ r.createdAt | date: 'short' }}
                  </span>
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
                    aria-label="{{
                      'ADMIN.REPORTS.MARK_INAPPROPRIATE' | translate
                    }}"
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

    @if (showConfirm()) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center"
        style="background-color: color-mix(in oklab, var(--mat-sys-surface) 40%, black)"
      >
        <div
          class="w-full max-w-md rounded-lg p-4 shadow-xl mx-3 bg-surface-1 text-on-surface"
        >
          <h4 class="text-lg font-semibold">
            {{ 'ADMIN.REPORTS.CONFIRM_TITLE' | translate }}
          </h4>
          <p class="mt-1 text-sm text-muted">
            {{ 'ADMIN.REPORTS.CONFIRM_DESC' | translate }}
          </p>
          <mat-form-field appearance="outline" class="mt-3 w-full">
            <mat-label>{{
              'ADMIN.REPORTS.OPTIONAL_NOTE' | translate
            }}</mat-label>
            <textarea matInput rows="3" [(ngModel)]="note"></textarea>
          </mat-form-field>
          <div class="mt-3 flex justify-end gap-2">
            <button mat-button (click)="cancel()">
              {{ 'COMMON.CANCEL' | translate }}
            </button>
            <button mat-flat-button color="warn" (click)="performRemove()">
              {{ 'COMMON.CONFIRM' | translate }}
            </button>
          </div>
        </div>
      </div>
    }

    @if (showDismiss()) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center"
        style="background-color: color-mix(in oklab, var(--mat-sys-surface) 40%, black)"
      >
        <div
          class="w-full max-w-md rounded-lg p-4 shadow-xl mx-3 bg-surface-1 text-on-surface"
        >
          <h4 class="text-lg font-semibold">
            {{ 'ADMIN.REPORTS.CONFIRM_DISMISS_TITLE' | translate }}
          </h4>
          <p class="mt-1 text-sm text-muted">
            {{ 'ADMIN.REPORTS.CONFIRM_DISMISS_DESC' | translate }}
          </p>
          <div class="mt-3 flex justify-end gap-2">
            <button mat-button (click)="cancel()">
              {{ 'COMMON.CANCEL' | translate }}
            </button>
            <button mat-flat-button color="primary" (click)="performDismiss()">
              {{ 'COMMON.CONFIRM' | translate }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class AdminReportsList {
  readonly service = inject(ADMIN_REPORTS_SERVICE);
  readonly showConfirm = signal(false);
  readonly showDismiss = signal(false);
  protected target: AdminReportItem | null = null;
  protected note = '';

  reload() {
    this.service.reload();
  }

  confirmRemove(item: AdminReportItem) {
    this.target = item;
    this.note = '';
    this.showConfirm.set(true);
  }

  confirmDismiss(item: AdminReportItem) {
    this.target = item;
    this.showDismiss.set(true);
  }

  cancel() {
    this.target = null;
    this.showConfirm.set(false);
    this.showDismiss.set(false);
  }

  async performRemove() {
    if (!this.target) return;
    await this.service.resolveAsRemoved(
      this.target,
      this.note?.trim() || undefined,
    );
    this.cancel();
  }

  async performDismiss() {
    if (!this.target) return;
    await this.service.dismiss(this.target);
    this.cancel();
  }
}
