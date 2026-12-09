import {bearerAuth} from "hono/bearer-auth";
import {tokens} from "../lib/auth";
import { createMiddleware } from "hono/factory";
import { getSignedCookie } from "hono/cookie";
import { COOKIE_SECRET, type AppEnv } from "../lib/auth";

// export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
//   const username = await getSignedCookie(c, COOKIE_SECRET, "auth");

//   if (!username) {
//     return c.redirect("/?error=unauthorized");
//   }

//   c.set("username", username);
//   await next();
// });

export const requireAuth = bearerAuth<AppEnv>({
  verifyToken: async (token, c) => {
    const email = tokens.get(token);
    if (!email) return false;

    c.set("username", email);
    c.set("token", token);
    return true;
  },
  noAuthenticationHeader: {message: {error: "Missing token"}},
  invalidAuthenticationHeader: {message: {error: "Invalid authorization header"}},
  invalidToken: {message: {error: "Invalid or expired token"}},
});