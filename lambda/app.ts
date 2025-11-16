import "dotenv/config";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";

const app = new Hono();

/*
/ API キー検証ミドルウェア
/ すべてのpathでAPI
*/
app.use("*", async (c, next) => {
  const apiKey = c.req.header("X-API-KEY");
  if (apiKey !== process.env.X_API_KEY) {
    throw new HTTPException(403, { message: "Forbidden" });
  }
  await next();
});

app.get("/", (c) => {
  return c.text("Hello Hono Todo APP!");
});

export default app;
