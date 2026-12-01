import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { IamApi } from '../infrastructure/iam-api';
import { SignInCommand } from '../domain/model/sign-in.command';

export type SessionRole = 'tutor' | 'driver';

interface AuthenticatedSession {
  userId: number;
  username: string;
  profileId: number;
  role: SessionRole;
}

@Injectable({ providedIn: 'root' })
export class IamStore {
  private readonly iamApi = inject(IamApi);

  private readonly sessionSignal =
    signal<AuthenticatedSession | null>(null);

  private readonly tokenSignal = signal<string | null>(null);

  readonly currentToken = this.tokenSignal.asReadonly();

  readonly role = computed(
    () => this.sessionSignal()?.role ?? null
  );

  readonly profileId = computed(
    () => this.sessionSignal()?.profileId ?? null
  );

  readonly currentUserId = computed(
    () => this.sessionSignal()?.userId ?? null
  );

  readonly currentUsername = computed(
    () => this.sessionSignal()?.username ?? null
  );

  readonly isSignedIn = computed(
    () => this.sessionSignal() !== null &&
          this.currentToken() !== null
  );

  async signIn(command: SignInCommand): Promise<void> {
    this.leave();

    try {
      const auth = await firstValueFrom(
        this.iamApi.signIn(command)
      );

      this.tokenSignal.set(auth.token);

      const user = await firstValueFrom(
        this.iamApi.getUser(auth.id)
      );

      const profile = await firstValueFrom(
        this.iamApi.getProfile(auth.id)
      );

      const expectedRole = profile.role === 'driver'
        ? 'ROLE_DRIVER'
        : 'ROLE_TUTOR';

      if (
        user.id !== auth.id ||
        profile.accountId !== auth.id ||
        profile.id <= 0 ||
        !user.roles.includes(expectedRole)
      ) {
        throw new Error('Invalid account profile');
      }

      this.sessionSignal.set({
        userId: auth.id,
        username: auth.username,
        profileId: profile.id,
        role: profile.role
      });
    } catch (error) {
      this.leave();
      throw error;
    }
  }

  leave(): void {
    this.sessionSignal.set(null);
    this.tokenSignal.set(null);
  }
}