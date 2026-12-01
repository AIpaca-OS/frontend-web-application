export class SignInCommand {
  constructor(private readonly props: {
    username: string;
    password: string;
  }) {}

  get username(): string {
    return this.props.username;
  }

  get password(): string {
    return this.props.password;
  }
}