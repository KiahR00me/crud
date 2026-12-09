export const COOKIE_SECRET = "my-secret-key";

export const cookieOptions = {
  httpOnly: true,
  sameSite: "Lax",
  path: "/",
  maxAge: 60 * 60 * 24,
} as const;

export const users = new Map<string, string>();
export const tokens = new Map<string, string>();

export function createToken(email: string) {
  const token = crypto.randomUUID();
  tokens.set(token, email);
  return token;
}

export type AppEnv = {
  Variables: {
    username: string;
    token: string;
  };
};
