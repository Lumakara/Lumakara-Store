import { mock } from "./http";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export const authService = {
  async login(_c: Credentials): Promise<AuthUser> {
    return mock({ id: "u_1", name: "Guest", email: _c.email });
  },
  async register(_c: Credentials & { name: string }): Promise<AuthUser> {
    return mock({ id: "u_1", name: _c.name, email: _c.email });
  },
  async logout(): Promise<void> {
    return mock(undefined);
  },
  async requestPasswordReset(_email: string): Promise<void> {
    return mock(undefined);
  },
  async resetPassword(_token: string, _password: string): Promise<void> {
    return mock(undefined);
  },
  async me(): Promise<AuthUser | null> {
    return mock(null);
  },
};
