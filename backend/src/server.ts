import express from "express";
import { Express, Request, Response } from "express";
import "dotenv/config";

const app: Express = express();
const PORT = Number(process.env.PORT) || 8000;

app.get("/health", (req: Request, res: Response<{ status: string }>) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
