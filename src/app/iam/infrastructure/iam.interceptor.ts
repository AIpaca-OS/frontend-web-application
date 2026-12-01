import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { IamStore } from '../application/iam.store';
import { environment } from '../../../environments/environment';

export const iamInterceptor: HttpInterceptorFn = (request, next) => {
  const store = inject(IamStore);
  const token = store.currentToken();
  const baseUrl = environment.platformProviderApiBaseUrl;

  if (
    !token ||
    !request.url.startsWith(`${baseUrl}/`)
  ) {
    return next(request);
  }

  return next(request.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  }));
};