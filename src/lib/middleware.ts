import { Context, Next } from "hono";
import { getCookie } from "hono/cookie";

export async function loginErrorMiddleware(c: Context, next: Next) {
  const authCookie = getCookie(c, "auth");
  if (!authCookie) {
    return c.redirect("/login?error=invalid", 303);
  }
  await next();
}
