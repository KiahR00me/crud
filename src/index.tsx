import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import pages from "./routes/pages";
import auth from "./routes/auth";
import dashboard from "./routes/dashboard";

const app = new Hono();

app.use("/public/*", serveStatic({ root: "./" }));

app.route("/", pages);
app.route("/auth", auth);
app.route("/dashboard", dashboard);

export default {
  port: 3000,
  fetch: app.fetch,
};
