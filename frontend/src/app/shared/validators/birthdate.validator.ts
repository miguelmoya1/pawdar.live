import { SchemaPath, validate } from '@angular/forms/signals';

export enum BirthdateErrors {
  FUTURE_DATE_ERROR = 'futureDateError',
  TOO_OLD_ERROR = 'tooOldError',
}

export const validateBirthdateNotInFuture = (field: SchemaPath<string | Date | null>) => {
  validate(field, ({ value }) => {
    const currentValue = value();
    if (!currentValue) {
      return null;
    }

    const birthdate = new Date(currentValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    birthdate.setHours(0, 0, 0, 0);

    if (birthdate > today) {
      return {
        kind: BirthdateErrors.FUTURE_DATE_ERROR,
        message: 'COMMON.INVALID_BIRTHDATE_FUTURE',
      };
    }

    return null;
  });
};

export const validatePetBirthdateNotTooOld = (field: SchemaPath<string | Date | null>) => {
  validate(field, ({ value }) => {
    const currentValue = value();
    if (!currentValue) {
      return null;
    }

    const birthdate = new Date(currentValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    birthdate.setHours(0, 0, 0, 0);

    const minDate = new Date(today);
    minDate.setFullYear(today.getFullYear() - 30);

    if (birthdate < minDate) {
      return {
        kind: BirthdateErrors.TOO_OLD_ERROR,
        message: 'COMMON.INVALID_BIRTHDATE_TOO_OLD',
      };
    }

    return null;
  });
};
