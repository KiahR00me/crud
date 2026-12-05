export const COOKIE_SECRET = "my-secret-key";

export const cookieOptions = {
  httpOnly: true,
  sameSite: "Lax",
  path: "/",
  maxAge: 60 * 60 * 24,
} as const;

// email -> hashed password (resets when the server restarts)
export const users = new Map<string, string>();

export type AppEnv = {
  Variables: {
    username: string;
  };
};
