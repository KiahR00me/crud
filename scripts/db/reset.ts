import postgres from "postgres";

const url = process.env.DATABASE_URL || "postgresql://postgres:5432@localhost:5432/solution_apps";
const confirmed = process.argv.includes("--confirm");

if (!confirmed) {
  const answer= prompt("Are you sure you want to reset the database? This will delete all data. Type 'reset' to confirm: ");
  if (answer !== "reset") {
    throw new Error("Database reset aborted. Please run the script with '--confirm' to reset the database.");
  }
}

if (!url) {
  throw new Error("DATABASE_URL is not defined");
}

if (!url.includes("localhost") && !url.includes("127.0.0.1")) {
  throw new Error("DATABASE_URL must point to a local database");
}

const client = postgres(url, { onnotice: () => {} });

await client`DROP SCHEMA IF EXISTS public CASCADE;`;
await client`CREATE SCHEMA public;`;
await client`DROP SCHEMA IF EXISTS drizzle CASCADE;`;

await client.end();