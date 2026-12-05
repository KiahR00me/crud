import { createMiddleware } from "hono/factory";
import { getSignedCookie } from "hono/cookie";
import { COOKIE_SECRET, type AppEnv } from "../lib/auth";

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const username = await getSignedCookie(c, COOKIE_SECRET, "auth");

  if (!username) {
    return c.redirect("/?error=unauthorized");
  }

  c.set("username", username);
  await next();
});
