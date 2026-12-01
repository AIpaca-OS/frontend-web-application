export interface SignInResponse {
  id: number;
  username: string;
  token: string;
}

export interface UserResource {
  id: number;
  username: string;
  roles: string[];
}