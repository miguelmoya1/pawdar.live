import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { CooldownButton } from '../../../components';
import {
  ConfirmDialog,
  type ConfirmDialogResult,
} from '../../../components/impl/confirm-dialog/confirm-dialog';
import { AdminModerationServiceImpl, type ModerationPetItem } from '../../../features/admin';

@Component({
  selector: 'app-admin-moderation-list',
  imports: [DatePipe, MatIcon, MatButton, TranslatePipe, CooldownButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-4">
      <!-- Pets Under Review Section -->
      <div
        class="rounded-lg border border-outline shadow-sm"
        [style.backgroundColor]="'color-mix(in oklab, var(--mat-sys-surface) 90%, transparent)'"
      >
        <div class="flex items-center justify-between border-b px-3 py-2 sm:px-4 sm:py-3">
          <h3 class="text-base font-semibold">
            {{ 'ADMIN.MODERATION.UNDER_REVIEW_TITLE' | translate }}
          </h3>
          <app-cooldown-button
            [idleLabelKey]="'ADMIN.REPORTS.REFRESH'"
            [cooldownLabelKey]="'COMMON.REFRESH_IN'"
            [seconds]="5"
            color="primary"
            icon="refresh"
            (action)="service.reloadUnderReview()"
          />
        </div>

        @if (service.petsUnderReviewResource.isLoading()) {
          <div class="p-4 sm:p-6 text-sm text-muted">
            {{ 'ADMIN.MODERATION.LOADING' | translate }}
          </div>
        } @else if (
          service.petsUnderReviewResource.hasValue() &&
          service.petsUnderReviewResource.value().length
        ) {
          <ul>
            @for (pet of service.petsUnderReviewResource.value(); track pet.id) {
              <li
                class="flex flex-col sm:flex-row sm:items-start gap-3 border-b px-3 py-3 sm:px-4 last:border-none"
              >
                @if (pet.images.length > 0) {
                  <img
                    [src]="pet.images[0]"
                    [alt]="pet.name"
                    class="w-16 h-16 object-cover rounded shrink-0"
                  />
                }
                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-x-2">
                    <span class="font-medium truncate max-w-full">{{ pet.name }}</span>
                    <span class="text-xs text-muted break-all">#{{ pet.id }}</span>
                    <span
                      class="rounded px-2 py-0.5 text-xs uppercase tracking-wide"
                      [style.backgroundColor]="'var(--mat-sys-error-container)'"
                      [style.color]="'var(--mat-sys-on-error-container)'"
                    >
                      {{ pet.reportCount }}
                      {{ 'ADMIN.MODERATION.REPORTS' | translate }}
                    </span>
                  </div>
                  <div class="mt-1 text-sm text-on-surface-variant">
                    {{ 'ADMIN.MODERATION.OWNER' | translate }}: {{ pet.ownerName }}
                  </div>
                  <div class="mt-1 text-sm text-on-surface line-clamp-2">
                    {{ pet.description }}
                  </div>
                  <div class="mt-1 text-xs text-muted">
                    {{ 'ADMIN.MODERATION.CREATED' | translate }}:
                    {{ pet.createdAt | date: 'short' }}
                  </div>
                </div>
                <div class="flex items-center gap-2 sm:ml-2 mt-2 sm:mt-0 ml-auto">
                  <button mat-stroked-button color="primary" (click)="confirmRestore(pet)">
                    <mat-icon>restore</mat-icon>
                    {{ 'ADMIN.MODERATION.RESTORE' | translate }}
                  </button>
                </div>
              </li>
            }
          </ul>
        } @else {
          <div class="p-4 sm:p-6 text-sm text-muted">
            {{ 'ADMIN.MODERATION.NO_UNDER_REVIEW' | translate }}
          </div>
        }
      </div>

      <!-- Archived Pets Section -->
      <div
        class="rounded-lg border border-outline shadow-sm"
        [style.backgroundColor]="'color-mix(in oklab, var(--mat-sys-surface) 90%, transparent)'"
      >
        <div class="flex items-center justify-between border-b px-3 py-2 sm:px-4 sm:py-3">
          <h3 class="text-base font-semibold">
            {{ 'ADMIN.MODERATION.ARCHIVED_TITLE' | translate }}
          </h3>
          <app-cooldown-button
            [idleLabelKey]="'ADMIN.REPORTS.REFRESH'"
            [cooldownLabelKey]="'COMMON.REFRESH_IN'"
            [seconds]="5"
            color="primary"
            icon="refresh"
            (action)="service.reloadArchived()"
          />
        </div>

        @if (service.archivedPetsResource.isLoading()) {
          <div class="p-4 sm:p-6 text-sm text-muted">
            {{ 'ADMIN.MODERATION.LOADING' | translate }}
          </div>
        } @else if (
          service.archivedPetsResource.hasValue() && service.archivedPetsResource.value().length
        ) {
          <ul>
            @for (pet of service.archivedPetsResource.value(); track pet.id) {
              <li
                class="flex flex-col sm:flex-row sm:items-start gap-3 border-b px-3 py-3 sm:px-4 last:border-none"
              >
                @if (pet.images.length > 0) {
                  <img
                    [src]="pet.images[0]"
                    [alt]="pet.name"
                    class="w-16 h-16 object-cover rounded shrink-0"
                  />
                }
                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-x-2">
                    <span class="font-medium truncate max-w-full">{{ pet.name }}</span>
                    <span class="text-xs text-muted break-all">#{{ pet.id }}</span>
                    <span
                      class="rounded px-2 py-0.5 text-xs uppercase tracking-wide"
                      [style.backgroundColor]="'var(--mat-sys-error-container)'"
                      [style.color]="'var(--mat-sys-on-error-container)'"
                    >
                      {{ 'ADMIN.MODERATION.ARCHIVED' | translate }}
                    </span>
                  </div>
                  <div class="mt-1 text-sm text-on-surface-variant">
                    {{ 'ADMIN.MODERATION.OWNER' | translate }}: {{ pet.ownerName }}
                  </div>
                  <div class="mt-1 text-sm text-on-surface line-clamp-2">
                    {{ pet.description }}
                  </div>
                  <div class="mt-1 text-xs text-muted">
                    {{ 'ADMIN.MODERATION.CREATED' | translate }}:
                    {{ pet.createdAt | date: 'short' }}
                  </div>
                </div>
                <div class="flex items-center gap-2 sm:ml-2 mt-2 sm:mt-0 ml-auto">
                  <button mat-stroked-button color="primary" (click)="confirmRestore(pet)">
                    <mat-icon>restore</mat-icon>
                    {{ 'ADMIN.MODERATION.RESTORE' | translate }}
                  </button>
                </div>
              </li>
            }
          </ul>
        } @else {
          <div class="p-4 sm:p-6 text-sm text-muted">
            {{ 'ADMIN.MODERATION.NO_ARCHIVED' | translate }}
          </div>
        }
      </div>
    </div>
  `,
})
export class AdminModerationList {
  readonly service = inject(AdminModerationServiceImpl);
  readonly #translate = inject(TranslateService);
  readonly #dialog = inject(MatDialog);

  async confirmRestore(pet: ModerationPetItem) {
    const message = await firstValueFrom(
      this.#translate.get('ADMIN.MODERATION.RESTORE_CONFIRM_MESSAGE', { petName: pet.name }),
    );

    this.#dialog
      .open(ConfirmDialog, {
        data: {
          title: 'ADMIN.MODERATION.RESTORE_CONFIRM_TITLE',
          message,
          confirmLabel: 'ADMIN.MODERATION.RESTORE',
          confirmColor: 'primary',
        },
      })
      .afterClosed()
      .subscribe(async (result: ConfirmDialogResult) => {
        if (!result?.confirmed) return;
        try {
          await this.service.restorePet(pet.id);
        } catch (error) {
          console.error('Failed to restore pet:', error);
          // TODO: Show error message to user
        }
      });
  }
}
