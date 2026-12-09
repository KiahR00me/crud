import { Hono } from "hono";
import { Home } from "../views/public/home";
import { Login } from "../views/public/login";
import { Signup } from "../views/public/signup";
import { Dashboard } from "../views/private/dashboard";

const pages = new Hono();

pages.get("/", (c) => {
  return c.html("<!DOCTYPE html>" + <Home />);
});

pages.get("/login", (c) => {
  const error =
    c.req.query("error") === "invalid"
      ? "Invalid username or password"
      : c.req.query("error") === "unauthorized"
        ? "You must be logged in to access this page"
        : undefined;
  return c.html("<!DOCTYPE html>" + <Login error={error} />);
});

pages.get("/signup", (c) => {
  const error =
    c.req.query("error") === "exists"
      ? "An account with that email already exists"
      : c.req.query("error") === "mismatch"
        ? "Passwords do not match"
        : c.req.query("error") === "missing"
          ? "Please fill in all fields"
          : undefined;
  return c.html("<!DOCTYPE html>" + <Signup error={error} />);
});

pages.get("/dashboard", (c) => {
  return c.html("<!DOCTYPE html>" + <Dashboard />);
});

export default pages;
