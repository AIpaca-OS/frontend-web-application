import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { BaseApi } from '../../shared/infrastructure/base-api';
import { environment } from '../../../environments/environment';
import { SignInCommand } from '../domain/model/sign-in.command';
import { SignInApiEndpoint } from './sign-in-api-endpoint';
import { SignInAssembler } from './sign-in-assembler';
import { UserResource } from './sign-in-response';
import { ProfilesApiEndpoint } from '../../profiles-relationship-management/infrastructure/profiles-api-endpoint';
import { Driver } from '../../profiles-relationship-management/domain/model/driver.entity';

@Injectable({ providedIn: 'root' })
export class IamApi extends BaseApi {
  private readonly http = inject(HttpClient);

  private readonly signInEndpoint =
    new SignInApiEndpoint(this.http, new SignInAssembler());

  private readonly profilesEndpoint =
    new ProfilesApiEndpoint(this.http);

  signIn(command: SignInCommand) {
    return this.signInEndpoint.signIn(command);
  }

  getUser(id: number) {
    return this.http.get<UserResource>(
      `${environment.platformProviderApiBaseUrl}/users/${id}`
    );
  }

  getProfile(accountId: number) {
    return this.profilesEndpoint.getByAccount(accountId).pipe(
      map(profile => ({
        id: profile.id,
        accountId: profile.accountId,
        role: profile instanceof Driver
          ? 'driver' as const
          : 'tutor' as const
      }))
    );
  }
}