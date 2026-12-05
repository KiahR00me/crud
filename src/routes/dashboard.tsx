import { Hono } from "hono";
import { requireAuth } from "../middleware/auth";
import { Dashboard } from "../views/private/dashboard";
import type { AppEnv } from "../lib/auth";

const dashboard = new Hono<AppEnv>();

dashboard.use("*", requireAuth);

dashboard.get("/", (c) => {
  const username = c.get("username");
  return c.html("<!DOCTYPE html>" + <Dashboard username={username} />);
});

export default dashboard;
