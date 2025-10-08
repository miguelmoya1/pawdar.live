import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  forwardRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  FormsModule,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import { MatError } from '@angular/material/form-field';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-image-form',
  imports: [NgOptimizedImage, FormsModule, TranslatePipe, MatError],
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageForm),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => ImageForm),
      multi: true,
    },
  ],
  template: `
    <div class="flex flex-col items-center">
      <div class="relative w-32 h-32 sm:w-40 sm:h-40">
        <button
          type="button"
          class="group relative w-full h-full overflow-hidden rounded-full border border-outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          (click)="openFilePicker()"
          [disabled]="disabled()"
          [style.outline-color]="'var(--mat-sys-primary)'"
          [attr.aria-label]="
            isEmpty()
              ? ('PET_FORM.IMAGE_ADD' | translate)
              : ('PET_FORM.IMAGE_CHANGE' | translate)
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
              <span class="mt-2 text-sm font-medium">{{
                'PET_FORM.IMAGE_ADD' | translate
              }}</span>
              <span class="text-xs text-muted">{{
                'PET_FORM.CLICK_TO_UPLOAD' | translate
              }}</span>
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
          (change)="onFileChange($event)"
        />
      </div>

      @if (isEmpty()) {
        <p class="mt-2 text-xs text-muted">
          {{ 'PET_FORM.IMAGE_HINT' | translate: { max: MAX_LABEL } }}
        </p>
      }

      @if (hasError()) {
        <mat-error>{{
          error()?.key | translate: error()?.params || {}
        }}</mat-error>
      }
    </div>
  `,
})
export class ImageForm implements ControlValueAccessor, Validator {
  readonly #disabled = signal(false);
  protected readonly fileInput =
    viewChild.required<ElementRef<HTMLInputElement>>('fileInput');

  readonly #currentValue = signal<string | File | null>(null);
  readonly #errorMessage = signal<{
    key: string;
    params?: Record<string, unknown>;
  } | null>(null);
  readonly #i18n = inject(TranslateService);

  protected readonly preview = computed(() => {
    const value = this.#currentValue();

    if (value instanceof File) {
      return URL.createObjectURL(value);
    }

    if (typeof value === 'string') {
      return value;
    }

    return '/imgs/profile.png';
  });

  protected readonly isEmpty = computed(() => this.#currentValue() === null);
  protected readonly disabled = computed(() => this.#disabled());
  protected readonly hasError = computed(() => this.#errorMessage() !== null);
  protected readonly error = computed(() => this.#errorMessage());

  #onChange: (file: File | null) => void = () => {};
  #onTouched: () => void = () => {};

  protected openFilePicker() {
    if (this.#disabled()) {
      return;
    }

    this.fileInput()?.nativeElement.click();
  }

  protected onFileChange(event: Event) {
    if (this.#disabled()) {
      return;
    }

    this.#onTouched();

    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const validationError = this.#validateFile(file);
      if (validationError) {
        this.#errorMessage.set(validationError);
        this.#currentValue.set(null);
        this.#onChange(null);
        // Clear the input so the same file can be re-selected after fixing
        input.value = '';
      } else {
        this.#errorMessage.set(null);
        this.#currentValue.set(file);
        this.#onChange(file);
      }
    } else {
      this.#currentValue.set(null);
      this.#onChange(null);
    }
  }

  writeValue(_obj: any) {
    this.#currentValue.set(_obj);
    // Reset error when value is programmatically set
    this.#errorMessage.set(null);
  }

  registerOnChange(_fn: any) {
    this.#onChange = _fn;
  }

  registerOnTouched(_fn: any) {
    this.#onTouched = _fn;
  }

  setDisabledState?(_isDisabled: boolean) {
    this.#disabled.set(_isDisabled);
  }

  // Validator implementation to propagate internal errors to the parent control
  validate(_control: AbstractControl): ValidationErrors | null {
    const err = this.#errorMessage();
    if (err) {
      return { image: { message: this.#i18n.instant(err.key, err.params) } };
    }
    return null;
  }

  // Internal helpers
  readonly #MAX_BYTES = 2 * 1024 * 1024; // 2 MB
  protected readonly MAX_LABEL = '2 MB';
  readonly #ALLOWED = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
  ]);

  #validateFile(
    file: File,
  ): { key: string; params?: Record<string, unknown> } | null {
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

  // Note: External form control errors (e.g., required) are not surfaced here to avoid cycles.
}
