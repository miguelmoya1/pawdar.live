import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validates that the control's value (File or FileList) does not exceed maxBytes.
 * - null/undefined/empty is valid (use with required if needed)
 * - string values (e.g., existing URL on edit) are considered valid
 */
export function maxFileSize(maxBytes: number, options?: { message: string }): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as File | FileList | string | null | undefined;
    if (!value) return null;

    if (typeof value === 'string') return null;

    const files: File[] =
      value instanceof FileList ? Array.from(value) : value instanceof File ? [value] : [];

    if (files.length === 0) return null;

    const tooBig = files.some((f) => f.size > maxBytes);
    return tooBig ? { maxSize: { maxBytes, ...options } } : null;
  };
}
