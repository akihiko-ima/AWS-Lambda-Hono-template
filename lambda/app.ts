import "dotenv/config";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { v4 as uuid } from "uuid";
import {
  DynamoDBClient,
  GetItemCommand,
  PutItemCommand,
  ScanCommand,
  DeleteItemCommand,
} from "@aws-sdk/client-dynamodb";
import { unmarshall, marshall } from "@aws-sdk/util-dynamodb";

const app = new Hono();

// DynamoDB Local
const client = new DynamoDBClient({
  region: process.env.REGION,
  endpoint: process.env.ENDPOINT,
});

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

app.get("/test", (c) => {
  return c.text("Hello test path!");
});

/*
/ TodoAppのサンプルエンドポイント
*/
app.get("/todos", async (c) => {
  const res = await client.send(new ScanCommand({ TableName: "Todos" }));
  const todos = res.Items?.map((i) => unmarshall(i)) ?? [];
  return c.json(todos);
});

app.post("/todos", async (c) => {
  const body = await c.req.json();

  if (!body.todo_title) {
    return c.json({ error: "todo_title is required" }, 400);
  }

  const id = uuid();

  const item = {
    TodoID: id,
    todo_title: body.todo_title,
    done: false,
  };

  await client.send(
    new PutItemCommand({
      TableName: "Todos",
      Item: marshall(item, { removeUndefinedValues: true }),
    })
  );

  return c.json(item, 201);
});

app.delete("/todos/:id", async (c) => {
  const id = c.req.param("id");

  await client.send(
    new DeleteItemCommand({
      TableName: "Todos",
      Key: marshall({ TodoID: id }),
    })
  );

  return c.json({ TodoID: id });
});

export default app;
