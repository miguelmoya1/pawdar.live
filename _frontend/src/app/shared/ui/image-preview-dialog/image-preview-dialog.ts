import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-image-preview-dialog',
  imports: [
    MatButtonModule,
    MatDialogActions,
    MatDialogClose,
    MatIcon,
    NgOptimizedImage,
    TranslatePipe,
  ],
  template: `
    <div class="relative bg-transparent">
      <button
        mat-icon-button
        mat-dialog-close
        aria-label="{{ 'COMMON.CLOSE' | translate }}"
        class="!absolute top-2 right-2 bg-surface-container-high text-on-surface rounded-full shadow-md"
      >
        <mat-icon>close</mat-icon>
      </button>
      <div class="flex justify-center items-center max-h-[90vh] overflow-hidden">
        <img
          [ngSrc]="data.src"
          [alt]="data.alt"
          class="max-h-[85vh] w-full max-w-full object-contain rounded-lg shadow-lg"
          width="1200"
          height="1200"
          priority
        />
      </div>
    </div>

    <mat-dialog-actions align="end" class="mt-2">
      <button mat-button mat-dialog-close>{{ 'COMMON.CLOSE' | translate }}</button>
    </mat-dialog-actions>
  `,
})
export class ImagePreviewDialog {
  readonly data = inject<{ src: string; alt: string }>(MAT_DIALOG_DATA);
}
