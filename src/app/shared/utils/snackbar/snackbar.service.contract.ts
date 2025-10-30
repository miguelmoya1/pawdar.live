import { InjectionToken } from '@angular/core';
import { SnackbarServiceImpl } from './snackbar.service';

/**
 * Service for displaying local snackbar notifications (toast messages).
 * Used for user feedback like success, error, and info messages.
 */
export interface SnackbarService {
  success: (key: string, params?: Record<string, unknown>) => void;
  error: (key: string, params?: Record<string, unknown>) => void;
  info: (key: string, params?: Record<string, unknown>) => void;
}

export const SNACKBAR_SERVICE = new InjectionToken<SnackbarService>(
  'SNACKBAR_SERVICE',
  {
    providedIn: 'root',
    factory: () => new SnackbarServiceImpl(),
  },
); 