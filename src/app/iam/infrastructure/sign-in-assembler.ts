import { SignInCommand } from '../domain/model/sign-in.command';
import { SignInRequest } from './sign-in.request';
import { SignInResponse } from './sign-in-response';

export class SignInAssembler {
  toRequestFromCommand(command: SignInCommand): SignInRequest {
    return {
      username: command.username,
      password: command.password
    };
  }

  toResourceFromResponse(response: SignInResponse): SignInResponse {
    return {
      id: response.id,
      username: response.username,
      token: response.token
    };
  }
}