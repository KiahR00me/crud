import { Hono } from "hono";
import { setSignedCookie, deleteCookie, getCookie } from "hono/cookie";
import { COOKIE_SECRET, cookieOptions, users } from "../lib/auth";
import { loginErrorMiddleware } from "../lib/middleware";

const auth = new Hono();

auth.post("/signup", async (c) => {
  const body = await c.req.parseBody();
  const email = String(body["email"] ?? "").trim();
  const password = String(body["password"] ?? "");
  const confirmPassword = String(body["confirm_password"] ?? "");

  if (!email || !password) {
    return c.redirect("/signup?error=missing", 303);
  }
  if (password !== confirmPassword) {
    return c.redirect("/signup?error=mismatch", 303);
  }
  if (users.has(email)) {
    return c.redirect("/signup?error=exists", 303);
  }

  users.set(email, await Bun.password.hash(password));

  await setSignedCookie(c, "auth", email, COOKIE_SECRET, cookieOptions);
  return c.redirect("/dashboard", 303);
});

auth.post("/login", loginErrorMiddleware, async (c) => {
  const body = await c.req.parseBody();
  const email = String(body["email"] ?? "");
  const password = String(body["password"] ?? "");

  const hash = users.get(email);

  if (hash && (await Bun.password.verify(password, hash))) {
    await setSignedCookie(c, "auth", email, COOKIE_SECRET, cookieOptions);
    return c.redirect("/dashboard", 303);
  }

  return c.redirect("/login?error=unauthorized", 303);
});

auth.post("/logout", (c) => {
  deleteCookie(c, "auth", { path: "/" });
  return c.redirect("/", 303);
});

export default auth;
