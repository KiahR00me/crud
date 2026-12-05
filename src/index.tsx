import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import { Login } from "./views/public/login";
import { getSignedCookie, setSignedCookie, deleteCookie } from "hono/cookie";

const app = new Hono();

const COOKIE_SECRET = "my-secret-key";

app.get("/", (c) => c.html("<!DOCTYPE html>" + <Login />));
app.use("/public/*", serveStatic({ root: "./" }));

app.post("/auth/login", async (c) => {
  const body = await c.req.parseBody();
  const username = body["email"];
  const password = body["password"];

  if (username === "admin" && password === "password") {
    await setSignedCookie(c, "auth", String(username), COOKIE_SECRET, {
      httpOnly: true,
      sameSite: "Lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return c.redirect("/dashboard");
  }
  return c.html(
    "<!DOCTYPE html>" + <Login error="Invalid username or password" />,
    401,
  );
});

app.get("/dashboard", async (c) => {
  const username = await getSignedCookie(c, COOKIE_SECRET, "auth");

  if (!username) {
    return c.redirect("/");
  }

  return c.html(`
    <h1>Welcome, ${username}!</h1>
    <form action="/logout" method="POST">
      <button type="submit">Logout</button>
    </form>
    `);
});

app.post("/logout", async (c) => {
  deleteCookie(c, "auth", { path: "/" });

  return c.redirect("/");
});

export default {
  port: 3000,
  fetch: app.fetch,
};
