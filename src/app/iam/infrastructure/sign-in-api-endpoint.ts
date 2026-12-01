import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ErrorHandlingEnabledBaseType } from '../../shared/infrastructure/error-handling-enabled-base-type';
import { SignInCommand } from '../domain/model/sign-in.command';
import { SignInAssembler } from './sign-in-assembler';
import { SignInResponse } from './sign-in-response';

export class SignInApiEndpoint extends ErrorHandlingEnabledBaseType {
  constructor(
    private readonly http: HttpClient,
    private readonly assembler: SignInAssembler
  ) {
    super();
  }

  signIn(command: SignInCommand): Observable<SignInResponse> {
    return this.http.post<SignInResponse>(
      `${environment.platformProviderApiBaseUrl}/tokens`,
      this.assembler.toRequestFromCommand(command)
    ).pipe(
      map(response => this.assembler.toResourceFromResponse(response)),
      catchError(this.handleError('Failed to sign in'))
    );
  }
}