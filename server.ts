import { Hono } from "https://deno.land/x/hono@v3.8.4/mod.ts";

const app = new Hono();

// CORS middleware allowing the frontend at http://localhost:3000
app.use("*", async (c, next) => {
  c.header("Access-Control-Allow-Origin", "http://localhost:3000");
  c.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  c.header(
    "Access-Control-Allow-Headers",
    "Accept, Content-Type, Authorization, X-Requested-With",
  );
  if (c.req.method === "OPTIONS") return c.text("", 204);
  await next();
});

app.get("/health", (c) => c.json({ status: "healthy" }));

import { serve } from "https://deno.land/std@0.201.0/http/server.ts";

const port = 8000;
console.log(`Starting backend server on http://localhost:${port}`);
await serve(app.fetch, { port });
