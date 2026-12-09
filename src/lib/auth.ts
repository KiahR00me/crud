import type { roleEnum } from '../db/schema';

export type Role = (typeof roleEnum.enumValues)[number];

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: Role;
};

export type AppEnv = {
  Variables: {
    DATABASE_URL: string;
    user: SessionUser;
  };
};

export const SESSION_COOKIE_NAME = 'session_token';
export const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
