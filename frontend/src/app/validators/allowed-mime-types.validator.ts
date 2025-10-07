import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validates that the File/FileList (or string URL) matches one of the allowed MIME types.
 * - string values (existing URL) are considered valid
 * - null/undefined/empty is valid (combine with required if needed)
 */
export function allowedMimeTypes(allowed: readonly string[]): ValidatorFn {
  const allowedSet = new Set(allowed);
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as File | FileList | string | null | undefined;
    if (!value) return null;
    if (typeof value === 'string') return null;

    const files: File[] =
      value instanceof FileList
        ? Array.from(value)
        : value instanceof File
          ? [value]
          : [];

    if (files.length === 0) return null;

    const invalid = files.some((f) => {
      const type = f.type; // e.g., 'image/jpeg'
      if (type) return !allowedSet.has(type);
      // Fallback: detect by extension when type is missing
      const name = f.name?.toLowerCase() ?? '';
      if (name.endsWith('.jpg') || name.endsWith('.jpeg'))
        return !allowedSet.has('image/jpeg');
      if (name.endsWith('.png')) return !allowedSet.has('image/png');
      if (name.endsWith('.webp')) return !allowedSet.has('image/webp');
      if (name.endsWith('.gif')) return !allowedSet.has('image/gif');
      return true; // unknown type/extension -> invalid
    });

    return invalid ? { mimeType: { allowed: Array.from(allowedSet) } } : null;
  };
}
