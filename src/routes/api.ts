import {Hono} from "hono";
import {requireAuth} from "../middleware/auth";
import type {AppEnv} from "../lib/auth";

const api = new Hono<AppEnv>();

api.get("/protected", requireAuth, (c) => {
  const username = c.get("username");
//   return c.json({ message: `Hello, ${username}! This is a protected route.` });
return c.redirect("/dashboard");
});

api.get("/user", requireAuth, (c) => {
  return c.json({ username: c.get("username") });
});

export default api;