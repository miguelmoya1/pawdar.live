import { SchemaPath, validate } from '@angular/forms/signals';

export enum ImageKindErrors {
  MIMETYPE_ERROR = 'mimetypeError',
  SIZE_ERROR = 'sizeError',
}

export const validateImageMimetype = (field: SchemaPath<File | string | null>) => {
  validate(field, ({ value }) => {
    const currentValue = value();

    if (currentValue === null) {
      return null;
    }

    if (typeof currentValue === 'string') {
      return null;
    }

    if (currentValue instanceof File && currentValue.type.startsWith('image/')) {
      return null;
    }

    return {
      kind: ImageKindErrors.MIMETYPE_ERROR,
      message: 'COMMON.INVALID_IMAGE_MIMETYPE',
    };
  });
};

export const validateImageSize = (field: SchemaPath<File | string | null>) => {
  return validate(field, ({ value }) => {
    const currentValue = value();

    if (currentValue === null) {
      return null;
    }

    if (typeof currentValue === 'string') {
      return null;
    }

    // 5MB
    if (currentValue instanceof File && currentValue.size <= 1024 * 1024 * 5) {
      return null;
    }

    return {
      kind: ImageKindErrors.SIZE_ERROR,
      message: 'COMMON.INVALID_IMAGE_SIZE',
    };
  });
};
