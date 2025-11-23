import { AUTH } from '@/core/services';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AUTH);
  const idToken = auth.idToken();

  if (req.url.startsWith(environment.apiUrl) && idToken) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    return next(authReq);
  }

  return next(req);
};
