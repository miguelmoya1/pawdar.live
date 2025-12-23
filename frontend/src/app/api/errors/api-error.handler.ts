import { SNACKBAR_SERVICE } from '@/core/services';
import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';

interface ApiErrorHandler {
  handle(error: HttpErrorResponse): void;
  handleWithMessage(error: HttpErrorResponse, customMessage?: string): void;
}

@Injectable()
class ApiErrorHandlerImpl implements ApiErrorHandler {
  readonly #snackbar = inject(SNACKBAR_SERVICE);

  handle(error: HttpErrorResponse): void {
    const message = this.#getErrorMessage(error);
    this.#snackbar.error(message);
    console.error('[API Error]', error);
  }

  handleWithMessage(error: HttpErrorResponse, customMessage?: string): void {
    this.#snackbar.error(customMessage ?? this.#getErrorMessage(error));
    console.error('[API Error]', error);
  }

  #getErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) return 'Network error. Please check your connection.';
    if (error.status === 401) return 'Session expired. Please login again.';
    if (error.status === 403) return 'Access denied.';
    if (error.status === 404) return 'Resource not found.';
    if (error.status >= 500) return 'Server error. Please try again later.';
    return error.error?.message ?? 'An unexpected error occurred.';
  }
}

export const API_ERROR_HANDLER = new InjectionToken<ApiErrorHandler>('API_ERROR_HANDLER', {
  providedIn: 'root',
  factory: () => new ApiErrorHandlerImpl(),
});
