import { Hono } from "hono";
import {tokens, createToken, type AppEnv} from "../lib/auth";
import {requireAuth} from "../middleware/auth";
import { setSignedCookie, deleteCookie, getCookie } from "hono/cookie";
import { COOKIE_SECRET, cookieOptions, users } from "../lib/auth";
import { loginErrorMiddleware } from "../lib/middleware";

const auth = new Hono<AppEnv>();

auth.post("/signup", async (c) => {
  const body = await c.req.parseBody();
  const email = String(body["email"] ?? "").trim();
  const password = String(body["password"] ?? "");
  const confirmPassword = String(body["confirm_password"] ?? "");

  if (!email || !password) {
    return c.redirect("/signup?error=missing");
  }
  if (password !== confirmPassword) {
    return c.redirect("/signup?error=mismatch");
  }
  if (users.has(email)) {
    return c.redirect("/signup?error=exists");
  }

  users.set(email, await Bun.password.hash(password));

  await setSignedCookie(c, "auth", email, COOKIE_SECRET, cookieOptions);
  return c.redirect("/dashboard");
});

auth.post("/login", loginErrorMiddleware, async (c) => {
  const body = await c.req.parseBody();
  const email = String(body["email"] ?? "");
  const password = String(body["password"] ?? "");

  const hash = users.get(email);

  if (!hash || !(await Bun.password.verify(password, hash))) {
    await setSignedCookie(c, "auth", email, COOKIE_SECRET, cookieOptions);
    return c.redirect("/login?error=invalid");
  }

  return c.redirect("/dashboard");
});

auth.post("/logout", requireAuth, (c) => {
  tokens.delete(c.get("token") as string);
  deleteCookie(c, "auth", { path: "/" });
  return c.redirect("/login");
});

export default auth;
