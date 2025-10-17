import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { MatError } from '@angular/material/form-field';
import { TranslatePipe } from '@ngx-translate/core';
import { TEST_IDS } from '../../../constants/test-ids';

@Component({
  selector: 'app-image-form',
  imports: [NgOptimizedImage, TranslatePipe, MatError],
  host: { 
    class: 'block',
    '[attr.data-testid]': 'TEST_IDS.common.imageForm',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center">
      <div class="relative w-32 h-32 sm:w-40 sm:h-40">
        <button
          type="button"
          class="group relative w-full h-full overflow-hidden rounded-full border border-outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          [attr.data-testid]="TEST_IDS.common.imageUploadButton"
          (click)="openFilePicker()"
          [style.outline-color]="'var(--mat-sys-primary)'"
          [attr.aria-label]="
            isEmpty() ? ('PET_FORM.IMAGE_ADD' | translate) : ('PET_FORM.IMAGE_CHANGE' | translate)
          "
          [attr.aria-invalid]="hasError() ? 'true' : 'false'"
        >
          <img
            class="absolute inset-0 size-full object-cover"
            priority
            fill
            [ngSrc]="preview()"
            [alt]="
              isEmpty()
                ? ('PET_FORM.IMAGE_ALT_EMPTY' | translate)
                : ('PET_FORM.IMAGE_ALT_CURRENT' | translate)
            "
          />

          @if (isEmpty()) {
            <div
              class="absolute inset-0 flex flex-col items-center justify-center bg-surface-1 text-muted"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-6"
              >
                <path
                  d="M12 4.5a.75.75 0 0 1 .75.75V11h5.75a.75.75 0 0 1 0 1.5H12.75v5.75a.75.75 0 0 1-1.5 0V12.5H5.5a.75.75 0 0 1 0-1.5h5.75V5.25A.75.75 0 0 1 12 4.5Z"
                />
              </svg>
              <span class="mt-2 text-sm font-medium">{{ 'PET_FORM.IMAGE_ADD' | translate }}</span>
              <span class="text-xs text-muted">{{ 'PET_FORM.CLICK_TO_UPLOAD' | translate }}</span>
            </div>
          } @else {
            <div
              class="pointer-events-none absolute inset-0 hidden place-items-center group-hover:grid text-on-surface"
              [style.backgroundColor]="
                'color-mix(in oklab, var(--mat-sys-on-surface) 12%, transparent)'
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-5"
              >
                <path
                  d="M16.862 3.487a1.5 1.5 0 0 1 2.121 0l1.53 1.53a1.5 1.5 0 0 1 0 2.121l-9.9 9.9a1.5 1.5 0 0 1-.53.353l-3.535 1.178a.75.75 0 0 1-.949-.949l1.178-3.535a1.5 1.5 0 0 1 .353-.53l9.9-9.9Zm-2.121 1.06L6.84 12.449a.75.75 0 0 0-.177.265l-.762 2.286 2.286-.762a.75.75 0 0 0 .265-.177l7.901-7.9-1.612-1.612Z"
                />
              </svg>
              <span class="ml-2 text-sm font-medium">{{
                'PET_FORM.IMAGE_CHANGE' | translate
              }}</span>
            </div>
          }
        </button>

        <input
          #fileInput
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          class="sr-only"
          [attr.data-testid]="TEST_IDS.common.imageUploadInput"
          (change)="onFileChange($event)"
        />
      </div>

      @if (isEmpty()) {
        <p class="mt-2 text-xs text-muted">
          {{ 'PET_FORM.IMAGE_HINT' | translate: { max: MAX_LABEL } }}
        </p>
      }

      @if (hasError()) {
        <mat-error>{{ error()?.key | translate: error()?.params || {} }}</mat-error>
      }
    </div>
  `,
})
export class ImageForm implements FormValueControl<string | File | null> {
  protected readonly TEST_IDS = TEST_IDS;

  // Required by FormValueControl: model signal synced with the bound FieldTree
  readonly value = model<string | File | null>(null);

  // Required by FormValueControl: explicitly not defining 'checked' for non-checkbox controls
  readonly checked?: undefined;

  protected readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('fileInput');

  readonly #errorMessage = signal<{
    key: string;
    params?: Record<string, unknown>;
  } | null>(null);

  // Computed properties for template
  protected readonly preview = computed(() => {
    const val = this.value();

    if (val instanceof File) {
      return URL.createObjectURL(val);
    }

    if (typeof val === 'string') {
      return val;
    }

    return '/imgs/profile.png';
  });

  protected readonly isEmpty = computed(() => this.value() === null);
  protected readonly hasError = computed(() => this.#errorMessage() !== null);
  protected readonly error = computed(() => this.#errorMessage());

  protected openFilePicker() {
    this.fileInput()?.nativeElement.click();
  }

  protected onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const validationError = this.#validateFile(file);

      if (validationError) {
        this.#errorMessage.set(validationError);
        this.value.set(null);
        // Clear the input so the same file can be re-selected after fixing
        input.value = '';
      } else {
        this.#errorMessage.set(null);
        this.value.set(file);
      }
    } else {
      this.value.set(null);
    }
  }

  // Internal helpers
  readonly #MAX_BYTES = 2 * 1024 * 1024; // 2 MB
  protected readonly MAX_LABEL = '2 MB';
  readonly #ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

  #validateFile(file: File): { key: string; params?: Record<string, unknown> } | null {
    if (!this.#ALLOWED.has(file.type)) {
      return { key: 'PET_FORM.IMAGE_TYPE_INVALID' };
    }
    if (file.size > this.#MAX_BYTES) {
      return {
        key: 'PET_FORM.IMAGE_TOO_LARGE',
        params: { max: this.MAX_LABEL },
      };
    }
    return null;
  }
}
