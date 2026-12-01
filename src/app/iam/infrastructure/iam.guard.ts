import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { IamStore, SessionRole } from '../application/iam.store';

export const iamGuard = (
  requiredRole: SessionRole
): CanActivateFn => () => {
  const store = inject(IamStore);
  const router = inject(Router);

  return store.isSignedIn() &&
         store.role() === requiredRole
    ? true
    : router.createUrlTree(['/login']);
};
export const guestGuard: CanActivateFn = () => {
  const store = inject(IamStore);
  const router = inject(Router);

  if (!store.isSignedIn()) {
    return true;
  }

  return router.createUrlTree([
    store.role() === 'tutor'
      ? '/tutor/home'
      : '/driver/home'
  ]);
};